// Runs after `npx cap add android`. Applies the app icon, dark splash/theme colours and
// status bar colours to the generated Android project.
const fs = require('fs'), path = require('path');
const res = path.join('android', 'app', 'src', 'main', 'res');
function write(p, t) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); }

// 1. icons
const iconRoot = path.join('resources', 'android');
for (const dir of fs.readdirSync(iconRoot)) {
  const from = path.join(iconRoot, dir), to = path.join(res, dir);
  if (!fs.statSync(from).isDirectory()) continue;
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) fs.copyFileSync(path.join(from, f), path.join(to, f));
}
write(path.join(res, 'values', 'hs_colors.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n  <color name="hs_icon_bg">#0E0406</color>\n</resources>\n');
const adaptive = '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n  <background android:drawable="@color/hs_icon_bg"/>\n  <foreground android:drawable="@mipmap/hs_foreground"/>\n</adaptive-icon>\n';
write(path.join(res, 'mipmap-anydpi-v26', 'ic_launcher.xml'), adaptive);
write(path.join(res, 'mipmap-anydpi-v26', 'ic_launcher_round.xml'), adaptive);

// 2. theme / splash
const stylesPath = path.join(res, 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let s = fs.readFileSync(stylesPath, 'utf8');
  s = s.replace(/@drawable\/splash/g, '@color/hs_icon_bg');
  s = s.replace(/(<item name="windowSplashScreenBackground">)[^<]*(<\/item>)/g, '$1@color/hs_icon_bg$2');
  const ITEMS = { 'android:statusBarColor': '@color/hs_icon_bg', 'android:navigationBarColor': '@color/hs_icon_bg', 'android:windowOptOutEdgeToEdgeEnforcement': 'true',
    'android:windowLayoutInDisplayCutoutMode': 'shortEdges', // landscape: draw up to the camera notch instead of leaving a grey bar
    'android:windowBackground': '@color/hs_icon_bg' };
  s = s.replace(/(<style name="AppTheme[^"]*"[^>]*>)([\s\S]*?)(<\/style>)/g, function (m, open, body, close) { // add each item a style does not have yet (a duplicate would fail the build)
    let add = ''; for (const k in ITEMS) if (body.indexOf('name="' + k + '"') < 0) add += '\n        <item name="' + k + '">' + ITEMS[k] + '</item>';
    return open + add + body + close; });
  fs.writeFileSync(stylesPath, s);
  console.log('styles.xml patched');
} else console.warn('WARNING: styles.xml not found');
// 3. let embedded Twitch/YouTube players share the sign-in cookie (needed for 18+ streams)
const javaDir = path.join('android', 'app', 'src', 'main', 'java', 'com', 'hunterseriph', 'app');
write(path.join(javaDir, 'MainActivity.java'), `package com.hunterseriph.app;

import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.View;
import android.view.WindowManager;
import android.os.Message;
import android.webkit.CookieManager;
import android.webkit.WebView;
import com.getcapacitor.BridgeWebChromeClient;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(OrientPlugin.class); // update 132: games can keep the phone upright (Octobeats)
        registerPlugin(TwitchLoginPlugin.class); // update 275: sign in to Twitch inside the app (18+ streams)
        super.onCreate(savedInstanceState);
        // landscape: the app runs right up to the camera notch. Only the status bar, the navigation bar and the
        // keyboard push the page in; the notch does not (it used to leave a grey, then black, strip down that side).
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        // update 339: a phone with a fast screen keeps an app at 60 pictures a second unless it asks for more. Same size, up to 120.
        if (Build.VERSION.SDK_INT >= 23) {
            try {
                Display d = getWindowManager().getDefaultDisplay();
                Display.Mode now = d.getMode(), best = now;
                for (Display.Mode m : d.getSupportedModes()) {
                    if (m.getPhysicalWidth() == now.getPhysicalWidth() && m.getPhysicalHeight() == now.getPhysicalHeight()
                        && m.getRefreshRate() > best.getRefreshRate() && m.getRefreshRate() < 121f) best = m;
                }
                if (best.getRefreshRate() > 61f) {
                    WindowManager.LayoutParams fast = getWindow().getAttributes();
                    fast.preferredDisplayModeId = best.getModeId();
                    getWindow().setAttributes(fast);
                }
            } catch (Exception e) { /* it stays as it was */ }
        }
        View content = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(content, (v, wi) -> {
            Insets b = wi.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.ime());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        CookieManager cm = CookieManager.getInstance();
        cm.setAcceptCookie(true);
        cm.setAcceptThirdPartyCookies(getBridge().getWebView(), true);
        // update 275: the Twitch player's own "sign in" opened a page in the phone's browser, which the app can not
        // see. A pop-up from a player now opens Twitch's sign-in inside the app instead (anything else still goes to
        // the browser), so the sign-in lands in the app and the player can use it.
        final WebView wv = getBridge().getWebView();
        wv.getSettings().setSupportMultipleWindows(true);
        wv.setWebChromeClient(new BridgeWebChromeClient(getBridge()) {
            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                return TwitchLoginPlugin.catchPopup(MainActivity.this, view, resultMsg, new Runnable() {
                    @Override
                    public void run() { wv.evaluateJavascript("window.dispatchEvent(new Event('twitchSignedIn'))", null); }
                });
            }
        });
    }
    @Override
    public void onPause() {
        super.onPause();
        CookieManager.getInstance().flush();
    }
}
`);
// 3b. (update 132) OrientPlugin: Octobeats asks to be held upright; closing the game lets the screen turn again.
//     (update 175) immersive({on}): full screen for games, no notification bar or home buttons
write(path.join(javaDir, 'OrientPlugin.java'), `package com.hunterseriph.app;

import android.content.pm.ActivityInfo;
import android.view.Window;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Orient")
public class OrientPlugin extends Plugin {
    @PluginMethod
    public void lock(PluginCall call) {
        final String mode = call.getString("mode", "any");
        getActivity().runOnUiThread(new Runnable() {
            @Override
            public void run() {
                int o = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED;
                if ("portrait".equals(mode)) o = ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT;
                else if ("landscape".equals(mode)) o = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
                getActivity().setRequestedOrientation(o);
            }
        });
        call.resolve();
    }
    // update 175: a game's Full screen setting hides the notification bar and the home buttons (swipe from an edge to see them for a moment)
    @PluginMethod
    public void immersive(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(new Runnable() {
            @Override
            public void run() {
                Window w = getActivity().getWindow();
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
                if (on) {
                    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    c.hide(WindowInsetsCompat.Type.systemBars());
                } else c.show(WindowInsetsCompat.Type.systemBars());
            }
        });
        call.resolve();
    }
}
`);
// 3c. (update 275) TwitchLoginPlugin: Twitch's sign-in inside the app. It is a page in the app's own web view, so the
//     sign-in is kept with the app's cookies (for good: it is saved when the app pauses), and the 18+ player uses it.
write(path.join(javaDir, 'TwitchLoginPlugin.java'), `package com.hunterseriph.app;

import android.app.Activity;
import android.app.Dialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Message;
import android.view.Gravity;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "TwitchLogin")
public class TwitchLoginPlugin extends Plugin {
    static boolean signedIn() {
        String c = CookieManager.getInstance().getCookie("https://www.twitch.tv");
        return c != null && c.contains("auth-token=");
    }
    @PluginMethod
    public void status(PluginCall call) { JSObject r = new JSObject(); r.put("signedIn", signedIn()); call.resolve(r); }
    @PluginMethod
    public void signIn(final PluginCall call) {
        final Activity a = getActivity();
        a.runOnUiThread(new Runnable() { @Override public void run() {
            open(a, "https://www.twitch.tv/login", new Runnable() { @Override public void run() { JSObject r = new JSObject(); r.put("signedIn", signedIn()); call.resolve(r); } });
        } });
    }
    @PluginMethod
    public void signOut(PluginCall call) {
        CookieManager cm = CookieManager.getInstance();
        String c = cm.getCookie("https://www.twitch.tv");
        if (c != null) for (String part : c.split(";")) { String n = part.split("=")[0].trim(); if (n.length() > 0) cm.setCookie(".twitch.tv", n + "=; Max-Age=0; Path=/; Domain=.twitch.tv"); }
        cm.flush(); call.resolve();
    }
    /* a full-screen page inside the app showing Twitch's own sign-in; it closes by itself once you are signed in */
    static void open(final Activity a, String url, final Runnable after) {
        final Dialog d = new Dialog(a, android.R.style.Theme_Black_NoTitleBar_Fullscreen);
        LinearLayout box = new LinearLayout(a); box.setOrientation(LinearLayout.VERTICAL); box.setBackgroundColor(Color.parseColor("#070405"));
        LinearLayout bar = new LinearLayout(a); bar.setOrientation(LinearLayout.HORIZONTAL); bar.setGravity(Gravity.CENTER_VERTICAL); bar.setPadding(24, 12, 12, 12);
        TextView t = new TextView(a); t.setText("SIGN IN TO TWITCH"); t.setTextColor(Color.parseColor("#F1E7D0")); t.setTextSize(16);
        Button close = new Button(a); close.setText("DONE"); close.setTextColor(Color.WHITE); close.setBackgroundColor(Color.parseColor("#C4121C"));
        bar.addView(t, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)); bar.addView(close);
        final WebView w = new WebView(a);
        WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
        s.setUserAgentString(s.getUserAgentString().replace("; wv", "")); // Twitch turns away some in-app pages
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);
        final boolean[] done = { false };
        final Runnable finish = new Runnable() { @Override public void run() {
            if (done[0]) return; done[0] = true; CookieManager.getInstance().flush();
            try { d.dismiss(); } catch (Exception e) {} try { w.destroy(); } catch (Exception e) {}
            if (after != null) after.run();
        } };
        w.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return false; }
            @Override public void onPageFinished(WebView v, String u) {
                if (signedIn() && u != null && u.contains("twitch.tv") && !u.contains("/login") && !u.contains("passport") && !u.contains("/signup") && !u.contains("/two_factor")) finish.run();
            }
        });
        close.setOnClickListener(new android.view.View.OnClickListener() { @Override public void onClick(android.view.View v) { finish.run(); } });
        d.setOnCancelListener(new android.content.DialogInterface.OnCancelListener() { @Override public void onCancel(android.content.DialogInterface x) { finish.run(); } });
        box.addView(bar, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        box.addView(w, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        d.setContentView(box); d.show(); w.loadUrl(url);
    }
    /* a pop-up from a page in the app (the Twitch player's sign-in button): Twitch opens inside the app, anything else in the browser */
    static boolean catchPopup(final Activity a, WebView parent, Message resultMsg, final Runnable after) {
        final WebView probe = new WebView(a);
        probe.setWebViewClient(new WebViewClient() {
            boolean seen = false;
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { go(r.getUrl().toString()); return true; }
            @Override public void onPageStarted(WebView v, String u, android.graphics.Bitmap f) { go(u); }
            void go(String u) {
                if (seen || u == null || u.startsWith("about:")) return; seen = true;
                try { probe.stopLoading(); probe.destroy(); } catch (Exception e) {}
                Uri p = Uri.parse(u); String h = p.getHost() == null ? "" : p.getHost();
                if (h.endsWith("twitch.tv")) open(a, signedIn() ? u : "https://www.twitch.tv/login", after);
                else try { a.startActivity(new Intent(Intent.ACTION_VIEW, p)); } catch (Exception e) {}
            }
        });
        WebView.WebViewTransport tr = (WebView.WebViewTransport) resultMsg.obj; tr.setWebView(probe); resultMsg.sendToTarget();
        return true;
    }
}
`);
// 4. fixed signing key + rising version number so new builds install OVER the old app
fs.writeFileSync(path.join('android', 'app', 'hs-debug.keystore'), Buffer.from('MIIKVgIBAzCCCgAGCSqGSIb3DQEHAaCCCfEEggntMIIJ6TCCBbAGCSqGSIb3DQEHAaCCBaEEggWdMIIFmTCCBZUGCyqGSIb3DQEMCgECoIIFQDCCBTwwZgYJKoZIhvcNAQUNMFkwOAYJKoZIhvcNAQUMMCsEFLt5VDAb0mSOkRuYruvbLkhhZfYCAgInEAIBIDAMBggqhkiG9w0CCQUAMB0GCWCGSAFlAwQBKgQQWByFMF2NQWyfqD10N6d2IwSCBNC0qldbpFrtIYIkH/oZarGeDNFKV1Z6pk6vH/T2yS5ICc3mnXgkQh5vqMORxQY4OmWU0DFdRxRNQH9eOkb1OE4ro0F48XesSPdXyUc/uElXEGuoibmne/MtlkqND9hLGuANckh8EHlObtYj2yLTHiIPBOOPyOBhTPLw5W8W++zN85cjwRzhdfzb0xF1a8jlTM2UeGh6RewL1ZCjzL7f1tJRjtArjEuSnCpQWscEvfLzR3d3LOVzEO3HnijD0LjH5dmoIP+1AqOaoFM/+qmweBgaSCvW7/tNtFVeFGSmYMsT2RaH2QDzY6flUQCghqunXDBRP1JmRXSN3smR6C0EoR0n+vASXm2z1A8PgV99Nn+1YpBhvol4IzUOoejyjDE4rVk0pnKGmWOdLM7fgQ5tKs0lntU3yf2SOJLLdQoZE9wtQTNhTRFSn69K6NpyFtVK0Imvb8IwN0hGhnzSJXVeFNymkbQB28E0HGWm652CqQqXi/ayxK5CX2i2B8NMkn2EThDu8SO/7CDjIK+IW9nZplkBdFzGexaSzTgkY78y1wRlY37PKUTV9Hhzo6JFLFvu9Vp5JlTxESmlDGACj3Wa4ntfN42SHDhq6+0NcyaJCAU7nDfR+aDwHWWlC/liEKcFdjORCuSQu83gnyU6Prxv4TKoCc7co45cLRVIveUxK1K5wuEBW1ansQ/HZSCT3JP0ujN4Od61hU7SSDTihWlWq7SqJPC6PkSJQhlm5DFo3/yrZmAsO0IXN8xIu2unIC5VN77Si3uFDsYPxTFaI4znGv4+pZckCgsJ48dKpPhRdpz8OdSr7A3ScB1TrEWHFiWUurdbpG5+QuM2hCOF7S9W9qZgQnUQhZ/G3iltXyTjxMihROfiNNSP8OYd32ZJWhbqDdbbU9l1ChCOd0HB5c8SpvAEWg2LBIdSFW+XaHP5JAl6weqg83Pfhx/EYyIbGodiuOyxbfSdLdVJwDzbnk2AVhrVZ8mFLj8GwEGH39IkJIkLVdjvvAcaFxxkyVy5pCaLu0wwFHWsHVEXBy8jZDUCdU7AQ20YLOF7oOT9/1/jB4nKG5QMkqHgvroOiNW3xHJeMw8vY2UjWXfhHn0ZGMilFCM4txQ6S0Ywejiq1ypZBUHOB7ApF7nAlsrBVCR8CImF6gBbaN8WWOIXsaG2PTRkR61Ws1zzQEi1QSzaTP4dLJ2Db1RgiEoySvLAx9IPLfznV+29COQSTRqzLn1rGJR58hoKN5CtGK4G92q93y5FYDfW3llY7veXvy+G+KjM/oWSd3S8Yt5yM8rrltzVTvQmRGilOneAY/XMwq/cxneDbunj64AgZ4no3cBhm5wdhpHqZ8MnkrshiDKYjBC1Y8ONFKqMvtAaCcCkCCfqs+kGToRLI5JcX3c568RUEid+0QlqryyWHq4hNrjHtbjrKU9VJcO6yu6uMnCfdKyCUOS7uh/AoxkUm1yY+LMCBzGM0EzVW5GqxkuFKuGlbSUi9CyQ1SuzZmevg7CQrwnd8QvcPwhVyuTpDbfvRzH7ugNtxPr7etL/vpKOMdR7OL67xhHF7ibQjKU9H9ZYZN2XEcxj7aXZ58qQ9uSHJVfJKRUbBx9R3y/PJBd4kfwJOV2Ub/ktE3aJAsXQhHHtzdFUbfJ7xbyViTFCMB0GCSqGSIb3DQEJFDEQHg4AaABzAGQAZQBiAHUAZzAhBgkqhkiG9w0BCRUxFAQSVGltZSAxNzkyMTEwODc5Nzc2MIIEMQYJKoZIhvcNAQcGoIIEIjCCBB4CAQAwggQXBgkqhkiG9w0BBwEwZgYJKoZIhvcNAQUNMFkwOAYJKoZIhvcNAQUMMCsEFA2f0WXOvWUNGobJcXsW2nnovZfcAgInEAIBIDAMBggqhkiG9w0CCQUAMB0GCWCGSAFlAwQBKgQQ9dpsMOCL/S7La9IA9kPQdoCCA6AmKtTVD/gsLB/VcUbSKmGkwkpkvk8L7xgy0QPQ9Xii4osKiuvwqq0soOUtS//tB27jZg3wTC7dt1EGnKFvas9Z+4rxO96R8xSpmVqJum3lVddszlv+T9S832r751p5HeOLzpnljh/t0YqBDN84HHor03IRNDDrcZT30L55stc006JbvP1n8H+zA2M3/vkVBTHodHMp+l3D38O0u/KjVj1rJlKF8j+9wqF8ZGqJyJ7T6nYr7184hYHXimCzB3Wj2QkFfnzGC/XgC+9KckNPsmC4oJuDoaAlLJwPueg7wxgGFfgn1DAbIrDfxaBT0cxTGpGDDzNvaYrDE4ulfInfwxEbVizZeBQaJ81i7OgeCK82q7eKadjBxRWbk2BUujFiTXagvdoD0znyMYYk5EMJKbB9fFv7AG3JB5FbvB97n6eCo3WJ0ir47sl7OgkvElTGrEypbohHXOv7QB/3mmvC6k9W9HP+X3caqscgxC01c6sfgOgLzZJRonjVzR3ENsNeOq+yYPjn1XOYiMicyB92MJ6myvpydfPpAS8HOF41Fwogl3YFqC8KbT39uAimzncyGGAlyo7s1iAGVq8NcarwUxq1O/GEdxDWSXTPc0PAPtyCNWe52eFHIGC6EQ7StYuwnQrp0tDB/cJRReKkVkiwrSjjTAWlTLXPU6AjE58SqaR5HEdzwh24dyIGPolHsVsNle0OfXYlmNnrrFzVXeV1/mQ6EuuuLVUKMkq10beXYeipfojDjrTfm6ydDqJkZdQIy7MlC2I/iSgnNLIUiBHSZMW3KrwjhEs/d1DTViHZj/1pO04fQIgGonF4QMxBiroGDM+whbDMvAwhRT2quKzg4oyglV9n/UcRijh3ffqRi7KfYwgutIGCjDSLoOVGftB1NHAE8BjBVV3Te4IBGgF1YLkvkVihE7FgKQnSJJlFxJr4uLuN4ka/bAOcSPt2cDk0goUhF9rHW9w7PyNJWZJA/Y9MbgHn9pM8D7E6jO8Fa45AnY/uvWijQOlolvMnQSzKo/7WH/3x+ethjs+BTnivCPsqT/pp8xxLg3hnCb5jb2AaDvTGBDDRIWtHgq2xq6D22/lEEJWeyt6eIDScEGYQxEN/rbSOUKU8jvjjBxXWW4ZzezKc8tPgIUBnw4QVx+qCRd0sMwSUPnt18e7gd6M1TOchbyq7GCf/hSJDIpLquiQJsrUORSDKlDtrSaIPIweShQkkBXzBJIFYeR8tbUQV45+dME0wMTANBglghkgBZQMEAgEFAAQg2FT/I1A2Hqj2Jv35UjaZzeaD5qztKMmKvoirzTRXIxMEFMp1rYzRG1Z8mqLW3rTlinLNdwfaAgInEA==', 'base64'));
const gp = path.join('android', 'app', 'build.gradle');
let g = fs.readFileSync(gp, 'utf8');
g = g.replace(/android\s*\{/, `android {
    signingConfigs {
        debug {
            storeFile file('hs-debug.keystore')
            storePassword 'android'
            keyAlias 'hsdebug'
            keyPassword 'android'
        }
    }`);
// The repo was recreated in Oct 2026 and its build counter restarted at 1, but phones already had build 39
// from the old repo. Android refuses to install a lower version over a higher one, so add 1000.
g = g.replace(/versionCode\s+\d+/, 'versionCode (1000 + Integer.parseInt(System.getenv("GITHUB_RUN_NUMBER") ?: "1"))');
g = g.replace(/versionName\s+"[^"]*"/, 'versionName "' + require('./app-version.js').name + '"'); // shown in the phone's app info
if (!g.includes('hs-debug.keystore') || !g.includes('GITHUB_RUN_NUMBER')) throw new Error('build.gradle patch failed');
fs.writeFileSync(gp, g);
console.log('android project patched');
