/* Party-only missions (update 304): ten per world state, given out from the Party Jobs board in the Clubhouse.
   Harder and longer than the solo ones: more enemies, armed, timers, and more steps. */
(function () {
  function L(who, s) { return [who, s]; }
  function talk() { return { t: 'talk', lines: [].slice.call(arguments) }; }
  function kill(msg, groups) { return { t: 'kill', msg: msg, spawn: groups.map(function (g) { return { kind: g[0], n: g[1], at: g[2], spread: g[3] || 25, wpn: g[4] || null, hp: g[5] || null }; }) }; }
  var PM = window.PARTYM304 = [];
  function M(chap, n, who, title, pay, steps) { PM.push({ id: 'pty_' + chap + '_' + n, who: who, title: title, at: 'shop:club', chap: chap, pay: pay, party304: 1, steps: steps }); }

  /* ================= CHAPTER ONE: Cum City as it was ================= */
  M('one', 1, 'lab', 'Load Up the Party Bus', 4000, [
    talk(L('lab', 'A whole party of you? Lovely. I have a job that needs more than one pair of hands and a lot more than one brain cell.'), L('lab', 'The gimps nicked the Clubhouse booze delivery. Three crates, three hideouts, and every one of them is armed.'), L('cumhead', 'Booze, gimps and guns. My kind of Tuesday.')),
    { t: 'getin', type: 'van', at: 'road:shop:club', msg: 'Get in the Cream Van.' },
    { t: 'go', to: 'road:dist:docks', car: 1, time: 150, msg: 'Get to the first hideout at the docks.' },
    kill('Clear the gimps at the docks.', [['gimp', 10, 'dist:docks', 25, 'pistol']]),
    { t: 'collect', n: 1, around: 'dist:docks', spread: 30, time: 90, tile: 'crate', msg: 'Grab the first crate.' },
    { t: 'go', to: 'road:dist:red', car: 1, time: 150, msg: 'Next hideout: the Red Light District.' },
    kill('Clear the gimps in the Red Light District.', [['gimp', 12, 'dist:red', 30, 'smg']]),
    { t: 'collect', n: 1, around: 'dist:red', spread: 30, time: 90, tile: 'crate', msg: 'Grab the second crate.' },
    { t: 'go', to: 'road:dist:factory', car: 1, time: 160, msg: 'Last hideout: the Blood Factory.' },
    kill('Clear the gimps at the Blood Factory.', [['gimp', 14, 'dist:factory', 30, 'smg'], ['gimp', 4, 'dist:factory', 20, 'shotgun', 140]]),
    { t: 'collect', n: 1, around: 'dist:factory', spread: 30, time: 90, tile: 'crate', msg: 'Grab the last crate.' },
    { t: 'deliver', to: 'shop:club', car: 1, time: 200, minHp: 40, msg: 'Get the booze back to the Clubhouse in one piece.' },
    talk(L('lab', 'Every bottle intact. I could kiss you. I won\'t. But I could.'))]);
  M('one', 2, 'greebo', 'Pie Fight Royale', 4200, [
    talk(L('greebo', 'Rival bakers. Goons with rolling pins and worse. They want my cream pie recipe and they have brought friends.'), L('cumhead', 'Then we bring more friends.')),
    { t: 'go', to: 'shop:greebo', msg: 'Get to Greebo\'s Gourmet Goonery.' },
    { t: 'survive', time: 90, kind: 'goon', at: 'shop:greebo', msg: 'Hold the bakery against the goons.' },
    kill('Take out the goon bakers out front.', [['goon', 12, 'shop:greebo', 22, 'pistol']]),
    { t: 'chase', type: 'van', at: 'road:shop:greebo', crew: 'goon', hp: 90, stall: 1, msg: 'They\'re getting away with the recipe. Ram the van until it stalls.' },
    kill('Get the recipe off the crew.', [['goon', 6, 'road:shop:greebo', 15, 'smg']]),
    { t: 'deliver', to: 'shop:greebo', time: 180, msg: 'Take the recipe back to Greebo.' },
    talk(L('greebo', 'My recipe. My baby. My cream. Never let it out of my sight again.'), L('cumhead', 'Maybe stop writing it on a napkin, Greebo.'))]);
  M('one', 3, 'amy', 'Sausage Fest', 4300, [
    talk(L('amy', 'Somebody has been passing off cheap sausages as mine. Mine are a quality product. Theirs are a crime.'), L('amy', 'Three stalls across town. Smash them, and bring me the bloke running it.')),
    { t: 'getin', type: 'muscle', at: 'road:shop:amy', msg: 'Get in the Dickhead Charger.' },
    { t: 'destroy', n: 3, type: 'icecream', around: 'dist:beach', spread: 160, msg: 'Wreck the three fake sausage vans round the beach.' },
    kill('Deal with the sausage goons.', [['goon', 10, 'dist:beach', 40, 'pistol']]),
    { t: 'chase', type: 'limo', at: 'road:dist:beach', crew: 'goon', hp: 110, stall: 1, msg: 'The boss is in the limo. Ram it until it stalls.' },
    kill('Take down the boss\'s guards.', [['goon', 8, 'road:dist:beach', 16, 'shotgun']]),
    { t: 'go', to: 'shop:amy', time: 200, msg: 'Get back to Amy\'s.' },
    talk(L('amy', 'Lovely. Now everyone in Cum City knows there is only one proper sausage.'))]);
  M('one', 4, 'saba', 'Space Jams Under Siege', 4400, [
    talk(L('saba', 'Somebody is jamming Saba\'s Space Jams Radio. Three transmitters, guarded, all on high ground.'), L('saba', 'Knock them out and I put you on air. Big shout out.')),
    { t: 'go', to: 'poi:mast', time: 180, msg: 'Get to the radio mast.' },
    kill('Clear the guards at the mast.', [['goon', 12, 'poi:mast', 25, 'rifle']]),
    { t: 'go', to: 'poi:lighthouse', time: 200, msg: 'Next transmitter: the lighthouse.' },
    kill('Clear the guards at the lighthouse.', [['goon', 12, 'poi:lighthouse', 25, 'smg']]),
    { t: 'go', to: 'poi:observatory', time: 220, msg: 'Last one: the observatory.' },
    { t: 'survive', time: 75, kind: 'goon', at: 'poi:observatory', msg: 'Hold the observatory while the jammer burns out.' },
    { t: 'go', to: 'shop:saba', msg: 'Back to Saba.' },
    talk(L('saba', 'Signal clear. This one goes out to the party. Lovely stuff.'))]);
  M('one', 5, 'bigwad', 'Grand Theft Wad', 4600, [
    talk(L('bigwad', 'Somebody cleaned out my moto shop overnight. Four bikes. I want them back, and I want them back without a scratch.'), L('cumhead', 'Define scratch.')),
    { t: 'getin', type: 'pickup', at: 'road:shop:motors', msg: 'Get in Big Wad\'s Load Bearer.' },
    { t: 'drops', n: 4, around: 'dist:site', spread: 160, car: 1, msg: 'Check the four spots round the Cumstruction Site.' },
    kill('Clear out the thieves.', [['goon', 14, 'dist:site', 40, 'smg']]),
    { t: 'chase', type: 'truck', at: 'road:dist:site', crew: 'goon', hp: 140, stall: 1, msg: 'The rest are on a lorry. Ram it until it stalls.' },
    kill('Take down the lorry crew.', [['goon', 8, 'road:dist:site', 15, 'shotgun', 120]]),
    { t: 'deliver', to: 'shop:motors', car: 1, time: 220, minHp: 50, msg: 'Get the bikes back to the moto shop.' },
    talk(L('bigwad', 'All four. Not a mark on them. You lot can borrow one. Not that one. Or that one.'))]);
  M('one', 6, 'jizzelle', 'Velvet Rope', 4700, [
    talk(L('jizzelle', 'Opening night at The Drop and a gang of goons is camped outside scaring off my guests.'), L('jizzelle', 'Clear them, keep the queue moving, and you are on the list for life.')),
    { t: 'go', to: 'shop:drop', msg: 'Get to The Drop.' },
    kill('Clear the goons outside The Drop.', [['goon', 14, 'shop:drop', 25, 'pistol']]),
    { t: 'survive', time: 100, kind: 'goon', at: 'shop:drop', msg: 'Keep the door safe while the guests get in.' },
    { t: 'chase', type: 'sports', at: 'road:shop:drop', crew: 'goon', hp: 90, msg: 'Their boss is legging it. Wreck his Spunkster.' },
    { t: 'go', to: 'shop:drop', time: 180, msg: 'Back to The Drop.' },
    talk(L('jizzelle', 'Packed out. Best night in the red light district for years. Drinks are on me.'))]);
  M('one', 7, 'harold', 'The Mad Hatter\'s Heist', 5000, [
    talk(L('harold', 'Somebody has stolen my top hat collection. Forty hats! They are holding them in the bank vault, of all places.'), L('cumhead', 'Robbing a bank to rescue hats. Fine.')),
    { t: 'go', to: 'shop:bank', msg: 'Get to the bank.' },
    kill('Take out the guards at the bank.', [['goon', 16, 'shop:bank', 25, 'rifle']]),
    { t: 'survive', time: 80, kind: 'goon', at: 'shop:bank', msg: 'Hold the bank while the vault opens.' },
    { t: 'getin', type: 'van', at: 'road:shop:bank', wanted: 3, msg: 'Get in the getaway van. The police are coming.' },
    { t: 'deliver', to: 'shop:harold', car: 1, time: 240, nowanted: 1, msg: 'Lose the police and get the hats to Harold.' },
    talk(L('harold', 'My hats! All forty! Come back in the morning and I will have a hat for each of you.'))]);
  M('one', 8, 'natty', 'Nattyboro Grand Prix', 5000, [
    talk(L('natty', 'Street race across the whole city, three legs. Win all three, the pot is yours.'), L('cumhead', 'And if we lose?'), L('natty', 'You won\'t. Or you will. Either way it\'s good telly.')),
    { t: 'race', to: 'shop:greebo', rival: 'dribbles', rtype: 'supercar', msg: 'Leg one: beat Dribbles to Greebo\'s.' },
    { t: 'race', to: 'poi:lighthouse', rival: 'jizzelle', rtype: 'sports', msg: 'Leg two: beat Jizzelle to the lighthouse.' },
    { t: 'race', to: 'shop:natty', rival: 'bigwad', rtype: 'muscle', msg: 'Leg three: beat Big Wad back to Natty\'s.' },
    talk(L('natty', 'Three for three. Unreal. Somebody clip that.'))]);
  M('one', 9, 'spermaid', 'Sanctum Under Siege', 5500, [
    talk(L('spermaid', 'The Spermaid Sanctum is surrounded. Goons, gimps, all of them at once. I need every one of you.'), L('cumhead', 'Nobody touches the Sanctum.')),
    { t: 'go', to: 'shop:sanct', time: 150, msg: 'Get to the Spermaid Sanctum.' },
    kill('Clear the first wave.', [['goon', 12, 'shop:sanct', 25, 'smg'], ['gimp', 8, 'shop:sanct', 25]]),
    { t: 'survive', time: 120, kind: 'goon', at: 'shop:sanct', msg: 'Hold the Sanctum.' },
    kill('Take out their leaders.', [['goon', 4, 'shop:sanct', 18, 'rifle', 250]]),
    { t: 'destroy', n: 3, type: 'van', around: 'shop:sanct', spread: 60, msg: 'Wreck their vans so they can\'t come back.' },
    talk(L('spermaid', 'Safe. Thank you, all of you. The Sanctum won\'t forget this.'))]);
  M('one', 10, 'lab', 'The Big One', 7000, [
    talk(L('lab', 'This is it. Every gang in Cum City has teamed up and they are going after the Clubhouse tonight.'), L('lab', 'We hit them first. Four hideouts, then we hold the Clubhouse till sunrise.'), L('cumhead', 'Let\'s end this.')),
    { t: 'getin', type: 'suv', at: 'road:shop:club', msg: 'Get in the Spunk Ranger.' },
    { t: 'go', to: 'road:dist:docks', car: 1, time: 150, msg: 'First hideout: the docks.' },
    kill('Clear the docks.', [['gimp', 14, 'dist:docks', 30, 'smg']]),
    { t: 'go', to: 'road:dist:factory', car: 1, time: 160, msg: 'Next: the Blood Factory.' },
    kill('Clear the Blood Factory.', [['goon', 14, 'dist:factory', 30, 'rifle']]),
    { t: 'go', to: 'poi:quarry', car: 1, time: 200, msg: 'Next: the quarry.' },
    kill('Clear the quarry.', [['goon', 16, 'poi:quarry', 30, 'smg'], ['goon', 4, 'poi:quarry', 20, 'shotgun', 200]]),
    { t: 'go', to: 'shop:club', time: 220, msg: 'Back to the Clubhouse. They\'re coming.' },
    { t: 'survive', time: 150, kind: 'goon', at: 'shop:club', msg: 'Hold the Clubhouse.' },
    talk(L('lab', 'Sun\'s up and we\'re still standing. Best party Cum City has ever seen.'))]);

  /* ================= DEAD LOADS: zombies ================= */
  M('zombie', 1, 'kaya', 'Brains to Go', 6000, [
    talk(L('kaya', 'The Cum Café is out of everything and the supply lorry is stuck in a horde on the coast road.'), L('elden', 'If they eat the bacon I will eat them.')),
    { t: 'go', to: 'poi:pierend', time: 180, msg: 'Get to the supply lorry by the pier.' },
    kill('Clear the horde round the lorry.', [['zombie', 22, 'poi:pierend', 30]]),
    { t: 'collect', n: 6, around: 'poi:pierend', spread: 120, time: 200, tile: 'crate', msg: 'Grab the spilled supplies.' },
    { t: 'getin', type: 'truck', at: 'road:dist:beach', msg: 'Get in the lorry.' },
    { t: 'deliver', to: 'shop:cafe', car: 1, time: 240, minHp: 40, horde: 'zombie', msg: 'Drive it to the Cum Café through the dead.' },
    talk(L('kaya', 'Fresh stock and nobody bitten. Mostly.'), L('elden', 'The bacon lives.'))]);
  M('zombie', 2, 'greebo', 'Dead Man\'s Dough', 6200, [
    talk(L('greebo', 'The dead have got into my bakery. They are in the ovens. They are in the dough. I can\'t bake like this.'), L('cumhead', 'We\'ll clear the kitchen.')),
    { t: 'go', to: 'shop:greebo', time: 150, msg: 'Get to Greebo\'s.' },
    kill('Clear the zombies out of the bakery.', [['zombie', 25, 'shop:greebo', 25]]),
    { t: 'survive', time: 120, kind: 'zombie', at: 'shop:greebo', msg: 'Hold the bakery while Greebo barricades it.' },
    { t: 'drops', n: 4, around: 'dist:cafe', spread: 150, car: 1, msg: 'Drop barricade boards at the four streets round the café.' },
    talk(L('greebo', 'Sealed tight. Now, who wants a pie? No questions about the filling.'))]);
  M('zombie', 3, 'jessiah', 'Hollow Night', 6400, [
    talk(L('jessiah', 'The cemetery is waking up. Something big is under the chapel and it is pulling the dead out of the ground.'), L('jessiah', 'I need a party to hold the gates while I find it.')),
    { t: 'go', to: 'poi:chapel', time: 200, msg: 'Get to the chapel.' },
    kill('Clear the graveyard.', [['zombie', 28, 'dist:cemetery', 40]]),
    { t: 'survive', time: 150, kind: 'zombie', at: 'poi:chapel', msg: 'Hold the chapel gates.' },
    kill('Kill the grave lord and its guard.', [['zombie', 1, 'poi:chapel', 8, null, 1500], ['zombie', 12, 'poi:chapel', 20]]),
    talk(L('jessiah', 'The ground is quiet. For tonight.'))]);
  M('zombie', 4, 'ali', 'Hospital Run', 6600, [
    talk(L('ali', 'The hospital is the last place with medicine and it\'s surrounded. I need it cleared and the supplies moved to the Sanctum.'), L('cumhead', 'Doctors and the dead. What could go wrong.')),
    { t: 'getin', type: 'ambulance', at: 'road:shop:hosp', msg: 'Get in the ambulance.' },
    kill('Clear the hospital car park.', [['zombie', 26, 'shop:hosp', 30]]),
    { t: 'collect', n: 5, around: 'shop:hosp', spread: 80, time: 180, tile: 'crate', msg: 'Grab the medicine crates.' },
    { t: 'deliver', to: 'shop:sanct', car: 1, time: 260, minHp: 50, horde: 'zombie', msg: 'Get the medicine to the Sanctum through the horde.' },
    { t: 'survive', time: 100, kind: 'zombie', at: 'shop:sanct', msg: 'Hold the Sanctum while it\'s unloaded.' },
    talk(L('ali', 'Every last box. You lot have saved a lot of people tonight.'))]);
  M('zombie', 5, 'fate', 'Last Load Out', 6800, [
    talk(L('fate', 'A group of survivors is trapped at the motel. The road is blocked by hearses full of the dead.'), L('fate', 'Clear the hearses, get the survivors out.')),
    { t: 'getin', type: 'muscle', at: 'road:shop:fate', msg: 'Get in the Dickhead Charger.' },
    { t: 'destroy', n: 4, type: 'hearse', around: 'poi:motel', spread: 120, moving: 1, msg: 'Wreck the four hearses round the motel.' },
    kill('Clear the motel.', [['zombie', 26, 'poi:motel', 30]]),
    { t: 'survive', time: 120, kind: 'zombie', at: 'poi:motel', msg: 'Hold the motel while the survivors get out.' },
    { t: 'go', to: 'shop:fate', time: 220, msg: 'Get back to Stacked Fate.' },
    talk(L('fate', 'Everyone out alive. Proper job.'))]);
  M('zombie', 6, 'pulsar', 'Dead Air', 7000, [
    talk(L('pulsar', 'The dead go mad for my bass. I want to set up a speaker trap and lure the big horde into the quarry.'), L('cumhead', 'A rave for zombies. Why not.')),
    { t: 'drops', n: 5, around: 'poi:quarry', spread: 140, car: 1, msg: 'Drop the five speakers round the quarry.' },
    { t: 'go', to: 'poi:quarry', time: 120, msg: 'Get to the middle of the quarry.' },
    { t: 'survive', time: 150, kind: 'zombie', at: 'poi:quarry', msg: 'Drop the beat. Survive the horde.' },
    kill('Finish the horde off.', [['zombie', 30, 'poi:quarry', 35]]),
    talk(L('pulsar', 'Biggest crowd I have ever played to. Tough room though.'))]);
  M('zombie', 7, 'beeb', 'Uncle Beeb\'s Bunker', 7200, [
    talk(L('beeb', 'I have a bunker under the farm. Tins, guns, telly. But the dead have found the hatch.'), L('beeb', 'Clear the farm, refill the generator and hold the hatch.')),
    { t: 'go', to: 'poi:farm', time: 220, msg: 'Get to Uncle Beeb\'s farm.' },
    kill('Clear the farm.', [['zombie', 28, 'poi:farm', 40]]),
    { t: 'collect', n: 4, around: 'poi:farm', spread: 120, time: 180, tile: 'crate', msg: 'Find four fuel cans.' },
    { t: 'go', to: 'poi:farm', time: 90, msg: 'Get back to the hatch.' },
    { t: 'survive', time: 150, kind: 'zombie', at: 'poi:farm', msg: 'Hold the hatch while the generator starts.' },
    talk(L('beeb', 'Lights on, telly on. You\'re all welcome in the bunker. Shoes off.'))]);
  M('zombie', 8, 'bates', 'Gym Rats', 7300, [
    talk(L('bates', 'The dead have taken the gym. All that equipment, all those mirrors, and not one of them is doing proper form.'), L('cumhead', 'We\'ll clear it.')),
    { t: 'go', to: 'shop:gym', time: 160, msg: 'Get to the gym.' },
    kill('Clear the gym.', [['zombie', 30, 'shop:gym', 25]]),
    { t: 'survive', time: 120, kind: 'zombie', at: 'shop:gym', msg: 'Hold the gym while Master Bates locks it down.' },
    kill('Kill the hulking gym zombie.', [['zombie', 1, 'shop:gym', 6, null, 1800], ['zombie', 14, 'shop:gym', 20]]),
    talk(L('bates', 'Now that is how you finish a set.'))]);
  M('zombie', 9, 'spermaid', 'Night of the Living Load', 7600, [
    talk(L('spermaid', 'Tonight the biggest horde yet is heading for the city centre. If it gets through, it\'s over.'), L('spermaid', 'Block the bridges, then hold the line.')),
    { t: 'drops', n: 4, around: 'dist:club', spread: 200, car: 1, msg: 'Drop a barricade on each of the four roads in.' },
    kill('Thin the horde coming in.', [['zombie', 30, 'dist:club', 60]]),
    { t: 'survive', time: 180, kind: 'zombie', at: 'shop:club', msg: 'Hold the line at the Clubhouse.' },
    kill('Kill the last of them.', [['zombie', 24, 'shop:club', 35]]),
    talk(L('spermaid', 'The city held. Because of you lot.'))]);
  M('zombie', 10, 'lab', 'Dead Loads: The Finale', 9000, [
    talk(L('lab', 'We found where they\'re coming from. Under the Blood Factory there\'s a pit full of them, and something huge.'), L('cumhead', 'Then we go down there and shut it.')),
    { t: 'getin', type: 'armytruck', at: 'road:shop:club', msg: 'Get in the army truck.' },
    { t: 'deliver', to: 'dist:factory', r: 40, car: 1, time: 240, minHp: 40, horde: 'zombie', msg: 'Drive to the Blood Factory through the dead.' },
    kill('Clear the factory floor.', [['zombie', 34, 'dist:factory', 40]]),
    { t: 'survive', time: 150, kind: 'zombie', at: 'dist:factory', msg: 'Hold while the charges are set.' },
    kill('Kill the pit lords.', [['zombie', 2, 'dist:factory', 12, null, 2200], ['zombie', 20, 'dist:factory', 30]]),
    { t: 'go', to: 'shop:club', time: 240, msg: 'Get out before it blows, back to the Clubhouse.' },
    talk(L('lab', 'Pit\'s gone. Dead Loads is done. I need a drink and possibly a new spine.'))]);

  /* ================= RISE OF THE MACHINES: robots ================= */
  M('robot', 1, 'dribbles', 'Wrench in the Works', 8000, [
    talk(L('dribbles', 'The robots took over the customs shop. My tools, my lifts, my underglow kits. Mine.'), L('cumhead', 'Let\'s take it back.')),
    { t: 'go', to: 'shop:custom', time: 160, msg: 'Get to the customs shop.' },
    kill('Clear the robots out of the customs shop.', [['robot', 16, 'shop:custom', 25]]),
    { t: 'destroy', n: 3, type: 'truck', around: 'shop:custom', spread: 80, robots: 1, msg: 'Wreck the robot lorries outside.' },
    { t: 'survive', time: 110, kind: 'robot', at: 'shop:custom', msg: 'Hold the shop while Dribbles reboots the lifts.' },
    talk(L('dribbles', 'Lifts up, glow on. Green, obviously.'))]);
  M('robot', 2, 'bonjo', 'Hack the Planet', 8200, [
    talk(L('bonjo', 'I can hack the robot network if I get to three relay masts. I can\'t do it alone, they guard them hard.'), L('cumhead', 'Point us at the masts.')),
    { t: 'go', to: 'poi:mast', time: 200, msg: 'Get to the first relay.' },
    kill('Clear the robots at the mast.', [['robot', 14, 'poi:mast', 25]]),
    { t: 'survive', time: 60, kind: 'robot', at: 'poi:mast', msg: 'Hold while Bonjo uploads.' },
    { t: 'go', to: 'poi:observatory', time: 220, msg: 'Next relay: the observatory.' },
    kill('Clear the observatory.', [['robot', 16, 'poi:observatory', 25]]),
    { t: 'survive', time: 60, kind: 'robot', at: 'poi:observatory', msg: 'Hold while Bonjo uploads.' },
    { t: 'go', to: 'poi:lighthouse', time: 220, msg: 'Last relay: the lighthouse.' },
    { t: 'survive', time: 90, kind: 'robot', at: 'poi:lighthouse', msg: 'Hold the last upload.' },
    talk(L('bonjo', 'In. I can see everything they see. They will hate that.'))]);
  M('robot', 3, 't', 'Short Circuit', 8300, [
    talk(L('t', 'The power station is feeding the robot factory. Cut it, and they slow right down.'), L('cumhead', 'Lights out.')),
    { t: 'go', to: 'dist:factory', r: 40, time: 200, msg: 'Get to the power works.' },
    { t: 'nodes', at: 'chimney', msg: 'Destroy the power nodes at the three chimneys.' },
    kill('Take down the repair bots.', [['robot', 18, 'dist:factory', 35]]),
    { t: 'destroy', n: 3, type: 'truck', around: 'dist:factory', spread: 100, moving: 1, robots: 1, msg: 'Wreck the robot lorries bringing spare parts.' },
    talk(L('t', 'Dark as anything over there now. Nice.'))]);
  M('robot', 4, 'potbelly', 'Game Over, Robots', 8500, [
    talk(L('potbelly', 'The robots have hijacked every arcade in town. They\'re using my cabinets to train. Unforgivable.'), L('cumhead', 'High scores only.')),
    { t: 'go', to: 'shop:arcade', time: 150, msg: 'Get to Potbelly\'s Arcade.' },
    kill('Clear the arcade.', [['robot', 18, 'shop:arcade', 25]]),
    { t: 'collect', n: 5, around: 'shop:arcade', spread: 160, time: 200, tile: 'crate', msg: 'Find the five stolen circuit boards.' },
    { t: 'survive', time: 120, kind: 'robot', at: 'shop:arcade', msg: 'Hold the arcade while Potbelly reinstalls them.' },
    talk(L('potbelly', 'Insert coin. Back in business.'))]);
  M('robot', 5, 'judge', 'Order in the Court', 8600, [
    talk(L('judge', 'Robot Enforcers have taken the courthouse and are handing out sentences. To everyone. For everything.'), L('cumhead', 'Then we overrule them.')),
    { t: 'go', to: 'shop:judge', time: 160, msg: 'Get to the Judge\'s.' },
    kill('Take down the Enforcers.', [['robot', 6, 'shop:judge', 20, null, 300], ['robot', 14, 'shop:judge', 25]]),
    { t: 'survive', time: 120, kind: 'robot', at: 'shop:judge', msg: 'Hold the courthouse.' },
    talk(L('judge', 'Case closed. The machines are found guilty of being dicks.'))]);
  M('robot', 6, 'harold', 'Hats Off to the Machines', 8800, [
    talk(L('harold', 'The robots think my hats are antennas. They have taken all of them to the drive-in to boost their signal.'), L('cumhead', 'They\'re not wrong, Harold.')),
    { t: 'getin', type: 'coupe', at: 'road:shop:harold', msg: 'Get in the Creamline Coupe.' },
    { t: 'go', to: 'poi:drivein', car: 1, time: 200, msg: 'Get to the drive-in.' },
    kill('Clear the drive-in.', [['robot', 20, 'poi:drivein', 30]]),
    { t: 'collect', n: 6, around: 'poi:drivein', spread: 90, time: 160, tile: 'crate', msg: 'Grab the hat boxes.' },
    { t: 'deliver', to: 'shop:harold', car: 1, time: 240, minHp: 50, msg: 'Get the hats back to Harold.' },
    talk(L('harold', 'Not one bent brim. Marvellous.'))]);
  M('robot', 7, 'jizzelle', 'Robo Rave', 9000, [
    talk(L('jizzelle', 'The machines have taken The Drop and turned it into a server farm. My dance floor. Full of computers.'), L('cumhead', 'We\'ll pull the plug.')),
    { t: 'go', to: 'shop:drop', time: 160, msg: 'Get to The Drop.' },
    kill('Clear the robots out of The Drop.', [['robot', 20, 'shop:drop', 25]]),
    { t: 'destroy', n: 3, type: 'van', around: 'shop:drop', spread: 80, moving: 1, robots: 1, msg: 'Wreck the robot vans carrying the servers.' },
    { t: 'survive', time: 120, kind: 'robot', at: 'shop:drop', msg: 'Hold The Drop.' },
    talk(L('jizzelle', 'Back to a dance floor. Drinks on the house all night.'))]);
  M('robot', 8, 'bigwad', 'Scrap Metal', 9200, [
    talk(L('bigwad', 'The scrapyard is where they build the big ones. I want it flattened.'), L('cumhead', 'Bring the big guns.')),
    { t: 'getin', type: 'tank', at: 'road:shop:motors', msg: 'Get in the Load Tank.' },
    { t: 'go', to: 'poi:scrapyard', car: 1, time: 240, msg: 'Get to the scrapyard.' },
    { t: 'destroy', n: 4, type: 'truck', around: 'poi:scrapyard', spread: 90, robots: 1, msg: 'Wreck the four robot lorries.' },
    kill('Clear the scrapyard.', [['robot', 22, 'poi:scrapyard', 35]]),
    talk(L('bigwad', 'Scrap. Proper scrap. Lovely.'))]);
  M('robot', 9, 'spermaid', 'Ghost in the Shell', 9500, [
    talk(L('spermaid', 'They\'re building a robot copy of me at the airport. I want it destroyed, and I want everyone to see it go.'), L('cumhead', 'There\'s only one Spermaid.')),
    { t: 'go', to: 'dist:airport', r: 40, time: 240, msg: 'Get to the airport.' },
    kill('Clear the hangar.', [['robot', 22, 'poi:hangar', 30]]),
    kill('Destroy the robot Spermaid and her guard.', [['robot', 1, 'poi:hangar', 8, null, 2400], ['robot', 12, 'poi:hangar', 20]]),
    { t: 'survive', time: 120, kind: 'robot', at: 'poi:hangar', msg: 'Hold the hangar till it\'s burnt out.' },
    talk(L('spermaid', 'Good riddance. And for the record, she had my bad side.'))]);
  M('robot', 10, 'lab', 'Rise of the Machines: The Finale', 11000, [
    talk(L('lab', 'The robot mainframe is in the dome. Shut it down and the whole army stops.'), L('cumhead', 'Let\'s pull the plug for good.')),
    { t: 'getin', type: 'armytruck', at: 'road:shop:club', msg: 'Get in the army truck.' },
    { t: 'go', to: 'poi:dome', car: 1, time: 240, msg: 'Get to the dome.' },
    kill('Break through the defences.', [['robot', 24, 'poi:dome', 35]]),
    { t: 'nodes', at: 'chimney', msg: 'Destroy the three power nodes feeding the mainframe.' },
    { t: 'survive', time: 150, kind: 'robot', at: 'poi:dome', msg: 'Hold the dome while the mainframe shuts down.' },
    kill('Kill the last Enforcers.', [['robot', 4, 'poi:dome', 15, null, 400], ['robot', 12, 'poi:dome', 25]]),
    talk(L('lab', 'Every robot in Cum City just switched off. We did it.'))]);

  /* ================= BLUMHEAD'S PLAN: everything ================= */
  M('blum', 1, 'lab', 'Blumhead\'s Welcome Party', 10000, [
    talk(L('lab', 'Blumhead has sent the lot at us. Goons, zombies, robots. All of them, all at once.'), L('cumhead', 'Then we hit all of them.')),
    { t: 'go', to: 'dist:docks', r: 40, time: 200, msg: 'Get to the docks.' },
    kill('Clear the docks.', [['goon', 12, 'dist:docks', 30, 'rifle'], ['zombie', 12, 'dist:docks', 30]]),
    { t: 'go', to: 'dist:factory', r: 40, time: 220, msg: 'Next: the Blood Factory.' },
    kill('Clear the factory.', [['robot', 14, 'dist:factory', 30], ['goon', 8, 'dist:factory', 25, 'smg']]),
    { t: 'survive', time: 150, kind: 'goon', at: 'shop:club', msg: 'Get back and hold the Clubhouse.' },
    talk(L('lab', 'Blumhead will have felt that one.'))]);
  M('blum', 2, 'greebo', 'Goo Pie', 10200, [
    talk(L('greebo', 'Blumhead has poisoned the city\'s cream supply with goo. Every pie in town is ruined.'), L('cumhead', 'That\'s it. That\'s war.')),
    { t: 'drops', n: 5, around: 'dist:cafe', spread: 180, car: 1, msg: 'Drop cleaner at the five poisoned depots.' },
    kill('Take down the goons guarding the goo tanker.', [['goon', 18, 'dist:cafe', 40, 'smg']]),
    { t: 'chase', type: 'truck', at: 'road:dist:cafe', crew: 'goon', hp: 160, msg: 'Wreck the goo tanker.' },
    { t: 'survive', time: 120, kind: 'zombie', at: 'shop:greebo', msg: 'Hold Greebo\'s while the pies bake.' },
    talk(L('greebo', 'Clean cream. Real pies. Victory tastes lovely.'))]);
  M('blum', 3, 'amy', 'Sausage Army', 10400, [
    talk(L('amy', 'Blumhead\'s goons are turning my sausage factory into a goo plant. Over my dead body.'), L('cumhead', 'Let\'s keep you alive then.')),
    { t: 'go', to: 'shop:amy', time: 160, msg: 'Get to Amy\'s.' },
    kill('Clear the factory.', [['goon', 18, 'shop:amy', 30, 'rifle'], ['robot', 8, 'shop:amy', 25]]),
    { t: 'destroy', n: 3, type: 'van', around: 'shop:amy', spread: 100, moving: 1, msg: 'Wreck the goo vans.' },
    { t: 'survive', time: 140, kind: 'goon', at: 'shop:amy', msg: 'Hold the factory.' },
    talk(L('amy', 'My sausages are safe. The world can sleep again.'))]);
  M('blum', 4, 'saba', 'Blumhead Off Air', 10600, [
    talk(L('saba', 'Blumhead has taken over every radio station in the city. Propaganda, twenty four seven. Terrible music, too.'), L('cumhead', 'That\'s the worst crime yet.')),
    { t: 'go', to: 'poi:mast', time: 200, msg: 'Get to the mast.' },
    kill('Clear the mast.', [['goon', 14, 'poi:mast', 25, 'rifle'], ['robot', 10, 'poi:mast', 25]]),
    { t: 'go', to: 'shop:saba', time: 200, msg: 'Get to Saba\'s studio.' },
    { t: 'survive', time: 150, kind: 'goon', at: 'shop:saba', msg: 'Hold the studio while Saba gets back on air.' },
    talk(L('saba', 'Saba\'s Space Jams Radio is back. Take that, Blumhead.'))]);
  M('blum', 5, 'jizzelle', 'Goo Rush Hour', 10800, [
    talk(L('jizzelle', 'Blumhead\'s goons are hijacking cars on the ring road. Everyone\'s stuck. Nobody gets to the club.'), L('cumhead', 'We clear the road.')),
    { t: 'getin', type: 'supercar', at: 'road:shop:drop', msg: 'Get in the Cumborghini.' },
    { t: 'destroy', n: 5, type: 'van', around: 'dist:red', spread: 200, moving: 1, msg: 'Wreck the five hijacked vans.' },
    { t: 'chase', type: 'limo', at: 'road:dist:red', crew: 'goon', hp: 200, stall: 1, msg: 'Stop the goon captain\'s limo.' },
    kill('Take down the captain\'s crew.', [['goon', 12, 'road:dist:red', 20, 'shotgun', 150]]),
    talk(L('jizzelle', 'Roads open. Club\'s full. We dance.'))]);
  M('blum', 6, 'bonjo', 'Blumhead\'s Brain', 11000, [
    talk(L('bonjo', 'Blumhead stores his plans on a server in the asylum. Get me in there and I\'ll find his next move.'), L('cumhead', 'Into the asylum, then.')),
    { t: 'go', to: 'poi:asylum', time: 240, msg: 'Get to the asylum.' },
    kill('Clear the grounds.', [['zombie', 20, 'poi:asylum', 35], ['goon', 10, 'poi:asylum', 30, 'smg']]),
    { t: 'survive', time: 150, kind: 'zombie', at: 'poi:asylum', msg: 'Hold the asylum while Bonjo downloads the plans.' },
    { t: 'deliver', to: 'shop:bonjo', time: 240, msg: 'Get the plans to Bonjo.' },
    talk(L('bonjo', 'Got him. He\'s going after the dome next. We\'ll be waiting.'))]);
  M('blum', 7, 'fate', 'Fate\'s Last Stand', 11200, [
    talk(L('fate', 'They\'re after me now. Goons, the dead, machines, all heading for my place.'), L('cumhead', 'Then that\'s where we stand.')),
    { t: 'go', to: 'shop:fate', time: 160, msg: 'Get to Stacked Fate\'s.' },
    { t: 'survive', time: 120, kind: 'goon', at: 'shop:fate', msg: 'Hold off the goons.' },
    { t: 'survive', time: 120, kind: 'zombie', at: 'shop:fate', msg: 'Hold off the dead.' },
    { t: 'survive', time: 120, kind: 'robot', at: 'shop:fate', msg: 'Hold off the machines.' },
    talk(L('fate', 'Still here. Still stacked. Cheers, all of you.'))]);
  M('blum', 8, 'beeb', 'The Goo Pipeline', 11500, [
    talk(L('beeb', 'There\'s a goo pipeline running under the hills straight into the city. I found the pumping stations.'), L('cumhead', 'Then we blow them up.')),
    { t: 'getin', type: 'pickup', at: 'road:shop:beebs', msg: 'Get in the Load Bearer.' },
    { t: 'go', to: 'poi:windmill', car: 1, time: 240, msg: 'First station: the windmill.' },
    kill('Clear the station.', [['goon', 16, 'poi:windmill', 30, 'rifle']]),
    { t: 'go', to: 'poi:farm', car: 1, time: 240, msg: 'Second station: the farm.' },
    kill('Clear the station.', [['robot', 16, 'poi:farm', 30]]),
    { t: 'go', to: 'poi:logging', car: 1, time: 260, msg: 'Last station: the logging camp.' },
    kill('Clear the station.', [['zombie', 22, 'poi:logging', 30], ['goon', 8, 'poi:logging', 25, 'smg']]),
    talk(L('beeb', 'Pipeline\'s dry. Blumhead\'s going to be livid.'))]);
  M('blum', 9, 'spermaid', 'Storm the Gate', 12000, [
    talk(L('spermaid', 'The gate to Ejaculand is how Blumhead brings everything in. We take it, he\'s cut off.'), L('cumhead', 'Take the gate.')),
    { t: 'go', to: 'poi:gate', time: 200, msg: 'Get to the Ejaculand gate.' },
    kill('Break the gate defences.', [['goon', 16, 'poi:gate', 30, 'rifle'], ['robot', 12, 'poi:gate', 30], ['zombie', 12, 'poi:gate', 30]]),
    { t: 'destroy', n: 3, type: 'truck', around: 'poi:gate', spread: 35, moving: 1, robots: 1, msg: 'Wreck the supply lorries.' },
    { t: 'survive', time: 180, kind: 'goon', at: 'poi:gate', msg: 'Hold the gate.' },
    talk(L('spermaid', 'The gate is ours. He\'s on his own now.'))]);
  M('blum', 10, 'lab', 'Blumhead\'s Plan: The Finale', 15000, [
    talk(L('lab', 'This is it, all of you. Blumhead\'s castle. Everything he has left is in there.'), L('cumhead', 'Let\'s finish this together.')),
    { t: 'getin', type: 'tank', at: 'road:shop:club', msg: 'Get in the Load Tank.' },
    { t: 'go', to: 'poi:castle:Blumhead\'s Castle', car: 1, time: 300, msg: 'Get to Blumhead\'s Castle.' },
    kill('Break through the courtyard.', [['goon', 20, 'poi:castle:Blumhead\'s Castle', 30, 'rifle'], ['robot', 10, 'poi:castle:Blumhead\'s Castle', 30]]),
    { t: 'survive', time: 150, kind: 'zombie', at: 'poi:castle:Blumhead\'s Castle', msg: 'Hold the courtyard against the dead.' },
    kill('Take down his champions.', [['goon', 3, 'poi:castle:Blumhead\'s Castle', 12, 'rocket', 600], ['zombie', 1, 'poi:castle:Blumhead\'s Castle', 10, null, 2500], ['robot', 1, 'poi:castle:Blumhead\'s Castle', 10, null, 2500]]),
    { t: 'survive', time: 180, kind: 'goon', at: 'poi:castle:Blumhead\'s Castle', msg: 'Hold the castle while his last army comes.' },
    talk(L('lab', 'His castle, his army, his plan. All gone. Party at the Clubhouse, and everyone is invited.'))]);
})();
