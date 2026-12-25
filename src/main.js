import { Application, Container, Graphics, Text, TextStyle } from "pixi.js";
import "./style.css";

const appRoot = document.querySelector("#app");
appRoot.innerHTML = `
  <header class="topbar">
    <div class="brand"><span class="brand-mark">E</span><div><strong>EURO ANIME STUDIO</strong><small>2.5D COMBAT ENGINE · V0.9</small></div></div>
    <div class="status"><i></i> ENGINE READY · V0.9</div>
  </header>
  <main>
    <section class="intro"><div class="eyebrow">ORIGINAL ANIME PRODUCTION · ANIME FX PASS 05</div><h1>COMBAT TEST <em>001</em></h1><p>Ren contre Kael — première scène interactive du moteur.</p></section>
    <section class="stage-wrap">
      <div class="stage-head"><span>SCENE 01 / THE STORM BRIDGE</span><span id="timecode">00:00 / 00:15</span></div>
      <div id="stage" aria-label="Prévisualisation animée du combat Ren contre Kael"></div>
      <div class="stage-foot"><span>PREVIEW · 9:16</span><span>PIXIJS · REAL-TIME</span></div>
    </section>
    <section class="controls">
      <div class="transport"><button id="play" class="primary">Ⅱ PAUSE</button><button id="restart">↺ RESTART</button><label class="scrub-label">TIMELINE <input id="scrub" type="range" min="0" max="15" step=".01" value="0"></label></div>
      <div class="character-row">
        <article class="fighter blue"><span class="orb"></span><div><b>REN</b><small>VOLT / BLUE ARC</small></div><strong>01</strong></article>
        <article class="fighter red"><span class="orb"></span><div><b>KAEL</b><small>ABYSS / CRIMSON FLAME</small></div><strong>02</strong></article>
      </div>
    </section>
    <footer><span>EURO ANIME STUDIO</span><span>NO PAID API · ORIGINAL ASSETS · BUILD 001</span></footer>
  </main>
`;

const stage = document.querySelector("#stage");
const app = new Application();
await app.init({ background: "#080d1b", antialias: true, resizeTo: stage, resolution: Math.min(devicePixelRatio || 1, 2), autoDensity: true });
stage.appendChild(app.canvas);
app.canvas.setAttribute("role", "img");
app.canvas.setAttribute("aria-label", "Deux combattants anime stylisés dans une arène nocturne");

const world = new Container();
app.stage.addChild(world);
const bg = new Graphics();
world.addChild(bg);
const effects = new Container();
world.addChild(effects);
const fighters = new Container();
world.addChild(fighters);
// Calques dessinés au premier plan : slashs, smear frames et flashs manga.
const actionFx = new Graphics();
world.addChild(actionFx);

function line(g, points, color, width=2, alpha=1) {
  g.moveTo(points[0][0], points[0][1]);
  for (let i=1;i<points.length;i++) g.lineTo(points[i][0], points[i][1]);
  g.stroke({ color, width, alpha, cap:"round", join:"round" });
}
function segment(length, thickness, color, accent) {
  const pivot = new Container();
  const shape = new Graphics();
  // Membres fuselés en volumes polygonaux plutôt qu'en simples traits.
  const half=thickness*.5;
  shape.moveTo(-half*.72,0).lineTo(half*.78,0)
    .lineTo(half,length*.22).lineTo(half*.78,length*.72)
    .lineTo(half*.48,length).lineTo(-half*.48,length)
    .lineTo(-half*.78,length*.72).lineTo(-half,length*.22)
    .closePath().fill({color}).stroke({color:0x080f1d,width:1.25,alpha:.9});
  shape.moveTo(-half*.22,3).lineTo(-half*.3,length*.68)
    .stroke({color:0xb9d5ef,width:Math.max(1,thickness*.16),alpha:.36});
  shape.moveTo(-half*.72,length*.68).lineTo(half*.72,length*.68)
    .stroke({color:accent,width:Math.max(1,thickness*.2),alpha:.8});
  shape.ellipse(0,0,half*.8,half*.72).fill({color:accent,alpha:.9});
  shape.ellipse(0,length,half*.72,half*.62).fill({color:0x080f1d,alpha:.8});
  // Reflet latéral et manchette pour donner une lecture de volume aux membres.
  shape.moveTo(-thickness*.28,5).lineTo(-thickness*.28,length-5)
    .stroke({color:0xb9d5ef,width:Math.max(1,thickness*.16),alpha:.34});
  shape.moveTo(-thickness*.72,length*.68).lineTo(thickness*.72,length*.68)
    .stroke({color:accent,width:Math.max(1,thickness*.2),alpha:.75});
  pivot.addChild(shape);
  return pivot;
}
function makeFighter(primary, glow, facing=1) {
  const root = new Container();
  const aura = new Graphics();
  aura.circle(0,-72,48).fill({color:glow,alpha:.08});
  aura.ellipse(0,-8,34,82).fill({color:glow,alpha:.10});
  root.addChild(aura);

  const shadow = new Graphics();
  shadow.ellipse(0,57,30,7).fill({color:0x000000,alpha:.35});
  root.addChild(shadow);

  const torso = new Container();
  torso.position.set(0,-78);
  const chest = new Graphics();
  chest.moveTo(-12,-20).lineTo(-17,13).lineTo(-12,37).lineTo(0,43).lineTo(12,37).lineTo(17,13).lineTo(12,-20).closePath()
    .fill({color:0x182235}).stroke({color:primary,width:2});
  chest.moveTo(-8,-8).lineTo(0,18).lineTo(8,-8).stroke({color:primary,width:2,alpha:.9});
  chest.moveTo(-13,-10).quadraticCurveTo(-6,-18,0,-12).quadraticCurveTo(7,-18,13,-10)
    .stroke({color:0x9fb6cc,width:1.2,alpha:.55});
  chest.moveTo(-10,12).quadraticCurveTo(0,19,10,12)
    .stroke({color:0x050a14,width:1.5,alpha:.8});
  chest.moveTo(-15,10).lineTo(-24,43).lineTo(-17,60).lineTo(-5,39).stroke({color:0x202e46,width:5});
  torso.addChild(chest);
  // Plastron segmenté, coutures et ceinture : détails de costume distincts.
  const tailoring = new Graphics();
  tailoring.moveTo(-11,-15).lineTo(-4,2).lineTo(0,8).lineTo(4,2).lineTo(11,-15)
    .stroke({color:0x8ba4c2,width:1.35,alpha:.8});
  tailoring.moveTo(-13,25).lineTo(13,25).stroke({color:primary,width:2.2,alpha:.85});
  tailoring.roundRect(-13,29,26,7,2).fill({color:0x090f1c}).stroke({color:0x71839e,width:1});
  tailoring.rect(-3,29,6,7).fill({color:primary,alpha:.9});
  tailoring.moveTo(-8,-3).lineTo(-13,14).lineTo(-7,21)
    .stroke({color:0xc1d0df,width:1,alpha:.45});
  tailoring.moveTo(8,-3).lineTo(13,14).lineTo(7,21)
    .stroke({color:0xc1d0df,width:1,alpha:.45});
  torso.addChild(tailoring);
  root.addChild(torso);

  const neck = new Graphics();
  neck.rect(-5,-103,10,13).fill({color:0xb88772});
  root.addChild(neck);
  const head = new Container();
  head.position.set(0,-117);
  const face = new Graphics();
  face.ellipse(0,0,12,16).fill({color:0xc99b83}).stroke({color:0x111827,width:2});
  face.moveTo(-12,-5).lineTo(-10,-17).lineTo(-2,-22).lineTo(10,-16).lineTo(13,-5).lineTo(5,-10).lineTo(-2,-8).closePath().fill({color:0x172033});
  // Regard, sourcil et détails du visage pour une lecture plus nette.
  // Deux yeux stylisés, paupières, nez et bouche : expression plus lisible.
  face.moveTo(-8,-4).lineTo(-2,-5).stroke({color:0x182033,width:2.1,cap:"round"});
  face.moveTo(2,-5).lineTo(9,-4).stroke({color:0x182033,width:2.1,cap:"round"});
  face.ellipse(-5,-2,2.1,1.5).fill({color:primary});
  face.ellipse(6,-2,2.1,1.5).fill({color:primary});
  face.moveTo(0,-1).lineTo(-1,3).lineTo(1,4).stroke({color:0x754f4b,width:1,alpha:.65});
  face.moveTo(-3,8).quadraticCurveTo(1,10,5,7).stroke({color:0x754f4b,width:1.2,alpha:.85});
  face.moveTo(-8,-7).lineTo(-2,-8).stroke({color:0x263247,width:1.5});
  face.moveTo(2,-8).lineTo(9,-7).stroke({color:0x263247,width:1.5});
  // Silhouette capillaire en mèches séparées pour donner du volume au profil.
  const hair = new Graphics();
  hair.moveTo(-12,-5).lineTo(-17,-17).lineTo(-7,-14).lineTo(-4,-25)
    .lineTo(3,-17).lineTo(12,-20).lineTo(10,-8).lineTo(5,-11)
    .lineTo(-2,-8).closePath().fill({color: facing > 0 ? 0x9fb6cc : 0x111827});
  hair.moveTo(-8,-13).lineTo(-3,-22).lineTo(0,-13).lineTo(7,-19)
    .stroke({color: primary,width:2,alpha:.8});
  head.addChild(face, hair);
  if (facing < 0) {
    // Queue longue attachée et mèches arrière propres à Kael.
    const tiedHair = new Graphics();
    tiedHair.moveTo(-5,-17).lineTo(-15,-23).lineTo(-21,-13).lineTo(-17,4)
      .lineTo(-23,22).lineTo(-13,15).lineTo(-9,-1).lineTo(-2,-9)
      .closePath().fill({color:0x080d16}).stroke({color:primary,width:1.3,alpha:.8});
    tiedHair.moveTo(-15,-12).lineTo(-19,7).lineTo(-15,14)
      .stroke({color:0x536071,width:1.5,alpha:.75});
    head.addChildAt(tiedHair,0);
  }
  root.addChild(head);

  const armL = segment(29,8,0x24334a,primary);
  armL.position.set(-14,-91); torso.addChild(armL);
  const foreL = segment(27,6,0x1b293d,primary);
  foreL.position.set(0,29); armL.addChild(foreL);
  const armR = segment(29,8,0x24334a,primary);
  armR.position.set(14,-91); torso.addChild(armR);
  const foreR = segment(27,6,0x1b293d,primary);
  foreR.position.set(0,29); armR.addChild(foreR);

  const legL = segment(34,10,0x111b2b,primary);
  legL.position.set(-8,-40); root.addChild(legL);
  const shinL = segment(34,8,0x172438,primary);
  shinL.position.set(0,34); legL.addChild(shinL);
  const legR = segment(34,10,0x111b2b,primary);
  legR.position.set(8,-40); root.addChild(legR);
  const shinR = segment(34,8,0x172438,primary);
  shinR.position.set(0,34); legR.addChild(shinR);

  const coat = new Graphics();
  coat.moveTo(-13,-63).lineTo(-23,-5).lineTo(-8,7).lineTo(0,-18).lineTo(9,7).lineTo(23,-5).lineTo(13,-63)
    .fill({color:0x14243a,alpha:.8}).stroke({color:primary,width:1.5,alpha:.75});
  root.addChildAt(coat,root.children.indexOf(torso)+1);
  // Deux pans de manteau superposés : leur rotation est animée dans la boucle.
  const coatTailL = new Graphics();
  coatTailL.moveTo(-11,-59).lineTo(-25,-6).lineTo(-34,18).lineTo(-8,4).lineTo(-3,-22)
    .closePath().fill({color:0x172b43,alpha:.92}).stroke({color:primary,width:1,alpha:.65});
  const coatTailR = new Graphics();
  coatTailR.moveTo(11,-59).lineTo(25,-6).lineTo(34,18).lineTo(8,4).lineTo(3,-22)
    .closePath().fill({color:0x101d31,alpha:.92}).stroke({color:primary,width:1,alpha:.65});
  root.addChild(coatTailL,coatTailR);

  const energy = new Graphics();
  root.addChild(energy);
  root.scale.x=facing;
  // Épaulettes et liserés lumineux pour mieux séparer les volumes.
  const shoulderL = new Graphics();
  shoulderL.moveTo(-15,-98).lineTo(-25,-91).lineTo(-20,-81).lineTo(-11,-86)
    .closePath().fill({color:0x26364e}).stroke({color:primary,width:1.5});
  const shoulderR = new Graphics();
  shoulderR.moveTo(15,-98).lineTo(25,-91).lineTo(20,-81).lineTo(11,-86)
    .closePath().fill({color:0x26364e}).stroke({color:primary,width:1.5});
  torso.addChild(shoulderL,shoulderR);
  // Gants et bottes renforcés, visibles même pendant les poses rapides.
  const gear = new Graphics();
  gear.roundRect(-19,-68,10,9,3).fill({color:0x0b1423}).stroke({color:primary,width:1.4});
  gear.roundRect(9,-68,10,9,3).fill({color:0x0b1423}).stroke({color:primary,width:1.4});
  gear.moveTo(-14,-5).lineTo(-19,1).lineTo(-5,3).stroke({color:primary,width:2});
  gear.moveTo(14,-5).lineTo(19,1).lineTo(5,3).stroke({color:primary,width:2});
  root.addChild(gear);
  root.userData={aura,energy,primary,glow,armL,foreL,armR,foreR,legL,shinL,legR,shinR,head,torso,shadow,coatTailL,coatTailR,gear};
  return root;
}
function poseFighter(f, t, style, intensity=0) {
  const {armL,foreL,armR,foreR,legL,shinL,legR,shinR,head,torso,shadow}=f.userData;
  const swing=Math.sin(t*7+style);
  const run=Math.max(0,Math.sin(t*5+style));
  const guard=Math.max(0,Math.sin(t*2.4+style));
  // Garde plus haute et compression du corps sous forte intensité.
  const brace=Math.min(1,intensity);
  // Alternance garde haute / extension de frappe / retour compact.
  const attack=Math.max(0,Math.sin(t*2.1+style*.7));
  armL.rotation=-.62+swing*.14-brace*.58;
  foreL.rotation=.68+guard*.16-brace*.18;
  armR.rotation=.28-swing*.16+brace*.82-attack*.22;
  foreR.rotation=-.72-guard*.16-brace*.35+attack*.28;
  legL.rotation=-.12+run*.48-intensity*.2;
  shinL.rotation=.18+Math.max(0,-run)*.55;
  legR.rotation=.12-run*.48+intensity*.25;
  shinR.rotation=.12+Math.max(0,run)*.55;
  torso.rotation=Math.sin(t*3+style)*.035+intensity*.12;
  torso.scale.y=1-brace*.055;
  head.rotation=-torso.rotation*.6-brace*.035;
  shadow.scale.x=1+intensity*.15;
}
const ren = makeFighter(0x39c8ff,0x159bff,1);
const kael = makeFighter(0xff405e,0xff153c,-1);
fighters.addChild(ren,kael);

const titleStyle = new TextStyle({fontFamily:"Arial",fontSize:12,fontWeight:"bold",fill:"#d9e8ff",letterSpacing:3});
const labelRen = new Text({text:"REN",style:titleStyle});
const labelKael = new Text({text:"KAEL",style:titleStyle});
world.addChild(labelRen,labelKael);

function drawBackground(w,h,t) {
  bg.clear();
  bg.rect(0,0,w,h).fill({color:0x080d1b});
  bg.circle(w*.5,h*.22,Math.min(w*.22,95)).fill({color:0x9bb9d8,alpha:.10});
  bg.circle(w*.5,h*.22,Math.min(w*.18,78)).fill({color:0xb9d5ef,alpha:.08});
  // Distant storm clouds and bridge silhouettes.
  for(let i=0;i<8;i++){
    const x=(i/7)*w;
    bg.ellipse(x,h*.31+Math.sin(i*2+t*.3)*8,w*.18,18).fill({color:0x25344f,alpha:.23});
  }
  bg.moveTo(0,h*.67).lineTo(w*.22,h*.59).lineTo(w*.5,h*.65).lineTo(w*.78,h*.58).lineTo(w,h*.67).lineTo(w,h).lineTo(0,h).closePath().fill({color:0x111a2b});
  for(let i=0;i<12;i++){
    const x=i*w/11;
    bg.moveTo(x,h*.68).lineTo(x+(i%2?12:-8),h).stroke({color:0x31415a,width:1,alpha:.35});
  }
  bg.moveTo(0,h*.68).lineTo(w,h*.68).stroke({color:0x71839e,width:2,alpha:.45});
  // Lightning in the far sky.
  if(Math.sin(t*1.7)>0.92){
    line(bg,[[w*.78,h*.12],[w*.72,h*.25],[w*.76,h*.25],[w*.68,h*.42]],0x9edfff,2,.8);
  }
  bg.rect(0,0,w,h).fill({color:0x02040b,alpha:.035});
}

function resize() {
  const w=stage.clientWidth||360, h=stage.clientHeight||640;
  const scale=Math.min(w/360,h/640);
  world.scale.set(scale);
  world.position.set((w-360*scale)/2,(h-640*scale)/2);
  drawBackground(360,640,currentTime);
  ren.position.set(104,420); kael.position.set(256,420);
  labelRen.position.set(72,470); labelKael.position.set(230,470);
}
let currentTime=0, playing=true, last=performance.now();
function burst(x,y,color,t,amount=12) {
  const g=new Graphics();
  for(let i=0;i<amount;i++){
    const a=(i/amount)*Math.PI*2+t*2;
    const r=16+((i*17)%34);
    g.moveTo(x+Math.cos(a)*8,y+Math.sin(a)*8).lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r).stroke({color,width:i%3===0?3:1,alpha:.8});
  }
  effects.addChild(g);
  setTimeout(()=>g.destroy(),180);
}
// Chorégraphie déterministe : chaque ligne = [temps, x, y, rotation, intensité].
const renTrack = [
  [0,104,420,0,0],[1.2,104,420,0,0],[2.1,110,416,.02,.1],
  [3.1,145,392,.16,.7],[3.7,151,405,.08,.35],[4.5,132,420,-.08,.15],
  [5.4,124,420,-.04,.2],[5.78,137,414,.18,.72],[6.12,129,422,-.16,.55],[6.8,145,398,.22,1],[7.35,126,420,-.12,.25],
  [8.2,119,416,0,.2],[8.8,119,400,-.04,.35],[9.7,136,384,.12,.65],
  [10.8,169,365,.22,1],[11.45,153,392,-.12,.5],[12.5,125,420,0,.15],
  [15,104,420,0,0]
];
const kaelTrack = [
  [0,256,420,0,0],[1.2,256,420,0,0],[2.1,250,416,-.02,.1],
  [3.1,224,408,-.12,.5],[3.7,216,420,-.08,.25],[4.5,241,420,.06,.1],
  [5.4,248,420,.04,.2],[5.78,231,420,-.12,.58],[6.12,219,412,-.24,.9],[6.8,218,397,-.2,.8],[7.35,238,420,.12,.3],
  [8.2,246,416,0,.2],[8.8,247,399,.06,.4],[9.7,222,382,-.12,.7],
  [10.8,191,367,-.22,1],[11.45,211,394,.12,.55],[12.5,245,420,0,.15],
  [15,256,420,0,0]
];
function sampleTrack(track,t) {
  let a=track[0], b=track[track.length-1];
  for(let i=0;i<track.length-1;i++){if(t>=track[i][0]&&t<=track[i+1][0]){a=track[i];b=track[i+1];break;}}
  const span=Math.max(.0001,b[0]-a[0]);
  const u=Math.max(0,Math.min(1,(t-a[0])/span));
  const eased=u*u*(3-2*u);
  return a.slice(1).map((v,i)=>v+(b[i+1]-v)*eased);
}
const particleFx = new Graphics();
effects.addChild(particleFx);
const motionFx = new Graphics();
effects.addChild(motionFx);
const impactFx = new Graphics();
effects.addChild(impactFx);
function render(t) {
  currentTime=t;
  const w=stage.clientWidth||360,h=stage.clientHeight||640,scale=Math.min(w/360,h/640);
  world.scale.set(scale);
  const shakeRx=Math.max(0,1-Math.abs(t-10.8)/.55);
  const shakeRy=Math.max(0,1-Math.abs(t-6.8)/.28);
  const shake=shakeRx*7+shakeRy*3;
  world.position.set((w-360*scale)/2+Math.sin(t*91)*shake*scale,
    (h-640*scale)/2+Math.cos(t*77)*shake*.65*scale);
  drawBackground(360,640,t);
  const [rx,ry,rr,ri]=sampleTrack(renTrack,t);
  const [kx,ky,kr,ki]=sampleTrack(kaelTrack,t);
  const clash=Math.max(0,1-Math.abs(t-10.8)/.85);
  const evade=Math.max(0,1-Math.abs(t-4.05)/.42);
  const recovery=Math.max(0,1-Math.abs(t-7.35)/.48);
  const charge=Math.max(0,1-Math.abs(t-8.8)/1.5);
  const dash=Math.max(0,1-Math.abs(t-3.1)/.75);
  const renStrike=Math.max(0,1-Math.abs(t-6.8)/.42);
  const kaelStrike=Math.max(0,1-Math.abs(t-6.25)/.42);
  const renJab=Math.max(0,1-Math.abs(t-5.78)/.24);
  const kaelGuard=Math.max(0,1-Math.abs(t-5.78)/.34);
  const kaelCounter=Math.max(0,1-Math.abs(t-6.12)/.23);
  const renRecoil=Math.max(0,1-Math.abs(t-6.12)/.3);
  const exchangeHit=Math.max(renJab,kaelCounter,renStrike,kaelStrike);
  const jump=Math.max(0,1-Math.abs(t-10.8)/.9);
  ren.position.set(rx+kaelCounter*5-renRecoil*9,ry-Math.sin(t*5)*2-jump*12+renRecoil*5);
  kael.position.set(kx-renJab*5+kaelCounter*8,ky+Math.sin(t*4)*2-jump*9+kaelCounter*4);
  ren.rotation=rr+Math.sin(t*5)*.012;
  kael.rotation=kr-Math.sin(t*4)*.012;
  poseFighter(ren,t,0,Math.max(ri,renStrike*.8,clash));
  poseFighter(kael,t,1.8,Math.max(ki,kaelStrike*.8,clash));
  // Esquive latérale puis reprise d'appui : silhouette lisible au lieu d'un simple balancement.
  ren.userData.torso.rotation-=evade*.2;
  ren.userData.legL.rotation-=evade*.65;
  ren.userData.legR.rotation+=evade*.35;
  kael.userData.torso.rotation+=recovery*.12;
  kael.userData.armL.rotation-=recovery*.35;
  ren.userData.coatTailL.rotation=-.12-dash*.65-clash*.35+Math.sin(t*8)*.08;
  ren.userData.coatTailR.rotation=.12-dash*.42+Math.sin(t*7+1)*.08;
  kael.userData.coatTailL.rotation=-.1+kaelStrike*.5+clash*.28+Math.sin(t*7+2)*.1;
  kael.userData.coatTailR.rotation=.1+kaelStrike*.7+Math.sin(t*8+1)*.1;
  // Poses lisibles sur les articulations au moment des actions.
  ren.userData.armR.rotation+=renStrike*-.9+clash*-.65;
  ren.userData.foreR.rotation+=renStrike*-.7;
  ren.userData.armL.rotation+=dash*.45+clash*.35;
  kael.userData.armL.rotation+=kaelStrike*.95+clash*.7;
  kael.userData.foreL.rotation+=kaelStrike*.65;
  kael.userData.armR.rotation-=clash*.45;
  // Échange rapproché en trois temps : jab de Ren, garde de Kael, contre puis recul.
  ren.userData.armR.rotation-=renJab*1.12;
  ren.userData.foreR.rotation+=renJab*.72;
  ren.userData.armL.rotation-=renRecoil*.95;
  ren.userData.foreL.rotation+=renRecoil*.55;
  ren.userData.torso.rotation-=renRecoil*.16;
  kael.userData.armL.rotation+=kaelGuard*.9-kaelCounter*.45;
  kael.userData.foreL.rotation-=kaelGuard*.55;
  kael.userData.armR.rotation+=kaelCounter*1.15;
  kael.userData.foreR.rotation-=kaelCounter*.8;
  kael.userData.torso.rotation+=kaelCounter*.18;
  ren.userData.aura.alpha=.5+Math.sin(t*8)*.12+charge*.38+clash*.18;
  kael.userData.aura.alpha=.5+Math.sin(t*7+1)*.14+clash*.32;
  ren.userData.aura.scale.set(1+Math.sin(t*6)*.045+charge*.18);
  kael.userData.aura.scale.set(1+Math.sin(t*5+1)*.05+clash*.14);
  for(const [fighter,color,dir,power] of [
    [ren,0x39c8ff,1,Math.max(charge,renStrike)],
    [kael,0xff405e,-1,Math.max(kaelStrike,clash*.65)]
  ]){
    const e=fighter.userData.energy;e.clear();
    for(let i=0;i<4;i++){
      const yy=-88+i*22;
      e.moveTo(-15,yy).lineTo(-5+Math.sin(t*10+i)*8,yy-10).lineTo(7,yy+3)
        .stroke({color,width:2,alpha:.28+power*.65});
    }
    if(power>.05){
      e.moveTo(dir*25,-65).lineTo(dir*(48+power*22),-91).lineTo(dir*34,-42)
        .stroke({color,width:2+power*2.5,alpha:.65+power*.25});
    }
  }
  // Particules déterministes : arcs électriques bleus et braises cramoisies.
  // Un seul Graphics est réutilisé pour préserver les performances mobiles.
  particleFx.clear();
  for(let i=0;i<28;i++){
    const isRen=i<14;
    const baseX=isRen?rx:kx;
    const baseY=isRen?ry:ky;
    const phase=t*(isRen?2.8:2.2)+i*2.399;
    const orbit=22+(i*13%38)+Math.sin(t*3+i)*5;
    const px=baseX+Math.cos(phase)*orbit;
    const py=baseY-70+Math.sin(phase*1.3)*orbit*1.35;
    const alpha=.22+.5*(.5+.5*Math.sin(phase*2));
    particleFx.circle(px,py,isRen?1.2+(i%3)*.55:1.1+(i%4)*.45)
      .fill({color:isRen?0x65dfff:0xff536c,alpha});
  }
  if(clash>.05){
    for(let i=0;i<18;i++){
      const a=i*Math.PI/9+t*2;
      const r=25+clash*42+(i%3)*8;
      particleFx.circle(180+Math.cos(a)*r,365+Math.sin(a)*r,1.3+clash*1.5)
        .fill({color:i%2?0x83e6ff:0xff7588,alpha:clash*.85});
    }
  }
  // Traînées de vitesse persistantes et réutilisées : dash, frappes et collision.
  motionFx.clear();
  const speedPower=Math.max(dash,renStrike,kaelStrike,clash*.9);
  if(speedPower>.04){
    for(let i=0;i<15;i++){
      const yy=245+i*13;
      const offset=((i*37)%95)+speedPower*42;
      motionFx.moveTo(180-offset,yy+Math.sin(i+t*18)*5)
        .lineTo(180-offset-24-speedPower*48,yy+Math.sin(i+t*18)*5)
        .stroke({color:i%3===0?0xff5570:0x75dfff,width:i%4===0?2.5:1,alpha:speedPower*(.18+(i%4)*.07)});
    }
  }
  // Calques d'action façon anime 2D : smear frame, lame d'énergie et éclat.
  actionFx.clear();
  const slashCharge=Math.max(0,1-Math.abs(t-9.7)/.72);
  const slashRelease=Math.max(0,1-Math.abs(t-10.22)/.34);
  if(dash>.04){
    // Silhouette fantôme courte derrière Ren pendant le dash.
    actionFx.moveTo(rx-18,ry-126).lineTo(rx+4,ry-132).lineTo(rx+17,ry-73)
      .lineTo(rx-2,ry-48).lineTo(rx-21,ry-78).closePath()
      .fill({color:0x56d9ff,alpha:dash*.13});
    actionFx.moveTo(rx-32,ry-104).quadraticCurveTo(rx-58,ry-72,rx-42,ry-35)
      .stroke({color:0x8beaff,width:2.5,alpha:dash*.55});
  }
  if(slashCharge>.02 || slashRelease>.02){
    const power=Math.max(slashCharge,slashRelease);
    const cx=180, cy=356;
    // Large ruban courbe cramoisi, bord clair et noyau lumineux.
    actionFx.moveTo(cx-58,cy+48).quadraticCurveTo(cx+18,cy-82,cx+86,cy-106)
      .stroke({color:0x7a102d,width:18*power,alpha:.48*power});
    actionFx.moveTo(cx-58,cy+48).quadraticCurveTo(cx+18,cy-82,cx+86,cy-106)
      .stroke({color:0xff315b,width:8*power,alpha:.9*power});
    actionFx.moveTo(cx-48,cy+39).quadraticCurveTo(cx+18,cy-72,cx+78,cy-99)
      .stroke({color:0xffd2df,width:2.2*power,alpha:power});
    // Hachures de vitesse autour de la lame.
    for(let i=0;i<7;i++){
      const q=i/6;
      const x=cx-38+q*105, y=cy+25-q*126;
      actionFx.moveTo(x-12,y+8).lineTo(x+8,y-12)
        .stroke({color:0xff7894,width:1.2,alpha:power*.6});
    }
  }
  if(clash>.02){
    const pulse=Math.max(0,1-Math.abs(t-10.8)/.22);
    // Étoile d'impact à pointes irrégulières, dessinée comme un impact panel manga.
    const cx=180,cy=365,outer=28+clash*42,inner=12+clash*13;
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      const r=i%2===0?outer:inner;
      const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
      if(i===0) actionFx.moveTo(x,y); else actionFx.lineTo(x,y);
    }
    actionFx.closePath().fill({color:0xf5fbff,alpha:.16+clash*.25});
    actionFx.circle(cx,cy,8+pulse*13).fill({color:0xffffff,alpha:pulse*.9});
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5+t*1.4;
      const r=outer+12+(i%3)*8;
      actionFx.moveTo(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner)
        .lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)
        .stroke({color:i%2?0x8cecff:0xff8198,width:1.5+clash,alpha:clash*.8});
    }
  }
  // Anneau et rayons d'impact réutilisés, sans allocation par frame.
  impactFx.clear();
  // Débris du pont déclenchés par les impacts du corps-à-corps et le clash final.
  const hitEvents=[{time:5.78,x:184,y:408,power:renJab,color:0x8bb6d8},{time:6.12,x:181,y:405,power:kaelCounter,color:0xff7188},{time:6.8,x:180,y:402,power:renStrike,color:0x7de5ff},{time:10.8,x:180,y:430,power:clash,color:0xc5d5e8}];
  for(const hit of hitEvents){
    if(hit.power>.025){
      for(let i=0;i<13;i++){
        const a=i*2.399+hit.time*1.7;
        const travel=(10+(i%5)*9)*hit.power;
        const px=hit.x+Math.cos(a)*travel;
        const py=hit.y+Math.sin(a)*travel+hit.power*(i%4)*7;
        const size=(1.2+(i%4)*.8)*hit.power;
        impactFx.moveTo(px,py).lineTo(px+Math.cos(a)*size*2,py+Math.sin(a)*size*2+size)
          .stroke({color:hit.color,width:size,alpha:hit.power*.8});
      }
      impactFx.circle(hit.x,hit.y,5+hit.power*13).stroke({color:hit.color,width:1+hit.power*2,alpha:hit.power*.5});
    }
  }
  if(clash>.01){
    // Fissures radiales sur le pont au point de collision.
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+.12;
      impactFx.moveTo(180+Math.cos(a)*12,430+Math.sin(a)*5)
        .lineTo(180+Math.cos(a)*(28+clash*42),430+Math.sin(a)*(10+clash*16))
        .stroke({color:0x91a8c7,width:1.2+clash,alpha:clash*.65});
    }
    const radius=18+clash*64;
    impactFx.circle(180,365,radius).stroke({color:0xffffff,width:3+clash*4,alpha:clash*.9});
    impactFx.circle(180,365,radius*.58).stroke({color:0x70dfff,width:2+clash*2,alpha:clash});
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6+t*1.8;
      impactFx.moveTo(180+Math.cos(a)*radius*.7,365+Math.sin(a)*radius*.7)
        .lineTo(180+Math.cos(a)*(radius+18),365+Math.sin(a)*(radius+18))
        .stroke({color:i%2?0x39c8ff:0xff405e,width:2,alpha:clash*.75});
    }
  }
  labelRen.alpha=.7+Math.sin(t*4)*.2; labelKael.alpha=.7+Math.sin(t*4+1)*.2;
  document.querySelector("#timecode").textContent=`00:${String(Math.floor(t)).padStart(2,"0")} / 00:15`;
  document.querySelector("#scrub").value=String(t);
}
function tick(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(playing) currentTime=(currentTime+dt)%15;
  render(currentTime);
  requestAnimationFrame(tick);
}
new ResizeObserver(resize).observe(stage);
resize();
requestAnimationFrame(tick);

document.querySelector("#play").addEventListener("click",e=>{
  playing=!playing;e.currentTarget.textContent=playing?"Ⅱ PAUSE":"▶ PLAY";
});
document.querySelector("#restart").addEventListener("click",()=>{currentTime=0;playing=true;document.querySelector("#play").textContent="Ⅱ PAUSE";});
document.querySelector("#scrub").addEventListener("input",e=>{currentTime=Number(e.target.value);playing=false;document.querySelector("#play").textContent="▶ PLAY";render(currentTime);});
