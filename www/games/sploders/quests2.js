/* ---------- sploders/quests2.js: the rest of the notes ----------
   Seven more places, forty-two notes each. Written down the same way as quests.js:
   [name, who pinned it, what it says, what you do, more] ---------- */
(function () {
  var S = window.SPL;
  Object.assign(S.AREA, {
    cit: { n: 'Cum City', lv: [33, 48], th: 'street', s: 'Neon, pigeons and somebody selling our beer by the thimble', col: '#ff5a78', tap: 'The Fourth Tap', need: 'cas6' },
    eja: { n: 'Ejaculand', lv: [42, 57], th: 'midway', s: 'Open all night. Nobody has been let out since Thursday', col: '#ffb03a', tap: 'The Fifth Tap', need: 'cit6' },
    dun: { n: 'The Cum Dungeons', lv: [51, 65], th: 'cells', s: 'Forty floors down and the rent is still too high', col: '#8a94a8', tap: 'The Sixth Tap', need: 'eja6' },
    isl: { n: 'The Sperm Isles', lv: [59, 73], th: 'beach', s: 'Sun, sea and something in the sand', col: '#3ab8b0', tap: 'The Seventh Tap', need: 'dun6' },
    pea: { n: 'Crimson Peak', lv: [67, 81], th: 'snow', s: 'It is cold, it is steep and it is looking at you', col: '#e04a5a', tap: 'The Eighth Tap', need: 'isl6' },
    blu: { n: "Blumhead's Castle", lv: [75, 88], th: 'bhall', s: 'He is not in. He has told everybody he is not in', col: '#a45ae0', tap: 'The Ninth Tap', need: 'pea6' },
    voi: { n: 'The Void', lv: [85, 98], th: 'brink', s: 'There is nothing here, and it has a headache', col: '#8a7aff', tap: 'The Tenth Tap', need: 'blu12' }
  });
  S.addQ('cit', {
    st: [
      ['Back Into Town', 'beeb', "Fourth tap's in the city, lad. Somebody's pulling pints of MY beer round the back of a chip shop at forty quid a go. Start with the streets and work up.", 'clear:3', { n: 6, end: "Every empty glass out there had the same lipstick on it." }],
      ['Pigeon English', 'kaya', "There is a gang of pigeons outside the caf\u00e9. They smoke. They stare. One of them has got my tip jar. All of them, please. And the jar.", 'kill:pigeon:10', { n: 6, end: "The jar had eleven pounds in it and a very small betting slip." }],
      ['Power Cut', 'potbelly', "Somebody pulled the plug on the whole block, kid. Four fuse boxes. Nobody is setting a high score in the dark.", 'turn:fbox:4', { n: 7, dark: 1, end: "The lights came back on. So did a sign nobody remembers putting up: THE PILL PALACE." }],
      ['The Drayman', 'beeb', "I sent a dray into town with forty barrels on it. The horse came back. Go and find the lad, he'll be sat down somewhere.", 'walk:driver', { n: 7, el: 1, end: '"They took the lot," he says. "Big fellow. Kept asking if I was feeling sick."' }],
      ['Last Train', 'saba', 'The last train never left. It is full of people who missed it. Clear the station and I will call it a clean run.', 'clear:2;kill:dead:8', { n: 7, th: 'subway', end: "There was a beer mat under every seat. Ours." }],
      ['Hold the Van', 'dribbles', "I parked the beer van on the corner, cuz, and now the corner wants it. Five minutes! I am just putting the wheels back on!", 'hold:van:4', { n: 6, el: 1, end: "It has got wheels. It has got five. Do not ask." }],
      ['Knock Twice', 't', "There's a house on the red street with no handle on the door, darling. None of my ladies will walk past it. Four of them already did.", 'clear:2;free:4', { n: 8, th: 'redl', el: 1, end: '"He said he would make us pretty," one of them says. He had started with the eyebrows.' }],
      ['Hold Still', 't', 'He calls himself the Sissifier. He has got my lipstick, my scissors and my best stool. I would like them back in that order.', 'clear:1;boss:sissi', { n: 6, th: 'redl', el: 1, end: "In his handbag, an invoice. One brass tap. Paid for in pills." }],
      ['Something in the Air', 'pulsar', 'Somebody has stuck aerials up all over the roofs and every radio in town is playing the same advert. I can hear it in my teeth, friend.', 'cap:tele:3', { n: 7, th: 'rooftop', el: 1, end: "It was TB's voice. It was only ever TB's voice." }],
      ['He Built a Bigger Him', 'dribbles', 'You know how big he is? He has built one BIGGER. With feet. I sold him the feet, cuz. I did not ask.', 'clear:1;boss:tbbot', { n: 6, el: 2, end: "There was a warranty card in the left foot. It is signed D. That is not proof of anything." }],
      ['Going Up', 'lab', "His stairs are wired and there's only the one set of stairs. Get the wires out. I'd come with you, but somebody has to hold the tape.", 'bomb:5;clear:1', { n: 7, th: 'rooftop', el: 2, end: "Every bomb had a note on it. Every note said the same thing. I cannot read it out." }],
      ['The Pill King', 'beeb', "He's at the top with my tap in his bath, lad. He'll want to know if you're feeling sick. You are not.", 'clear:2;boss:tb', { n: 6, th: 'rooftop', el: 2, tap: 4, end: "The fourth tap. Nobody is saying where it has been. Rinse it twice." }]
    ],
    si: [
      ['Cock Rinse', 'tb', 'Cock rinse', 'turn:hydr:4', { n: 6 }],
      ['Eight Plates', 'dribbles', 'I need eight number plates, cuz. No reason. Completely normal amount. Do not show them to Laboozie.', 'get:reg:8', { n: 7 }],
      ['Bin Day', 'bonjo', 'The bins have started letting themselves in. I hold the door for everybody. I am NOT holding it for a bin.', 'kill:binthing:7', { n: 7 }],
      ['All Left Feet', 'spooge', 'Six shoes. All of them left. I have had the rights for years. I only want them to meet.', 'get:heel:6', { n: 7, th: 'redl' }],
      ['Channel Hopping', 'potbelly', 'Every telly in that street is showing his advert, kid. I have asked nicely. Now I am asking you.', 'smash:tv:16', { n: 7 }],
      ['Clamped', 'dribbles', 'They have clamped the van. They have clamped the clamp van. Five clamps, cuz, and I have brought kegs.', 'blow:clamp:5', { n: 7 }],
      ['Running Tab', 'jizzelle', "Somebody swiped last night's takings and split up, darling. Five of them. They run like men who have never paid for a drink.", 'chase:5', { n: 7 }],
      ['Short Staffed', 'jizzelle', "The Drop is packed and there's nobody on the floor but me. Six pints, six tables. Spill one on a regular and you live with the regular.", 'serve:pint:6', { n: 7, th: 'redl', el: 0 }],
      ['Rooftop Run', 'saba', 'Nine hoops. One clock. Nobody has ever done it. I have done it.', 'race:9', { n: 7, th: 'rooftop' }],
      ['Pigeon Fancier', 'natty', 'They roost above my forge and they foul my anvils. Four lofts. I would burn the sky if I could reach it.', 'nest:pigeon:4', { n: 8, th: 'rooftop', el: 1 }],
      ['Eyes in the Sky', 'lab', "Twelve drones up there and not one of them is ours. I know, because ours is in a drawer.", 'kill:drone:12', { n: 7, th: 'rooftop' }],
      ['Big Dave', 'ali', "He sits outside my shop and he eats people's chips. He is a pigeon. He is the size of a pony. He is called Big Dave.", 'boun:pigeon:Big Dave', { n: 7, big: 1, el: 2 }]
    ],
    hu: [
      ['Made Up', 't', 'The Sissifier has reopened under a new name, darling. It is the same name with a hat on. Bring me whatever he does the cutting with.', 'hunt:sissi', { th: 'redl' }],
      ['Some Assembly Required', 'dribbles', "TB's big robot is out walking on its own. I want the legs back, cuz. They were a loan.", 'hunt:tbbot', {}],
      ['Sick Leave', 'lab', "TB has jumped bail. I didn't know he was on bail. I didn't know we DID bail.", 'hunt:tb', { th: 'rooftop' }],
      ['Mind the Gap', 'greebo', 'There is a rat on the northbound platform the size of the northbound train. It let me on. It should NOT have let me on.', 'hunt:ratking', { th: 'subway', lv: 47, big: 1, name: 'The Subway King', hue: [1.1, 0.8, 1.35] }],
      ['Mother in Town', 't', 'Somebody put her on a bus to get rid of her. She ate the bus.', 'hunt:mama', { lv: 49, big: 1, name: 'Mama Muckies, Up Town', hue: [1.3, 0.85, 1.1] }],
      ['The Reunion Tour', 'jizzelle', "Brothers Load are doing three nights at The Drop. Nobody booked them. Nobody has ever booked them.", 'hunt:brothers', { th: 'redl', lv: 52, big: 1, name: 'Brothers Load, On Tour' }],
      ['Double Dose', 'bigwad', "He's found a jar of something green and he's going to drink all of it. Let him. Hits harder. So do the bits.", 'hunt:tb', { lv: 56, big: 1, name: 'TB, Double Dose', hue: [0.8, 1.35, 0.7] }],
      ['Two Warrants, Same Street', 'lab', 'He does the faces and the robot holds you down. Wear something you do not mind losing.', 'hunt:sissi;hunt:tbbot', { lv: 60 }]
    ],
    pa: [
      ['Doormen', 'bonjo', 'Two doors. Two bells. One of me. I cannot be everywhere. I have tried.', 'both:4', { n: 9 }],
      ['The Dray', 'beeb', "She's got no engine and no brakes, lad. She's got four wheels and she's got you.", 'push:van', { n: 9, el: 2 }],
      ['Speaker Stacks', 'pulsar', 'Three stacks, one street party, and the neighbours have sent somebody round. Stand in the bass, friend.', 'cap:amp:3', { n: 7, el: 2 }],
      ['Moving In', 't', 'Eight trunks up to the red street, darling. What is in them is between me and the trunks.', 'haul:trunk:8', { n: 8, th: 'redl', el: 2 }],
      ['Same Fuse, Bigger Wall', 'dribbles', 'City walls, cuz. Thicker. So I made the fuse longer. No I did not. It is the same fuse.', 'fuse:4', { n: 9, th: 'subway', el: 2 }],
      ['Double Booked', 'jizzelle', 'TB and his robot have both booked the same table for tonight. I have one table, darling.', 'both:1;boss:tbbot;boss:tb', { n: 7, lv: 56, el: 2 }]
    ],
    se: [
      ['The Club Under the Club', 'pulsar', 'There is another one under The Drop, and another one under that. The floor tells you what to do. I did what it said and I lost a week.', 'dance:3;last:60', { n: 7, th: 'redl', lv: 42, disco: 1 }],
      ['The 3:33', 'harold', 'It stops at a platform that is not on the map. Do NOT get on. I got on. They do a lovely tea.', 'clear:3;boun:jailer:The Ticket Inspector', { n: 7, th: 'subway', lv: 46, dark: 1, fog: 1 }],
      ['Where Bins Go', 'spooge', 'I know where all the bins go at night. They go to each other.', 'kill:binthing:12', { n: 7, lv: 49, rich: 1, foes: ['binthing'] }],
      ["The Law's Night Off", 'lab', "One night a year the law goes home. That's me. I'm the law. I'm going home.", 'last:120;boss:brothers', { n: 6, lv: 55, red: 1, el: 9 }]
    ]
  });
  S.addQ('eja', {
    st: [
      ['Tickets, Please', 'harold', "Beeb's fifth tap is somewhere in the fair. They won't let you in without a ticket and they won't let you out with one. Nine tickets. Sit, sit.", 'get:ticket:9', { n: 7, end: "Every one of them is for the same ride. It says CLOSED on all of them." }],
      ['Mascot', 'steve', '...', 'walk:steve', { n: 7, el: 1, end: '"..." says Steve. It sounded like thank you. It sounded a bit like a warning.' }],
      ['Send Out the Clowns', 'amy', 'I asked for a mild night out. There are twelve clowns behind the dodgems and every one of them has got a pie.', 'kill:clown:12', { n: 7, end: "Under the greasepaint was another face. That was painted on as well." }],
      ['Wind It Up', 'potbelly', 'The whole park runs on clockwork, kid, and somebody has let it run down. Four cranks. Then stand back.', 'turn:crank:4', { n: 7, el: 1, end: "The music started up again. It is a bit too fast." }],
      ['Squeak', 'potbelly', 'It was a prize. Top shelf. Wind it up and it runs round in a circle. Somebody has wound it up and it is NOT running round in a circle.', 'clear:1;boss:clockmouse', { n: 6, el: 1, end: "There was brass in the works. Shavings. Something has been at a tap with a file." }],
      ['Clown Car', 'dribbles', 'How many can you fit in a car? I counted thirty, cuz, and it was STILL going. Three cars. Kegs. Wear something old.', 'nest:clown:3', { n: 7, el: 1, end: "Forty-one. The answer is forty-one." }],
      ['House of Mirrors', 'judge', 'Seven of you will go in. One of you may come out. I have no preference.', 'kill:double9:6', { n: 7, th: 'funhouse', end: "The last one waved as it went. You did not wave first." }],
      ['Under the Canvas', 'knight', 'They have five of ours in the big top and they are making them juggle. We do not juggle. Neigh-Neigh cannot watch.', 'free:5', { n: 8, th: 'bigtop', el: 2, end: '"Two heads," one of them says. "Both of them smiling. Only one of them meant it."' }],
      ['The Smiles Twins', 'lab', "Two heads, four knives, one warrant. I only brought the one pair of cuffs, so you'll have to do it your way.", 'clear:1;boss:twins', { n: 6, th: 'bigtop', el: 2, end: '"It is on the big ride," said one head. "It IS the big ride," said the other. Then they argued.' }],
      ['Loose Bolts', 'dribbles', 'I found one bolt on the floor under the coaster. That is one more than you want on the floor, cuz. There are nine more.', 'get:bolt:9;clear:1', { n: 7, el: 2, end: "The track moves when you are not looking at it. It does not like being looked at." }],
      ['Last Ride', 'harold', 'Through the hoops and back to the gate before it sets off. It sets off when it likes. Tea after, if there is an after.', 'race:8;out:100', { n: 8, el: 2, end: "It went past. Nobody was driving. Everybody was screaming, and every seat was empty." }],
      ['The Coaster', 'beeb', "It's the ride, lad. The RIDE has got my tap. It's been running on best bitter and it's doing about ninety. Keep your arms inside.", 'clear:2;boss:coaster', { n: 6, el: 3, tap: 5, end: "The fifth tap. It is hot, and it hums the tune." }]
    ],
    si: [
      ['Little Steves', 't', 'Nine of them have gone from the prize stall, darling. They are only small and they have only got the one expression.', 'get:plush:9', { n: 7 }],
      ['Pink Fluff', 'joff', 'PINK. FLUFF. On a STICK. And they say pineapple is wrong. Bring me eight. I am burning them.', 'get:floss:8', { n: 7 }],
      ['Smash a Plate, Win a Prize', 'greebo', 'I smashed one. I need you to smash the rest so that it looks like it was always like that.', 'smash:plate:18', { n: 7 }],
      ['Crazy Golf', 'saba', 'Three holes, no hits. On you, I mean. Hit the ball as much as you like.', 'putt:3:golf', { n: 7 }],
      ['Out to Pasture', 'knight', 'They go round. They only ever go round. Neigh-Neigh wept. Set eight of them free, by which we mean hit them.', 'kill:horse:8', { n: 7 }],
      ['Surprise', 'bonjo', 'I opened a box. I do so love to open things. There were ten more boxes. I have not opened anything since.', 'kill:jackbox:10', { n: 7, th: 'funhouse' }],
      ['Stuffing', 'bigwad', "Bears. Good stuffing. Need six lots for the new chairs. They won't want to give it up.", 'drop:stuff:6:teddy', { n: 7 }],
      ['They Are Laughing at Me', 'natty', 'Five painted heads upon the midway, and they laugh at my poetry. At the GOOD poetry.', 'blow:head:5', { n: 7 }],
      ['Four Days Awake', 'kaya', 'Somebody put our beans in the popcorn machine and nobody has slept since Monday. Take them a beer each before they start a band.', 'serve:pint:6', { n: 7, el: 0 }],
      ['Tiptoe', 'amy', 'There is a jar of dynamite chilli under each clown. Do NOT wake the clowns. I cannot say that loudly enough. I cannot say it loudly at all.', 'sneak:chilli:4:clown', { n: 7, th: 'bigtop' }],
      ['The Ringmaster', 'fate', 'He has cracked that whip at me in three readings running. I would like there not to be a fourth.', 'boun:strong:The Ringmaster', { n: 7, th: 'bigtop', el: 2 }],
      ['Holy', 'tb', 'holy shit!', 'bomb:5', { n: 7, el: 2 }]
    ],
    hu: [
      ['Wound Tight', 'potbelly', 'It is back on the shelf, kid. The shelf is broken. So is the wall the shelf was on.', 'hunt:clockmouse', {}],
      ['Ten More Minutes', 'greebo', 'I only left it in for an extra ten minutes. It was a PIE. It has got arms now. It has got MY oven gloves.', 'hunt:piegolem', {}],
      ['Two-Faced', 'lab', "They've split up. I don't mean apart. I mean they're not speaking. It's worse.", 'hunt:twins', { th: 'bigtop' }],
      ['Off the Rails', 'dribbles', 'It came off the track, cuz! It did not STOP! It is doing laps of the car park!', 'hunt:coaster', {}],
      ['It Said Lion', 'knight', 'It said LION on the cage. It is not a lion. Neigh-Neigh has met a lion.', 'hunt:beast', { th: 'bigtop', lv: 57, big: 1, name: 'The Lion, Apparently', hue: [1.5, 1.05, 0.55] }],
      ['Family Size', 'greebo', 'I made a bigger one to keep the first one company. I do not know why I do things.', 'hunt:piegolem', { lv: 61, big: 1, name: 'The Pie Golem, Family Size', hue: [1.2, 0.8, 0.6] }],
      ['A Prize Every Time', 'fate', 'I drew two cards for tonight. A mouse, and a pair. I do not own a card with a mouse on it.', 'hunt:clockmouse;hunt:twins', { lv: 65 }],
      ['Scream If You Want to Go Faster', 'amy', 'Somebody has poured a bottle of dynamite into the boiler. It was me. I wanted to go faster.', 'hunt:coaster', { lv: 69, big: 1, name: 'The Coaster, No Brakes', hue: [1.6, 0.6, 0.4] }]
    ],
    pa: [
      ['See-Saw', 'harold', 'You sit there and YOU sit there and the gate goes up. Then you get off and somebody gets hurt. Lovely game.', 'both:4', { n: 9 }],
      ['Dodgem', 'dribbles', 'It has got no pole and it has got no power. You know what it HAS got, cuz? It has got YOU!', 'push:dodge', { n: 9, el: 2 }],
      ['A Fresh Coat', 'jizzelle', 'The ring wants a fresh coat before the show, darling. Cream. Walk it in. They will keep walking it out again.', 'paint:75', { n: 7, th: 'bigtop', el: 2 }],
      ['Steve Needs You', 'steve', '...', 'hold:steve9:5', { n: 7, el: 2 }],
      ['Human Cannonball', 'bigwad', "It's a keg. It's lit. Same as last time. There's a cannon near it, so now it's entertainment.", 'fuse:5', { n: 9, th: 'bigtop', el: 2 }],
      ['Three Rings', 'knight', 'In the first ring, two heads. In the second, a pie. In the third, us. Well. You.', 'both:1;boss:twins;boss:piegolem', { n: 7, th: 'bigtop', lv: 64, el: 3 }]
    ],
    se: [
      ['Off the Shelf', 'harold', 'At midnight all the little ones get down off the shelf and go for a walk. I followed them once. They were following me.', 'get:plush:8;kill:balloon:12', { n: 7, lv: 51, dark: 1, foes: ['balloon', 'jackbox'] }],
      ['The Blue Candyfloss', 'dribbles', 'Cuz. CUZ. Everything is the size of a shoe. I am the size of a shoe. Is this your shoe?', 'clear:5', { n: 8, lv: 55, tiny: 1 }],
      ['The Tunnel of Love', 'spooge', 'Ten feet apart, please, both of you. It is very dark and it goes on for ever. I have a season ticket.', 'clear:3;boun:double9:The One That Got Away', { n: 7, th: 'funhouse', lv: 59, dark: 1, fog: 1 }],
      ['Encore', 'pulsar', 'They would not stop clapping, friend. So nobody could stop.', 'last:100;boss:clockmouse;boss:twins', { n: 6, lv: 65, red: 1, el: 9 }]
    ]
  });
  S.addQ('dun', {
    st: [
      ['Down We Go', 'beeb', "Sixth tap went down the hole, lad. The King's got it. He's not MY king. He found a hat and a lot of keys and that's all it takes.", 'clear:3', { n: 7, end: "Somebody scratched a line on the wall for every day they were down here. They ran out of wall." }],
      ['Spare Keys', 'lab', "I've five cells to open and no keys, because I swallowed them for safe keeping in 1998. The gaolers have copies.", 'drop:key:5:jailer', { n: 7, end: "One of them fits every door. It is the one he keeps saying does not exist." }],
      ['Prisoner 69', 'jessiah', 'There is a man down there who has had nothing but a spoon for nine years, and nothing to put on it. Bring him up. I will put something on it.', 'walk:prisoner', { n: 7, el: 1, end: '"There is a room full of goo," he says. "It asks you questions."' }],
      ['Soup Kitchen', 'jessiah', 'One pot, four hundred mouths, and everything in the dark can smell it. Stand by it till it is warm.', 'hold:soup:5', { n: 7, el: 1, end: "They drank it all. Some of them cried. One of them asked if there was bread." }],
      ['Do Not Drink the Vats', 'harold', 'Four winches and it all drains away. It is warm and it is purple and it knows my NAME, dear. Quick as you like.', 'turn:winch:4', { n: 7, th: 'vats', el: 1, end: "It went down slowly. It said goodbye to each of you in turn." }],
      ['The Heaps', 'natty', 'They climb out of it nightly, with their blades held like SPOONS. Four heaps of them. Unmake the heaps.', 'nest:bone:4', { n: 8, th: 'bones', el: 1, end: "At the bottom of the last one was a crown. A small one. Somebody had been practising." }],
      ['They Will Not Lie Down', 'judge', 'Three in the ossuary will not stay in the ground. Stand upon them. Light or shadow, it is mostly a matter of weight.', 'cap:grave:3', { n: 7, th: 'ossu', el: 2, end: "They are quiet now. One of them said thank you, very politely, for a man with no jaw." }],
      ["He Kept His Master's Sword", 'greebo', "That is SIR JOHNATHAN. That is MY cat. He is only little. He is not little down there. He has got a sword. Please do not hurt his face.", 'clear:1;boss:sirj', { n: 6, th: 'ossu', el: 2, end: "He purred. Then he went to sleep on the sword. Greebo has left him a pie." }],
      ['Wobble', 'spermaid', 'Great big cubes of it, sweetie, and there are people IN them. Well. There are bits.', 'kill:cube:6', { n: 7, th: 'vats', el: 2, end: "One of the skulls winked. It was probably the light." }],
      ['Lock-Up Time', 'lab', "His doors run on clocks. When they strike, everything locks for a year. Stop them. Right order. Then leg it.", 'turn:clock:4:o;out:110', { n: 8, el: 2, end: "All the clocks stopped at once. So did somebody's footsteps." }],
      ['Chained From the Outside', 'bigwad', "Five coffins. Chains on all of them. Whatever's in there, he's scared of it. I want the chains.", 'blow:coff:5;clear:1', { n: 8, th: 'ossu', el: 2, end: "Four of them were empty. The fifth had a card in it. It said NOT IN." }],
      ['Gaoler of the Goo', 'beeb', "King Blumhead, he calls himself. He's only the gaoler. My tap's on the big vat, lad. Turn it off. Then turn him off.", 'clear:2;boss:king', { n: 6, th: 'vats', el: 3, tap: 6, end: "The sixth tap. It comes out purple for a bit. Let it run." }]
    ],
    si: [
      ['Tea for Eight', 'harold', 'Eight skulls for the party. They are better company than most and they never finish the biscuits.', 'get:skull:8', { n: 7, th: 'bones' }],
      ['My Good Goblets', 'jizzelle', 'Seven of my good goblets, darling. Somebody has been drinking out of them. I would rather not know what.', 'get:cup:7', { n: 7 }],
      ['Ashes', 'fate', 'Eighteen urns, and one of them holds a man who still owes me money. I have forgotten which.', 'smash:urn:18', { n: 7, th: 'ossu' }],
      ['Prison Visit', 'knight', 'Six gaolers, and every one of them has been unkind to a horse. We asked.', 'kill:jailer:6', { n: 7 }],
      ['Room Service', 'elden', 'I dropped six loaves down the shaft for them. Kaya says leave it. Kaya has never been hungry in a hole.', 'haul:loaf:6', { n: 7, el: 1 }],
      ['Ten Pin', 'potbelly', "You roll a head at a hole, kid. It is the oldest game there is.", 'putt:3:skull', { n: 7, th: 'bones' }],
      ['Pleased to See You', 't', 'Never trust a box that is pleased to see you, darling. Eight of them. Look for the tongue.', 'kill:mimic:8', { n: 7 }],
      ['Shithead Pudding', 'tb', "who's ready for shithead pudding", 'blow:muck:6', { n: 7, th: 'vats' }],
      ['The Family Silver', 'bates', "One's ancestors were buried here with one's inheritance. One has brought you a spade. One will wait over there.", 'dig:5', { n: 7, th: 'bones' }],
      ['Six Candles', 'judge', 'The dead read at night. They have been straining their eyes. They do not have eyes. Light the candles regardless.', 'lamp:6', { n: 8, th: 'ossu', dark: 1 }],
      ['Sir Reginald, Deceased', 'knight', 'We did for him in the Forest. He did not take it well. He has come back thinner.', 'boun:skeleton:Sir Reginald Thrust, Deceased', { n: 7, th: 'bones', el: 2 }],
      ['Hitless, and Silent', 'saba', 'Four keys, off four belts, and every one of them asleep. I did it in my socks.', 'sneak:key:4:jailer', { n: 7 }]
    ],
    hu: [
      ['Good Cat', 'greebo', 'He has got out again. He has got the sword again. He is not CROSS, he is just very good at it.', 'hunt:sirj', { th: 'ossu' }],
      ['Long Live the King', 'lab', "He's crowned himself again. It's a different hat. I've a warrant for the hat.", 'hunt:king', { th: 'vats' }],
      ['Bigger', 'bates', 'One believed it could not get any bigger. One was mistaken. One has had to sit down.', 'hunt:boner', { th: 'bones', lv: 63, big: 1, name: 'The Bigger Boner' }],
      ['What Was in the Vat', 'natty', 'It lay in the purple for a hundred years and it has THOUGHTS now. They are all about you.', 'hunt:titan', { th: 'vats', lv: 66, big: 1, name: 'The Titan in the Vat', hue: [1.2, 0.7, 1.5] }],
      ['Off the Books', 'lab', "The Executioner's doing private work. Cash in hand. Head in bag.", 'hunt:execu', { lv: 68, big: 1, name: 'The Executioner, Moonlighting', hue: [0.7, 0.8, 1.3] }],
      ['Second Marriage', 'bates', 'She has written. She forgives one. She is on her way. One would prefer not to be forgiven.', 'hunt:bride', { th: 'bones', lv: 70, big: 1, name: 'The Bride, Twice Removed', hue: [0.7, 1.2, 0.95] }],
      ['Nine Lives', 'greebo', 'I fed him. I fed him a LOT. He is not little anywhere now.', 'hunt:sirj', { th: 'ossu', lv: 73, big: 1, name: 'Sir Johnathan, Fed', hue: [1.25, 1.1, 0.8] }],
      ['Regime Change', 'beeb', "The King and the man who does his necks. Same night, lad. Kings don't last long round here. See to it.", 'hunt:execu;hunt:king', { lv: 76 }]
    ],
    pa: [
      ['Two Locks', 'lab', "One of you stands on that, one of you stands on that, and nobody mentions whose idea the locks were.", 'both:4', { n: 9 }],
      ['Prison Transport', 'jessiah', 'He cannot walk, but he can be pushed. He sings. Do not stop him singing.', 'push:cageb', { n: 9, el: 2 }],
      ['Drinks for the Damned', 'beeb', "They've all been down there two hundred years and not one of them's had a pint, lad. Eight kegs.", 'haul:keg:8', { n: 8, el: 3 }],
      ['Pass It On', 'dribbles', 'It is a keg, cuz. It is lit. We have DONE this. Why are you still holding it?', 'fuse:5', { n: 9, th: 'bones', el: 2 }],
      ['Two Pots', 'jessiah', 'One pot here and one banner there and only so many of you. Somebody is going to have to run.', 'hold:soup:3;hold:banner:3', { n: 8, lv: 66, el: 3 }],
      ['The King and the Cat', 'fate', 'I have dealt the King and the Cat in the same hand. The King loses. The King always thinks he will not.', 'both:1;boss:sirj;boss:king', { n: 7, th: 'vats', lv: 73, el: 3 }]
    ],
    se: [
      ['The Forty-First Floor', 'spermaid', 'There are forty floors, sweetie. I have counted them. There is one more.', 'clear:3;dig:4', { n: 8, lv: 60, dark: 1, rich: 1 }],
      ['Cube Farm', 'dribbles', 'Somebody is BREEDING them, cuz. In rows. I gave one a name. It ate the name.', 'kill:cube:9', { n: 7, th: 'vats', lv: 64, rich: 1, foes: ['cube'] }],
      ['Solitary', 'judge', 'Ninety seconds in the dark with nobody but yourself. Most people are disappointed.', 'last:90;boun:double9:Your Cellmate', { n: 7, lv: 68, dark: 1, fog: 1 }],
      ['Crown Jewels', 'lab', "He keeps them in the vat and he sleeps with one eye open. I don't know whose eye it is.", 'sneak:cup:4:jailer;boss:king', { n: 7, lv: 73, red: 1, el: 9 }]
    ]
  });
  S.addQ('isl', {
    st: [
      ['Wish You Were Here', 'beeb', "Postcard came. It's got my tap on the front of it, lad, stuck in a coconut, with the sun going down behind. No name. Just a drawing of a crab.", 'clear:3', { n: 7, end: "There are flip-flop prints all the way along the beach. They go into the sea. They do not come out." }],
      ['I Have Got Crabs', 'spooge', 'I have got crabs. No. I have GOT crabs. Twelve of them. They followed me home.', 'kill:crab:12', { n: 7, end: "Every one of them had a tiny eyepatch on. That is not nature." }],
      ['Smoke Signals', 'jessiah', 'There is a man on that island who has lit the same fire every night for six years. Keep it burning. Somebody has to be the one who sees it.', 'hold:fire9:5', { n: 7, el: 1, end: "It went up straight and black. Somebody out at sea answered it with a cannon." }],
      ['The Castaway', 't', 'He sends me letters in bottles, darling. Beautiful hand. Shocking content. Go and fetch him before he runs out of bottles.', 'walk:castaway', { n: 8, th: 'jungle', el: 1, end: '"The Captain has got it," he says. "He keeps it in his claw. He STROKES it."' }],
      ['Facing the Wrong Way', 'judge', 'Five idols in the jungle, and every one is turned the wrong way round. You will know which way is wrong. You will see it at once.', 'turn:idol:5', { n: 8, th: 'jungle', el: 1, end: "When the last one turned round the whole jungle went quiet. Then it sniggered." }],
      ['They Are Coming Up Through the Beach', 'joff', 'I had a TOWEL down. I had a BOOK. Four holes, and every one of them has got CLAWS in it.', 'nest:crab:4', { n: 8, el: 1, end: "Under the last one was a tunnel. Under the tunnel was decking. There is a ship down there." }],
      ['The Wet Dream', 'bonjo', 'A ship! I do love a gangplank. Kindly open the portholes, put the rats over the side and wipe your feet.', 'clear:3', { n: 7, th: 'wreck', el: 2, end: "It is painted on the back. THE WET DREAM. She went down with all hands." }],
      ['Dead Watch', 'natty', 'Ten dead men still keep the watch, and their cutlasses are SHARP. At last. Somebody down there has standards. Kill them all.', 'kill:pirate:10', { n: 7, th: 'wreck', el: 2, end: 'The last of them pointed straight up, with somebody else\'s arm. "HE does the weather," it said.' }],
      ['Weather Warning', 'saba', 'Stormwing. Nobody has ever done him hitless. The WEATHER hits you. How do you dodge weather? I have a theory.', 'clear:1;boss:storm', { n: 6, el: 2, end: "The sun came out. It has not said sorry." }],
      ['X, X, X, X, X and X', 'potbelly', 'Six crosses on one map, kid. He was either very rich or very forgetful.', 'dig:6', { n: 7, el: 2, end: "Five chests and a very long apology to somebody called Pam." }],
      ['It Floats', 'dribbles', 'I have built a RAFT, cuz! It floats! It floated. Get it to the water before the tide gets to you!', 'push:raft;out:120', { n: 8, el: 2, end: "It sank. It sank beautifully." }],
      ['Captain Crabs', 'beeb', "There's your postcard, lad. He's as big as a house, he's wearing half a ship and my tap's in his good claw. Mind the other one. Mind both.", 'clear:2;boss:crabs', { n: 6, el: 3, tap: 7, end: "The seventh tap. It smells of low tide. So do you." }]
    ],
    si: [
      ['Reserved', 'joff', 'Somebody went out at dawn and put eight towels down. Nobody is ON them. I want them GONE.', 'get:towel:8', { n: 7 }],
      ['They Have All Got Faces', 'greebo', 'Every coconut on that beach is looking at me. Every one. Look at them. LOOK at them.', 'smash:coco:18', { n: 7 }],
      ['Yo Ho', 'jizzelle', 'Six bottles of rum in the hold, darling, older than the tavern and stronger than the ship was.', 'haul:rum:6', { n: 7, th: 'wreck', el: 1 }],
      ['Pearl Necklace', 't', 'I need eight of them for a necklace, darling. Not one word.', 'get:pearl:8', { n: 7 }],
      ['Out of My Hand', 'ali', 'They take a nugget right out of your hand. They took one out of my MOUTH. Fourteen of them. Bring back the peace. Again.', 'kill:gull:14', { n: 7 }],
      ['A Fortnight', 'bonjo', 'Six sandcastles, all of them extremely rude, and my mother has booked a fortnight. Loudly is still fine.', 'blow:cast:6', { n: 7 }],
      ['If You See a Fin', 'saba', 'If you see a fin, stop. If it stops, run. Six of them. They come out of the SAND.', 'kill:shark:6', { n: 7 }],
      ['Conk', 'knight', 'We were struck upon the helm by a coconut, and something laughed. Ten of them. Neigh-Neigh has chosen violence.', 'kill:coco:10', { n: 7, th: 'jungle' }],
      ['Sun Cream', 't', 'It does burn so easily, darling. All over, please. Do not miss a bit. They will only wipe it off.', 'paint:70', { n: 7, el: 0 }],
      ['Fun Run', 'saba', 'Ten hoops, in sand, in the sun. There is nothing fun about it. I hold the record.', 'race:10', { n: 7 }],
      ['First Mate Phil', 'kaya', 'He still owes us for a flat white. He drowned in 1741. I do not see what difference that makes.', 'boun:pirate:First Mate Phil', { n: 7, th: 'wreck', el: 2 }],
      ['Piggy', 'tb', 'Im a fuckin piggy', 'kill:boar:8', { n: 7, th: 'jungle', el: 2 }]
    ],
    hu: [
      ['Scattered Showers', 'saba', 'He is back, and he has brought thunder. I have a new theory. The theory is you go first.', 'hunt:storm', {}],
      ['Pinch', 'spooge', 'The big one. He has got my towel. He has got ME. I am writing this from inside the claw.', 'hunt:crabs', {}],
      ['Salted', 'ali', 'It has come out to sea for its health. I have brought vinegar. I have brought a LOT of vinegar.', 'hunt:kraken', { lv: 73, big: 1, name: 'The Cream Kraken, Salted', hue: [0.65, 1.1, 1.3] }],
      ['In Bloom', 'harold', 'She sent a cutting of herself on holiday. It has taken. It has taken everything.', 'hunt:rot', { th: 'jungle', lv: 75, big: 1, name: 'The Rot Mother, In Bloom', hue: [1.4, 0.7, 1.2] }],
      ['The Jungle Queen', 'joff', "ANOTHER one. They've got a queen in every TREE. I only wanted to sit DOWN.", 'hunt:wasp', { th: 'jungle', lv: 77, big: 1, name: 'The Jungle Queen', hue: [0.6, 1.3, 0.7] }],
      ['Full Sail', 'bigwad', "He's gone back for the rest of the ship. More armour on him. More armour for me.", 'hunt:crabs', { lv: 80, big: 1, name: 'Captain Crabs, Full Sail', hue: [0.75, 0.8, 1.4] }],
      ['Hurricane Season', 'fate', 'I dealt the Tower. It fell over. The WIND did it.', 'hunt:storm', { lv: 83, big: 1, name: 'Stormwing, Gale Force', hue: [0.7, 1.2, 1.35] }],
      ['Surf and Turf', 'greebo', 'One from the sea and one that ate my picnic. I am not hungry. I just want them to KNOW.', 'hunt:crabs;hunt:beast', { lv: 86 }]
    ],
    pa: [
      ['Stepping Stones', 'judge', 'You cannot both stand in the light. Two stones. Two of you. That is the whole of it.', 'both:4', { n: 9, th: 'jungle' }],
      ['Beach Bar', 'beeb', "I've opened a bar on the beach, lad. It's a plank. Eight customers and every one of them has come as they are.", 'serve:pint:8', { n: 8, el: 1 }],
      ['Forty Sausages', 'amy', 'One barbecue, forty sausages, and everything with teeth for nine miles. I have done them dynamite.', 'hold:bbq:5', { n: 7, el: 3 }],
      ['Powder Room', 'dribbles', 'It is a ship full of gunpowder, cuz, so what I have done is I have lit something and given it to you.', 'fuse:5', { n: 9, th: 'wreck', el: 2 }],
      ['His Luggage', 'bates', "One travels light. Nine trunks. One's swimming costume is in a tenth.", 'haul:trunk:9', { n: 8, lv: 72, el: 3 }],
      ['Red Sky at Night', 'saba', 'The crab and the weather. Together. Hitless. I am shaking. I am shaking with JOY.', 'both:1;boss:storm;boss:crabs', { n: 7, lv: 82, el: 3 }]
    ],
    se: [
      ['Past the Second Palm Tree', 't', 'No clothes past the second palm tree, darling. No. I do not know what happened to them either.', 'get:towel:7;kill:crab:8', { n: 7, lv: 68, rich: 1 }],
      ['The Coconut God', 'harold', 'They have built it out of coconuts and they have given it a HAT. Bow as you go in. Do not bow on the way out.', 'clear:3;boun:golem:The Coconut God', { n: 7, th: 'jungle', lv: 72, big: 1 }],
      ["Davy Jones's Sock Drawer", 'spooge', 'Eight socks, two hundred years at the bottom of the sea. Ten feet, please. TWENTY feet.', 'get:sock:8;boun:pirate:The Drowned Captain', { n: 7, th: 'wreck', lv: 76, dark: 1 }],
      ['Blood Tide', 'fate', 'When the sea goes red, everything that ever drowned in it comes up for air. They do not need air. It is the principle.', 'last:120;boss:kraken', { n: 6, lv: 82, red: 1, el: 9 }]
    ]
  });
  S.addQ('pea', {
    st: [
      ['Wrap Up Warm', 'spermaid', 'The eighth one is right at the top, sweetie, and it is perishing. Light the fires as you go. I have knitted you something. It has three legs.', 'warm:4', { n: 7, end: "There were more fires, further up. Somebody had put them out, and sat in them." }],
      ['Got Your Goat', 'greebo', 'There are goats up there and they have got a LOOK about them. I had a picnic up there. Once. ONCE.', 'kill:goat:10', { n: 7, end: "One of them was wearing a hat. It was Greebo's hat. It suited the goat." }],
      ['Nearly There', 'natty', 'A man has been climbing that peak since March. He is always nearly at the top. Bring him down before he becomes a metaphor.', 'walk:climber', { n: 7, el: 1, end: '"I saw her," he says. "In the window. She waved. I have been nearly at the top ever since."' }],
      ['The Last Hut', 'kaya', 'There is a stove in the last hut before the top. If that goes out, so does everybody in it. I have left you six espressos. Do not have all six.', 'hold:stove:5', { n: 7, el: 1, end: "Nine blankets, one pan of hot chocolate, and a goat nobody will admit to letting in." }],
      ['Cold Storage', 'lab', "Missing persons. Found them. They're in the ice. Stand back when it goes, they'll want a minute.", 'blow:ice:6', { n: 8, th: 'icec', el: 1, end: "They all asked the same thing. They asked if it was still 1987." }],
      ['Yetis', 'saba', 'Six yetis. Not a yeti. Yetis. I have been told the joke is not funny any more. Yeti still laugh.', 'kill:yeti:6', { n: 7, el: 1, end: "They had a beer fridge. It was a ledge. The whole place is a fridge." }],
      ['It Bleeds and Then It Freezes', 'fate', 'Nine crystals out of the mountain before the moon is full. The moon has been full for a fortnight. It is not supposed to do that.', 'get:gem:9', { n: 8, th: 'icec', el: 2, end: "Hold one up to the moon and the moon looks back." }],
      ['Dinner at Eight', 't', 'An invitation, darling. Black envelope, gold edge, the wax still warm. She wants us for dinner. I do not think we are the guests.', 'clear:3', { n: 7, th: 'redk', el: 2, end: "There were nine places laid. Eight of them had straws." }],
      ['The Pale Queen', 'knight', 'She has not eaten since the first night. She has been very polite about it. Mind your neck. Neigh-Neigh is staying home. He is mostly neck.', 'clear:1;boss:queen', { n: 6, th: 'redk', el: 2, end: '"It was never mine," she said. "I was minding it. For HER." And she looked up.' }],
      ['Three Flags', 'knight', "Nobody has ever planted the Order's flag on the last ridge. We have brought three, in case it is a long ridge.", 'cap:pole:3', { n: 7, el: 2, end: "You can see the tavern from up here. The light is on." }],
      ['I Only Shouted a Bit', 'dribbles', 'I only shouted a LITTLE bit, cuz. I shouted HELLO. It is all coming down. It is all coming down NOW.', 'clear:2;out:100', { n: 8, el: 2, end: "Half the mountain came down. There is a staircase under it. It goes up. It does not stop." }],
      ['The Crimson Moon', 'beeb', "It got tired of watching and it came down, lad. The MOON did. It's sat on the top with my tap in its teeth. I don't know either. Kegs.", 'clear:2;boss:moon', { n: 6, el: 3, tap: 8, end: "The eighth tap. It is cold, and it pulls a little, twice a day, like a tide." }]
    ],
    si: [
      ['Odd Mittens', 'spermaid', 'I knitted sixteen, sweetie. I have found eight.', 'get:mitt:8', { n: 7 }],
      ['Yellow Snow', 'tb', 'Oh god im pushing piss out of my dick', 'dig:5', { n: 7 }],
      ['Swans', 'bates', 'One ordered sixteen ice swans for a private function. One has been let down by the function.', 'smash:ice:16', { n: 7, th: 'icec' }],
      ['Soup Run', 'jessiah', 'Six flasks went over the edge with the man carrying them. He is fine. He is hungry. So is everybody else.', 'haul:flask:6', { n: 7, el: 1 }],
      ['Rolling', 'potbelly', 'It starts small, kid. That is how everything starts. Three snowballs, three holes.', 'putt:3:snow', { n: 7 }],
      ['He Told His Friends', 'amy', 'I built one. I gave him a carrot. I went in for a hot drink, and when I came out he had told his friends.', 'kill:snowman:10', { n: 7 }],
      ['Goat Huts', 'joff', "They've got HUTS. Little HUTS. With a little CHIMNEY. Blow them up, I can't BEAR it.", 'nest:den:4', { n: 8, el: 1 }],
      ['Bats, I Said', 'elden', 'Kaya says I have still got them. Twelve more, please. Bigger ones. Bring one back for Kaya.', 'kill:batP:12', { n: 7, th: 'redk' }],
      ['Black Roses', 'spermaid', 'Seven of the black ones from her garden. She grows them in something, sweetie. Do not look what.', 'get:rose:7', { n: 7, th: 'redk', dark: 1 }],
      ['Downhill', 'saba', 'Ten hoops. It is all downhill. It is a mountain. It is ALL downhill.', 'race:10', { n: 7 }],
      ['Light Sleepers', 'natty', 'Four goblets of beaten silver, and round each of them a vampire, sleeping, with its mouth open. How they SNORE.', 'sneak:cup:4:vampire', { n: 7, th: 'redk' }],
      ['Mister Foot', 'harold', 'Everybody calls him Big. I call him Mister. He does not care for either. He has very strong views on milk in first.', 'boun:yeti:Mister Foot', { n: 7, big: 1, el: 2 }]
    ],
    hu: [
      ['A Pint of Blood', 'lab', "She's been at the blood bank. She's been AT the blood bank. There's no bank.", 'hunt:queen', { th: 'redk' }],
      ['Lunar Cycle', 'fate', 'It went back up. It comes back down. It has worked out where the tavern is.', 'hunt:moon', {}],
      ['The White Stag', 'bigwad', "White hide. White antlers. Never seen one. Never seen one and lived. I'll have both.", 'hunt:stag', { lv: 81, big: 1, name: 'The White Stag', hue: [2.9, 3.3, 3.9] }],
      ['In From the Cold', 'knight', 'It has followed the smell of Neigh-Neigh up an entire mountain. He is flattered. He is also in the wardrobe.', 'hunt:beast', { lv: 83, big: 1, name: 'The Beast From the Cold', hue: [0.7, 1.05, 1.6] }],
      ['The Cold Load', 'amy', 'I know I said do not touch the hot one. DEFINITELY do not touch this one. You will not get your hand back.', 'hunt:hotload', { th: 'icec', lv: 85, big: 1, name: 'The Cold Load', hue: [0.4, 0.95, 1.9] }],
      ['Her Sister', 't', 'There is a sister, darling. There is always a sister. This one was not invited, and she has been nursing it for four hundred years.', 'hunt:queen', { th: 'redk', lv: 88, big: 1, name: "The Pale Queen's Sister", hue: [1.3, 0.55, 0.7] }],
      ['Bad Moon', 'fate', 'I saw it rising. I saw it coming DOWN. I do not see a third card.', 'hunt:moon', { lv: 91, big: 1, name: 'The Blue Moon', hue: [0.24, 1.2, 4.2] }],
      ['Nightcap', 'jizzelle', "She wants a drink and the moon wants a word. I've only got two hands and I'm using one of them to hold the door shut.", 'hunt:queen;hunt:moon', { lv: 94 }]
    ],
    pa: [
      ['Roped Together', 'knight', 'We go up together or we come down together. Neigh-Neigh prefers up. Two plates. Two of you.', 'both:4', { n: 9 }],
      ['The Sledge', 'beeb', "Four kegs to the top of a mountain, lad. They'll be cold when they get there. That's the only good thing about it.", 'push:sledge', { n: 9, el: 2 }],
      ['Ring Out', 'bonjo', 'The big bell on the ridge tells people where the door is. I have always wanted to be that bell. Protect it.', 'hold:bell9:5', { n: 7, el: 3 }],
      ['Cold Hands, Warm Keg', 'dribbles', 'At least you are not cold NOW, cuz!', 'fuse:5', { n: 9, th: 'icec', el: 2 }],
      ['Fire Watch', 'jessiah', 'Six fires, one night, and a great many people who cannot feel their feet. Stay near each other. That is all warmth is.', 'warm:6', { n: 9, lv: 80, el: 3 }],
      ['The Queen and the Moon', 't', 'They have both turned up in the same dress, darling.', 'both:1;boss:queen;boss:moon', { n: 7, th: 'redk', lv: 90, el: 3 }]
    ],
    se: [
      ['One Star, Would Not Climb Again', 'kaya', 'The yetis have left us a review. They said the coffee was cold. It was UP A MOUNTAIN.', 'get:flask:5;kill:yeti:6', { n: 7, lv: 76, rich: 1 }],
      ['Snow Globe', 'dribbles', 'I shook it, cuz. Now we are IN it. Nobody shake it again.', 'clear:6', { n: 8, lv: 80, tiny: 1 }],
      ['The Lake That Looks Back', 'judge', 'Look into the ice and something looks out. Light, or shadow? It is you. It is only ever you. There are six of you.', 'kill:double9:6;boun:double9:The Better You', { n: 7, th: 'icec', lv: 84, dark: 1 }],
      ['Eclipse', 'fate', 'For two minutes there is no light at all, and everything that hates the light comes out to stretch its legs.', 'last:120;boss:moon', { n: 6, lv: 90, red: 1, el: 9 }]
    ]
  });
  S.addQ('blu', {
    st: [
      ['There Is Somebody in My House', 'blumhead', 'That is MY castle. I come in here for ONE drink, and somebody moves in, puts on my dressing gown and starts being ME. Badly. Throw him out.', 'clear:3', { n: 7, end: "All the portraits have been repainted. The new one is smiling. It does not suit him." }],
      ['The Butlers Did It', 'bonjo', 'TEN butlers, and not one of them has opened a door since noon. I feel faint. Do something about it.', 'kill:butler:10', { n: 7, end: "In every waistcoat pocket was a card. HAPPY BIRTHDAY SIR. Nobody had signed them." }],
      ['Top Secret', 'lab', "He's got plans. Secret ones. I know, because they've got SECRET on them. Eight of them. Mind the jam.", 'get:file:8', { n: 7, el: 1, end: "Page one: BE ME. Page two: BE MORE OF ME. Page three is a list of people who did not come to his party." }],
      ['The Turncoat', 'jizzelle', "One of his own wants out, darling. He'll be the one crying behind the topiary. Bring him here. I've a hat ready.", 'walk:mole', { n: 8, th: 'bgard', el: 1, end: '"There are two of him," he says. "There WERE two. I think there are more."' }],
      ['They Have All Got the Same Face', 'spermaid', 'They are down there in rows, sweetie, and every one of them has got his face on. I grow things. I do NOT grow those.', 'nest:blum:5', { n: 9, th: 'blab', el: 1, end: 'The last one opened its eyes and said, "I am the real one." They all say that.' }],
      ['Solid Gold', 'dribbles', 'SIX solid gold statues of himself, cuz! I licked one! It is not gold! I do not know WHAT it is! Blow them up!', 'blow:blum:6', { n: 8, el: 1, end: "Chocolate. They were chocolate. That explains the ants." }],
      ['By the Dots', 'potbelly', 'Every light in that lab is a button, kid, and every button is the wrong one. Four boxes. Do them by the dots.', 'turn:fbox:4:o;clear:1', { n: 8, th: 'blab', el: 2, end: "The big tank drained. There was a bed in it. A single." }],
      ['Many Happy Returns', 'greebo', 'He made himself a cake, because nobody else was going to. Then he waited. Then the CAKE got angry. I tried to eat it. It tried back.', 'clear:1;boss:cake', { n: 6, el: 2, end: "There were a hundred chairs out. There was one hat." }],
      ['Nobody Should Eat Alone', 'jessiah', 'A table laid for a hundred, and it has all gone cold. I do not like him. But take what is left to whoever is left.', 'serve:tea:7', { n: 7, el: 1, end: "They ate. One of them said thank you. One of them asked if he was all right." }],
      ['He Has Been Done in Hedge', 'natty', 'He has had himself carved in LEAF. By night the hedges walk, and the shears have handed in their notice.', 'kill:topiary:7', { n: 7, th: 'bgard', el: 2, end: "The gardener had left a note. IT GROWS BACK. IT ALWAYS GROWS BACK." }],
      ['Under His Bed', 'judge', 'Beneath the castle there is a bed, and beneath the bed there is the thing he is afraid of. It is very large. It has his face.', 'clear:3', { n: 7, th: 'blair', el: 3, end: "It is warm down here. It is growing. It has been listening." }],
      ['Blumhead, Blumhead and Blumhead', 'beeb', "He'll go down once, lad, and you'll think that's that. He'll go down twice, and you'll think THAT'S that. My tap's in the third one.", 'clear:2;boss:blumhead', { n: 6, th: 'blair', el: 3, tap: 9, end: 'The ninth tap. Blumhead stood and looked at what was left. "I would have come," he said. "To the party. If I had asked me."' }]
    ],
    si: [
      ['Blow Them Out', 'harold', 'Nine candles, all still lit, and nobody has made a wish. Shocking waste. Bring them here. I have several.', 'get:bcan:9', { n: 7 }],
      ['To Him, From Him', 'spooge', 'Six presents. He bought them himself. He wrapped them himself. He has written TO: ME on them. I am going to cry, please stand back.', 'haul:gift:6', { n: 7, el: 1 }],
      ['Gnomes', 'dribbles', 'Eighteen garden gnomes, cuz, and they have all got his little FACE on. Smash! Smash smash smash!', 'smash:gnome:18', { n: 7, th: 'bgard' }],
      ['Bottled', 'bigwad', "Four vials of whatever he's growing in there. For the forge. Guards are asleep on it. Weird place to sleep.", 'sneak:vial:4:blumguard', { n: 7, th: 'blab' }],
      ['Heads Will Roll', 'potbelly', 'He had some spares made, kid. Three holes. Keep your eye on the ball. It is keeping its eye on you.', 'putt:3:head', { n: 7 }],
      ['Eye Test', 'amy', 'Eight of them, floating about, never blinking. I threw chilli in one. I am not sorry. It BLINKED.', 'kill:blumeye:8', { n: 7, th: 'blab' }],
      ['Fireworks', 'fate', 'He has wired the whole laboratory to go off at midnight, so that everybody will look up at the same time. There is nobody to look up.', 'bomb:5', { n: 7, th: 'blab', el: 1 }],
      ['Weeding', 'harold', 'Eight of them have come up between the roses. They hum. They do not know the words either.', 'kill:blumspore:8', { n: 7, th: 'bgard' }],
      ['He Never Did Get the Floor Done', 't', 'A hundred guests did not come, and that floor is STILL a disgrace. Cream, darling. Both rooms.', 'paint:75', { n: 7, el: 1 }],
      ['Seven Candles', 'judge', 'He sits in the dark so that he cannot see who is not there. Light them anyway.', 'lamp:7', { n: 8, dark: 1, el: 1 }],
      ['Head of Security', 'saba', 'He has never been hit. He says. I have also never been hit. There can be only one. Go and hit him.', 'boun:blumguard:The Head of Security', { n: 7, el: 2 }],
      ['Private Function', 'tb', 'suck your own and fuck your own', 'chase:6', { n: 7, el: 2 }]
    ],
    hu: [
      ['Leftovers', 'greebo', 'There was some left. I put it in the fridge. I do not have a fridge. I do not know whose fridge that was.', 'hunt:cake', {}],
      ['He Has Grown Back', 'blumhead', 'Oh, GOOD. He has grown back. I have never once grown back. I have had this knee for eleven years.', 'hunt:blumhead', { th: 'blair' }],
      ['With Interest', 'lab', "The Landlord's here about the castle. He says it's his. He says everything's his. He's got it in writing. It's his writing.", 'hunt:landlord', { lv: 88, big: 1, name: 'The Landlord, With Interest', hue: [1.3, 1.1, 0.5] }],
      ['The Reunion', 'harold', 'All of them in the same room again. They have not spoken since the castle. They are speaking now. All of them. ALL of them.', 'hunt:legion', { lv: 90, big: 1, name: 'The Legion, Reunited', hue: [0.8, 0.6, 1.5] }],
      ['The Night Queen', 'joff', "A HEDGE maze. In the DARK. Full of WASPS. I don't know why I keep coming OUT.", 'hunt:wasp', { th: 'bgard', lv: 91, big: 1, name: 'The Night Queen', hue: [0.9, 0.5, 1.7] }],
      ['Second Layer', 'greebo', 'There was another layer. There is ALWAYS another layer. It has got marzipan. Nobody even LIKES marzipan.', 'hunt:cake', { lv: 94, big: 1, name: 'The Great Cake, Second Layer', hue: [1.3, 1.15, 0.6] }],
      ['More of Me', 'blumhead', 'There are SEVERAL now. I passed two on the stairs. They were getting ON. I have never got on with anybody.', 'hunt:blumhead', { th: 'blair', lv: 97, big: 1, name: 'Blumhead, Again', hue: [0.6, 1.1, 1.3] }],
      ['Gatecrashers', 'jizzelle', "The cake and the Landlord. Nobody invited either of them, darling, and they're the only two who came.", 'hunt:cake;hunt:landlord', { lv: 99 }]
    ],
    pa: [
      ['After You', 'bonjo', 'No, after YOU. No, I insist. Five doors. We could be here all night. Oh, I do hope so.', 'both:5', { n: 10 }],
      ['Take the Throne', 'bigwad', "He's not using it. I want it for the forge. My back's been bad.", 'push:throne9', { n: 9, el: 3 }],
      ['Cut the Cake', 'greebo', 'I have saved ONE cake. One GOOD cake. Everything in the castle wants it. I want it. Help me to not want it.', 'hold:cake9:5', { n: 7, el: 3 }],
      ['Bring the House Down', 'dribbles', 'Six walls! One after another! This is what I was BORN for, cuz! Here, hold this!', 'fuse:6', { n: 10, th: 'blab', el: 3 }],
      ['Testing, Testing', 'blumhead', 'He is BROADCASTING. In my VOICE. It is going out to the whole valley and nobody has complained. That is the worst part.', 'cap:tele:4', { n: 8, th: 'bgard', lv: 87, el: 3 }],
      ['Plus One', 'jizzelle', 'It says plus one on the invitation. He has put himself.', 'both:1;boss:cake;boss:blumhead', { n: 7, lv: 96, el: 3 }]
    ],
    se: [
      ['The Good Chair', 'blumhead', 'There is a room I have never told anybody about. It has got a good chair in it. If you tell anybody about the chair I will know.', 'dig:4;boun:mimic:The Good Chair', { n: 7, lv: 83, rich: 1, big: 1 }],
      ['Inside the Tank', 'dribbles', 'I fell in, cuz. It is BIGGER on the inside. Or I am smaller. It tastes of grapes.', 'clear:6', { n: 8, th: 'blab', lv: 87, tiny: 1 }],
      ['His Other Face', 'judge', 'He keeps it in a box. At night he puts it on and is somebody else. Somebody popular.', 'kill:double9:6;boss:king', { n: 7, lv: 91, dark: 1 }],
      ['All Right. One Party', 'blumhead', 'All right. ONE party. Everybody who turned up last time. I have bought crisps.', 'last:80;boss:cake;boss:king;boss:blumhead', { n: 5, lv: 97, red: 1, el: 9 }]
    ]
  });
  S.addQ('voi', {
    st: [
      ['Nothing There', 'beeb', "Nine taps back, lad, and she's pouring into a bucket. The tenth went through the bottom of everything. I've left the door open. Don't look down. There isn't one.", 'clear:3', { n: 7, end: "There is somebody asleep in the sky. He is snoring. That is what all the shaking is." }],
      ['What Happened Last Night', 'harold', "Everybody's had one. A night with a hole in it. This is where the holes go. Nine bits of yours, dear. Let us see if they fit.", 'get:shard:9', { n: 8, end: "It is the tavern. It is two hundred years ago, and it is opening night. The barrel is full. There is a very large man at the bar." }],
      ['Shut That Door', 'judge', 'It is not light. It is not shadow. It is a DRAUGHT. Shut them, before somebody gets up to see who left them open.', 'cap:rift:4', { n: 8, el: 1, end: 'He turned over. He said, "WHO is DRIPPING?"' }],
      ['You Left You There', 'jizzelle', "There's somebody out there in your clothes, darling, singing. You left you there. Go and fetch you.", 'walk:earlier', { n: 8, th: 'wrong', el: 1, end: '"He drank the lot," you tell you. "The whole barrel. It has not GOT a bottom, and he found it."' }],
      ['The Other Side of the Door', 'bonjo', 'I opened our door and it was our door, from the other side. Everything is where it should be and none of it is right. Somebody is still serving.', 'clear:3', { n: 7, th: 'wrong', el: 2, end: "Somebody has chalked on the board, in our writing: PLEASE. KEEP. IT. DOWN." }],
      ['Empties', 'saba', 'Every bottle anybody ever left on a wall. They have all come back. They are empty and they are FURIOUS.', 'kill:bottle:12', { n: 7, th: 'wrong', el: 2, end: "Each of them had one sip left in the bottom. They were saving it for him." }],
      ['He Can Hear Them', 'fate', 'Every tick is a hammer. Stop the clocks, in the order they were wound, and he may not turn over again.', 'turn:clock:5:o', { n: 8, th: 'wrong', el: 2, end: "It went quiet. Then, a long way off, a drip." }],
      ['It Has Been Looking at You', 'judge', 'The Void is not the place. It is what LIVES in the place. It has been looking at you the whole time. It would like to be looked at back.', 'clear:1;boss:void', { n: 6, el: 2, end: '"He threw them," it said. "All ten. As far as he could. It was the drip. He could not bear the DRIP."' }],
      ['The Hammering', 'amy', "I gave a man a dynamite once, and this is what he said it was like in his head. Well, now you're in one. Do something about the hammering.", 'kill:ache:10', { n: 7, th: 'sore', el: 2, end: "It is quieter. He has put a pillow over his face. The pillow is the size of Ejaculand." }],
      ['Two, With Some Water', 'spermaid', 'Poor thing. Has nobody taken him anything? Seven of the big white ones, sweetie. Leave them where he can reach.', 'haul:pill:7', { n: 8, th: 'sore', el: 3, end: 'He took them. He did not open his eyes. He said, "Thanks, love."' }],
      ['Hair of the Dog', 'beeb', "There's only one thing for a head like that, and it's the thing that did it. Push the barrel up to the bed, lad. All of it. We'll need all of it.", 'push:barrel', { n: 9, el: 3, end: "He sat up. The stars moved over to let him." }],
      ['The Hungover God', 'beeb', "That's him. Opening night. Drank me dry, slept on it, and woke up to a drip. He's got the last one in his fist. He's not a bad lad. He just needs to be sick.", 'clear:1;boss:god', { n: 6, el: 3, tap: 10, end: "He was sick. It took a while. Then he said sorry to everybody, one at a time, by name, and asked if we did breakfast." }]
    ],
    si: [
      ['Photographic Evidence', 'lab', "Eight photos. Of you. Doing THAT. I've not looked. I've looked at seven.", 'get:snap:8', { n: 7 }],
      ['The Best Song There Ever Was', 'pulsar', 'I had it, friend. I had the whole thing. Then I woke up. Nine notes of it are still out there.', 'get:tune:9', { n: 7 }],
      ['Smashed', 'jizzelle', "Twenty of them, darling, and for once I don't want the glasses back.", 'smash:glass:20', { n: 7, th: 'wrong' }],
      ['Hands Off', 't', 'Eight of them, coming up through the floor, and not one of them has said please.', 'kill:hand:8', { n: 7 }],
      ['While They Sleep', 'spermaid', 'Even a headache has to lie down, sweetie. Take the tablets out from under them. Ever so gently.', 'sneak:pill:4:ache', { n: 7, th: 'sore' }],
      ['Last Orders', 'beeb', "They've been waiting two hundred years at those tables, lad. Eight pints. And smile.", 'serve:pint:8', { n: 8, th: 'wrong', el: 1 }],
      ['That Drip', 'knight', 'We can hear it too. We could not hear it before. Now we can hear nothing else. Five valves. Neigh-Neigh begs you.', 'turn:valve:5', { n: 7, th: 'sore', el: 1 }],
      ['There Is No Down', 'dribbles', 'Twelve hoops, cuz, and nothing under any of them! If you fall off, tell me what is there!', 'race:12', { n: 8 }],
      ['Overdose', 'bigwad', "Six aspirins. Size of a cart. He can't swallow them like that. Nobody could. Break them up.", 'blow:pill:6', { n: 8, th: 'sore', el: 2 }],
      ['Like Nobody Is Watching', 'pulsar', 'Somebody IS watching. The floor is. Do what it says, friend. Four rounds. It has had two hundred years to practise.', 'dance:4', { n: 7, th: 'wrong', disco: 1, el: 2 }],
      ['The Ex', 'spooge', 'She said ten feet. It was my IDEA to say ten feet. She is a LOT closer than ten feet.', 'boun:wraith:The Ex', { n: 7, big: 1, el: 2 }],
      ['So', 'tb', 'im so fucked right now', 'last:90', { n: 7, th: 'sore', el: 2 }]
    ],
    hu: [
      ['Stare Back', 'judge', 'It blinked last time. It has not forgiven you. I thought you should know. I thought IT should know that you know.', 'hunt:void', {}],
      ['Relapse', 'beeb', "Somebody gave him a shandy, lad. ONE shandy. He's back in bed and he's taken the roof with him.", 'hunt:god', {}],
      ['Final Draft', 'dribbles', 'I have done NOTHING to it this time. I have not even LOOKED at it. My screwdriver just happens to be in it.', 'hunt:sperm', { th: 'sore', lv: 97, big: 1, name: 'The Sperminator, Final Draft', hue: [0.6, 0.9, 1.7] }],
      ['The First Kraken', 'harold', 'Everything comes from somewhere. That one came from HERE. The others are its fingernails.', 'hunt:kraken', { th: 'brink', lv: 98, big: 1, name: 'The First Kraken', hue: [0.55, 0.4, 1.3] }],
      ['The Last Neck', 'fate', 'I dealt him a fourth time. He looked at the card, and he looked at me, and he said he would be back for the DECK.', 'hunt:execu', { lv: 99, big: 1, name: 'The Executioner of Everything', hue: [0.5, 0.45, 1.1] }],
      ['Wide Awake', 'lab', "It's got both eyes open. I didn't know it had both eyes. I've run out of forms.", 'hunt:void', { lv: 100, big: 1, name: 'The Void, Wide Awake', hue: [1.6, 0.5, 0.6] }],
      ['Day Two', 'jizzelle', "Everybody says it's the second day that gets you. Nobody says what it does to a GOD.", 'hunt:god', { lv: 100, big: 1, name: 'The Hungover God, Day Two', hue: [0.75, 1.15, 0.7] }],
      ['Nothing, and Then Him', 'fate', 'Two cards left. One of them is blank. The other one is asleep.', 'hunt:void;hunt:god', { lv: 100 }]
    ],
    pa: [
      ['Out of Body', 'judge', 'Be in two places. It is not difficult. Most people manage it by the fourth drink.', 'both:5', { n: 10 }],
      ['Same Again', 'beeb', "Ten kegs, lad, from the other cellar into ours. Don't ask what year it is. Don't drink any of it.", 'haul:keg:10', { n: 9, th: 'wrong', el: 3 }],
      ['The One That Drips', 'beeb', "That's the one. That's the drip. Stand in front of it, and don't let any of them near it, and for God's sake don't let HIM hear it.", 'hold:tap9:6', { n: 7, el: 3 }],
      ['Bang, Bang, Bang', 'amy', 'Six walls in the middle of a headache. He is going to feel every single one of these. Sorry, love!', 'fuse:6', { n: 10, th: 'sore', el: 3 }],
      ['Cover Our Tracks', 'pulsar', 'We were never here. Cream all of it, friend. Eighty per cent. Nobody checks the corners.', 'paint:80', { n: 7, th: 'wrong', lv: 95, el: 3 }],
      ['Double Vision', 'saba', 'There are two of them. There might be four of them. Hit the ones in the middle.', 'both:1;boss:void;boss:god', { n: 7, lv: 100, el: 3 }]
    ],
    se: [
      ['Who It Is For', 'jizzelle', 'That stool at the end was empty before I got here. It was empty before the tavern was. I keep it wiped. I would like to know who I am wiping it for.', 'clear:3;get:shard:6', { n: 7, th: 'wrong', lv: 92, rich: 1 }],
      ['A Very Small Void', 'dribbles', 'I have found a little one, cuz! It is ever so sweet! It is trying to end everything! LOOK at it!', 'clear:6', { n: 8, lv: 95, tiny: 1 }],
      ['The First Five', 'beeb', "Everybody who ever had one of my taps wants another word. One after another, lad. No breaks. I'll keep a pint warm.", 'boss:rot;boss:kraken;boss:sperm;boss:tb;boss:coaster', { n: 5, lv: 98, el: 9 }],
      ['The Other Five', 'beeb', "And there's the rest of them. That's all ten. After this I've nothing left to ask you for. I'll think of something.", 'boss:king;boss:crabs;boss:moon;boss:blumhead;boss:god', { n: 5, lv: 100, el: 9 }]
    ]
  });
})();
