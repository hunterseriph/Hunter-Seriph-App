/* ---------- sploders/data.js: what everything is ----------
   Who you can be, weapons and their combos, clothes, charms, what gear can have on it, the three trees, gadgets, drinks, the bits that come off
   things, who is behind which counter. Nothing here does anything by itself: see gear.js, skills.js, run.js. ---------- */
(function () {
  var S = window.SPL;
  /* ================= who you can be. It is only a face: they all hit as hard as each other ================= */
  S.WHO = ['beeb', 'greebo', 'tb', 'amy', 'saba', 'joff', 'harold', 'kaya', 'elden', 'ali', 'potbelly', 'pulsar', 'bonjo', 't', 'jessiah', 'natty', 'judge', 'fate', 'bates', 'blumhead', 'knight', 'spooge', 'worker'];
  S.WHOL = { beeb: 'It is his tavern and his tap.', greebo: 'Came for the pies. Stayed for the pies.', tb: 'Oh no.', amy: 'Hot, hotter, sorry.', saba: 'Has never been hit. Will tell you.', joff: 'Pineapple is a weapon.', harold: 'Mostly tea. Some of it is tea.', kaya: 'Six espressos in.', elden: 'Smells of toast.', ali: 'Vampires hate him.', potbelly: 'Insert coin.', pulsar: 'Is hearing a beat right now.', bonjo: 'Got the door. And the other door.', t: 'Calls everybody darling. Means it.', jessiah: 'Will feed what he kills.', natty: 'Names all his swords.', judge: 'Has already decided.', fate: 'Dealt this hand weeks ago.', bates: 'One is ready.', blumhead: 'You were not going to ask, but he is free on Tuesdays.', knight: 'Neigh-Neigh is waiting outside.', spooge: 'Ten feet, please.', worker: 'Clocking on, honey.', cumhead: 'The Mayor himself.' };

  /* ================= how good a thing is ================= */
  S.RAR = [{ n: 'Crusty', c: '#b9ada0', k: 1, af: 0 }, { n: 'Greasy', c: '#7fc46a', k: 1.12, af: 1 }, { n: 'Thick', c: '#5aa2f0', k: 1.26, af: 2 }, { n: 'Throbbing', c: '#b56af0', k: 1.43, af: 3 }, { n: 'Blessed', c: '#f0b030', k: 1.64, af: 4 }, { n: 'Legendary', c: '#ff4a3a', k: 1.9, af: 4 }];

  /* ================= weapons: f how it is brought level with the rest, sp how it feels ================= */
  S.WPN = {
    fists: { f: 2.52, sp: 'Quick', s: 'You came with these' }, gauntlets: { f: 0.73, sp: 'Quick', n: 'Gauntlets' }, knife: { f: 0.84, sp: 'Quick', n: 'Knife' }, dualblades: { f: 1.10, sp: 'Quick', n: 'Dual Blades' }, cleaver: { f: 0.685, sp: 'Quick', n: 'Cleavers' },
    bat: { f: 1, sp: 'Steady', n: 'Bat' }, sausage: { f: 0.92, sp: 'Steady', n: 'Sausage' }, pitblade: { f: 0.75, sp: 'Steady', n: 'Pit Blade' }, katana: { f: 1.02, sp: 'Steady', n: 'Katana' }, moonblade: { f: 0.66, sp: 'Steady', n: 'Moon Blade' },
    halberd: { f: 1.1, sp: 'Long', n: 'Halberd' }, trident: { f: 0.86, sp: 'Long', n: 'Trident' }, candlestick: { f: 0.83, sp: 'Long', n: 'Candlestick' },
    greatsword: { f: 1.05, sp: 'Heavy', n: 'Greatsword' }, heirblade: { f: 0.7, sp: 'Heavy', n: 'Heirblade' }, voidedge: { f: 0.63, sp: 'Heavy', n: 'Void Edge' },
    bigclub: { f: 1.04, sp: 'Very heavy', n: 'Big Club' }, salami: { f: 0.73, sp: 'Very heavy', n: 'Salami' }, bonker: { f: 0.83, sp: 'Very heavy', n: 'Bonker' }
  };
  /* which of them turn up from what level */
  S.WAT = [['bat', 1], ['knife', 1], ['sausage', 2], ['gauntlets', 3], ['pitblade', 4], ['bigclub', 5], ['dualblades', 6], ['halberd', 8], ['greatsword', 9], ['katana', 11], ['cleaver', 14], ['trident', 16], ['candlestick', 19], ['salami', 21], ['moonblade', 24], ['bonker', 27], ['heirblade', 30], ['voidedge', 36]];
  /* combos: no timing in any of them. L a light one, H a heavy one, one after another while you keep going.
     [what you press, its name, what it does, how much harder, from which mastery] what it does: quake, launch, spin, bolt, burst, flurry, bleed, pull, crush */
  S.COMBO = {
    fists: [['LLLH', 'Last Orders', 'launch', 1.7, 1], ['HLH', 'Two Slaps and a Kiss', 'quake', 1.8, 3], ['LLLLLH', 'Closing Time', 'flurry', 2.2, 6]],
    gauntlets: [['LLLH', 'Knuckle Sandwich', 'launch', 1.7, 1], ['LHL', 'With Extra Pickle', 'flurry', 1.8, 3], ['HLLH', 'Pull the Pin', 'burst', 2.2, 6]],
    knife: [['LLH', 'Chop Chop', 'bleed', 1.6, 1], ['LHL', 'In and Out', 'flurry', 1.7, 3], ['LLLLH', 'Thousand Islands', 'spin', 2.1, 6]],
    dualblades: [['LLLH', 'Scissor Me', 'spin', 1.6, 1], ['HLL', 'Mince', 'bleed', 1.8, 3], ['LLLLLH', 'Both Ends', 'flurry', 2.2, 6]],
    cleaver: [['LLLH', 'Butcher\'s Dozen', 'bleed', 1.6, 1], ['HLL', 'Off the Bone', 'crush', 1.8, 3], ['LLHLH', 'Full Carvery', 'spin', 2.2, 6]],
    bat: [['LLH', 'Home Run', 'launch', 1.7, 1], ['HLH', 'Bases Loaded', 'quake', 1.9, 3], ['LLLHH', 'Out of the Park', 'bolt', 2.3, 6]],
    sausage: [['LLH', 'Full English', 'quake', 1.7, 1], ['HLL', 'Bangers and Smash', 'spin', 1.8, 3], ['LLHLH', 'Hide the Sausage', 'burst', 2.3, 6]],
    pitblade: [['LLH', 'House Rules', 'crush', 1.6, 1], ['LHL', 'Under the Ribs', 'bleed', 1.8, 3], ['LLHLH', 'Champion of the Pit', 'bolt', 2.3, 6]],
    katana: [['LLH', 'Trim the Hedge', 'bolt', 1.6, 1], ['LHL', 'One Clean Cut', 'bleed', 1.8, 3], ['LLLLH', 'Petals Everywhere', 'flurry', 2.3, 6]],
    moonblade: [['LLH', 'First Quarter', 'bolt', 1.6, 1], ['LHL', 'Last Quarter', 'spin', 1.8, 3], ['LLLLH', 'Full Moon', 'burst', 2.4, 6]],
    halberd: [['LLH', 'Turn the Spit', 'spin', 1.6, 1], ['HLH', 'Drawbridge', 'quake', 1.8, 3], ['LLLHH', 'Weathervane', 'pull', 2.3, 6]],
    trident: [['LLH', 'Three Holes', 'bleed', 1.6, 1], ['HLH', 'High Water', 'quake', 1.8, 3], ['LLLHH', 'Spear Fishing', 'pull', 2.3, 6]],
    candlestick: [['LLH', 'Light the Way', 'burst', 1.6, 1], ['HLH', 'Snuff It', 'crush', 1.8, 3], ['LLLHH', 'Burn at Both Ends', 'spin', 2.3, 6]],
    greatsword: [['LLH', 'The Long Good Night', 'quake', 1.6, 1], ['HLH', 'Felling Season', 'crush', 1.9, 3], ['LLLH', 'Say It With Steel', 'bolt', 2.3, 6]],
    heirblade: [['LLH', 'Inheritance', 'quake', 1.6, 1], ['HLH', 'Read the Will', 'crush', 1.9, 3], ['LLLH', 'Spare Heir', 'burst', 2.3, 6]],
    voidedge: [['LLH', 'Nothing to See', 'pull', 1.6, 1], ['HLH', 'Event Horizon', 'quake', 1.9, 3], ['LLLH', 'The Edge of Everything', 'burst', 2.5, 6]],
    bigclub: [['LH', 'Whack', 'quake', 1.5, 1], ['HLH', 'Whack Again', 'crush', 1.8, 3], ['LLHH', 'Stop, It Is Dead', 'burst', 2.3, 6]],
    salami: [['LH', 'Slap and Tickle', 'quake', 1.5, 1], ['HLH', 'Cured', 'crush', 1.8, 3], ['LLHH', 'The Whole Deli', 'spin', 2.3, 6]],
    bonker: [['LH', 'Bonk', 'quake', 1.5, 1], ['HLH', 'Double Bonk', 'launch', 1.8, 3], ['LLHH', 'Go to Horny Jail', 'crush', 2.4, 6]]
  };
  S.CBW = { quake: 'shakes the floor', launch: 'sends them up', spin: 'hits all round', bolt: 'throws the edge', burst: 'goes off', flurry: 'keeps hitting', bleed: 'opens them up', pull: 'drags them in', crush: 'breaks parts' };

  /* ================= what you wear, and what hangs off you ================= */
  S.SLOT = { w: 'Weapon', h: 'Hat', b: 'Top', f: 'Boots', c: 'Charm' };
  S.CLO = {
    h: [['Bar Towel', 1], ['Bucket', 1], ['Colander', 3], ['Hard Hat', 6], ['Sunday Hat', 9], ['Viking Helmet', 12], ['Traffic Cone', 15], ['Diving Helmet', 19], ['Knight\'s Bucket', 24], ['Bishop\'s Hat', 30], ['Thorny Crown', 36], ['Skull Cap', 44]],
    b: [['Stained Vest', 1], ['Bin Bag', 1], ['Leather Apron', 3], ['Bouncer\'s Coat', 6], ['Chain Cardigan', 9], ['Barrel and Braces', 12], ['Padded Gimp Suit', 15], ['Rubber Waders', 19], ['Plate Corset', 24], ['Velvet Robe', 30], ['Dragon Kimono', 36], ['Ribcage', 44]],
    f: [['Odd Socks', 1], ['Flip Flops', 1], ['Wellies', 3], ['Steel Toecaps', 6], ['Clogs', 9], ['Cowboy Boots', 12], ['Platform Boots', 15], ['Fishing Waders', 19], ['Iron Shoes', 24], ['Thigh Highs', 30], ['Dancing Shoes', 36], ['Hooves', 44]],
    c: [['Lucky Bottle Cap', 1], ['Rabbit\'s Foot', 1], ['Gold Tooth', 4], ['Pierced Coin', 7], ['Glass Eye', 10], ['Snake Ring', 14], ['Locket', 18], ['Saint\'s Knuckle', 23], ['Cursed Dice', 28], ['Moon Pendant', 34], ['Black Pearl', 42]]
  };

  /* ================= what can be on it: [words, least, most, where, how it reads] ================= */
  S.AFF = {
    dmg: ['harder hits', 4, 12, 'wc', '+%'], crit: ['chance to hit twice as hard', 2, 6, 'wc', '+%'], critx: ['harder when it does', 10, 30, 'wc', '+%'], as: ['quicker swings', 3, 9, 'wf', '+%'], heavy: ['harder heavy attacks', 6, 18, 'w', '+%'], light: ['harder light attacks', 5, 14, 'w', '+%'], cmb: ['harder combo finishers', 8, 24, 'wc', '+%'],
    leech: ['of what you deal comes back as health', 1, 4, 'wc', '%'], boss: ['harder on the big ones', 5, 16, 'wc', '+%'], part: ['quicker at breaking parts', 8, 24, 'w', '+%'],
    hp: ['health', 4, 12, 'hbfc', '+%'], take: ['less hurt by everything', 2, 6, 'hb', '%'], dodge: ['chance to be missed', 1, 4, 'fc', '+%'], run: ['quicker feet', 2, 7, 'f', '+%'], stam: ['stamina', 5, 16, 'bf', '+%'], heal: ['better healing', 6, 20, 'hbc', '+%'], thorn: ['of a hit goes back at them', 10, 30, 'b', '%'],
    luck: ['better finds', 3, 12, 'hc', '+%'], loads: ['loads', 6, 24, 'hfc', '+%'], xp: ['experience', 3, 9, 'hc', '+%'], cdr: ['shorter waits for your moves', 3, 9, 'hbc', '%'], skd: ['harder moves', 5, 16, 'hbc', '+%'], gad: ['harder gadgets', 6, 20, 'hfc', '+%'], pet: ['stronger Homunculus', 6, 20, 'hc', '+%'], eld: ['harder fire, frost and the rest', 6, 18, 'hc', '+%']
  };
  /* what a weapon can be soaked in */
  S.EL = { fire: ['Fire', '#ff8a30', 'sets them alight'], frost: ['Frost', '#8ad8ff', 'slows them down'], volt: ['Shock', '#c0a0ff', 'jumps to the next one'], rot: ['Rot', '#8ad040', 'eats at them'], cream: ['Cream', '#f3e7cc', 'sticks them to the floor'], blood: ['Blood', '#ff3040', 'feeds you'] };

  /* ================= bits and pieces ================= */
  S.MAT = {
    scrap: ['Scrap', '#a89a8c', 0], twig: ['Ironwood', '#9a6a3a', 0, 'for'], cap: ['Stiff Cap', '#d0806a', 0, 'for'], hide: ['Scabby Hide', '#8a6a50', 0, 'for'], lard: ['Cold Lard', '#efe6cc', 0, 'sew'], pipe: ['Copper Pipe', '#c8743a', 0, 'sew'], tail: ['Rat Tail', '#d09a9a', 0, 'sew'], steel: ['Black Steel', '#5a5a6a', 0, 'cas'], silk: ['Grave Silk', '#c8c0d8', 0, 'cas'], ash: ['Imp Ash', '#8a4040', 0, 'cas'], spark: ['Bottled Lightning', '#ffe36a', 1], egg: ['Unhatched Egg', '#a8f08a', 1]
  };
  /* the big ones: p what breaks off [what it is, which bones, what it leaves], rare, w and a what Big Wad makes of them */
  S.BOSS = {
    stag: { a: 'for', p: [['Antlers', /ant|horn|head|hd/i, 'Stag Antler'], ['Stitches', /chest|spine|tors|bod|belly/i, "Hunter's Stitching"]], r: 'Stag Heart', w: ['The Ninth Hunter', 'halberd', 'hunter'], g: ['Stitched Coat', 'b', 'patch'] },
    wasp: { a: 'for', p: [['Stinger', /tail|ab\d|sting|belly/i, 'Royal Stinger'], ['Wings', /wing|chest|spine/i, "Queen's Wing"]], r: 'Royal Jelly', w: ['Her Daughters', 'dualblades', 'bees'], g: ['Jar of Royal Jelly', 'c', 'jelly'] },
    beast: { a: 'for', p: [['Jaw', /head|jaw|hd|neck/i, 'Beast Tooth'], ['Claws', /hand|arm|fore|claw|leg/i, 'Beast Claw']], r: 'Empty Stomach', w: ['Seconds', 'gauntlets', 'seconds'], g: ['Hungry Hat', 'h', 'hungry'] },
    bride: { a: 'for', p: [['Veil', /head|veil|hd|neck/i, 'Torn Veil'], ['Shovel Arm', /hand|arm|chest|spine/i, 'Grave Dirt']], r: 'Her Ring', w: ['Till Death', 'greatsword', 'vow'], g: ['Her Ring', 'c', 'vow2'] },
    rot: { a: 'for', p: [['Bloom', /head|bloom|hd|neck/i, 'Rot Bloom'], ['Roots', /leg|root|arm|tent|hip|spine/i, 'Weeping Root']], r: "Mother's Heart", w: ['Mother Nature', 'bigclub', 'spores'], g: ['Barkskin', 'b', 'bark'] },
    brothers: { a: 'sew', p: [['Snout', /head|hd|snout|neck/i, "Piggy's Nose Ring"], ['Belt', /belly|hip|pel|spine|chest|tors/i, 'Big Buckle']], r: "Cowboy's Last Bullet", w: ['The Last Round', 'bat', 'round'], g: ['Ten Gallon Hat', 'h', 'yeehaw'] },
    ratking: { a: 'sew', p: [['Crown', /head|hd|crown|neck/i, 'Crown Shard'], ['Tails', /tail|leg|hip/i, 'Plaited Tail']], r: "King's Whisker", w: ['Cheese Knife', 'cleaver', 'vermin'], g: ['Crown of Rats', 'h', 'squeak'] },
    kraken: { a: 'sew', p: [['Arms', /arm|tent|t\d|hip|chest/i, 'Kraken Arm'], ['Beak', /head|beak|hd|body|eye|mant/i, 'Beak']], r: 'Cream Pearl', w: ['The Wet Fork', 'trident', 'wet'], g: ['Squelchers', 'f', 'squelch'] },
    mama: { a: 'sew', p: [['Bib', /chest|neck|head|tors/i, 'Crusty Bib'], ['Nappy', /hip|pel|spine|shin|leg/i, 'Safety Pin']], r: "Mama's Rattle", w: ['The Rattle', 'bonker', 'rattle'], g: ['Fresh Nappy', 'b', 'fresh'] },
    titan: { a: 'sew', p: [['Skull', /head|hd|neck|brain/i, 'Cracked Skull'], ['Shell', /chest|spine|tors|arm/i, 'Titan Shell']], r: 'Last Brain Cell', w: ['Headache', 'bigclub', 'ache'], g: ['Melted Helm', 'h', 'goo'] },
    fatberg: { a: 'sew', p: [['Crust', /chest|spine|tors|belly|bod/i, 'Berg Crust'], ['Face', /head|hd|face|neck/i, 'Wet Wipe']], r: 'Pure Lard', w: ['The Grease Trap', 'salami', 'grease'], g: ['Lard Waders', 'f', 'lard'] },
    execu: { a: 'cas', p: [['Hood', /head|hd|neck/i, 'Black Hood'], ['Axe Arm', /hand|arm|chest|spine/i, 'Axe Edge']], r: 'Neck Bone', w: ['Never Missed', 'halberd', 'neck'], g: ['The Hood', 'h', 'hood'] },
    hotload: { a: 'cas', p: [['Crust', /chest|spine|hip|bod|head|hd/i, 'Hot Crust'], ['Drips', /arm|leg|hand|foot|fore/i, 'Still Dripping']], r: 'Molten Core', w: ['Do Not Swallow', 'katana', 'molten'], g: ['Pilot Light', 'c', 'pilot'] },
    legion: { a: 'cas', p: [['Horns', /head|hd|horn|neck/i, 'One Horn of Many'], ['Tails', /tail|shin|hip|spine/i, 'One Tail of Many']], r: 'The First Name', w: ['We', 'dualblades', 'many'], g: ['All Their Names', 'c', 'names'] },
    sperm: { a: 'cas', p: [['Visor', /head|hd|neck|eye/i, 'Red Visor'], ['Tail', /tail|shin|hip|spine/i, 'Servo Tail']], r: 'Heir Chip', w: ['Termination', 'voidedge', 'target'], g: ['Red Visor', 'h', 'visor'] },
    knights: { a: 'cas', p: [['Helms', /head|hd|neck/i, 'Black Visor'], ['Shields', /arm|hand|shield|chest|spine/i, 'Broken Shield']], r: 'The Darker Oath', w: ['The Darker Oath', 'heirblade', 'oath'], g: ["Three Men's Armour", 'b', 'three'] },
    boner: { a: 'cas', p: [['Skull', /head|hd|skull|neck/i, 'Big Tooth'], ['Ribs', /chest|spine|rib|tors/i, 'Big Rib']], r: 'The Funny Bone', w: ['The Funny Bone', 'bigclub', 'funny'], g: ['Bone Idle', 'f', 'idle'] },
    landlord: { a: 'cas', p: [['Ledger', /hand|arm/i, 'Eviction Notice'], ['Waistcoat', /chest|spine|tors|belly/i, 'Brass Button']], r: 'The Deposit', w: ['Late Fees', 'candlestick', 'fees'], g: ['The Deposit', 'c', 'deposit'] }
  };
  Object.keys(S.BOSS).forEach(function (b) { var B = S.BOSS[b]; B.p.forEach(function (p, i) { S.MAT[b + i] = [p[2], i ? '#c8b090' : '#e0c8a0', 2, b]; }); S.MAT[b + 'r'] = [B.r, '#ff8a6a', 3, b]; });
  /* what the named ones do that nothing else does */
  S.UNI = {
    hunter: 'One hit in five nails them to the floor', patch: 'Once in a mission you get stitched back up at half health', bees: 'One hit in six lets a wasp out. It is on your side', jelly: 'A Cum Cracker fills you right up', seconds: 'Every third hit lands twice', hungry: 'Whatever you kill feeds you a little', vow: 'The less health you have the harder it hits, up to half as hard again', vow2: 'You cannot be killed by one blow while you have more than a tenth left', spores: 'Heavy attacks leave a cloud that eats at them', bark: 'A tenth less of everything, and nothing knocks you over',
    round: 'Combo finishers go off like a dropped keg', yeehaw: 'Gadgets come back twice as quick', vermin: 'Two rats fight for you', squeak: 'Small things run away from you', wet: 'Every hit drags them a step closer', squelch: 'Rolling leaves something slippery', rattle: 'One heavy attack in three stuns everything near', fresh: 'Poison, fire and goo do nothing to you', ache: 'Hits to the head count double', goo: 'When you are hit, they get covered', grease: 'One hit in eight lays down lard. They fall over in it', lard: 'You slide further and faster when you roll',
    neck: 'Anything small under a fifth of its health just dies', hood: 'You hit twice as hard from behind', molten: 'Everything you hit burns, and burning things go off when they die', pilot: 'Your moves set them alight', many: 'One hit in four is hit again by nobody you can see', names: 'Every kill makes you hit 2% harder until the job is done, up to half again', target: 'Keep hitting the same one: 4% harder every time, up to 60%', visor: 'You see every tough one and every chest on the map', oath: 'Blocking gives half of it back', three: 'The third hit in a row does nothing to you', funny: 'They laugh. One in six stops what it was doing', idle: 'Stand still for a moment and you mend', fees: 'Everything you kill pays double loads', deposit: 'Loads make you hit harder: 1% for every 500 on you, up to 30%'
  };

  /* ================= the three trees: [id, name, what it does (# is how much for what you have put in), ranks, what it adds to, how much each, column, tier] act: a move ================= */
  S.TREE = {
    bruiser: { n: 'Bruiser', c: '#d8323a', s: 'Big arms, thick skin, bad manners.', t: [0, 6, 14, 24, 36, 50], N: [
      ['arms', 'Big Arms', '#% harder hits', 10, 'dmg', 2, 0, 0], ['skin', 'Thick Skin', '#% more health', 10, 'hp', 3, 1, 0], ['pound', 'Ground Pounder', 'Jump up. Come down. Everybody regrets it.', 5, 'act', 0, 2, 0],
      ['heavyh', 'Heavy Hands', '#% harder heavy attacks', 8, 'heavy', 4, 0, 1], ['gut', 'Iron Gut', '#% less hurt by everything', 8, 'take', 1, 1, 1], ['belly', 'Belly Bounce', 'Charge belly first through whatever is there.', 5, 'act', 0, 2, 1], ['stams', 'Pub Stamina', '#% more stamina', 6, 'stam', 4, 3, 1],
      ['follow', 'Follow Through', '#% harder combo finishers', 6, 'cmb', 6, 0, 2], ['block', "Bouncer's Block", 'Blocking sends #% of it back', 5, 'refl', 20, 1, 2], ['burp', 'Battle Burp', 'Stuns everything in front of you, and for eight seconds you feel a third less of it.', 5, 'act', 0, 2, 2], ['knuck', 'Bloody Knuckles', '#% more chance to hit twice as hard', 6, 'crit', 1, 3, 2],
      ['wreck', 'Wrecking Ball', '#% harder on the big ones, and parts break sooner', 6, 'boss', 4, 0, 3], ['second', 'Second Helping', 'A kill gives back #% of your health', 5, 'feast', 0.8, 1, 3], ['angry', 'Angry Drunk', 'Up to #% harder the more hurt you are', 5, 'rage', 8, 3, 3],
      ['unit', 'Absolute Unit', 'Twelve seconds of being enormous. Harder, tougher, and nothing moves you.', 5, 'act', 0, 2, 4], ['laststand', 'Last Man Standing', 'Once in a mission you get back up by yourself', 1, 'lives', 1, 1, 4],
      ['nails', 'Hard as Nails', '#% harder hits and the same again in health', 5, 'nails', 3, 1, 5] ] },
    slinger: { n: 'Slinger', c: '#e99a2c', s: 'If you can throw it, it counts.', t: [0, 6, 14, 24, 36, 50], N: [
      ['arm', 'Good Arm', '#% harder moves and gadgets', 10, 'skga', 3, 0, 0], ['feet', 'Quick Feet', '#% quicker on your feet', 8, 'run', 1.2, 1, 0], ['fan', 'Sausage Fan', 'A handful of sausages, all at once, at everybody.', 5, 'act', 0, 2, 0],
      ['pockets', 'Deep Pockets', 'Carry # more of every gadget', 3, 'pock', 1, 0, 1], ['short', 'Short Fuse', '#% shorter waits for your moves', 8, 'cdr', 1.5, 1, 1], ['rocket', 'Bottle Rocket', 'Finds somebody. Goes off.', 5, 'act', 0, 2, 1], ['eye', 'Dead Eye', '#% more chance to hit twice as hard', 8, 'crit', 1, 3, 1],
      ['bang', 'Bigger Bangs', 'Everything that goes off is #% wider', 6, 'rad', 5, 0, 2], ['fingers', 'Light Fingers', '#% harder light attacks', 6, 'light', 4, 1, 2], ['sentry', 'Sentry Keg', 'A keg with a cork in it. It shoots the cork. It has a lot of corks.', 5, 'act', 0, 2, 2], ['slip', 'Slippery', '#% chance to be missed', 6, 'dodge', 1, 3, 2],
      ['chain', 'Chain Reaction', 'What you kill goes off, # times in a hundred', 5, 'boomk', 6, 0, 3], ['head', 'Headshot', '#% harder when you hit twice as hard', 6, 'critx', 8, 1, 3], ['magpie', 'Magpie', '#% better finds', 5, 'luck', 4, 3, 3],
      ['meatnado', 'Meatnado', 'Sausages in a tornado. You let go of it and it goes looking for people.', 5, 'act', 0, 2, 4], ['reload', 'Roll With It', 'A roll takes # seconds off every wait', 3, 'rollcd', 0.5, 1, 4],
      ['demo', 'Demolition Expert', '#% harder moves and gadgets, and kegs come back quicker', 5, 'demo', 5, 1, 5] ] },
    cream: { n: 'Cream', c: '#b58cff', s: 'It comes from within.', t: [0, 6, 14, 24, 36, 50], N: [
      ['crop', 'Cream of the Crop', '#% harder moves', 10, 'skd', 3, 0, 0], ['fat', 'Full Fat', '#% more health', 8, 'hp', 2.5, 1, 0], ['bolt', 'Cream Bolt', 'Goes through one of them and on to the next, and the next.', 5, 'act', 0, 2, 0],
      ['breath', 'Deep Breaths', '#% shorter waits for your moves', 8, 'cdr', 1.5, 0, 1], ['kiss', 'Leech Kiss', '#% of what you deal comes back as health', 6, 'leech', 0.5, 1, 1], ['load', 'Healing Load', 'A puddle on the floor. Stand in it. Everybody can stand in it.', 5, 'act', 0, 2, 1], ['friend', 'Best Friend', '#% stronger Homunculus', 8, 'pet', 6, 3, 1],
      ['sticky', 'Sticky', 'Your hits slow them down by #%', 5, 'sticky', 6, 0, 2], ['bedside', 'Bedside Manner', '#% better healing', 6, 'heal', 6, 1, 2], ['puddle', 'Goo Puddle', 'They walk in. They do not walk out.', 5, 'act', 0, 2, 2], ['soak', 'Marinade', '#% harder fire, frost and the rest', 6, 'eld', 6, 3, 2],
      ['static', 'Static', 'When you hit twice as hard it jumps to # more', 4, 'stat', 1, 0, 3], ['over', 'Overflow', 'Healing you do not need turns into a shield, up to #% of your health', 4, 'shield', 8, 1, 3], ['good', 'Good Boy', 'Your Homunculus attacks #% quicker', 5, 'petas', 8, 3, 3],
      ['void', 'Void Load', 'Everything near it goes in. Then it goes off.', 5, 'act', 0, 2, 4], ['reborn', 'Nine Months Later', 'Once in a mission your Homunculus gets you back up', 1, 'lives', 1, 1, 4],
      ['heir', 'Heir Apparent', '#% harder moves and the same again for your Homunculus', 5, 'heir', 5, 1, 5] ] }
  };
  S.TREES = ['bruiser', 'slinger', 'cream'];
  /* the moves themselves: cd how long you wait, c its colour */
  S.ACT = { pound: [12, '#d8323a'], belly: [10, '#e8705a'], burp: [18, '#b8c84a'], unit: [60, '#ff4a3a'], fan: [8, '#e8a070'], rocket: [11, '#ffb040'], sentry: [24, '#c88a4a'], meatnado: [55, '#ff8a5a'], bolt: [7, '#f3e7cc'], load: [20, '#8af0a0'], puddle: [15, '#b0d860'], void: [55, '#9a5cff'] };

  /* ================= Dribbles's bench ================= */
  S.GAD = {
    keg: ['Sploder', 'A keg with the fuse already lit. Brings walls down.', '#c8743a', 3, 12], trap: ['Bear Trap', 'Holds them still. It is how you take a big one alive.', '#8a8a92', 2, 30], stink: ['Stink Bomb', 'They cannot see, they cannot breathe, they cannot believe it.', '#8ad040', 2, 24], glue: ['Glue Pot', 'Slows down anything that walks in it. Anything.', '#f0e0b0', 2, 22], doll: ['Blow-Up Friend', 'They all go for her. Then she pops.', '#f0a0b0', 1, 40], toaster: ['Bath Toaster', 'Throw it. Say sorry.', '#8ac8ff', 2, 26], corks: ['Pocket Sentry', 'Small, angry, full of corks.', '#c88a4a', 1, 36], chilli: ['Dynamite Chilli', 'Sticks to one of them. Count to three.', '#ff4020', 2, 20]
  };
  S.GADS = ['keg', 'trap', 'stink', 'glue', 'doll', 'toaster', 'corks', 'chilli'];

  /* ================= what is on the chalkboard tonight: one of them, good for the next job ================= */
  S.DRINK = { blood: ['Bloodwine', 'You take 3% of what you deal as health.', '#a01828', { leech: 0.03 }], ale: ['Dark Ale', 'A fifth less hurt by everything.', '#4a2a18', { take: -0.2 }], brew: ["Witch's Brew", 'A quarter off every wait.', '#6a3ac0', { cdr: 0.25 }], mead: ['Blackened Mead', 'You hit a fifth harder.', '#d0902a', { dmg: 0.2 }] };

  /* ================= the five who stay in ================= */
  S.SVC = {
    jizzelle: { n: 'Jizzelle', j: 'The bar', c: '#e05a9a', hi: ['What are you drinking, darling?', 'You look like somebody who needs a drink and a warning.', 'Mind that stool. It is spoken for.', 'I have heard something. It will cost you.', 'Back in one piece? We can fix that.'] },
    lab: { n: 'Shithead Laboozie', j: 'Evidence', c: '#d8a02a', hi: ['Evidence room. Sign here. And here. And have a look in this.', 'I do not hand out the jobs. I hand out the consequences.', 'Everything in here was legally confiscated. Mostly legally.', 'Do not lean on the bars. It leans back.', 'Found it. Filed it. Forgot what it was. Want it?'] },
    bigwad: { n: 'Big Wad', j: 'The forge', c: '#ff7a3a', hi: ['What have you broken?', 'Bring me a bit of it. I will make it into something worse.', 'Hot. Do not touch. You touched it.', 'Nice. Could be heavier.', 'My sister says I should smile. I am smiling.'] },
    dribbles: { n: 'Dribbles', j: 'Gadgets', c: '#5ad0e0', hi: ['Cuz! Hold this. Do NOT let go of this.', 'It is meant to make that noise. Is it? Yeah. Yeah it is.', 'I made it smaller. Now it is angrier.', 'Testing yard is out the back. What is left of it.', 'Seven fingers and I have never looked back, cuz!'] },
    spermaid: { n: 'Spermaid', j: 'Sanctum', c: '#8a7aff', hi: ['Hello, sweetie. Let me look at you. Oh dear.', 'In you get. It is warm. It is always warm.', 'You have been growing. I can tell.', 'How is the little one? Is he eating?', 'Sit by the pool, sweetie. Nobody is watching.'] }
  };
  /* what they say as they get fonder of you, and what it brings. Every two hearts */
  S.LOVE = { jizzelle: ['Drinks are half price', 'Three rumours at a time', 'The good shelf under the counter', 'A drink lasts two jobs', 'The stool next to yours is never empty: 10% more loads'], lab: ['Opening things is half price', 'Second page in the lock-up stash', 'He lets you see what is in it first', 'Third page in the stash', 'Nothing he opens is ever Crusty or Greasy'], bigwad: ['A tenth off everything', 'Gear goes up to +8', 'You get more back when he breaks things', 'Gear goes up to +10', 'He can wake a thing up again: new extras for old'], dribbles: ['Gadgets go up to 6', 'Two gadgets on your belt as well as the keg', 'Parts are half price', 'Gadgets go up to 10', 'Kegs come back a third quicker'], spermaid: ['Starting over costs nothing', 'One more Cum Cracker', 'Two eggs in the nest', 'Another Cum Cracker', 'Your Homunculus learns twice as quick'] };

  /* ================= how well known you are in there: [jobs done, what they call you] ================= */
  S.RANK = [[0, 'Stranger'], [1, 'Glass Collector'], [4, 'Barrel Roller'], [9, 'Pint Puller'], [16, 'Regular'], [26, 'Bouncer'], [38, 'Bar Brawler'], [52, 'Keg Captain'], [70, 'Cellar Lord'], [95, 'Tavern Legend'], [126, 'Sploder']];
  S.TIER = [{ n: 'Mild', c: '#9ac46a', lv: 0, xp: 1, lk: 0 }, { n: 'Hot', c: '#f09a30', lv: 22, xp: 1.15, lk: 12, need: 1 }, { n: 'Dynamite', c: '#ff3a2a', lv: 46, xp: 1.3, lk: 26, need: 2 }];
})();
