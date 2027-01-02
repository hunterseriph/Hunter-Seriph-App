/* ---------- sploders/quests.js: every note on the board ----------
   [name, who pinned it, what it says, what you do, more]
   What you do is a list of jobs one after another: see run.js for what each of them is.
   more: th where exactly, n how many rooms, dark, fog, el (how many tough ones), rich, tiny, big, story (words when it is done) ---------- */
(function () {
  var S = window.SPL;
  S.AREA = {
    for: { n: 'The Forest', lv: [1, 16], th: 'wood', s: 'Mushrooms, wasps and something in the roots', col: '#6f9a5a', tap: 'The First Tap' },
    sew: { n: 'The Cream Sewers', lv: [9, 27], th: 'pipe', s: 'Everything that ever went down the pan', col: '#6fa8a0', tap: 'The Second Tap', need: 'for6' },
    cas: { n: "Cumhead's Castle", lv: [19, 38], th: 'hall', s: 'Nobody has dusted it since he left', col: '#d0303a', tap: 'The Third Tap', need: 'sew6' }
  };
  S.AREAS = [];
  S.KINDS = { st: ['Story', 'quill'], si: ['Side jobs', 'note'], hu: ['Hunts', 'skull'], pa: ['Party jobs', 'party'], se: ['Secrets', 'eye'] };
  var Q = {
    for: {
      st: [
        ["First One's Always Warm", 'beeb', "Somebody had the ten brass taps off my Bottomless Barrel, lad. Beer's been warm ever since. One of them went up the Forest path. Go and see what's living on it.", 'clear:3', { n: 5, el: 0, end: "Boot prints. Big ones. And a drip of best bitter every ten yards." }],
        ['Bad Dogs', 'ali', 'Bone hounds on the Forest road. They had the nuggets, the box and half the delivery lad. Bring back the peace. Keep the nuggets.', 'kill:hound:8', { n: 5, end: "Good boys. Well. Not good. But boys." }],
        ['Light the Way In', 'jizzelle', "Punters keep getting lost on the way to my bar, darling. There are five old lanterns out there. Light them all and I'll remember your usual.", 'lamp:5', { n: 7, dark: 1, end: "You can see the tavern from here now. You can also see what was watching it." }],
        ['Stung', 'joff', 'Wasps. In. My. Pineapples. Three nests, each as big as a car. You have got kegs and I have got no patience.', 'nest:wasp:3', { n: 7, end: "One of the nests had a beer mat in it. Somebody has been drinking up here." }],
        ['The Hermit Saw It', 'lab', "Witness statement needed. Old hermit up the Forest saw who had Beeb's taps away. He won't come down for a sheriff. He might for a pint.", 'walk:hermit', { n: 7, end: '"Roots," he says. "The roots had it off them. She drank it and she got bigger."' }],
        ['No Gate? No Bother', 'dribbles', "Cuz! The hermit says she's past the old wall, and the old wall has not got a gate. Three kegs. Three cracks. Count to three. RUN.", 'blow:wall:3;clear:2', { n: 8, end: "That wall stood four hundred years. It would have liked four hundred and one." }],
        ['Hold the Glade', 'bigwad', "There's a stone in the glade that keeps the worst of them out. Something's been chewing it. Stand there. Don't move. Be rude.", 'hold:stone:4', { n: 6, el: 1, end: "Still standing. So are you. Mostly." }],
        ['The Sexton', 'judge', 'Four bells in the old burial ground. Light, shadow, shadow, light. Ring them, and the one who keeps the graves will come to complain.', 'turn:bell:4;boun:skeleton:The Sexton', { n: 7, th: 'grave', el: 1, end: "He had a list of everybody in the ground. Three of them were not dead yet." }],
        ['What the Hunter Sewed', 'greebo', "The hunter's hut is empty and his sewing kit is out. Whatever he was making got up and left. I left him a pie. It ate the pie. And the door.", 'clear:2;boss:stag', { n: 6, el: 1, end: "Stitched into its side: a beer towel from the tavern." }],
        ['Something in the Roots', 'harold', "The mushrooms have started humming and I do NOT know the tune. Burn the root hearts out, there's a dear, before they get to the chorus.", 'nest:spore:4;get:heart:4', { n: 8, th: 'hollow', el: 1, end: "They were all joined up. All of them go to the same place. Down." }],
        ["She's Feeding", 'spermaid', 'Sweetie, four of our regulars went mushrooming and none of them came back. They are alive. They are just a bit... wrapped. Cut them loose.', 'free:4;last:75', { n: 8, th: 'hollow', el: 2, end: '"It was warm," one of them says. "It was lovely and warm." He will need a lie down.' }],
        ['The Rot Mother', 'beeb', "She's sat on my tap, lad. Been drinking from it a month. Everything up there feeds her, so don't stand still and don't go to sleep.", 'clear:2;boss:rot', { n: 6, th: 'hollow', el: 2, tap: 1, end: "The first tap. It still tastes of bitter and it always will." }]
      ],
      si: [
        ['Stiff Mushrooms', 'harold', "I need eight for the pot. The stiff ones. If it wobbles, leave it. If it bites, leave faster.", 'get:shroom:8', { n: 6, th: 'hollow' }],
        ['Cart in a Ditch', 'beeb', "Brewery cart went over on the top road. Four kegs in the mud. One at a time, lad, and mind your back.", 'haul:keg:4', { n: 6 }],
        ['Good Hard Wood', 'bigwad', "Need six lumps of ironwood for handles. Trouble is it walks about. Knock it over, take the wood.", 'drop:wood:6:loglout', { n: 7 }],
        ['Lost Letters', 'spooge', "My love letters blew away. Six of them. Do not read them. Do not sniff them. Ten feet, please, when you hand them over.", 'get:letter:6', { n: 7, fog: 1 }],
        ['Counting Crows', 'fate', 'Twelve crows saw my hand last night and told the table. The deck does not forgive. Neither do I.', 'kill:crow:12', { n: 7 }],
        ['Sir Reginald Thrust', 'knight', 'There is a robber knight on the road who calls himself Thrust. Neigh-Neigh says he is giving the rest of us a bad name.', 'boun:knight:Sir Reginald Thrust', { n: 7, el: 2 }],
        ['Big Nuts', 'potbelly', "The prize machine needs four giant acorns, kid. The hounds sleep on them. Do not wake the hounds.", 'sneak:nut:4:hound', { n: 7, dark: 1 }],
        ['Garlic at Midnight', 'natty', 'Six of the pale ones walk beneath these boughs. I have whetted nothing for them. Improvise.', 'kill:vampire:6', { n: 7, dark: 1, el: 1 }],
        ['Honeypot', 'amy', "Royal honey takes the edge off a dynamite chilli. Three pots, in the hive, while they're asleep. Tiptoe or run, your choice.", 'sneak:honey:3:wasp', { n: 7 }],
        ['Rude Stumps', 'bonjo', 'Five tree stumps on the road to my boutique are shaped like... well. My mother visits on Sunday. Remove them. Loudly is fine.', 'blow:stump:5', { n: 7 }],
        ['X Marks the Spot', 'pulsar', 'Found this map in a record sleeve. Four crosses on it. Could be treasure. Could be where the cat is. Just vibes, friend.', 'dig:4', { n: 7, fog: 1 }],
        ['Coffee Cart Under Siege', 'kaya', "We opened a cart in the woods because Elden said it would be romantic. It is surrounded. Please come. Bring oat milk.", 'hold:cart:5', { n: 6, el: 1 }]
      ],
      hu: [
        ['Antlers', 'bigwad', "Stitched Stag. Want the antlers for a blade and the hide for a coat. Break the antlers off first. It hits softer without them.", 'hunt:stag', {}],
        ["The Queen's Sting", 'joff', 'The Wasp Queen has moved into the tall trees and she is still cross about the pineapples. So am I.', 'hunt:wasp', {}],
        ['Starving', 'greebo', "It ate my picnic. It ate the blanket. It ate the basket. It looked at ME. Please hurry.", 'hunt:beast', {}],
        ['Till Death', 'bates', 'One was introduced to a lady by the graves. One is now, it seems, engaged. One would very much like not to be.', 'hunt:bride', { th: 'grave' }],
        ["Mother's Ruin", 'spermaid', 'She has grown back, sweetie. They always do if you leave a bit in. Dig the whole thing out this time.', 'hunt:rot', { th: 'hollow', lv: 14 }],
        ['The Old Stag', 'knight', 'There is an older one. Bigger. It has the stitches of nine hunters in it, and none of the hunters came home.', 'hunt:stag', { lv: 20, big: 1, name: 'The Old Stag' }],
        ['Hungrier', 'amy', "Somebody fed the beast a bowl of dynamite. It wasn't me. All right, it was me. It is on fire and it is still hungry.", 'hunt:beast', { lv: 23, big: 1, name: 'The Hungrier Beast' }],
        ['Queen and Country', 'lab', 'Two warrants, one wood. The Queen AND the Stag, same night. Badge says I should come with you. Sofa says otherwise.', 'hunt:wasp;hunt:stag', { lv: 27 }]
      ],
      pa: [
        ['Two to Tango', 'jizzelle', "There's a moon gate in the trees that only opens when two stones are stood on at once. Take a friend, darling. Or something that will stand still.", 'both:3;clear:1', { n: 8 }],
        ['Carry On Kegging', 'beeb', "Big order for the Forest Fair. Eight kegs, one cart, and the whole wood wants a drink. Many hands, lad.", 'haul:keg:8', { n: 7, el: 2 }],
        ['Hot Keg', 'dribbles', "Long fuse. Big wall. Cannot put it down or it goes off. Pass it on, cuz! PASS IT ON!", 'fuse:3', { n: 8 }],
        ['Four Corners', 'judge', 'Four stones in four corners of the wood, and all of them under attack. Be in more than one place. Shadow helps.', 'hold:stone:3;hold:stone:3', { n: 8, el: 2, lv: 12 }],
        ['The Beer Run', 'bigwad', "The cart goes from one end of the wood to the other. It stops if you leave it. Don't leave it.", 'push:cart', { n: 9, el: 2, lv: 15 }],
        ['Two Brides', 'bates', 'One is now engaged to two of them. This is, one is told, considered greedy.', 'both:1;boss:bride;boss:wasp', { n: 7, lv: 19, th: 'grave', el: 2 }]
      ],
      se: [
        ['The Wishing Well', 'jizzelle', 'They say there is a well in the wood that fills up with loads when nobody is looking. They also say it bites.', 'dig:3;chase:5', { n: 6, lv: 8, rich: 1 }],
        ['Picnic in the Dark', 'greebo', 'I found where the pie clowns have their picnic. It is at night. There are a lot of them. There are also a lot of pies.', 'get:pie:10', { n: 7, lv: 13, dark: 1, foes: ['clown', 'balloon', 'acro'] }],
        ['The Tiny Wood', 'dribbles', "Cuz, do not drink the blue stuff. Or do! Everything in there is the size of your shoe and it is FURIOUS.", 'clear:5', { n: 8, lv: 17, tiny: 1 }],
        ['Under the Red Moon', 'fate', 'One night in a hundred the moon comes up red and everything in the wood gets its name back. Turn the card.', 'last:120;boss:beast', { n: 6, lv: 25, red: 1, el: 9 }]
      ]
    },
    sew: {
      st: [
        ['Down the Pan', 'beeb', "Second tap went down a toilet, lad. I'm not asking whose. Follow the pipe, follow the smell.", 'clear:3', { n: 6, end: "The cream down here is going sour from the bottom up. Something is warm." }],
        ['Turn It Off', 'joff', 'There is cream coming up through my kitchen floor. Three valves. Righty tighty. I have customers stood on chairs.', 'turn:valve:3', { n: 7, end: "The floor is dry. The customers want to know if the chairs were extra." }],
        ['Rats With Hats', 'lab', "There's a cult of rats down there. Robes, candles, the lot. I've nothing against religion. I've plenty against rats.", 'kill:cultrat:10', { n: 7, th: 'rat', end: '"The Crown squeaks," the last one said. Then it did not say anything.' }],
        ['The Blockage', 'greebo', "Something has blocked the big pipe and I want to be very clear that it was like that when I got here. Four lumps. Stand well back.", 'blow:fat:4', { n: 7, end: "It was lard. It was all lard. It went on for a mile and some of it moved." }],
        ['The Lost Plumber', 'bonjo', 'I sent a plumber down on Tuesday. I can still hear him singing through the sink. Bring him up before he starts on the second verse.', 'walk:plumber', { n: 8, end: '"There\'s a tap down there," he says, "brass. Worst bit of fitting I ever saw. It was on an arm."' }],
        ['High Tide', 'dribbles', "Pull the big lever and the whole lot drains, cuz! Through the tunnel you are stood in! You have got about two minutes!", 'turn:lever:1;out:120', { n: 8, end: "The water dropped six feet. There is a door down there with a crown on it." }],
        ['The Larder', 'jessiah', 'The rats have taken five of our own and they are feeding them up. I know what that means. An empty cage is a good meal spoiled.', 'free:5', { n: 8, th: 'rat', el: 1, end: "They were given cheese every hour. One of them asked if he could go back." }],
        ['Brothers in Grime', 'saba', 'Piggy and Cowboy have set up a toll at the big junction. I offered them a hitless run. They offered me a good hiding.', 'clear:2;boss:brothers', { n: 7, el: 1, end: "They were not guarding the junction. They were guarding whatever is under it." }],
        ['Cream Rises', 'spermaid', 'The pump keeps the sour stuff off my Sanctum, sweetie, and something wants it stopped. Keep it beating. It is a good old pump.', 'hold:pump:5', { n: 7, th: 'tank', el: 2, end: "Every time it beat, something down below beat back." }],
        ['The Crown Squeaks', 'lab', "I've a warrant with a crown on it. Cult of the Rat, all of them, and the big one under the hats. Cuffs will not be big enough.", 'kill:cultrat:6;boss:ratking', { n: 7, th: 'rat', el: 2, end: "In the crown, where a jewel should be: a washer. From a tap." }],
        ['Pull the Plug', 'potbelly', "Four valves, one order, one chance, kid. Like the old machines. Get it wrong and it squirts.", 'turn:valve:4:o', { n: 8, th: 'tank', el: 2, end: "The tub is empty. The tub was never supposed to be empty." }],
        ['The Cream Kraken', 'beeb', "Eight arms, lad, and my tap is on one of them. Don't let it pull you a pint.", 'clear:2;boss:kraken', { n: 6, th: 'tank', el: 2, tap: 2, end: "The second tap. Give it a wipe. Give it several." }]
      ],
      si: [
        ['Duck Hunt Down Under', 'pulsar', "Eight rubber ducks went down with a speaker. They squeak in C. I need them back for the chorus.", 'get:duck:8', { n: 7 }],
        ['Rings Down the Sink', 't', "I lost seven rings down the plughole, darling. Never mind what they were on.", 'get:ring:7', { n: 7, dark: 1 }],
        ['Ghoul Shift', 'saba', 'Twelve ghouls. Do it without a scratch and I will shake your hand. Do it with a scratch and I will still shake it, but sadly.', 'kill:ghoul:12', { n: 7 }],
        ['Crusty Socks', 'spooge', 'I flushed some socks. I should not have flushed the socks. Nine socks. Use tongs.', 'get:sock:9', { n: 8 }],
        ['The Toll Troll', 'kaya', "There is a big lad under the bridge charging people a cumpuccino to cross. We are losing forty cups a day.", 'boun:golem:The Toll Troll', { n: 7, el: 1 }],
        ['Jelly Babies', 'judge', 'Ten jellies. Neither light nor shadow. Simply wet. I do not care for it.', 'kill:jelly:10', { n: 7, th: 'tank' }],
        ['Say Cheese', 'elden', "The rats have got a cheese store that would make you weep, and I have got a panini press going cold. Four wheels!", 'haul:cheese:4', { n: 7, th: 'rat', el: 1 }],
        ['Samples', 'dribbles', "I need eight jars of slime for the underglow. Do not lick it, cuz. I licked it. Look at my tongue.", 'drop:jar:8:slime', { n: 7 }],
        ['Pest Control', 'potbelly', "Something is chewing through the arcade's cables from underneath. Five nests. I have got a high score to protect, kid.", 'nest:rat:5', { n: 8, th: 'rat', el: 1 }],
        ['Message in a Bottle', 'jessiah', 'I send food down on a rope. Six bottles came back up the pipe empty. Somebody is writing to me. Find the rest.', 'get:bottle:6', { n: 7, fog: 1 }],
        ['Night Shift', 'ali', 'The late lads in the tunnels want their garlic bread and the tunnel wants the late lads. Stand by the oven till it is done.', 'hold:oven:5', { n: 6, el: 2 }],
        ['Muckies', 'tb', 'I made muckies...', 'blow:muck:6', { n: 7 }]
      ],
      hu: [
        ['Rat Race', 'bigwad', "Cult of the Rat. I want the crown, the tails and as much fur as you can carry. Smash the crown first.", 'hunt:ratking', { th: 'rat' }],
        ['Tentacle Trouble', 'bonjo', 'It put one through my letterbox. I said welcome, welcome. I did not mean it. Bring me back an arm.', 'hunt:kraken', { th: 'tank' }],
        ['One Last Round', 'jizzelle', "Brothers Load owe this bar for eleven pints and a window, darling. Collect.", 'hunt:brothers', {}],
        ['Somebody Needs Changing', 't', "She is enormous, she is furious and she has not been changed since March. Somebody has to, darling, and it won't be me.", 'hunt:mama', {}],
        ['Goo for Brains', 'natty', 'Its mind has melted and run down its back. There is goo where the thoughts were. I want a jar of each.', 'hunt:titan', { th: 'tank' }],
        ['The Fatberg', 'greebo', "You know the lard? The lard we blew up? It has got back together. It has got a FACE.", 'hunt:fatberg', { lv: 24 }],
        ['Full Nappy', 't', "I said somebody had to change her, darling. Nobody did. It has been another month.", 'hunt:mama', { lv: 31, big: 1, name: 'Mama Muckies, Unchanged' }],
        ['Deep Fried', 'ali', 'Kraken and Fatberg in the same tunnel. I am not saying batter. I am just saying I have a very big fryer.', 'hunt:kraken;hunt:fatberg', { lv: 36, th: 'tank' }]
      ],
      pa: [
        ['Two Flushes', 'dribbles', "Two chains, one cistern, both at once! If you have got no mates, sit your Homunculus on one. He loves it.", 'both:4', { n: 8 }],
        ['Bucket Chain', 'jessiah', 'The low tunnels are starving. Eight loaves, one cart. Nobody eats until everybody eats.', 'haul:loaf:8', { n: 7, el: 2 }],
        ['Pipe Bomb', 'bigwad', "It's a keg. In a pipe. Lit. Run.", 'fuse:4', { n: 9, el: 1 }],
        ['Pressure', 'saba', 'Two valves at a time, twice, and no mistakes. It is basically my whole personality.', 'both:2;turn:valve:3;both:1', { n: 9, th: 'tank', lv: 22 }],
        ['The Cream Barge', 'beeb', "Push the barge from the sluice to the cellar, lad. It is worth more than the tavern. Do not tell Jizzelle that.", 'push:barge', { n: 9, el: 3, lv: 26 }],
        ['Double Dip', 'joff', 'The brothers AND the big goo one. In the same night. Put pineapple on that.', 'both:1;boss:brothers;boss:titan', { n: 7, el: 2, lv: 30 }]
      ],
      se: [
        ['The Golden Throne', 'jizzelle', 'There is a toilet down there made of solid gold, darling, and somebody is still sat on it.', 'dig:3;boun:mummy:King Flush', { n: 7, lv: 18, rich: 1 }],
        ['Rat Disco', 'pulsar', 'There is a rave under the rave. The rats have better decks than me. I am not upset. Go and ruin it.', 'last:100;get:record:5', { n: 7, lv: 23, th: 'rat', disco: 1, foes: ['cultrat', 'rat', 'acro'] }],
        ['What Greebo Flushed', 'greebo', 'All right. ALL RIGHT. It was me. It has grown. Please do not tell the others.', 'clear:3;boun:creamblob:The Thing Greebo Flushed', { n: 7, lv: 28, big: 1 }],
        ['The Deep End', 'judge', 'Below the bottom there is another bottom. Neither light nor shadow goes there. I went once. I did not like who I met.', 'clear:4;boss:titan', { n: 8, lv: 34, th: 'tank', dark: 1, el: 9 }]
      ]
    },
    cas: {
      st: [
        ["Drawbridge's Up", 'beeb', "Third tap went to the castle, lad. Cumhead's place. He's out, and somebody else has got their feet under the table. Two levers bring the bridge down.", 'turn:lever:2;clear:2', { n: 7, th: 'roof', end: "There was a light on in every window. He only ever left one on." }],
        ['The New Staff', 'bonjo', 'The butler has gone, the maids have gone, and there are ten fellows in hoods doing the dusting. They are doing it WRONG.', 'kill:cultist:10', { n: 7, end: "They were all wearing his slippers. Every one of them." }],
        ['Portrait Gallery', 'lab', "Crime scene, this. Somebody has drawn on every picture of the Mayor. Bring me the six worst. For evidence. Not for laughing at.", 'get:portrait:6', { n: 8, end: "Three moustaches, two willies and one that was, if anything, an improvement." }],
        ['Chapel of Load', 'judge', 'Six candles in the chapel keep the dark in the corners. All six are out. Light first. Then whatever comes to complain about it.', 'lamp:6', { n: 8, th: 'chapel', dark: 1, end: "In the light, on the altar, a ring of beer. Still wet." }],
        ['The Locked Wing', 'spermaid', 'He had guests staying, sweetie. Somebody has locked the lot of them in. The gaoler has the keys and a very poor attitude.', 'boun:jailer:The Gaoler;free:4', { n: 8, el: 1, end: '"It talks like him," one of the guests says. "It wears his face. It is not him."' }],
        ['Empty Suits', 'knight', 'Eight suits of armour have got up and walked off. We asked them to join the Order. Neigh-Neigh says they have nobody inside to ask.', 'kill:knight:8', { n: 8, el: 1, end: "Inside every one: a little puddle, and a little tail, still swimming." }],
        ['The Good Wine', 'jizzelle', "There are five cases of the good stuff in that cellar and it is asleep on them. Whatever it is. Don't wake it, darling. Don't drop it either.", 'haul:wine:5', { n: 7, th: 'cellar', dark: 1, el: 1, end: "Six cases. Somebody had already had one, and put the corks back in." }],
        ['A Neck Too Far', 'fate', 'I dealt the Executioner three times tonight. He has never missed a neck. I would like you to make him miss yours.', 'clear:2;boss:execu', { n: 7, el: 2, end: "His list had one name on it. It just said HEIR." }],
        ['The Boiler', 'potbelly', "Castle boiler is about to go, kid. That is a six-storey firework. Hold it till it vents, then have a word with what is living in it.", 'hold:boiler:4;boss:hotload', { n: 7, th: 'boiler', el: 2, end: "It vented. So did I." }],
        ['We Are Many', 'harold', "There is a great deal of whispering in the east wing and it is all the same voice. I asked how many for tea and it said ALL OF US.", 'nest:imp:5;boss:legion', { n: 8, el: 2, end: '"He sent for an heir," it said, all at once. "He got one. It did not stop growing."' }],
        ['Race You to the Top', 'dribbles', "The stairs are coming down behind you, cuz, the roof is on fire in front of you, and I have put a tenner on you. GO!", 'clear:2;out:110', { n: 8, th: 'roof', el: 2, end: "From up here you can see all of it. And it can see you." }],
        ['The Sperminator', 'beeb', "One heir, lad. That is all it was ever built to make. It has got my tap plumbed into its chest. Put it down gently. I am joking. Kegs.", 'clear:2;boss:sperm', { n: 6, el: 3, tap: 3, end: "The third tap. It was still pouring when it came out." }]
      ],
      si: [
        ['Laundry Day', 't', "Eight ghosts in the linen room, darling, and under every one of them is a perfectly good sheet. Mind the lace.", 'kill:wraith:8', { n: 7 }],
        ['Cheating at Chess', 'fate', 'The Black Knight on the third floor moved when I was not looking. Remind him whose turn it is.', 'boun:knight:The Black Knight', { n: 7, el: 2 }],
        ['Cumhead\'s Slippers', 'spooge', 'I only want to return them. Six slippers. It is an odd number of feet and I will not be taking questions.', 'get:slipper:6', { n: 7 }],
        ['Bats in the Belfry', 'elden', "Kaya says I have got them. I say the castle has got them. Fourteen of them. Prove me right!", 'kill:bat:14', { n: 7, th: 'roof' }],
        ['Five Stone Idiots', 'bigwad', "Five statues on the roof spit at my stall. Kegs. All five. Send me the faces.", 'blow:statue:5', { n: 7, th: 'roof' }],
        ['The Spice Cupboard', 'amy', "He had a chilli in that kitchen that got banned in four countries. It is guarded. It is asleep. Three jars and RUN.", 'sneak:chilli:3:cultist', { n: 7, th: 'cellar' }],
        ['Overdue', 'bates', 'One lent the library five volumes of a private nature. One would like them returned before anybody reads the margins.', 'get:book:5', { n: 7, dark: 1 }],
        ['Save Some for Me', 'greebo', 'I have hidden pies in the castle before, for emergencies. This is an emergency. I drew a map. I ate some of the map.', 'dig:5', { n: 8, th: 'cellar' }],
        ['Bloody Vampires', 'ali', 'Ten of them, in the dining hall, sending back the garlic bread. TEN. Nobody sends back the garlic bread.', 'kill:vampire:10', { n: 8, el: 2 }],
        ['The Guard of Honour', 'knight', 'The banner of the Order hangs in the great hall. Five times they have come to tear it down. Stand with us for the sixth.', 'hold:banner:6', { n: 6, el: 3 }],
        ['Skeleton Crew', 'natty', 'The dead here hold their blades like spoons. It pains me. Collect eight and I shall melt them down for shame.', 'drop:blade:8:skeleton', { n: 7, th: 'cellar' }],
        ['Little Devils', 'joff', "Six imp holes in the castle kitchen and every one of them is throwing my dough about. Fill them in. With fire.", 'nest:imp:6', { n: 8, el: 1 }]
      ],
      hu: [
        ['Head Hunter', 'bigwad', "The Blum Executioner. I want that axe. I want it so much I have cleared a space on the wall.", 'hunt:execu', {}],
        ['We Are Still Many', 'harold', 'I set a place for each of them. I ran out of table. I ran out of house. Do pop in and thin them out.', 'hunt:legion', {}],
        ['Three Swore', 'knight', 'Three of our own swore a darker oath and stayed behind. Neigh-Neigh cannot look at them. Do it cleanly.', 'hunt:knights', {}],
        ['Do Not Touch', 'amy', "The Hot Load. Do not touch. Do not swallow. I made that sign myself and people still ask.", 'hunt:hotload', { th: 'boiler' }],
        ['Longer Than Your Whole Life', 'bates', 'The Big Boner has returned. One does not wish to go on about it. It, however, does.', 'hunt:boner', { th: 'cellar' }],
        ['The Landlord', 'beeb', "There was a landlord here before any of us, lad. Before the tavern. He's up at the castle, he has a ledger, and he says we are ALL behind on the rent.", 'hunt:landlord', { lv: 36 }],
        ['Termination', 'dribbles', "Somebody put the Sperminator back together. Somebody left a screwdriver there. It's a nice screwdriver. It's mine.", 'hunt:sperm', { lv: 42, big: 1, name: 'The Sperminator, Rebuilt' }],
        ['Rent Day', 'jizzelle', "He's back for the rent and he has brought the Executioner to collect it. Nobody is paying, darling. Show them the door.", 'hunt:execu;hunt:landlord', { lv: 48 }]
      ],
      pa: [
        ['Mind the Portcullis', 'knight', 'One holds the gate while the other goes under it. Neigh-Neigh and I have done this for years. He always goes first.', 'both:4;clear:1', { n: 9 }],
        ['Moving Day', 'bonjo', 'Eight trunks of His Worship\'s clothes must be out by sundown. They are heavy. They are mostly belts.', 'haul:trunk:8', { n: 8, el: 2 }],
        ['Blow the Doors Off', 'dribbles', "The vault door is this thick. The fuse is this long. My arms are that wide, cuz. Hands up who is holding it.", 'fuse:5', { n: 9, el: 2 }],
        ['Two Keys, One Hole', 't', "You both turn at the same time, darling. Like anything worth doing.", 'both:3;boun:jailer:The Night Gaoler', { n: 9, lv: 32, el: 2 }],
        ['Siege Engine', 'bigwad', "Built a ram. Needs pushing to the far door. Things will object.", 'push:ram', { n: 10, lv: 37, el: 3 }],
        ['Ladies and Gentlemen, We Are Many', 'harold', 'Everyone is invited and everyone has come. Legion, and the three who swore. I have not got the cups for this.', 'both:1;boss:legion;boss:knights', { n: 7, lv: 42, el: 3 }]
      ],
      se: [
        ['The Room He Keeps Shut', 'spermaid', 'There is one door up there he asked me never to open, sweetie. I never have. I would not mind knowing, though.', 'turn:lever:3:o;get:teddy:3', { n: 8, lv: 30, dark: 1 }],
        ['The Mimic Ball', 'potbelly', "Every chest in the west hall is a mimic, kid. EVERY one. They are also full of gold. Insert coin.", 'kill:mimic:12', { n: 7, lv: 34, rich: 1, foes: ['mimic'] }],
        ['Yourself', 'judge', 'There is a mirror on the top floor that has started answering back. Light or shadow. Tonight, one of you comes home.', 'clear:2;boun:double:You', { n: 7, lv: 40, th: 'chapel' }],
        ['Happy Hour', 'beeb', "Every boss in the castle, lad. One after another. No breaks. I did it once, when I had hair.", 'boss:execu;boss:boner;boss:hotload;boss:sperm', { n: 5, lv: 50, el: 9 }]
      ]
    }
  };
  /* ================= made into one long list ================= */
  /* (344) every job is twice the job it was, and the note says so. Which number in it counts, and how far it goes up */
  var DB = { clear: [1, 2, 8], kill: [2, 2], lamp: [1, 2], nest: [2, 2], blow: [2, 2], hold: [2, 1.6], turn: [2, 2], get: [2, 2], free: [1, 2], last: [1, 1.75, 200], haul: [2, 1.5, 14], drop: [2, 2], sneak: [2, 2], dig: [1, 2], both: [1, 2, 6], fuse: [1, 2, 6], chase: [1, 1.8], out: [1, 1.7], cap: [2, 2, 7], bomb: [1, 1.6], smash: [2, 2], serve: [2, 1.6], race: [1, 2], dance: [1, 1.7], putt: [1, 1.7], warm: [1, 2] };
  var NW9 = 'no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '); S.nwd = function (n) { return n < 21 ? NW9[n] : n < 30 ? 'twenty-' + NW9[n - 20] : n === 30 ? 'thirty' : n < 40 ? 'thirty-' + NW9[n - 30] : n === 40 ? 'forty' : String(n); };
  function dbl(m) { var o = m.o, sub = {}; m.jobs.forEach(function (a) { var f = DB[a[0]], i = f && f[0], v, n; if (!f || a[i] === undefined || isNaN(+a[i]) || o.same) return; v = +a[i]; if (a[0] === 'blow' && a[1] === 'wall') f = [2, 2, 6]; n = Math.min(f[2] || 99, Math.round(v * f[1])); if (n <= v) return; a[i] = String(n); if (v > 1 && a[0] !== 'last' && a[0] !== 'out') sub[v] = sub[v] || n; }); ['t', 'end'].forEach(function (k) { if (!m[k] || o.say) return; m[k] = m[k].replace(/\b([A-Za-z]+)\b/g, function (w) { var v = NW9.indexOf(w.toLowerCase()); if (v < 2 || !sub[v]) return w; var x = S.nwd(sub[v]); return w === w.toUpperCase() ? x.toUpperCase() : w.charAt(0) !== w.charAt(0).toLowerCase() ? x.charAt(0).toUpperCase() + x.slice(1) : x; }); if (m[k] !== (k === 't' ? m.t0 : m.e0)) m.sub9 = 1; }); }
  S.Q = []; S.QID = {}; var KO = ['st', 'si', 'hu', 'pa', 'se'];
  S.addQ = function (a, Qa) { var A = S.AREA[a], l0 = A.lv[0], l1 = A.lv[1]; if (S.AREAS.indexOf(a) < 0) S.AREAS.push(a); KO.forEach(function (k) { Qa[k].forEach(function (q, j) { var o = q[4] || {}, n = Qa[k].length, u = n > 1 ? j / (n - 1) : 0, lv = o.lv || Math.round(k === 'st' ? l0 + (l1 - l0) * u : k === 'si' ? l0 + 1 + (l1 - l0) * u * 0.95 : k === 'hu' ? l0 + 5 + (l1 - l0) * u * 1.4 : k === 'pa' ? l0 + 3 + (l1 - l0) * u : l0 + 8 + u * 10);
    var id = a + (k === 'st' ? '' : k) + (j + 1), m = { id: id, a: a, k: k, j: j, i: S.Q.length, n: q[0], w: q[1], t: q[2], jobs: q[3].split(';').map(function (s) { return s.split(':'); }), o: o, lv: Math.min(100, lv), th: o.th || A.th, end: o.end };
    m.t0 = m.t; m.e0 = m.end; if (id === 'peasi1') m.t = 'I knitted thirty, sweetie. I have found fourteen.'; if (id === 'islpa5') m.t = m.t.replace('a tenth', 'a fifteenth'); if (id === 'sewpa4') o.say = 1; dbl(m);
    /* when it goes up on the board */
    m.need = k === 'st' ? (j ? a + j : A.need || null) : k === 'si' ? a + Math.max(1, Math.min(12, j + 1)) : k === 'hu' ? a + Math.min(12, 4 + j) : k === 'pa' ? a + Math.min(12, 3 + j * 2) : null; m.rum = k === 'se' ? 1 : 0;
    S.Q.push(m); S.QID[id] = m; }); }); };
  ['for', 'sew', 'cas'].forEach(function (a) { S.addQ(a, Q[a]); });
})();
