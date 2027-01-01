/* ---------- update 340, pub.js: UNCLE BEEB'S TAVERN in the city is Beebs Tavern now ----------
   His yes to "swap it in for the old pub". The room is the new one; everything you could do in the old one is still in it: talking to Uncle Beeb (behind his bar, a step up),
   the slots, the claw, Willy Nilly's apron on its peg, and there is more to sit on. ---------- */
(function () {
  var V = window.TAV340, PI = Math.PI, R0 = ROOMS.beebs; if (!V || !R0) return; R0.w = V.W; R0.d = V.D; R0.h = ROOMS.tavern340.h; R0.props = [];
  var rm = roomMesh; roomMesh = function (id) { if (id !== 'beebs') return rm.apply(this, arguments); var RM = V.build(); RM.R = R0; RM.slots = [{ x: 9.32, z: 0.6, a: 0 }]; RM.mach239 = [{ x: V.W - 0.62, z: 1.42, a: -PI / 2, k: 'claw' }]; RM.ex239 = { cola: null, seats: [] }; RM.boxes.push([8.84, 0, 9.8, 1.06], [V.W - 1.1, 0.94, V.W, 1.9]); return RM; };
  var es = enterShop; enterShop = function (id) { var r = es.apply(this, arguments), I = G.interior, k = G.keeper, S = V.spots.beeb; if (I && I.id === 'beebs' && k && k.who === 'beeb') { k.x = S[0]; k.z = S[1]; k.a = S[2]; k.y = S[3]; k.fixY = S[3]; } return r; };
})();
