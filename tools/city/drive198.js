/* ---- update 198 (his ask: "maybe some dialog while driving too, i want it to really tell a bit of background in to the
   character through standard conversation with cumhead and about the mission"): on the way to a job, once you have
   been driving for a few seconds, Cumhead and whoever gave you the job talk: in the car if they are riding with you,
   on the phone if not. Each character has their own conversations about who they are and how they got here; you hear
   the next one each job. Nothing stops for it: you keep driving. ---- */
var DRIVE198 = {
  lab: [
    [['cumhead', 'How did you end up sheriff anyway, Laboozie?'], ['lab', 'Nobody else applied. I turned up to the interview in a cowboy hat I found in a skip. They gave me the badge on the spot.'], ['cumhead', 'That is not how jobs work.'], ['lab', 'It is in Cum City, Mister Mayor. Look at you. You are the mayor.']],
    [['lab', 'Do you know why they call me Shithead, Mister Mayor?'], ['cumhead', 'I have a few guesses.'], ['lab', 'My first arrest. I chased a pigeon thief across the Clubhouse roof and fell through the skylight into the toilets. Head first.'], ['lab', 'I still caught him. Well, the pigeon caught him. Long story.']],
    [['cumhead', 'You ever think about leaving Cum City?'], ['lab', 'Once. I got as far as the airport, bought a ticket, sat down, and realised there would be nobody to keep the peace.'], ['lab', 'Then I realised I do not keep the peace. Then I went home anyway. This place grows on you, like a rash.']] ],
  tb: [
    [['cumhead', 'So, TB. How long have you been making the pills?'], ['tb', '__T2'], ['cumhead', 'Right. Since you were a kid. Got it.'], ['tb', '__T2']],
    [['tb', '__T2'], ['cumhead', 'Are the gimps paid, or do they just... stay?'], ['tb', '__T2'], ['cumhead', 'I will take that as they just stay.']],
    [['cumhead', 'The Brothers Load. You really know them?'], ['tb', '__T2'], ['cumhead', 'You were in the first line-up? On tambourine?'], ['tb', '__T2'], ['cumhead', 'I am never asking you anything again.']] ],
  greebo: [
    [['cumhead', 'Greebo, how long have you had Sir Johnathan?'], ['greebo', 'He turned up in my kitchen ten years ago, sat on the dough and refused to move. I made the pies round him.'], ['greebo', 'Best batch I ever made. He has been head of quality control ever since.']],
    [['cumhead', 'What is actually in the pies, Greebo?'], ['greebo', 'Love, Mister Mayor. Love, flour, and a secret ingredient my nan took to her grave.'], ['cumhead', 'So you do not know what is in them.'], ['greebo', 'I know what is in them. I just do not like to say it out loud.']],
    [['greebo', 'Did you know I trained in Paris?'], ['cumhead', 'Really?'], ['greebo', 'No. I trained in the back of a chip van in Cum Hills. But I tell people Paris and they pay double.']] ],
  spermaid: [
    [['cumhead', 'Why did you leave the Sperm Isles, Spermaid?'], ['spermaid', 'Sweetie, the isles are lovely, but there is only so much sea a girl can look at. The city has people, and people need looking after.'], ['spermaid', 'My sisters think I am mad. They are probably right. They usually are.']],
    [['spermaid', 'Do you know where holy cream comes from, sweetie?'], ['cumhead', 'I really do not want to know.'], ['spermaid', 'It is blessed at the font in my Sanctum, every full moon. By me. In a very nice hat.'], ['cumhead', 'Oh. That is actually quite sweet.']],
    [['cumhead', 'Do your sisters ever come to the mainland?'], ['spermaid', 'Once a year, for the Ejaculand fireworks. They take up a whole row on the big wheel and sing the entire time.'], ['spermaid', 'Steve loves it. Well, I think he does. He grins either way.']] ],
  amy: [
    [['cumhead', 'Amy, where did the chilli start?'], ['amy', 'My dad made it. Mild, hot or dynamite, same as now. Except his dynamite was mild.'], ['amy', 'I fixed that. First pot I made, the fire brigade came. I have been chasing that feeling ever since.']],
    [['amy', 'Do you know how many cook-offs I have won?'], ['cumhead', 'Most of them?'], ['amy', 'All of them. Twelve years. The trophy cabinet melted last summer. I put the trophies in a pot instead.']],
    [['cumhead', 'Do you ever eat anything that is not spicy?'], ['amy', 'Once. A plain cheese sandwich, at a funeral.'], ['amy', 'Worst day of my life. And I mean the sandwich, not the funeral.']] ],
  saba: [
    [['cumhead', 'Saba, why hitless runs?'], ['saba', 'Anyone can win if they get hit a hundred times, my friend. To never be touched? That is art.'], ['saba', 'Also, I am old. Getting hit hurts now.']],
    [['cumhead', 'How did you end up running a gun shop?'], ['saba', 'I streamed games for twenty years. The chat kept asking where I got my guns. In the games.'], ['saba', 'I told them a little shop in Cum City. Then so many people came looking, I had to open one.']],
    [['saba', 'You drive like you have played too many games, my friend.'], ['cumhead', 'Is that bad?'], ['saba', 'No. It is the only way to drive in Cum City. The ones who drive properly never get anywhere.']] ],
  joff: [
    [['cumhead', 'Joff, why pineapple?'], ['joff', 'Because everyone told me no. My first boss fired me for it. My second boss fired me for it.'], ['joff', 'So I opened my own place, and now the pineapple stays. Fight me.']],
    [['joff', 'Do you know what the worst delivery I ever did was?'], ['cumhead', 'Go on.'], ['joff', 'Blumhead\'s castle. He ordered forty pizzas, no pineapple, then made me watch him pick the cheese off.'], ['joff', 'I still have nightmares. Cheese everywhere.']],
    [['cumhead', 'You ever think about making normal pizza?'], ['joff', 'I made one once, just to see.'], ['joff', 'I cried the whole time. Ali found me in the walk-in fridge hugging a pineapple.']] ],
  beeb: [
    [['cumhead', 'How long have you had the pub, Beeb?'], ['beeb', 'Thirty years, lad. My dad had it before me, and his dad before him. Same stools. Same sticky floor.'], ['beeb', 'Same regulars, some of them. Old Dennis has not left since nineteen ninety-four.']],
    [['beeb', 'You know the best thing about a pub, lad?'], ['cumhead', 'The beer?'], ['beeb', 'Nobody asks you how you are. They just pour the next one. That is love, that is.']],
    [['cumhead', 'Why do they call you Uncle Beeb?'], ['beeb', 'I was everybody\'s uncle, lad. I bought every kid on the street an ice lolly every summer.'], ['beeb', 'Those kids grew up and now they drink in my pub. Best investment I ever made.']] ],
  harold: [
    [['cumhead', 'Harold, were you always a tea man?'], ['harold', 'I was a chemist at Spunk Brain Labs for twenty years. Dreadful place. No biscuits.'], ['harold', 'So I left, opened a tea party, and now I do my experiments in the pot. Splendid!']],
    [['harold', 'Do you know the secret to a perfect cup of tea?'], ['cumhead', 'Milk in first?'], ['harold', 'Heavens, no. Patience, a warm pot, and a pinch of something that is probably illegal.']],
    [['cumhead', 'Is Sir Johnathan your cat or Greebo\'s?'], ['harold', 'Greebo\'s, officially. But he comes to me for tea every afternoon at four. On the dot.'], ['harold', 'Between us, I think he prefers my scones. Do not tell Greebo. He would have kittens.']] ],
  kaya: [
    [['cumhead', 'How did you and Elden end up running the cafe together?'], ['kaya', 'He was the cook, I was the waitress, the owner ran off with the till!'], ['kaya', 'So we just kept opening up every morning. Nobody ever told us to stop. That was six years ago!']],
    [['kaya', 'Elden talks more than you think, you know!'], ['cumhead', 'Does he?'], ['kaya', 'Every morning he says one word. Yesterday it was "milk." The day before it was "eggs." It is like poetry!']],
    [['cumhead', 'How many coffees do you drink a day, Kaya?'], ['kaya', 'Today? Eleven! But it is only lunchtime!'], ['kaya', 'Elden says I vibrate. I think that is a compliment!']] ],
  elden: [
    [['cumhead', 'Where did you learn to cook, Elden?'], ['elden', 'The army.'], ['cumhead', 'Which army?'], ['elden', 'Doesn\'t matter.']],
    [['cumhead', 'You and Kaya. Are you two...'], ['elden', 'No.'], ['elden', 'Hm.'], ['elden', 'Maybe.']],
    [['elden', 'The cleaver was my dad\'s.'], ['cumhead', 'Was he a chef too?'], ['elden', 'Butcher.'], ['elden', 'Best sausages in Cum City. I still use his recipe.']] ],
  ali: [
    [['cumhead', 'Ali, why garlic?'], ['ali', 'My grandmother put garlic in everything. Soup, bread, cake, my school lunches. I smelled like a kitchen until I was twenty.'], ['ali', 'People laughed. Now they queue round the block for it. Who is laughing now?']],
    [['ali', 'Do you know the problem with being the garlic woman?'], ['cumhead', 'Nobody wants to kiss you?'], ['ali', 'Exactly. My last three dates walked out before the starter.'], ['ali', 'Their loss. More garlic bread for me.']],
    [['cumhead', 'You and Joff are friends, right?'], ['ali', 'He is my best friend. We met fighting over the last crate of onions at the market.'], ['ali', 'I won. He cried. I gave him a pineapple to cheer him up. Now he will not stop.']] ],
  potbelly: [
    [['cumhead', 'Why are the cabinets free, Potbelly?'], ['potbelly', 'When I was a kid I never had coins, kid. I watched the other kids play through the window.'], ['potbelly', 'So when I opened my arcade, I took the coin slots out. Nobody stands at my window.']],
    [['potbelly', 'You want to know my high score, kid?'], ['cumhead', 'Go on.'], ['potbelly', 'Meatnado. Nine million. Thirty-one hours straight. I had to be cut out of the chair.'], ['potbelly', 'Worth it.']],
    [['cumhead', 'Do you make any money at all?'], ['potbelly', 'The cartridges, kid, and the snacks. I sell a lot of snacks.'], ['potbelly', 'Mostly to myself, if I am honest.']] ],
  pulsar: [
    [['cumhead', 'Pulsar, where did you come from, originally?'], ['pulsar', 'The sea, friend. I washed up on Seamen Beach one morning with a pair of headphones round three of my arms.'], ['pulsar', 'Nobody knows how. I do not ask. Vibes do not need answers.']],
    [['pulsar', 'Do you know why everything I do is free, friend?'], ['cumhead', 'Because you are nice?'], ['pulsar', 'Because money cannot dance. Also I have no pockets. I am an octopus.']],
    [['cumhead', 'Do you play every instrument at once?'], ['pulsar', 'Eight arms, eight decks, friend. Seven when I am eating a kebab.'], ['pulsar', 'Brothers Load asked me to join once. I said I only play solo. All of me.']] ],
  bonjo: [
    [['cumhead', 'Bonjo, how did you get into leather?'], ['bonjo', 'Welcome, welcome, to my life story. I was a cobbler\'s apprentice. Shoes, shoes, shoes, all day.'], ['bonjo', 'One day I made a jacket instead. The cobbler fainted. I never looked back.']],
    [['bonjo', 'Do you know what makes leather beautiful?'], ['cumhead', 'The cow?'], ['bonjo', 'The life it has lived after. Every scuff is a story. Every stain is a party.'], ['bonjo', 'Most of my stains are from parties.']],
    [['cumhead', 'You always open the door for everyone.'], ['bonjo', 'My mother taught me. Welcome, welcome, let me get the door. Even when there is no door.'], ['bonjo', 'Especially when there is no door.']] ],
  t: [
    [['cumhead', 'T, how did you start the Hussy House?'], ['t', 'Darling, I was the girl once. Then I was the girl who ran the girls.'], ['t', 'Then I bought the building. Now nobody tells my girls what to do except my girls.']],
    [['t', 'You know what I like about you, darling?'], ['cumhead', 'My shirt?'], ['t', 'You never ask my girls for a discount. And you always say thank you. Manners are very sexy.']],
    [['cumhead', 'Does T stand for anything?'], ['t', 'Trouble, darling. Or Tuesday. Depends who you ask.'], ['t', 'My mother just called me T. She was a busy woman.']] ],
  jessiah: [
    [['cumhead', 'Jessiah, why the soup kitchen?'], ['jessiah', 'I was hungry once. For a long time. A woman in the cathedral gave me soup and asked for nothing.'], ['jessiah', 'I have been paying it back every day since. One bowl at a time, droplet.']],
    [['jessiah', 'Do you pray, droplet?'], ['cumhead', 'Not really.'], ['jessiah', 'That is fine. I pray enough for this whole city. God and I have an arrangement.']],
    [['cumhead', 'What is in the soup?'], ['jessiah', 'Whatever the city gives. Vegetables from the farm, bread from the bakery, a bone from Elden.'], ['jessiah', 'Once, a whole goose. We do not talk about the goose.']] ],
  natty: [
    [['cumhead', 'Natty, how long have you been making blades?'], ['natty', 'Since my hands could hold a hammer. My mother forged swords. Her mother forged swords.'], ['natty', 'I forge everything. Swords, knives, cleavers. Elden\'s cleaver is mine.']],
    [['natty', 'Do you know why a blade must be named?'], ['cumhead', 'So you can shout it?'], ['natty', 'So it knows who it serves. Your blade has no name yet. It is waiting for you to earn one.']],
    [['cumhead', 'Why do they call you Nattyboro?'], ['natty', 'Natty is my name. Boro is the forge I was born beside.'], ['natty', 'The Boro forge, at the old quarry. The Bone Pit, they call it now. It was prettier then.']] ],
  fate: [
    [['cumhead', 'Fate, do the cards ever get it wrong?'], ['fate', 'Never. People get the cards wrong. The cards are patient. They wait for you to understand.']],
    [['fate', 'I drew your card, the day you arrived.'], ['cumhead', 'What was it?'], ['fate', 'The Fool. Walking off a cliff, smiling.'], ['fate', 'It is my favourite card.']],
    [['cumhead', 'Where did you get the deck?'], ['fate', 'It found me, in the cemetery chapel, on a stormy night. Under the altar. Dry as bone.'], ['fate', 'It has never been shuffled by anyone but me. It does not let them.']] ],
  judge: [
    [['cumhead', 'Judgement, what is light and shadow, really?'], ['judge', 'Every choice has a price. The light pays it in daylight, where all can see.'], ['judge', 'The shadow pays it later, where nobody looks. Both pay. Always.']],
    [['judge', 'You have made many choices, mayor.'], ['cumhead', 'Good ones, I hope.'], ['judge', 'There are no good choices. Only paid ones. Yours are paid, so far.']],
    [['cumhead', 'Were you ever an actual judge?'], ['judge', 'Once. In a court of law. I sentenced a man to the light.'], ['judge', 'He thanked me. That is when I knew I was in the wrong job.']] ],
  bates: [
    [['cumhead', 'Master Bates, how did you get into meditation?'], ['bates', 'One was a banker. One shouted at screens for twenty years. One collapsed in the bank vault.'], ['bates', 'When one woke up, one decided to clear one\'s head. One has been clearing it ever since.']],
    [['bates', 'One must ask you something.'], ['cumhead', 'Go on.'], ['bates', 'Do you ever just sit, and do nothing, and think of nothing?'], ['cumhead', 'Not on purpose.'], ['bates', 'One envies you.']],
    [['cumhead', 'You still look after the bank, don\'t you?'], ['bates', 'One guards the vault. One no longer shouts at it.'], ['bates', 'Money is just paper with worries printed on it. One keeps the worries locked up.']] ],
  steve: [
    [['cumhead', 'Steve, how long have you run Ejaculand?'], ['steve', '...'], ['cumhead', 'Since it opened. Right. Makes sense.']],
    [['steve', '...'], ['cumhead', 'Your favourite ride is the coaster? Me too.'], ['steve', '...'], ['cumhead', 'No, I am not getting on it with you at night. Not again.']],
    [['cumhead', 'Do you ever stop grinning, Steve?'], ['steve', '...'], ['cumhead', 'That was the longest pause I have ever heard. I am going to take that as a no.']] ]
};
(function () {
  function dur(who, text) { var k = window.voiceKey198 ? voiceKey198(who, text) : ''; return (window.CCNVDUR && CCNVDUR[k]) || Math.max(2.4, text.length * 0.065); }
  function nameOf(w, phone) { var n = w === 'cumhead' ? CAST.cumhead.name : CAST[w] ? CAST[w].name : w; return phone && w !== 'cumhead' ? n + ' (phone)' : n; }
  var sm = stepMission; stepMission = function (dt) { var r = sm.apply(this, arguments); try {
    var D = G.dtalk198; if (D) { if (!G.mission || G.cut || P.state === 'foot' && !D.foot) { G.dtalk198 = null; } else { D.t += dt; if (D.t >= D.next) { D.i++; var L = D.lines[D.i]; if (!L) { G.dtalk198 = null; } else { var txt = L[1] === '__T2' ? T2() : L[1]; subtitle(nameOf(L[0], D.phone), txt, dur(L[0], txt) + 0.3); voiceLine(L[0], txt); D.next = D.t + dur(L[0], txt) + 0.45; } } } return r; }
    var m = G.mission, s = m && MS && MS.m.steps[MS.i]; if (!s || G.cut || G.talk || !DRIVE198[m.who] || MS.dtalk) return r; if (!(s.t === 'go' || s.t === 'deliver' || s.t === 'drops' || s.t === 'collect')) return r;
    if (P.state !== 'car' || !P.veh || Math.abs(P.veh.sp || 0) < 4 || (G.sub && G.sub.t > 0)) return r; MS.dt198 = (MS.dt198 || 0) + dt; if (MS.dt198 < 6) return r;
    SV.dtalk = SV.dtalk || {}; var list = DRIVE198[m.who], k = (SV.dtalk[m.who] || 0) % list.length; SV.dtalk[m.who] = (SV.dtalk[m.who] || 0) + 1; MS.dtalk = 1;
    var rider = G.ally && G.ally.inVeh === P.veh && G.ally.who === m.who; G.dtalk198 = { lines: list[k], i: -1, t: 0, next: 0, phone: !rider }; if (!rider) { sfx.play('blip'); }
  } catch (e) {} return r; };
})();
