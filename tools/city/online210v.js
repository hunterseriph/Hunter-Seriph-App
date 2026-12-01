/* ---------- update 210: CUM CITY ONLINE, who is talking and who is spoken to ----------
   (his ask: "on cum city online, everyone is refering to the player as cumhead or the mayor, and then the player is
   responding as if they are cumhead, we need more voiced lines so it matches who is talking and who is being spoken to")
   Online, when you are not Cumhead:
   - your lines are said in your own character's voice, under your own name, and the ones about being the mayor are
     reworded for you (Sounds like a job for Amy, Put it on my tab, Job done. Amy out...);
   - everyone else calls you by your name instead of Cumhead or Mister Mayor (Alright, Amy?), every one recorded.
   The radio still talks about Mayor Cumhead: he is still the mayor. This file also runs in node to list the lines. ---- */
(function (root) {
  var MINE = {
    'Yeah, hi. I need a Spooger. Where am I? Look for the droplet in the nice shirt.': 'Yeah, hi. I need a Spooger. Where am I? Look for {N}. You cannot miss me.',
    'Hi, Spooger Eats? I would like something brought to me. Look for the droplet in the nice shirt.': 'Hi, Spooger Eats? I would like something brought to me. Look for {N}. You cannot miss me.',
    'Nobody outruns the mayor in his own city.': 'Nobody outruns me in my own city.',
    'Buckle up, Cum City. The mayor is driving.': 'Buckle up, Cum City. {N} is driving.',
    'Mayor\'s orders: they\'re done.': '{N}\'s orders: they\'re done.',
    'Delivered hot, delivered fast. That\'s the mayor\'s promise.': 'Delivered hot, delivered fast. That\'s a {N} promise.',
    'Special delivery from the mayor himself.': 'Special delivery from {N}.',
    'Sounds like a job for the mayor.': 'Sounds like a job for {N}.',
    'Any time. That\'s what the mayor\'s for.': 'Any time. That\'s what I\'m here for.',
    'Put it on the mayor\'s tab.': 'Put it on my tab.',
    'Job done. Mayor out.': 'Job done. {N} out.',
    'Not bad for a droplet in a nice shirt.': 'Not bad, if I say so myself.',
    'And they said the mayor never does anything.': 'And they said {N} never does anything.',
    'I will be at the Clubhouse if you need me.': 'You know where to find me.'
  };
  var THEIRS = {
    'While you were away the place went to the dogs. Somebody has to get it back in line, and the mayor is the man for the job.': 'While you were away the place went to the dogs. Somebody has to get it back in line, and {N} is the one for the job.',
    'It is in Cum City, Mister Mayor. Look at you. You are the mayor.': 'It is in Cum City, {N}. Look at you. You are Cum City.',
    'The mayor\'s ball. At your castle. I need the limo there by midnight with me in it.': 'The mayor\'s ball. At the castle. I need the limo there by midnight with me in it.',
    'You have made many choices, mayor.': 'You have made many choices, {N}.',
    'Easy, Neigh-Neigh. He is a friend of the Mayor.': 0, 'Hi, I just want to say, the mayor nearly ran me over on the pavement.': 0
  };
  var RADIO = { hs: 1, bl: 1, po: 1, talk: 1, news: 1, traffic: 1, weather: 1, sports: 1, ss: 1, blumhead: 1, cumhead: 1 };
  function theirs(text) { if (text in THEIRS) return THEIRS[text] || text; return text.replace(/Hail, Mayor Cumhead/g, 'Hail, {N}').replace(/Mayor Cumhead/g, '{N}').replace(/Mister Mayor/g, '{N}').replace(/\b[Tt]he mayor\b(?!'s ball)/g, '{N}').replace(/\bCumhead\b(?!'s Castle)/g, '{N}'); }
  /* (who, text) as it should be for a player who is `me` called `name`; returns [who, text] */
  function rw(who, text, me, name) { if (!me || me === 'cumhead' || !text) return [who, text];
    if (who === 'cumhead') return [me, (MINE[text] || text).replace(/\{N\}/g, name)];
    if (RADIO[who]) return [who, text]; var t = theirs(text); return [who, t === text ? text : t.replace(/\{N\}/g, name)]; }
  /* every recording the online mode needs, for node */
  function lines(all, cast) { var out = []; Object.keys(cast).forEach(function (me) { all.forEach(function (l) { if (l[0] !== 'cumhead' && (RADIO[l[0]] || !/cumhead|mayor/i.test(l[1]))) return; var r = rw(l[0], l[1], me, cast[me]); if (r[0] !== l[0] || r[1] !== l[1]) out.push(r); }); }); return out; }
  root.ONLRW = { rw: rw, lines: lines };
  if (typeof module !== 'undefined') module.exports = root.ONLRW;
  if (typeof window === 'undefined' || !window.ONL) return;
  /* ---- in the game ---- */
  var O = window.ONL;
  function me() { return O.on && O.me && O.me.char !== 'cumhead' ? O.me.char : null; }
  function nameOf(k) { return CAST[k] ? CAST[k].name : k; }
  var vl = voiceLine; voiceLine = function (who, text) { var m = me(); if (m) { var r = rw(who, text, m, nameOf(m)); who = r[0]; text = r[1]; } return vl.call(this, who, text); };
  var st = subtitle; subtitle = function (nm, text) { var m = me(); if (m && typeof text === 'string') { var who = nm === CAST.cumhead.name ? 'cumhead' : Object.keys(CAST).filter(function (k) { return CAST[k].name === nm; })[0] || ''; var r = rw(who, text, m, nameOf(m)); if (who === 'cumhead') arguments[0] = nameOf(m); arguments[1] = r[1]; } return st.apply(this, arguments); };
  var sy = say; say = function (p, txt) { var m = me(); if (m && txt) arguments[1] = rw(p.who || 'ped', txt, m, nameOf(m))[1]; return sy.apply(this, arguments); };
  if (typeof liveLineDur === 'function') { var ld = liveLineDur; liveLineDur = function (who, s) { var m = me(); if (m) { var r = rw(who, s, m, nameOf(m)); who = r[0]; s = r[1]; } return ld.call(this, who, s); }; }
})(typeof window !== 'undefined' ? window : globalThis);
