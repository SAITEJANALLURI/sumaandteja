// Teja's story scenes — animated with the shared hand-drawn stick-figure rig.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, text, seg, breathe, pulse, sparks, tickBadge, bubble, arcPt, plane, star, lerp } = R;
  const TEJ = { ink: '#5E6E54', far: '#b8c4ac' };
  const REST = P({ hF: [12, -60], hB: [-4, -52] });
  const LOOK = P({ hF: [10, -96], hB: [-4, -54], head: [7, -116] });
  const WAVE = P({ hF: [13, -132], hB: [-8, -55], head: [4, -118] });
  const WORK = P({ hF: [27, -70], hB: [-16, -65], head: [9, -114], chest: [3, -90] });
  const CHEER = P({ hF: [15, -135], hB: [-13, -128], head: [2, -119] });
  const GROUND = '#d5dcc0', ROOF = '#d8b47a';

  function cloud(g, x, y, s, a) {
    g.save(); g.globalAlpha *= a;
    g.fillStyle = '#fffdf9'; g.beginPath();
    g.arc(x, y, 10*s, 0, Math.PI*2); g.arc(x+12*s,y-4*s,13*s,0,Math.PI*2); g.arc(x+26*s,y,9*s,0,Math.PI*2); g.fill(); g.restore();
  }
  function house(g,x,y,s,label) {
    g.save(); g.translate(x,y); g.scale(s,s);
    rr(g,-28,-62,56,62,4); inkFill(g,'#fffdf9',1.8);
    g.beginPath();g.moveTo(-35,-61);g.lineTo(0,-91);g.lineTo(35,-61);g.closePath();inkFill(g,ROOF,1.8);
    rr(g,-7,-28,14,28,2);inkFill(g,'#ead3cc',1.2);
    rr(g,12,-49,10,10,2);inkFill(g,'#d5dcc0',1.2);
    text(g,label,0,14,8.5,C.umber);g.restore();
  }
  function tree(g,x,y,s,t) {
    ln(g,x,y,x,y-39*s,3,'#9b7951');
    g.beginPath();g.arc(x,y-47*s,15*s,0,Math.PI*2);inkFill(g,'#aab6a0',1.5);
    g.beginPath();g.arc(x-10*s,y-39*s,9*s,0,Math.PI*2);inkFill(g,'#c6d0b8',1.2);
    const f=(Math.sin(t*2+x)*2);g.beginPath();g.arc(x+10*s,y-42*s+f,8*s,0,Math.PI*2);inkFill(g,'#d5dcc0',1.2);
  }
  function sign(g,x,y,label) {
    ln(g,x,y,x,0,2.3,'#9b7951');rr(g,x-35,y-24,70,21,5);inkFill(g,'#fffdf9',1.5);text(g,label,x,y-10,8.2,C.umber);
  }
  function drawBall(g,x,y,r) { g.beginPath();g.arc(x,y,r,0,Math.PI*2);inkFill(g,'#b96f59',1.4);ln(g,x-r*.6,y-r*.1,x+r*.5,y+r*.4,1,'#fffdf9'); }
  function cricketBat(g,x,y,angle) {
    g.save();g.translate(x,y);g.rotate(angle);
    rr(g,-4,-39,8,43,3);inkFill(g,'#d9b98a',1.5);rr(g,-3,-48,6,11,2);inkFill(g,'#8b5e3c',1.2);g.restore();
  }
  function landscape(g,t,W) {
    KIT.sky(g,t,W);
    g.fillStyle='#e9e5d4';g.beginPath();g.moveTo(-W/2,0);g.quadraticCurveTo(-W*.25,-33,0,0);g.quadraticCurveTo(W*.25,-30,W/2,0);g.fill();
    cloud(g,-W*.3+Math.sin(t*.22)*10,-137,.85,.9);
    cloud(g,W*.18-Math.sin(t*.16)*8,-155,.65,.72);
    ln(g,-W/2,0,W/2,0,1.6,'#b5b99f');
  }
  function finish(g,T,x,y) {
    if(T>4.7) { sparks(g,x,y,seg(T,4.7,5.5),24,8,'#c6a56b');tickBadge(g,x+36,y-24,seg(T,4.9,5.5),9); }
  }
  function make(id,label,kind,subtitle) {
    SC[id]={dur:7.2,width:440,label,draw(g,S) {
      const T=S.on?S.u*this.dur:-1,t=S.t,W=this.width;
      landscape(g,t,W);
      let x=-145, gait={ph:0,amp:0,stride:1}, pose=breathe(REST,t);
      const moving=T>=0&&T<2.1;
      if(moving){gait=walkSeg(T,.25,2.1,-145,-22);x=gait.x;pose=mix(pose,LOOK,E.soft(seg(T,.35,.7)));}
      else if(T>=0) {x=-22;pose=mix(pose,LOOK,E.soft(seg(T,2.0,2.35)));}
      const action=E.soft(seg(T,2.35,2.85))*(1-E.soft(seg(T,5.15,5.65)));
      if(kind==='school') {
        house(g,92,0,.95,'HOME');tree(g,-116,0,1,t);sign(g,-5,-104,'CHIMAKURTHY');sign(g,180,-104,'ONGOLE');
        rr(g,38,-112,63,66,4);inkFill(g,'#f7e6d4',1.7);
        g.beginPath();g.moveTo(31,-112);g.lineTo(69,-139);g.lineTo(108,-112);g.closePath();inkFill(g,ROOF,1.6);
        rr(g,63,-80,14,34,2);inkFill(g,'#fffdf9',1.2);text(g,'SCHOOL',69,-121,8,C.umber);
        pose=mix(pose,P({hF:[20,-98],hB:[-13,-68],head:[7,-117]}),action*.5);
        if(T>3) bubble(g,0,-157,'one step at a time',seg(T,3,3.5)*(1-seg(T,5.7,6)),{tail:-8});
      } else if(kind==='college') {
        rr(g,28,-126,122,86,5);inkFill(g,'#fffdf9',1.8);rr(g,39,-115,100,20,3);inkFill(g,'#d5dcc0',1.2);
        text(g,'SAVEETHA',89,-101,9,C.umber);text(g,'ENGINEERING COLLEGE',89,-78,7.5,C.umber);
        rr(g,66,-67,46,5,2);inkFill(g,C.wood,1.3);text(g,'CHENNAI',89,-49,8,C.umber);
        pose=mix(pose,P({hF:[18,-126],hB:[-14,-105],head:[7,-118]}),action);
        if(T>3.1){rr(g,151,-112,28,38,3);inkFill(g,'#e8b84a',1.4);text(g,'BE',165,-89,9,C.umber);finish(g,T,165,-137);}
      } else if(kind==='melbourne') {
        // Deakin campus and a plane crossing the sky.
        rr(g,36,-119,95,78,4);inkFill(g,'#e8eef0',1.8);rr(g,47,-106,72,15,2);inkFill(g,'#d5dcc0',1.2);
        text(g,'DEAKIN',83,-95,10,C.umber);[-83,-68].forEach(y=>{ln(g,52,y,113,y,1.4,'#a9c9d1');});
        rr(g,146,-87,34,46,3);inkFill(g,'#d8b47a',1.3);text(g,'VIC',163,-65,8,C.umber);
        plane(g,[-170,-155],[175,-166],seg(T,1.0,3.0),45,.85);
        pose=mix(pose,P({hF:[17,-128],hB:[-13,-75],head:[12,-112]}),action);
        if(T>3) bubble(g,0,-157,'a new beginning',seg(T,3,3.5)*(1-seg(T,5.7,6)),{tail:-8});
      } else if(kind==='career') {
        // Laptop, desk, progress bars and a little celebratory tick.
        rr(g,25,-43,135,7,3);inkFill(g,'#d9b98a',1.4);ln(g,40,-36,40,0,2);ln(g,145,-36,145,0,2);
        rr(g,60,-110,68,62,4);inkFill(g,'#eaf0ea',1.8);rr(g,67,-102,54,42,2);inkFill(g,'#fffdf9',1.2);
        text(g,'CBA',94,-83,13,'#5e6e54');text(g,'ENGINEERING',94,-67,6.8,C.umber);
        for(let i=0;i<3;i++){rr(g,72,-57+i*8,0+38*seg(T,2.7+i*.35,3.5+i*.35),3,1);inkFill(g,['#aab6a0','#c6a56b','#b96f59'][i],1);}
        pose=mix(pose,WORK,action);if(T>4.4)pose=mix(pose,CHEER,E.back(seg(T,4.4,5.1)));
        if(T>4.8)bubble(g,8,-153,'building together',seg(T,4.8,5.2)*(1-seg(T,6,6.3)),{tail:4});
      } else if(kind==='cricket') {
        // Wicket, crease, bouncing ball and a swinging bat.
        ln(g,40,-2,40,-48,2.2,'#9b7951');ln(g,52,-2,52,-48,2.2,'#9b7951');ln(g,64,-2,64,-48,2.2,'#9b7951');ln(g,35,-48,69,-48,2,'#9b7951');
        ln(g,76,-1,186,-1,1.5,'#fffdf9');
        const hit=seg(T,3.2,4.0), bx=lerp(142,205,hit), by=-28-Math.sin(hit*Math.PI)*47;
        drawBall(g,bx,by,5);cricketBat(g,52,-47,-.18+action*.9);
        pose=mix(pose,P({hF:[34,-98],hB:[-15,-75]}),action);
        if(T>3.8) { const pt=arcPt([145,-28],[207,-15],54,seg(T,3.8,5.1));drawBall(g,pt[0],pt[1],4.5);sparks(g,pt[0],pt[1],seg(T,4.0,4.5),20,7,'#c6a56b'); }
        text(g,'PLAY • ENJOY • REPEAT',90,-135,8,C.umber);
      } else if(kind==='travel') {
        sign(g,48,-111,'NEXT STOP');tree(g,-125,0,.85,t);
        // A rolling suitcase and a plane passing overhead.
        rr(g,100+Math.sin(t*2)*2,-69,36,47,6);inkFill(g,'#e6bd82',1.5);rr(g,110,-77,16,9,3);inkFill(g,'#9b7951',1.2);
        ln(g,108,-22,108,-16,2);ln(g,128,-22,128,-16,2);
        plane(g,[-190,-160],[195,-146],seg(T,.7,3.5),52,1);
        pose=mix(pose,P({hF:[26,-94],hB:[-15,-71],head:[12,-112]}),action);
        if(T>3.5)bubble(g,0,-155,'always room to explore',seg(T,3.5,4)*(1-seg(T,6,6.3)),{tail:-8});
      } else if(kind==='future') {
        house(g,83,0,1.08,'A FUTURE HOME');tree(g,-116,0,.95,t);
        // A small helping figure reaches out; the goal is community, not just property.
        const helper=P({hF:[-64,-102],hB:[-95,-65],head:[-87,-116]});
        fig(g,legs(breathe(helper,t+1),0,0),-94,0,{ink:'#b96f59',far:'#dcb4a8'});
        pose=mix(pose,P({hF:[23,-119],hB:[-15,-92],head:[8,-115]}),action);
        if(T>3.2)bubble(g,0,-158,'build something that matters',seg(T,3.2,3.7)*(1-seg(T,6,6.3)),{tail:8});
        finish(g,T,83,-150);
      }
      const walkPose=legs(pose,gait.ph,gait.amp,{arms:true,stride:gait.stride});
      if(T<0) { const wv=E.soft(pulse(t,5.8,2,1.8)); if(wv>.05) bubble(g,x,-155,'hello!',wv*.7,{tail:0,size:8}); }
      const finalPose=T>5.5?mix(pose,WAVE,E.back(seg(T,5.5,6.15))):pose;
      fig(g,legs(breathe(finalPose,t),gait.ph,gait.amp,{arms:true,stride:gait.stride}),x,0,Object.assign({wave:S.wave,wt:S.wt},TEJ));
      KIT.tag(g,x,'Teja',subtitle,TEJ.ink);
    }};
  }
  make('teja-school','Teja’s early years: home in Chimakurthy, school in Ongole.','school','the early years');
  make('teja-college','Teja studies engineering at Saveetha Engineering College in Chennai.','college','engineering days');
  make('teja-melbourne','Teja arrives in Melbourne for his master’s at Deakin University.','melbourne','a new chapter');
  make('teja-career','Teja works with his team as an Engineering Lead at CBA.','career','engineering lead');
  make('teja-cricket','Teja plays cricket, swings the bat and sends the ball flying.','cricket','cricket lover');
  make('teja-travel','Teja sets off on another adventure, suitcase packed.','travel','always exploring');
  make('teja-future','Teja imagines a future with a home, opportunity and helping hands.','future','building with purpose');
  SC['teja-journey']={dur:9,width:440,label:'An animated journey through Teja’s life.',draw(g,S){
    const T=S.on?S.u*this.dur:-1,t=S.t;landscape(g,t,440);
    house(g,-132,0,.7,'ROOTS');rr(g,-52,-112,54,70,4);inkFill(g,'#fffdf9',1.4);text(g,'COLLEGE',-25,-83,8,C.umber);
    rr(g,30,-116,58,74,4);inkFill(g,'#e8eef0',1.5);text(g,'DEAKIN',59,-87,8,C.umber);
    rr(g,115,-100,60,58,4);inkFill(g,'#eaf0ea',1.5);text(g,'CBA',145,-69,12,'#5e6e54');
    const w=walkSeg(Math.max(0,T),.25,7.4,-190,185);const pose=legs(breathe(REST,t),w.ph,w.amp,{arms:true,stride:w.stride});
    fig(g,pose,w.x,0,Object.assign({wave:S.wave,wt:S.wt},TEJ));
    const labels=[['HOME',.12],['LEARN',.32],['GROW',.56],['LEAD',.78],['GIVE',.94]];
    labels.forEach(([s,k])=>{const a=seg(T,k*7.4,(k*7.4)+.45);if(a>0){bubble(g,-190+375*k,-145,s,a,{tail:0,size:8});}});
    if(T>7.3) {sparks(g,185,-130,seg(T,7.3,8.1),24,8,'#c6a56b');}
    KIT.tag(g,w.x,'Teja','one journey, many chapters',TEJ.ink);
  }};
  // A single continuous film that cross-fades through all seven story chapters.
  // The page's hero references this scene ID; keeping it registered here ensures
  // the custom stick-scene element can resolve and play it.
  const featureChapters = [
    'teja-school', 'teja-college', 'teja-melbourne', 'teja-career',
    'teja-cricket', 'teja-travel', 'teja-future'
  ];
  const featureSegment = 7.2;
  const featureOverlap = 0.65;
  const featureStep = featureSegment - featureOverlap;
  SC['teja-feature-film'] = {
    dur: featureSegment + featureStep * (featureChapters.length - 1),
    width: 440,
    label: 'A continuous animated short film of Teja’s journey.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : 0;
      featureChapters.forEach((id, index) => {
        const chapter = SC[id];
        if (!chapter) return;
        const start = index * featureStep;
        const localT = T - start;
        if (localT < 0 || localT > featureSegment) return;
        const fadeIn = index === 0 ? 1 : E.soft(seg(T, start, start + featureOverlap));
        const fadeOut = index === featureChapters.length - 1
          ? 1
          : 1 - E.soft(seg(T, start + featureSegment - featureOverlap, start + featureSegment));
        const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut));
        if (!alpha) return;
        g.save();
        g.globalAlpha *= alpha;
        chapter.draw(g, Object.assign({}, S, {
          on: true,
          u: Math.max(0, Math.min(1, localT / chapter.dur))
        }));
        g.restore();
      });
    }
  };

})();