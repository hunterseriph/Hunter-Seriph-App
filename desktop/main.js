// Hunter Seriph for PC. A small Electron wrapper around the same www/ files the Android app uses.
// The page is served from http://localhost:47621 so Twitch embeds work (Twitch allows parent=localhost)
// and saves (localStorage) stay put between updates because the address never changes.
const { app, BrowserWindow, shell, session, Menu, ipcMain, net } = require('electron');
const os = require('os');
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');
const fsp = fs.promises;

const PORT = 47621;
const ROOT = path.join(__dirname, 'www');
const SMOKE = process.argv.includes('--smoke');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4'
};

function serve() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
      if (p === '/' || p === '') p = '/index.html';
      const file = path.normalize(path.join(ROOT, p));
      if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
      const rel = path.relative(ROOT, file).split(path.sep).join('/');
      if (rel === 'version.js' && live) { res.writeHead(200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-cache' }); res.end('window.HS_BUILD=' + live.build + ';\n'); return; }
      fs.readFile(live && live.files[rel] ? blob(live.files[rel]) : file, (err, data) => {
        if (err) { res.writeHead(404); res.end('not found'); return; }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
        res.end(data);
      });
    });
    srv.on('error', reject);
    srv.listen(PORT, '127.0.0.1', () => resolve(srv));
  });
}

// ---------- small updates (update 345) ----------
// The installer is only needed the first time. After that an update is just the files that changed: they are kept in
// %APPDATA%\\Hunter Seriph\\live, each under the name of its own fingerprint, and live.json says which of them stand in for
// the files the app was installed with. Nothing is unpacked, nothing is installed and the app does not close.
// A file is only used once every one of them has arrived and been checked, so a dropped connection changes nothing.
// If main.js or preload.js (this wrapper) is different in the new build, the installer does it instead. Change a line in
// this file whenever desktop/package.json changes, so that happens.
const REPO = 'hunterseriph/Hunter-Seriph-App';
const API = (!app.isPackaged && process.env.HS_API) || 'https://api.github.com/repos/' + REPO;
const RAW = (!app.isPackaged && process.env.HS_RAW) || 'https://raw.githubusercontent.com/' + REPO;
const MADE = /^(version\.js|videos\.js|fonts\/.*)$/; // made by the build, so they are not in the repo
const LIVE = () => path.join(app.getPath('userData'), 'live');
const blob = (sha) => path.join(LIVE(), sha);
let live = null, updating = false;
function baseBuild() { try { return +/\d+/.exec(fs.readFileSync(path.join(ROOT, 'version.js'), 'utf8'))[0] || 0; } catch (e) { return 0; } }
function loadLive() {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(LIVE(), 'live.json'), 'utf8'));
    // a newer one has been installed over the top, or somebody has been tidying up: go back to the installed files
    if (j.build > baseBuild() && Object.values(j.files).every((h) => fs.existsSync(blob(h)))) live = j;
  } catch (e) {}
  if (!live) fs.rmSync(LIVE(), { recursive: true, force: true });
}
const print = (buf) => createHash('sha1').update('blob ' + buf.length + '\0').update(buf).digest('hex');
// Windows turns the line ends of text files round when the app is built, which is not a change
const same = (buf, sha) => print(buf) === sha || print(Buffer.from(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1')) === sha;
async function get(url, tries) {
  for (let i = 1; ; i++) {
    try { const r = await net.fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status + ' ' + url); return Buffer.from(await r.arrayBuffer()); } catch (e) { if (i >= (tries || 4)) throw e; await new Promise((r) => setTimeout(r, 700 * i)); }
  }
}
async function pool(list, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) await fn(list[i++]); })); }
ipcMain.handle('update:files', async (ev, build) => {
  if (!Number.isInteger(build) || build < 1) throw new Error('bad build');
  if (updating) throw new Error('already updating');
  updating = true;
  try {
    const sha = JSON.parse(await get(API + '/commits/build-' + build)).sha;
    const tree = JSON.parse(await get(API + '/git/trees/' + sha + '?recursive=1'));
    if (tree.truncated) return 'full';
    const all = tree.tree.filter((t) => t.type === 'blob');
    for (const f of ['main.js', 'preload.js']) {
      const t = all.find((x) => x.path === 'desktop/' + f);
      if (!t || !same(fs.readFileSync(path.join(__dirname, f)), t.sha)) return 'full';
    }
    const www = all.filter((t) => t.path.startsWith('www/') && !MADE.test(t.path.slice(4))), files = {}, want = [];
    await pool(www, 8, async (t) => {
      const rel = t.path.slice(4);
      if (live && live.files[rel] === t.sha) { files[rel] = t.sha; return; }
      let b = null; try { b = await fsp.readFile(path.join(ROOT, rel)); } catch (e) {}
      if (b && same(b, t.sha)) return; // as it was installed
      files[rel] = t.sha; if (!want.some((w) => w.sha === t.sha)) want.push({ sha: t.sha, path: t.path, size: t.size || 0 });
    });
    if (want.length > 3000) return 'full';
    await fsp.mkdir(LIVE(), { recursive: true });
    const total = want.reduce((v, w) => v + w.size + 4000, 0) || 1; let got = 0;
    await pool(want, 8, async (w) => {
      const to = blob(w.sha); let b = null;
      try { b = await fsp.readFile(to); } catch (e) {} // left from a try that did not finish
      if (!b || print(b) !== w.sha) {
        b = await get(RAW + '/' + sha + '/' + w.path.split('/').map(encodeURIComponent).join('/'));
        if (print(b) !== w.sha) throw new Error('damaged: ' + w.path);
        await fsp.writeFile(to + '.part', b); await fsp.rename(to + '.part', to);
      }
      got += w.size + 4000; ev.sender.send('update:progress', Math.floor(got * 100 / total));
    });
    const next = { build, files }, tmp = path.join(LIVE(), 'live.json.part');
    await fsp.writeFile(tmp, JSON.stringify(next)); await fsp.rename(tmp, path.join(LIVE(), 'live.json'));
    live = next;
    const keep = new Set(Object.values(files).concat('live.json'));
    for (const f of await fsp.readdir(LIVE())) if (!keep.has(f)) await fsp.rm(path.join(LIVE(), f), { force: true }).catch(() => {});
    setTimeout(() => { if (!ev.sender.isDestroyed()) ev.sender.reload(); }, 400);
    return 'ok';
  } finally { updating = false; }
});

// On Android, Capacitor lets the page read the YouTube feed and Twitch title; do the same here.
function allowFeeds() {
  const urls = ['https://www.youtube.com/feeds/*', 'https://decapi.me/*'];
  session.defaultSession.webRequest.onHeadersReceived({ urls }, (d, cb) => {
    const h = d.responseHeaders || {};
    Object.keys(h).forEach((k) => { if (k.toLowerCase() === 'access-control-allow-origin') delete h[k]; });
    h['Access-Control-Allow-Origin'] = ['*'];
    cb({ responseHeaders: h });
  });
}


// ---------- in-app update ----------
// The PC app is installed (update 336): it is unpacked once, when it is installed, and opens straight from the drive after that.
// It used to be one portable exe that unpacked the whole app every time it was opened, which took up to a minute.
// Since update 345 this is only for when the wrapper itself has changed: see 'small updates' above.
// To update that way: download the new installer, quit, and run it quietly. It puts the new one in place and starts it. Saves are in
// %APPDATA%\Hunter Seriph, the same place as before, so they carry over.
const CAN = process.platform === 'win32' && app.isPackaged;
ipcMain.handle('update:can', () => CAN);
ipcMain.handle('update:install', async (ev, url) => {
  if (!CAN) { shell.openExternal(url); return 'browser'; }
  if (!/^https:\/\/github\.com\/hunterseriph\//i.test(url)) throw new Error('bad url');
  const tmp = path.join(os.tmpdir(), 'Hunter-Seriph-PC.exe');
  const res = await net.fetch(url);
  if (!res.ok) throw new Error('download failed (' + res.status + ')');
  const total = +res.headers.get('content-length') || 0;
  const out = fs.createWriteStream(tmp), reader = res.body.getReader();
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    got += value.length;
    if (!out.write(Buffer.from(value))) await new Promise((r) => out.once('drain', r));
    if (total) ev.sender.send('update:progress', Math.floor(got * 100 / total));
  }
  await new Promise((r, j) => out.end((e) => (e ? j(e) : r())));
  if (total && got < total) throw new Error('download incomplete');
  // it waits for this one to close, installs without asking anything, and opens the new one
  spawn(tmp, ['--updated', '/S', '--force-run'], { detached: true, stdio: 'ignore' }).unref();
  setTimeout(() => app.quit(), 300);
  return 'ok';
});

// ---------- Twitch sign-in (update 275) ----------
// Twitch only plays 18+ streams in its player to people signed in. Its sign-in used to open in the normal browser,
// which the app can not see. Now it opens in a window of the app itself, so the sign-in is kept with the app (it
// stays signed in) and the player in the app can use it.
const isTwitch = (u) => { try { return /(^|\.)twitch\.tv$/i.test(new URL(u).hostname); } catch (e) { return false; } };
async function twitchSignedIn() { try { return (await session.defaultSession.cookies.get({ domain: 'twitch.tv', name: 'auth-token' })).length > 0; } catch (e) { return false; } }
let signWin = null;
function twitchSignIn(parent, url) {
  return new Promise(async (resolve) => {
    if (signWin && !signWin.isDestroyed()) { signWin.focus(); return resolve(await twitchSignedIn()); }
    const w = signWin = new BrowserWindow({ parent, width: 520, height: 780, backgroundColor: '#070405', title: 'Sign in to Twitch', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'),
      webPreferences: { contextIsolation: true, sandbox: true } });
    w.webContents.setUserAgent(w.webContents.getUserAgent().replace(/ Electron\/\S+/, '').replace(/ hunter[- ]seriph\S*/ig, ''));
    w.webContents.setWindowOpenHandler(({ url: u }) => (isTwitch(u) ? { action: 'allow' } : (shell.openExternal(u).catch(() => {}), { action: 'deny' })));
    let done = false;
    const finish = async () => { if (done) return; done = true; const ok = await twitchSignedIn(); if (!w.isDestroyed()) w.close(); signWin = null;
      if (parent && !parent.isDestroyed()) parent.webContents.executeJavaScript("window.dispatchEvent(new Event('twitchSignedIn'))").catch(() => {}); resolve(ok); };
    const check = async (e, u) => { if (/\/(login|signup|two_factor)|passport/i.test(u || '')) return; if (isTwitch(u) && await twitchSignedIn()) finish(); };
    w.webContents.on('did-navigate', check); w.webContents.on('did-navigate-in-page', check);
    w.on('closed', finish);
    w.loadURL(url && /login|passport|oauth|^https:\/\/id\./i.test(url) ? url : 'https://www.twitch.tv/login');
  });
}
ipcMain.handle('twitch:status', () => twitchSignedIn());
ipcMain.handle('twitch:signin', (ev) => twitchSignIn(BrowserWindow.fromWebContents(ev.sender)));

const isLocal = (u) => u.startsWith('http://localhost:' + PORT) || u.startsWith('http://127.0.0.1:' + PORT);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 760, minWidth: 380, minHeight: 600, backgroundColor: '#070405', title: 'Hunter Seriph', show: !SMOKE,
    icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false, preload: path.join(__dirname, 'preload.js') }
  });
  // links to the shop, YouTube or Twitch open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (isTwitch(url) && /login|signup|passport|oauth|^https:\/\/id\./i.test(url)) { twitchSignIn(win, url); return { action: 'deny' }; } /* update 275: the Twitch player's sign-in opens in the app */ if (/^https?:/.test(url) && !isLocal(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!isLocal(url)) { e.preventDefault(); if (/^(https?|twitch):/.test(url)) shell.openExternal(url).catch(() => {}); } });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.key === 'F5') { win.webContents.reload(); e.preventDefault(); }
    if (input.key === 'F12') { win.webContents.toggleDevTools(); e.preventDefault(); }
  });
  win.loadURL('http://localhost:' + PORT + '/index.html');
  return win;
}

// --smoke: load the app and every game in a hidden window, fail on any script error (used by the build)
async function smoke() {
  const win = createWindow(), errors = [];
  win.webContents.on('console-message', (e, level, msg, line, src) => { if (level >= 3 && !/Failed to load resource|ERR_|net::|youtube|twitch|decapi|favicon/i.test(msg + src)) errors.push(msg + ' @ ' + src + ':' + line); });
  const pages = ['index.html'].concat(fs.readdirSync(path.join(ROOT, 'games')).filter((f) => f.endsWith('.html')).map((f) => 'games/' + f));
  for (const p of pages) {
    await win.loadURL('http://localhost:' + PORT + '/' + p);
    await new Promise((r) => setTimeout(r, 2500));
    const ok = await win.webContents.executeJavaScript('document.readyState');
    console.log('checked', p, ok);
  }
  if (errors.length) { console.error('SMOKE FAILED\n' + errors.join('\n')); app.exit(1); } else { console.log('SMOKE OK'); app.exit(0); }
}

if (!SMOKE && !app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    if (!SMOKE) loadLive();
    try { await serve(); } catch (e) { console.error('Could not start the local server on port ' + PORT + ': ' + e.message); }
    allowFeeds();
    if (SMOKE) smoke(); else createWindow();
  });
  app.on('window-all-closed', () => app.quit());
}
