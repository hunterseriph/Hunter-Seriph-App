/* ---------- sploders/data2.js: what everything is, further out ----------
   The same lists as data.js, carried on: weapons and combos, clothes, bits, seventeen more big ones with what Big Wad makes of them,
   what those do that nothing else does, what Jizzelle has heard, and what their tracks look like. ---------- */
(function () {
  var S = window.SPL;
  /* ================= weapons ================= */
  Object.assign(S.WPN, {
    sign: { f: 1.1, sp: 'Long', n: 'Stop Sign' }, snips: { f: 1.05, sp: 'Heavy', n: 'Snips' }, lolly: { f: 1.04, sp: 'Very heavy', n: 'Giant Lolly' }, legbone: { f: 1.02, sp: 'Steady', n: 'Leg Bone' }, mace: { f: 1.05, sp: 'Heavy', n: 'Ball and Chain' }, cutlass: { f: 1.02, sp: 'Steady', n: 'Cutlass' }, claws: { f: 1.1, sp: 'Quick', n: 'Crab Claws' }, anchor: { f: 1.04, sp: 'Very heavy', n: 'Anchor' },
    icicle: { f: 1.1, sp: 'Long', n: 'Icicle' }, picks: { f: 1.1, sp: 'Quick', n: 'Ice Picks' }, cakeknife: { f: 1.05, sp: 'Heavy', n: 'Cake Knife' }, sceptre: { f: 1.1, sp: 'Long', n: 'Big Sceptre' }, bottle: { f: 1.1, sp: 'Quick', n: 'Broken Bottles' }, stool: { f: 1.04, sp: 'Very heavy', n: 'Bar Stool' }, star: { f: 1.02, sp: 'Steady', n: 'Night Blade' }, safety: { f: 1.05, sp: 'Heavy', n: 'Safety Bar' }, pillow: { f: 1.04, sp: 'Very heavy', n: 'Pillow' }
  });
  S.WAT = S.WAT.concat([['sign', 34], ['snips', 38], ['lolly', 42], ['legbone', 48], ['mace', 51], ['cutlass', 56], ['claws', 59], ['anchor', 62], ['icicle', 66], ['picks', 69], ['cakeknife', 74], ['sceptre', 78], ['bottle', 83], ['stool', 87], ['star', 92]]);
  Object.assign(S.COMBO, {
    sign: [['LLH', 'Mind the Doors', 'spin', 1.6, 1], ['HLH', 'Full Stop', 'crush', 1.8, 3], ['LLLHH', 'Right of Way', 'pull', 2.3, 6]],
    snips: [['LLH', 'Short Back and Sides', 'bleed', 1.6, 1], ['HLH', 'Something for the Weekend', 'crush', 1.9, 3], ['LLLH', 'Hold Still', 'flurry', 2.3, 6]],
    lolly: [['LH', 'Lick It', 'quake', 1.5, 1], ['HLH', 'Suck It', 'pull', 1.8, 3], ['LLHH', 'Crunch It', 'burst', 2.4, 6]],
    legbone: [['LLH', 'Shake a Leg', 'launch', 1.6, 1], ['LHL', 'The Knee Bone', 'crush', 1.8, 3], ['LLLLH', 'Is Connected to the Face Bone', 'flurry', 2.3, 6]],
    mace: [['LLH', 'Round We Go', 'spin', 1.6, 1], ['HLH', 'Chain of Command', 'pull', 1.9, 3], ['LLLH', 'Life Sentence', 'quake', 2.4, 6]],
    cutlass: [['LLH', 'Yo', 'bleed', 1.6, 1], ['LHL', 'Ho', 'spin', 1.8, 3], ['LLLLH', 'Walk the Plank', 'launch', 2.3, 6]],
    claws: [['LLLH', 'Nip', 'bleed', 1.6, 1], ['HLL', 'Tuck', 'pull', 1.8, 3], ['LLLLLH', 'Full Shellfish', 'flurry', 2.3, 6]],
    anchor: [['LH', 'Weigh Anchor', 'quake', 1.5, 1], ['HLH', 'Land Ahoy', 'launch', 1.8, 3], ['LLHH', 'All Hands', 'crush', 2.4, 6]],
    icicle: [['LLH', 'Cold Shoulder', 'bleed', 1.6, 1], ['HLH', 'Brain Freeze', 'quake', 1.8, 3], ['LLLHH', 'Avalanche', 'burst', 2.4, 6]],
    picks: [['LLLH', 'Foothold', 'bleed', 1.6, 1], ['HLL', 'Base Camp', 'launch', 1.8, 3], ['LLLLLH', 'Nearly There', 'flurry', 2.3, 6]],
    cakeknife: [['LLH', 'Cut the Cake', 'bleed', 1.6, 1], ['HLH', 'A Bigger Slice', 'crush', 1.9, 3], ['LLLH', 'Many Happy Returns', 'bolt', 2.4, 6]],
    sceptre: [['LLH', 'By Order', 'quake', 1.6, 1], ['HLH', 'Off With It', 'crush', 1.8, 3], ['LLLHH', 'Long Live Me', 'burst', 2.4, 6]],
    bottle: [['LLLH', 'Glassed', 'bleed', 1.6, 1], ['HLL', 'Outside, Now', 'launch', 1.8, 3], ['LLLLLH', 'Ten Green Bottles', 'flurry', 2.4, 6]],
    stool: [['LH', 'Sit Down', 'quake', 1.5, 1], ['HLH', 'Somebody Is Sitting There', 'launch', 1.8, 3], ['LLHH', 'Bar Fight', 'spin', 2.5, 6]],
    star: [['LLH', 'First Light', 'bolt', 1.6, 1], ['LHL', 'Small Hours', 'spin', 1.8, 3], ['LLLLH', 'What Time Do You Call This', 'burst', 2.5, 6]],
    safety: [['LLH', 'Arms Inside', 'pull', 1.6, 1], ['HLH', 'The Big Drop', 'quake', 1.9, 3], ['LLLH', 'Loop the Loop', 'spin', 2.5, 6]],
    pillow: [['LH', 'Lights Out', 'quake', 1.6, 1], ['HLH', 'Five More Minutes', 'crush', 1.9, 3], ['LLHH', 'Sleep It Off', 'burst', 2.6, 6]]
  });

  /* ================= clothes and charms ================= */
  var C2 = { h: [["Ringmaster's Topper", 50], ['Iron Mask', 56], ['Tricorne', 62], ['Balaclava', 69], ['Paper Crown', 76], ['Hedge Wig', 82], ['Goldfish Bowl', 88], ['Ice Pack', 94]], b: [["Ringmaster's Tails", 50], ['Prison Stripes', 56], ['Coconut Bra', 62], ['Yeti Pelt', 69], ["Butler's Waistcoat", 76], ['Lab Coat', 82], ['Straitjacket', 88], ['Duvet Cover', 94]], f: [['Clown Shoes', 50], ['Leg Irons', 56], ['Two Peg Legs', 62], ['Snow Shoes', 69], ['Velvet Slippers', 76], ['Stilts', 82], ['Lead Boots', 88], ['Bunny Slippers', 94]], c: [['Glass Marble', 49], ['Knucklebone', 55], ["Shark's Tooth", 61], ['Frozen Tear', 68], ['Wax Seal', 75], ["Somebody's Ear", 81], ['Bottled Night', 87], ['Last Orders Bell', 93]] };
  Object.keys(C2).forEach(function (k) { S.CLO[k] = S.CLO[k].concat(C2[k]); });

  /* ================= bits ================= */
  Object.assign(S.MAT, {
    neon: ['Neon Tube', '#ff5a8a', 0, 'cit'], plume: ['Greasy Feather', '#9a9aa8', 0, 'cit'], tyre: ['Bald Tyre', '#6a6a74', 0, 'cit'], sugar: ['Spun Sugar', '#ff9ac8', 0, 'eja'], spring: ['Bent Spring', '#b8bcc4', 0, 'eja'], greasep: ['Greasepaint', '#f05a4a', 0, 'eja'], shackle: ['Rusty Shackle', '#b0744a', 0, 'dun'], marrow: ['Bone Marrow', '#e8d8a8', 0, 'dun'], goop: ['Purple Goo', '#b060e8', 0, 'dun'],
    crabsh: ['Crab Shell', '#f0703a', 0, 'isl'], drift: ['Driftwood', '#b89c78', 0, 'isl'], salt: ['Sea Salt', '#e8f0f4', 0, 'isl'], pelt: ['White Pelt', '#dfe8f4', 0, 'pea'], blackice: ['Black Ice', '#6a90b8', 0, 'pea'], bloodst: ['Bloodstone', '#d02838', 0, 'pea'], velv: ['Purple Velvet', '#8a4ac8', 0, 'blu'], icing: ['Stale Icing', '#f4dce4', 0, 'blu'], bvein: ['Blum Vein', '#d868f0', 0, 'blu'], nowt: ['A Bit of Nothing', '#6a5ab8', 0, 'voi'], sdust: ['Stardust', '#d8d0ff', 0, 'voi'], bfog: ['Bottled Fog', '#a8d0d0', 0, 'voi']
  });
  /* which of them a thing of that level is mended with: nothing from a place you cannot get to yet */
  S.areaOf = function (l, s) { var T = [['voi', 89], ['blu', 79], ['pea', 71], ['isl', 63], ['dun', 55], ['eja', 46], ['cit', 36], ['cas', 22], ['sew', 11]], i; for (i = 0; i < T.length; i++) if (l >= T[i][1] && (T[i][1] < 30 || !s || S.areaUp(T[i][0], s))) return T[i][0]; return 'for'; };

  /* ================= the big ones ================= */
  var B2 = {
    sissi: { a: 'cit', p: [['Nails', /hand|arm|chest|spine/i, 'Snapped Nail'], ['Lashes', /head|hd|neck/i, 'False Lash']], r: 'His Good Lipstick', w: ['Hold Still', 'snips', 'pretty'], g: ['Platform Heels', 'f', 'strut'] },
    tbbot: { a: 'cit', p: [['Gearbox', /chest|spine|gear/i, 'Greasy Cog'], ['Legs', /shin|hip|leg/i, 'One Good Leg']], r: 'The Other Left Foot', w: ['A Bigger Him', 'mace', 'stamp'], g: ['Aerial Hat', 'h', 'aerial'] },
    tb: { a: 'cit', p: [['Dressing Gown', /chest|spine|arm|sk/i, 'Scrap of Gown'], ['Crown', /head|hd|neck/i, 'Dent in a Crown']], r: 'The Big Pill', w: ['Repeat Prescription', 'cleaver', 'pills'], g: ['Sick Bucket', 'h', 'sick'] },
    clockmouse: { a: 'eja', p: [['Key', /key|spine|chest/i, 'Bent Key'], ['Wheels', /wh|hip|leg/i, 'Wonky Wheel']], r: 'Mainspring', w: ['Wind-Up', 'bonker', 'wound'], g: ['Squeaky Shoes', 'f', 'spring'] },
    piegolem: { a: 'eja', p: [['Crust', /chest|spine|hip/i, 'Burnt Crust'], ['Fists', /hand|fore|arm/i, 'Pie Fist']], r: 'The Filling', w: ['Rolling Pin', 'bigclub', 'gravy'], g: ['Crusty Pinny', 'b', 'crust'] },
    twins: { a: 'eja', p: [['One Head', /^head$|^jaw$|^neck$/i, 'One Smile'], ['The Other Head', /head2|neck2|chest/i, 'The Other Smile']], r: 'The Punchline', w: ['Both Smiles', 'dualblades', 'turns'], g: ['Red Nose', 'c', 'honk'] },
    coaster: { a: 'eja', p: [['Bumper', /head|jaw|neck/i, 'Bent Bumper'], ['Footings', /hand|foot|fore|shin|leg|arm|hock/i, 'Lump of Footing']], r: 'The Photo', w: ['Keep Your Arms In', 'safety', 'momentum'], g: ['Season Ticket', 'c', 'ride'] },
    sirj: { a: 'dun', p: [['Helmet', /head|hd|neck/i, 'Long Whisker'], ['Claws', /hand|fore|arm/i, 'Shed Claw']], r: 'His Little Bell', w: ["His Master's Sword", 'greatsword', 'pounce'], g: ['Cat Flap', 'b', 'nine'] },
    king: { a: 'dun', p: [['Crown', /head|hd|neck/i, 'Paper Point'], ['Keys', /hip|spine|chest|belly/i, 'Big Key']], r: 'The Key That Fits Everything', w: ['The Turnkey', 'sceptre', 'keys'], g: ['The Royal Dressing Gown', 'b', 'royal'] },
    storm: { a: 'isl', p: [['Beak', /head|hd|neck|jaw/i, 'Storm Beak'], ['Wings', /wg|wing|chest|spine/i, 'Thunder Feather']], r: 'Eye of the Storm', w: ['Scattered Showers', 'trident', 'thunder'], g: ['Weather Vane', 'h', 'gale'] },
    crabs: { a: 'isl', p: [['Good Claw', /taL|pinL/i, 'Bit of Claw'], ['Hull', /chest|spine|hip/i, 'Barnacled Plank']], r: 'His Tiny Eyepatch', w: ['Pinch Me', 'claws', 'pinch'], g: ['Barnacle Boots', 'f', 'barnacle'] },
    queen: { a: 'pea', p: [['Fangs', /head|hd|neck/i, 'Long Tooth'], ['Gown', /sk|hip|cape|spine|chest/i, 'Black Lace']], r: 'One Warm Drop', w: ['The Long Straw', 'halberd', 'thirst'], g: ['Her Other Gloves', 'c', 'bats'] },
    moon: { a: 'pea', p: [['Hands', /hand|fi\d|th/i, 'Fingernail Moon'], ['Face', /hip|jaw|head|body/i, 'Lump of Moon']], r: 'The Dark Side', w: ['High Tide', 'moonblade', 'tide'], g: ['Moon Boots', 'f', 'moonb'] },
    cake: { a: 'blu', p: [['Icing', /spine|chest|head/i, 'Hard Icing'], ['Bottom Layer', /hip|root|leg/i, 'Soggy Bottom']], r: 'The Wish', w: ['The Bigger Half', 'cakeknife', 'slice'], g: ['Party Hat', 'h', 'party'] },
    blumhead: { a: 'blu', p: [['Veins', /head|hd|neck|jaw/i, 'Throbbing Vein'], ['Fists', /hand|fore|chest|spine/i, 'Big Knuckle']], r: 'His Own Invitation', w: ['Me, Me, Me', 'sceptre', 'meme'], g: ['Spare Head', 'h', 'spare'] },
    void: { a: 'voi', p: [['Eye', /hip|jaw|head|eye|ring/i, 'One Eyelash'], ['Feelers', /^t\d|hip/i, 'Cold Feeler']], r: 'What It Saw', w: ['The Long Look', 'voidedge', 'look'], g: ['Third Eye', 'c', 'third'] },
    god: { a: 'voi', p: [['Pillow Arm', /handR|foreR|armR|wpn/i, 'Handful of Feathers'], ['Belly', /spine|hip|chest|sk/i, 'Button off a Nightshirt']], r: 'The Hair of the Dog', w: ['The Cool Side', 'pillow', 'after'], g: ['The Duvet', 'b', 'duvet'] }
  };
  Object.keys(B2).forEach(function (b) { var B = S.BOSS[b] = B2[b]; B.p.forEach(function (p, i) { S.MAT[b + i] = [p[2], i ? '#c8b090' : '#e0c8a0', 2, b]; }); S.MAT[b + 'r'] = [B.r, '#ff8a6a', 3, b]; });
  S.BNAME2 = { sissi: 'The Sissifier', tbbot: 'The Mega TB-Bot', tb: 'TB, the Pill King', clockmouse: 'The Clockwork Mouse', piegolem: 'The Pie Golem', twins: 'The Smiles Twins', coaster: 'The Coaster', sirj: 'Sir Johnathan', king: 'King Blumhead', storm: 'Stormwing', crabs: 'Captain Crabs', queen: 'The Pale Queen', moon: 'The Crimson Moon', cake: 'The Great Cake', blumhead: 'Blumhead', void: 'The Void', god: 'The Hungover God' };
  Object.assign(S.UNI, {
    pretty: 'One hit in seven makes them stop and look at themselves', strut: 'You hit harder the faster you are going, up to a quarter', stamp: 'Heavy attacks shake the floor for everything near you', aerial: 'Your Homunculus attacks half as quick again', pills: 'Every tenth hit is a pill. Something good happens. You do not get to pick', sick: 'When something hits you, you are sick on it',
    wound: 'Leave it two seconds and the next hit lands twice as hard', spring: 'A roll takes a second off every wait', gravy: 'One in ten of what you put down was carrying a Cum Cracker', crust: 'Stand still and you grow a crust: a shield of a fifth of your health', turns: 'A light hit after a heavy one, or a heavy one after a light, is a third harder', honk: 'One hit on you in six goes honk and does nothing', momentum: 'Keep swinging: every swing is 4% harder than the last, up to 60%', ride: 'A bit quicker on your feet, and whatever you run into goes flying',
    pounce: 'Hits from up in the air land twice as hard', nine: 'Once a minute, going down only takes you to one life left', keys: 'Every chest has twice as much in it', royal: 'The first hit on anything is three quarters harder', thunder: 'One hit in seven brings the lightning down', gale: 'When you roll, the wind goes with you and takes them along', pinch: 'A quarter harder on tough ones and on the big ones', barnacle: 'Block, and nothing gets through at all',
    thirst: 'Hit twice as hard and you get 3% of your health back', bats: 'Under a third of your health you are bats for three seconds. Once a minute', tide: 'In and out: ten seconds hitting a third harder, ten seconds hurt a third less', moonb: 'You come down from a jump like a dropped keg', slice: 'Every hit also takes 4% of whatever health it has left. The big ones only lose a crumb', party: 'Everything you put down goes off like a party popper', meme: 'A quarter harder when it is only you. A tenth when it is not', spare: 'One move in four comes straight back',
    look: 'Whatever you have just hit takes a fifth more from you for four seconds', third: 'Half of what is thrown at you misses', after: 'What you hit gets a headache: it does a third less to you', duvet: 'You get back up once more in every mission'
  });
  Object.assign(S.ITEM || (S.ITEM = {}), {});

  /* ================= what they call you ================= */
  S.RANK = S.RANK.concat([[165, 'Double Sploder'], [210, 'Liability'], [255, 'Barred for Life'], [300, 'Unbarred'], [345, 'Part of the Furniture'], [390, 'One of the Taps'], [420, 'Uncle']]);

  /* ================= what Jizzelle has heard ================= */
  S.HEARD2 = {
    citse1: 'The floor of my own club has a cellar, and the cellar is dancing.', citse2: 'The last train came through at 3:33. It had curtains.', citse3: 'Nobody in town has seen a bin since Tuesday.', citse4: 'Laboozie has asked for a night off. He has never asked for a night off.',
    ejase1: 'Somebody counted the plushies at the prize stall twice and got two different numbers.', ejase2: 'Dribbles has been eating blue candyfloss. Mind where you tread.', ejase3: 'Two went into the Tunnel of Love. Three came out.', ejase4: 'They have been clapping in the big top since last night. There is no show on.',
    dunse1: 'A man in here swears there is a floor under the bottom floor.', dunse2: 'The jelly order tripled. I did not order jelly.', dunse3: 'They put somebody in solitary last week and heard two voices.', dunse4: 'He sleeps in a vat, with his crown on, and one eye is not his.',
    islse1: 'A gentleman walked in with nothing on but a sunhat. He was very polite about it.', islse2: 'They have built something out of coconuts and they are all being very quiet round it.', islse3: 'Somebody paid in doubloons and left a wet sock on the bar.', islse4: 'The sea is red tonight. I do not do cocktails that colour.',
    pease1: 'We have had a review. One star. It was written in claw.', pease2: 'Dribbles has shaken something he should not have shaken.', pease3: 'The lake up there shows you who you could have been. They are not happy about it.', pease4: 'The crows have gone indoors. They are never wrong about the moon.',
    bluse1: 'Blumhead gets a look on him when anybody mentions chairs.', bluse2: 'Somebody fell in the tank and came out the size of a thimble.', bluse3: 'I had somebody in with his face on, darling, and it was not him underneath.', bluse4: 'He has bought crisps. Eleven bags. He has asked me what people like.',
    voise1: 'I polish that stool every night. Last night it was warm.', voise2: 'Dribbles wants to keep it. I have told him it is a hole.', voise3: 'Five of them were in here looking for you. They had a list. You were all of it.', voise4: 'This is the last thing I have got, darling. After this I am making them up.'
  };
  /* ================= and what their tracks look like ================= */
  S.SAY2 = {
    sissi: ['A lipstick mark, two feet across, on a lamp post.', 'Hair. All of it somebody else\'s. Swept into a neat little pile.', 'Heel marks, straight through the paving.'], tbbot: ['A footprint with a part number in it.', 'Oil. It has been drinking it.', 'The wall has been drilled through so that it did not have to go round.'], tb: ['Pills. Hundreds. Arranged to look like a face.', 'Somebody has been sick here on purpose.', 'A dressing gown cord, tied to a door handle, tied to another door handle.'],
    clockmouse: ['Wheel marks, and between them a very long tail.', 'A tooth off a cog. Still turning.', 'Cheese. Untouched. It only wants the trap.'], piegolem: ['A hand print in gravy.', 'Crumbs the size of your head.', 'It smells fantastic. That is the worst part.'], twins: ['Two sets of laughing, going the same way.', 'Four knives in one wall, spelling HI.', 'A custard pie. Somebody has signed it twice.'], coaster: ['The ground is ploughed up, dead straight, for half a mile.', 'A bolt. Another bolt. A seat.', 'You can hear screaming, and it is getting quicker.'],
    sirj: ['A scratch down a stone pillar, top to bottom.', 'A dead rat, left where you would be sure to find it. It is a present.', 'Something enormous has been asleep here, in a circle.'], king: ['A door with forty locks on it. All of them on this side.', 'Somebody has written LONG LIVE ME in goo.', 'A paper crown. He must have a box of them.'],
    storm: ['A feather as long as you are. It hums if you touch it.', 'The sand has gone to glass here.', 'It is raining. Only here. Only on you.'], crabs: ['Drag marks, sideways. It is all sideways.', 'A cannonball with a smiley face scratched on it.', 'A postcard. It has got you on it, reading a postcard.'],
    queen: ['Two small holes in a goat. The goat seems happy.', 'A glass, on a tray, in the snow. Licked clean.', 'Footprints that stop in the middle of a field.'], moon: ['A crater with fingers.', 'Every wolf for miles is facing the same way.', 'It is lighter down here than it is up there.'],
    cake: ['Icing on the ceiling.', 'A candle, still lit, stuck in somebody\'s hat.', 'HAPPY BIRTHD. It ran out of wall.'], blumhead: ['A mirror with a hole punched in it. Then another one.', 'He has signed this rock.', 'Purple, and throbbing. You would rather not say what it is on.'],
    void: ['There is a hole here where a hole was.', 'Something has been looked at so hard that it gave up.', 'You have been here before. You have not been here yet.'], god: ['A slipper the size of a boat.', 'Feathers. The stars have been knocked crooked.', 'Somebody has asked you to keep it down. In the sky. In capitals.']
  };
  S.TRC = { rot: '#6aa020', wasp: '#c89020', titan: '#8a3ac0', kraken: '#e8dcb8', fatberg: '#d8c67a', hotload: '#ff7a20', landlord: '#4a3a4a', boner: '#d8c890', sissi: '#ff5aa8', tbbot: '#5a3a1a', tb: '#7ab030', clockmouse: '#c08a20', piegolem: '#6a3a14', coaster: '#d89a30', king: '#8a3ac0', storm: '#7a5ad0', crabs: '#3a6ac0', cake: '#f0b8c8', blumhead: '#8a30c0', void: '#6a30ff', god: '#b0b840' };

  /* ================= the five who stay in have more to say by now ================= */
  var HI = { jizzelle: ['You have sand in places I can hear.', 'Somebody asked after you. I said you were dead. You are welcome.', 'That one is on the house. That one is not. Guess which is which.'], lab: ['I have arrested the lift. Nobody is going anywhere.', 'You are not under arrest. You are just near it.', 'I have lost the keys to the keys.'], bigwad: ['Put it on the bench. Mind the bench.', 'I made a thing. It bit me. Good sign.', 'Hammer is hot. So am I. Nobody asks.'], dribbles: ['It is NOT supposed to be ticking, cuz. That one is. That one is not.', 'I have only got the one eyebrow left and I am not scared to use it.', 'Smell that? That is PROGRESS.'], spermaid: ['You have something in your hair, sweetie. It has something in its hair.', 'They have all been asking when you would be back. In their way.', 'Wipe your feet. All of them.'] };
  Object.keys(HI).forEach(function (k) { if (S.SVC[k]) S.SVC[k].hi = S.SVC[k].hi.concat(HI[k]); });
})();
