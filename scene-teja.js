// Teja's personal chapters, drawn with the same stick-scene rig used across the site.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, text, seg, breathe, pulse, sparks, tickBadge, bubble } = R;
  const TEJ = { ink: '#5E6E54', far: '#b8c4ac' };
  const REST = P({ hF: [12, -60], hB: [-4, -52] });
  const CHIN = P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] });
  const CHEER = P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] });

  function sign(g, x, y, label) {
    ln(g, x, y, x, 0, 2.4, '#9B7951');
    rr(g, x - 34, y - 25, 68, 22, 5); inkFill(g, '#FFFDF9', 1.8);
    text(g, label, x, y - 10, 8.5, C.umber);
  }
  function makeScene(id, label, kind, subtitle) {
    SC[id] = {
      dur: 6.4, width: 440, label,
      draw(g, S) {
        KIT.sky(g, S.t, this.width);
        const T = S.on ? S.u * this.dur : -1, t = S.t;
        const w = T < 0 ? { x: -142, ph: 0, amp: 0, dir: 1 } : walkSeg(T, 0.45, 2.0, -142, -12);
        const x = w.x;
        let p = breathe(REST, t);
        if (T < 0) p = mix(p, CHIN, pulse(t, 5.5, 2, 2.2));
        else {
          const work = E.soft(seg(T, 2.0, 2.45)) * (1 - E.soft(seg(T, 4.7, 5.1)));
          p = mix(p, P({ hF: [22, -66], hB: [-4, -54], head: [9, -114], chest: [3, -90] }), work);
          p = mix(p, CHEER, E.back(seg(T, 5.0, 5.5)));
        }

        if (kind === 'school') {
          sign(g, -120, -100, 'CHIMAKURTHY');
          sign(g, 8, -100, 'ONGOLE');
          rr(g, 75, -104, 76, 64, 5); inkFill(g, '#F7E6D4', 1.8);
          g.beginPath(); g.moveTo(66, -104); g.lineTo(113, -137); g.lineTo(160, -104); g.closePath(); inkFill(g, '#E6BD82', 1.8);
          rr(g, 104, -74, 18, 34, 2); inkFill(g, '#FFFDF9', 1.3);
          text(g, 'SCHOOL', 113, -115, 9, C.umber);
          if (T > 2.4) { sparks(g, 112, -145, seg(T, 2.4, 3.0), 18, 7); }
        } else if (kind === 'college') {
          rr(g, 38, -122, 112, 80, 5); inkFill(g, '#FFFDF9', 1.8);
          rr(g, 50, -111, 88, 12, 3); inkFill(g, '#D5DCC0', 1.2);
          text(g, 'SAVEETHA', 94, -102, 8.5, C.umber);
          text(g, 'ENGINEERING', 94, -82, 8, C.umber);
          rr(g, 66, -68, 56, 5, 2); inkFill(g, C.wood, 1.4);
          text(g, 'ANNA UNIVERSITY', 94, -52, 7.5, C.umber);
          if (T > 2.6) { rr(g, 160, -108, 28, 38, 3); inkFill(g, '#E8B84A', 1.4); text(g, 'BE', 174, -86, 9, C.umber); }
        } else if (kind === 'melbourne') {
          rr(g, 52, -120, 76, 80, 4); inkFill(g, '#E8EEF0', 1.8);
          [-108, -90, -72].forEach(y => { ln(g, 64, y, 116, y, 1.5, '#A9C9D1'); });
          text(g, 'DEAKIN', 90, -130, 10, C.umber);
          ln(g, 145, -40, 145, -120, 2.2, '#5E6E54'); ln(g, 145, -120, 164, -102, 2.2, '#5E6E54');
          text(g, 'MELBOURNE', 145, -24, 8.5, C.umber);
          if (T > 2.8) bubble(g, 90, -154, 'new beginnings', seg(T, 2.8, 3.2) * (1 - seg(T, 4.5, 4.9)), { tail: 0 });
        } else if (kind === 'career') {
          rr(g, 46, -112, 110, 66, 5); inkFill(g, '#FFFDF9', 1.8);
          rr(g, 56, -102, 90, 46, 3); inkFill(g, '#EAF0EA', 1.2);
          text(g, 'CBA', 101, -82, 16, '#5E6E54');
          text(g, 'ENGINEERING', 101, -66, 7.5, C.umber);
          ln(g, 100, -46, 100, -35, 2); ln(g, 78, -35, 122, -35, 2);
          if (T > 3.2) { tickBadge(g, 165, -124, seg(T, 3.2, 3.7)); }
        } else if (kind === 'cricket') {
          g.beginPath(); g.arc(90, -58, 27, 0, Math.PI * 2); inkFill(g, '#EDF0E9', 1.4);
          ln(g, 90, -85, 90, -31, 1.3, '#B8C4AC'); ln(g, 63, -58, 117, -58, 1.3, '#B8C4AC');
          rr(g, 148, -102, 9, 55, 4); inkFill(g, '#D9B98A', 1.5);
          rr(g, 146, -112, 13, 15, 3); inkFill(g, '#8B5E3C', 1.3);
          g.beginPath(); g.arc(166, -112, 7, 0, Math.PI * 2); inkFill(g, '#B96F59', 1.2);
          text(g, 'CRICKET', 90, -18, 9, C.umber);
          if (T > 3) sparks(g, 166, -134, seg(T, 3, 3.6), 20, 8);
        } else if (kind === 'travel') {
          sign(g, 70, -108, 'EXPLORE');
          g.beginPath(); g.arc(130, -112, 18, 0, Math.PI * 2); inkFill(g, '#D5DCC0', 1.4);
          ln(g, 130, -130, 130, -94, 1.2, '#5E6E54'); ln(g, 112, -112, 148, -112, 1.2, '#5E6E54');
          rr(g, 158, -76, 34, 28, 5); inkFill(g, '#E6BD82', 1.5);
          ln(g, 166, -76, 166, -84, 2); ln(g, 184, -76, 184, -84, 2);
          text(g, 'GO', 175, -59, 8, C.umber);
        } else if (kind === 'future') {
          rr(g, 64, -82, 74, 42, 4); inkFill(g, '#E6BD82', 1.5);
          g.beginPath(); g.moveTo(55, -82); g.lineTo(101, -119); g.lineTo(147, -82); g.closePath(); inkFill(g, '#B96F59', 1.5);
          rr(g, 94, -66, 15, 26, 2); inkFill(g, '#FFFDF9', 1.2);
          text(g, 'A PLACE TO CALL HOME', 101, -25, 7.5, C.umber);
          g.beginPath(); g.arc(-80, -80, 13, 0, Math.PI * 2); inkFill(g, '#D5DCC0', 1.5);
          ln(g, -80, -66, -80, -30, 2, '#5E6E54'); ln(g, -80, -50, -96, -40, 2, '#5E6E54'); ln(g, -80, -50, -64, -40, 2, '#5E6E54');
          text(g, 'HELPING HANDS', -80, -15, 8, C.umber);
          if (T > 3.1) { sparks(g, 101, -139, seg(T, 3.1, 3.8), 24, 9); tickBadge(g, -80, -112, seg(T, 4.0, 4.5)); }
        }
        const sx = T > 4.8 ? -1 : 1;
        const gait = T >= 0 && T < 2.1 ? w : { ph: 0, amp: 0, stride: 1 };
        fig(g, legs(p, gait.ph, gait.amp, { arms: false, stride: gait.stride }), x, 0, Object.assign({ sx, wave: S.wave, wt: S.wt }, TEJ));
        KIT.tag(g, x, 'Teja', subtitle, TEJ.ink);
      },
    };
  }

  makeScene('teja-school', 'A stick figure walks from Chimakurthy to Ongole, the early school years.', 'school', 'growing up');
  makeScene('teja-college', 'A stick figure celebrates engineering college in Chennai.', 'college', 'engineering student');
  makeScene('teja-melbourne', 'A stick figure arrives in Melbourne for postgraduate study at Deakin.', 'melbourne', 'new chapter');
  makeScene('teja-career', 'A stick figure works at a laptop as an Engineering Lead at CBA.', 'career', 'engineering lead');
  makeScene('teja-cricket', 'A stick figure enjoys cricket, with a ball and bat.', 'cricket', 'cricket lover');
  makeScene('teja-travel', 'A stick figure sets off travelling with a suitcase.', 'travel', 'always exploring');
  makeScene('teja-future', 'A stick figure looks toward real estate and helping families.', 'future', 'building with purpose');
})();