// Helping hands: Teja and Suma pack a meal box together, carry it over and hand it to a neighbour.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, seg, lerp, lp, breathe, pulse, sparks, tickBadge, bubble } = R;
  const SUM = { ink: '#B96F59', far: '#dcb4a8' }, TEJ = { ink: '#5E6E54', far: '#b8c4ac' }, NEI = { ink: '#7A5C8C', far: '#c9bbd3' };
  const REST = P({ hF: [12, -60], hB: [-4, -52] });
  const CHIN = P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] });
  const CHEER = P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] });
  const dot = (g, x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); inkFill(g, f, 1.2); };
  const inW = (T, a, b) => T >= a && T < b;
  const SX0 = -175, TX0 = -85, NX = 150, BOX0 = -130;
  SC['helping-hands'] = {
    dur: 9, width: 440,
    label: 'Teja and Suma pack a meal box together, walk it over and hand it to a neighbour, who smiles. Then they head back to the table.',
    draw(g, S) {
      KIT.sky(g, S.t, this.width);
      const T = S.on ? S.u * this.dur : -1, t = S.t;
      const out = T < 0 ? null : walkSeg(T, 3.7, 5.0, 0, 1), back = T < 0 ? null : walkSeg(T, 6.9, 8.2, 1, 0);
      const k = T < 0 ? 0 : (T < 6 ? out.x : back.x);
      const adv = lerp(0, 150, k); // how far the pair has walked
      const sx = SX0 + adv, tx = TX0 + adv - 0;
      const carrying = T >= 3.6 && T < 6.2;
      const turn = T >= 6.85 && T < 8.25;
      const ws = T < 0 ? { ph: 0, amp: 0 } : (T < 6 ? out : back);
      const gait = (dirSign) => (ws.dir * dirSign < 0 ? { ph: -ws.ph, amp: ws.amp, stride: ws.stride } : ws);
      // table
      ln(g, -168, -40, -168, 0, 2.2); ln(g, -92, -40, -92, 0, 2.2); rr(g, -176, -46, 92, 7, 3); inkFill(g, C.wood, 1.8);
      // items and box
      const itemA = [-152, -54], itemB = [-110, -54], BOX = [BOX0, -56];
      const sHand = kf(T, [[0.5, [SX0 + 12, -62]], [1.0, itemA], [1.1, itemA], [1.8, BOX], [2.0, BOX], [2.4, [SX0 + 12, -62]]]);
      const tHand = kf(T, [[1.0, [TX0 - 12, -62]], [1.5, itemB], [1.6, itemB], [2.3, BOX], [2.5, BOX], [2.9, [TX0 - 12, -62]]]);
      const boxX = carrying ? lerp(BOX0, NX - 36, seg(T, 3.7, 5.0)) : (T >= 6.2 && T < 6.9 ? NX - 36 : BOX0);
      const boxVisible = T < 0 || T < 6.9 || false;
      if (T < 1.8 || T < 0) { /* items still on the table */ }
      if (!(T >= 1.8 && T < 3.7 && false)) {}
      if (T < 0 || T < 1.1 || T >= 6.9) dot(g, itemA[0], itemA[1] - 4, 6, '#E8B84A');
      if (T < 0 || T < 1.6 || T >= 6.9) { g.beginPath(); g.arc(itemB[0], itemB[1] - 2, 9, Math.PI, 0); g.closePath(); inkFill(g, '#9BB08C', 1.4); }
      // box
      const by = carrying || (T >= 6.2 && T < 6.9) ? -60 : -56;
      const lid = T < 0 ? 0 : E.soft(seg(T, 2.6, 3.2));
      const showBox = T < 0 ? false : (T >= 1.7 && T < 6.9);
      if (showBox) { const fa = 1 - E.soft(seg(T, 6.4, 6.9)); g.save(); g.globalAlpha = fa; rr(g, boxX - 16, by - 2, 32, 18, 3); inkFill(g, '#D9B98A', 1.6); if (lid > 0) { rr(g, boxX - 18, by - 5 - (1 - lid) * 12, 36, 6, 2); inkFill(g, '#C6A56B', 1.5); } g.restore(); }
      else if (T < 0) { rr(g, BOX0 - 16, -58, 32, 18, 3); inkFill(g, '#D9B98A', 1.6); }
      // poses
      const mk = (x, dir, hand, hw, off, carry, nei) => {
        let p = breathe(REST, t + off);
        if (T < 0) return mix(p, CHIN, pulse(t, 5.5 + off * 3, 2, 2.2));
        p = mix(p, P({ hF: lp(hand, x, 0, dir), hB: [-4, -54], head: [9, -114], chest: [3, -90] }), hw);
        if (carry) p = mix(p, P({ hF: [26, -58], hB: [-4, -54], head: [9, -114] }), E.soft(seg(T, 3.4, 3.7)) * (1 - E.soft(seg(T, 6.2, 6.5))));
        return mix(p, CHEER, E.back(seg(T, nei ? 5.4 : 6.3, nei ? 5.7 : 6.6)) * (1 - E.soft(seg(T, nei ? 7.6 : 6.9, nei ? 8.0 : 7.2))));
      };
      const sw = E.soft(seg(T, 0.4, 0.7)) * (1 - E.soft(seg(T, 2.3, 2.6))), tw = E.soft(seg(T, 0.9, 1.2)) * (1 - E.soft(seg(T, 2.7, 3.0)));
      const ps = mk(sx, 1, sHand, sw, 0, true, false), pt = mk(tx, -1, tHand, tw, 1.1, true, false);
      let pn = breathe(REST, t + 2.1);
      if (T < 0) pn = mix(pn, CHIN, pulse(t, 8.5, 3, 2.2));
      else pn = mix(pn, P({ hF: [30, -62], hB: [30, -60], head: [9, -114] }), E.soft(seg(T, 4.9, 5.3)) * (1 - E.soft(seg(T, 6.2, 6.6))));
      const dS = turn ? -1 : 1, dT = turn ? 1 : -1, gs = gait(dS), gtt = gait(dT);
      fig(g, legs(ps, gs.ph, gs.amp, { arms: false, stride: gs.stride }), sx, 0, Object.assign({ sx: dS, wave: S.wave, wt: S.wt }, SUM));
      fig(g, legs(pt, gtt.ph, gtt.amp, { arms: false, stride: gtt.stride }), tx, 0, Object.assign({ sx: dT }, TEJ));
      fig(g, legs(mix(pn, CHEER, T < 0 ? 0 : E.back(seg(T, 5.7, 6.0)) * (1 - E.soft(seg(T, 7.6, 8.0)))), 0, 0, { arms: false }), NX, 0, Object.assign({ sx: -1 }, NEI));
      rr(g, 196, -46, 1, 1, 0);
      if (T >= 0) {
        sparks(g, NX, -120, seg(T, 5.7, 6.5) * (1 - seg(T, 6.8, 7.4)), 20, 8);
        tickBadge(g, NX + 24, -130, seg(T, 6.0, 6.3) * (1 - seg(T, 7.4, 7.8)));
        bubble(g, NX, -140, 'thank you!', seg(T, 6.0, 6.2) * (1 - seg(T, 7.4, 7.7)), { tail: 0 });
      }
      const sTxt = T < 0 ? 'ready to help' : T < 3.5 ? 'packing a meal' : T < 6.2 ? 'carrying it over' : 'happy to help';
      KIT.tag(g, sx, 'Suma', sTxt, SUM.ink); KIT.tag(g, tx, 'Teja', sTxt, TEJ.ink); KIT.tag(g, NX, 'A neighbour', 'receives the meal', NEI.ink);
    },
  };
  function kf(T, keys) {
    if (T <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (T <= keys[i][0]) { const [t0, p0] = keys[i - 1], [t1, p1] = keys[i]; const k = E.soft(seg(T, t0, t1)); return [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k)]; }
    return keys[keys.length - 1][1];
  }
})();
