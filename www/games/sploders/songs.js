/* ---------- sploders/songs.js: what is playing ----------
   One for the tavern and one for each sort of place. Same way of writing them down as the city's: chords a bar each, the tune in eighths, '-' holds and '.' is quiet. ---------- */
(function () {
  var G0 = music.songs; if (!G0) return; var L = {
    /* the one everybody in there half knows the words to */
    tavern340: { bpm: 138, beats: 3, vol: 0.8, wet: 0.34, lead: 'organlead', bass: 'waltz', acc: 'stabs', drums: 'waltz', chords: 'Dm Dm C C Bb Bb A A Dm Dm F C Bb A Dm Dm Bb Bb F F Gm Gm A A Bb C F Dm Gm A Dm Dm',
      mel: 'd5 - f5 - a5 - | a5 g5 f5 - e5 - | g5 - e5 - c5 - | e5 f5 g5 - - - | f5 - d5 - bb4 - | d5 e5 f5 - g5 - | e5 - c#5 - a4 - | a4 - - - . . | d5 - f5 - a5 - | d6 - c6 - a5 - | c6 - a5 - f5 - | g5 - e5 - c5 - | bb5 - a5 g5 f5 - | e5 - g5 - c#5 - | d5 - - - f5 - | d5 - - - . . | ' +
           'd6 - - c6 bb5 - | f5 - bb5 - d6 - | c6 - - bb5 a5 - | f5 - a5 - c6 - | bb5 - - a5 g5 - | d5 - g5 - bb5 - | a5 - - g5 e5 - | c#5 - e5 - a5 - | bb5 a5 bb5 - d6 - | c6 bb5 c6 - e6 - | f6 - c6 - a5 - | d6 - a5 - f5 - | g5 - bb5 - g5 - | e5 - a5 - c#5 - | d5 - - - - - | d5 - . . . .' },
    /* the forest */
    ts_wood: { bpm: 98, beats: 4, vol: 0.85, wet: 0.5, lead: 'soft', bass: 'walk', acc: 'arp8', drums: 'tribal', chords: 'Em Em C D Em G Am B Em C G D Am Em B B',
      mel: 'e5 - - g5 - f#5 e5 - | b4 - - - - - . . | c5 - e5 - g5 - e5 - | f#5 - - - d5 - - - | e5 - - g5 - a5 b5 - | d6 - b5 - g5 - - - | a5 - c6 - b5 - a5 - | b5 - - - d#5 - f#5 - | g5 - - e5 - - b4 - | c5 - - e5 - - g5 - | b5 - a5 g5 d5 - - - | f#5 - a5 - d6 - a5 - | c6 - b5 a5 e5 - a5 - | g5 - f#5 - e5 - - - | f#5 - - d#5 - - b4 - | b4 - - - . . . .' },
    /* the graves: bones, mostly */
    ts_grave: { bpm: 84, beats: 4, vol: 0.95, wet: 0.6, lead: 'xylo', bass: 'drone', acc: 'bell', drums: 'slow', chords: 'Cm Ab Fm G Cm Eb Fm G Ab Eb Fm Cm Db Ab G G',
      mel: 'c5 - eb5 - g5 - eb5 - | ab5 - g5 - eb5 - - - | f5 - ab5 - c6 - ab5 - | g5 - - - b4 - d5 - | eb5 - g5 - c6 - bb5 - | g5 - bb5 - eb6 - - - | c6 - ab5 - f5 - d5 - | g5 - f5 - d5 - b4 - | c6 - - ab5 eb5 - ab5 - | bb5 - - g5 eb5 - - - | ab5 - g5 f5 c5 - f5 - | eb5 - d5 - c5 - - - | f5 - ab5 - db6 - ab5 - | c6 - ab5 - eb5 - - - | d5 - g5 - b5 - d6 - | g5 - - - . . . .' },
    /* the hollow: somebody has eaten something */
    ts_hollow: { bpm: 110, beats: 4, vol: 0.85, wet: 0.62, lead: 'fm', fmbass: 1, bass: 'walk', acc: 'arp16', drums: 'shuffle', chords: 'F G F G Am G F E F G Am D Bb F E E',
      mel: 'c5 - e5 - f5 - a5 - | b5 - a5 g5 d5 - - - | a5 - f5 - e5 - c5 - | d5 - g5 - b5 - - - | c6 - b5 a5 e5 - a5 - | b5 - g5 - d5 - g5 - | a5 - c6 - f5 - e5 - | e5 - g#5 - b5 - - - | f5 - - a5 c6 - a5 - | g5 - - b5 d6 - b5 - | e6 - c6 - a5 - e5 - | f#5 - a5 - d6 - - - | d6 - c6 bb5 f5 - bb5 - | c6 - a5 - f5 - c5 - | b4 - e5 - g#5 - b5 - | e6 - - - . . . .' },
    /* the sewers: warm, and it moves */
    ts_sewer: { bpm: 102, beats: 4, vol: 0.88, wet: 0.5, lead: 'fm', fmbass: 1, bass: 'drive', acc: 'bell', drums: 'shuffle', chords: 'Gm Gm Cm D Gm Eb Cm D Bb F Gm Cm Eb Cm D D',
      mel: 'g4 - bb4 d5 - d5 c5 bb4 | g4 - - f4 g4 - . . | c5 - eb5 g5 - g5 f5 eb5 | d5 - - c5 a4 - f#4 - | g5 - f5 d5 bb4 - d5 - | eb5 - g5 - bb5 - g5 - | c6 - bb5 g5 eb5 - c5 - | d5 - f#5 - a5 - - - | d5 - - f5 bb5 - f5 - | a5 - - f5 c5 - f5 - | bb5 - a5 g5 d5 - g5 - | eb5 - g5 - c6 - - - | bb5 - g5 - eb5 - bb4 - | c5 - eb5 - g5 - eb5 - | d5 - c5 - a4 - f#4 - | d4 - - - . . . .' },
    /* the warrens: lots of small feet */
    ts_rat: { bpm: 152, beats: 4, vol: 0.82, wet: 0.26, lead: 'pulse', bass: 'gallop', acc: 'stabs', drums: 'tribal', chords: 'Am Am Dm E Am F Dm E C G Am Em F Dm E E',
      mel: 'a5 - a5 c6 b5 - e5 - | a5 - a5 c6 b5 a5 g#5 a5 | d6 - c6 a5 f5 - a5 - | g#5 - b5 - e6 - - - | e6 - c6 - a5 - e5 - | f5 - a5 c6 f6 - e6 d6 | d6 - f6 - d6 c6 b5 a5 | g#5 - e5 - g#5 - b5 - | c6 - g5 - e5 - g5 - | b5 - d6 b5 g5 - d5 - | a5 - c6 - e6 - c6 - | b5 - g5 - e5 - - - | f5 a5 c6 a5 f5 - c5 - | d5 f5 a5 f5 d5 - a5 - | b5 - g#5 - e5 - d5 - | e5 - - - . . . .' },
    /* the tanks: big, wet and a long way down */
    ts_tank: { bpm: 88, beats: 4, vol: 0.95, wet: 0.72, lead: 'soft', bass: 'drone', acc: 'bell', drums: 'slow', chords: 'Bm G Em F# Bm D Em F# G D A Bm Em G F# F#',
      mel: 'f#5 - - - d5 - - - | b4 - - - d5 - g5 - | e5 - - - g5 - b5 - | a#5 - - - f#5 - - - | b5 - - - f#5 - d5 - | a5 - - - f#5 - - - | g5 - e5 - b4 - e5 - | f#5 - - - . . . . | b5 - - - d6 - g5 - | f#5 - - - a5 - - - | e5 - - - c#6 - a5 - | b5 - - - - - . . | g5 - b5 - e6 - - - | d6 - b5 - g5 - - - | c#6 - a#5 - f#5 - - - | f#5 - - - . . . .' },
    /* the castle: he had it written for him */
    ts_hall: { bpm: 122, beats: 4, vol: 0.85, wet: 0.42, lead: 'organlead', harm: 1, bass: 'drive', acc: 'organ', drums: 'rock', chords: 'Dm Dm Bb C Gm Dm A A Dm F Gm Bb Eb Bb A Dm',
      mel: 'd5 - - e5 f5 - a5 - | d6 - c6 a5 f5 - d5 - | bb5 - - a5 f5 - bb5 - | c6 - g5 - e5 - c5 - | bb5 - a5 g5 d5 - g5 - | a5 - f5 - d5 - a4 - | c#5 - e5 - a5 - g5 - | e5 - - - c#5 - - - | f5 - a5 - d6 - f6 - | e6 - c6 - a5 - f5 - | g5 - bb5 - d6 - bb5 - | d6 - f6 - bb5 - d6 - | eb6 - d6 bb5 g5 - eb5 - | f5 - bb5 - d6 - - - | c#6 - a5 - e5 - g5 - | d5 - - - . . . .' },
    /* the chapel: nobody is dancing */
    ts_chapel: { bpm: 74, beats: 4, vol: 0.95, wet: 0.72, lead: 'organlead', bass: 'drone', acc: 'organ', drums: null, chords: 'Fm Db Bbm C Fm Ab Db C Db Ab Eb Fm Bbm Fm C C',
      mel: 'ab5 - - - g5 - f5 - | f5 - - - db5 - - - | bb5 - - - ab5 - f5 - | g5 - - - e5 - - - | c6 - - - ab5 - f5 - | eb6 - - - c6 - ab5 - | db6 - c6 - ab5 - f5 - | g5 - e5 - c5 - - - | ab5 - - - db6 - - - | c6 - - - ab5 - eb5 - | bb5 - - - g5 - eb5 - | ab5 - - - f5 - - - | db5 - f5 - bb5 - db6 - | c6 - - - ab5 - f5 - | e5 - g5 - c6 - bb5 - | g5 - - - . . . .' },
    /* the cellars: a tango, badly, with a bottle */
    ts_cellar: { bpm: 104, beats: 4, vol: 0.85, wet: 0.36, lead: 'calliope', bass: 'walk', acc: 'stabs', drums: 'shuffle', chords: 'Am E Am A Dm Am E Am F C Dm Am Bb Am E Am',
      mel: 'e5 - e5 f5 e5 - c5 - | b4 - d5 - g#4 - b4 - | a4 - c5 - e5 - a5 - | g5 - e5 - c#5 - a4 - | f5 - f5 g5 f5 - d5 - | e5 - c5 - a4 - c5 - | b4 - e5 - d5 - g#4 - | a4 - - - . . e5 - | a5 - a5 bb5 a5 - f5 - | g5 - e5 - c5 - e5 - | f5 - a5 - d6 - a5 - | c6 - a5 - e5 - - - | d6 - bb5 - f5 - d5 - | e5 - a5 - c6 - a5 - | g#5 - b5 - e5 - d5 - | a4 - - - . . . .' },
    /* the boiler room: mind your eyebrows */
    ts_boiler: { bpm: 148, beats: 4, vol: 0.85, wet: 0.24, lead: 'fm', harm: 1, fmbass: 1, bass: 'pulse16', acc: 'arp16', drums: 'industrial', chords: 'Em F Em F G F Em B Em F G A C B Em B',
      mel: 'e5 . e5 . f5 e5 d5 e5 | f5 - a5 - c6 - a5 - | b5 . b5 . c6 b5 a5 g5 | a5 - f5 - c5 - f5 - | g5 - b5 - d6 - b5 - | c6 - a5 - f5 - a5 - | g5 - f5 - e5 - b4 - | d#5 - f#5 - b5 - - - | e6 . e6 . d6 b5 g5 b5 | c6 . c6 . a5 f5 c5 f5 | b5 - d6 - g6 - d6 - | c#6 - e6 - a5 - - - | g5 - c6 - e6 - c6 - | d#6 - b5 - f#5 - b5 - | e5 - g5 - b5 - e6 - | d#6 - - - . . . .' },
    /* the roof: the wind is getting up */
    ts_roof: { bpm: 142, beats: 4, vol: 0.82, wet: 0.42, lead: 'pulse', bass: 'gallop', acc: 'arp16', drums: 'fast', chords: 'C#m A E B C#m A F#m G# A B C#m E F#m A G# G#',
      mel: 'g#5 - - e5 c#5 - e5 - | a5 - - e5 c#5 - a4 - | b5 - g#5 - e5 - g#5 - | f#5 - - - d#5 - b4 - | c#6 - - g#5 e5 - g#5 - | e6 - - c#6 a5 - c#6 - | f#6 - e6 - c#6 - a5 - | g#5 - c6 - d#6 - - - | e6 - c#6 - a5 - e5 - | f#5 - b5 - d#6 - f#6 - | g#6 - e6 - c#6 - g#5 - | b5 - - g#5 e5 - b4 - | a5 - f#5 - c#6 - a5 - | c#6 - e6 - a6 - e6 - | d#6 - c6 - g#5 - d#5 - | g#5 - - - . . . .' }
  };
  /* the second time round is the quiet one: two long notes to a bar, an octave down, and the band behind it */
  function low(b) { var t = b.trim().split(/\s+/), h = t.length / 2, o = t.map(function () { return '-'; }), l = null, i; for (i = 0; i < t.length; i++) { if (t[i] !== '-') l = t[i]; if (i === 0 || i === h) o[i] = !l || l === '.' ? '.' : l.replace(/\d/, function (d) { return +d - 1; }); } if (o[0] === '.') for (i = 1; i < h; i++) o[i] = '.'; if (o[h] === '.') for (i = h + 1; i < t.length; i++) o[i] = '.'; return o.join(' '); }
  for (var k in L) { var q = L[k]; q.mel += ' | ' + q.mel.split('|').map(low).join(' | '); q.chords += ' ' + q.chords; G0[k] = q; }
})();
