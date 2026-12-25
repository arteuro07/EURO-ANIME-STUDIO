import "./style.css";

const root = document.querySelector("#app");
root.innerHTML = `
<header class="topbar">
  <a class="brand" href="#"><span class="brand-mark">E</span><span><b>EURO ANIME STUDIO</b><small>ANIMATION LAB · V1.0</small></span></a>
  <span class="live"><i></i> SCENE ENGINE ONLINE</span>
</header>
<main>
  <section class="intro"><p class="eyebrow">ORIGINAL ANIME · CINEMATIC PREVISUALIZATION</p><h1>THE STORM <em>BRIDGE</em></h1><p class="sub">Ren vs Kael — confrontation sequence / 001</p></section>
  <section class="viewer">
    <div class="viewer-head"><span>CHAPTER 01 <b> / THE FIRST CLASH</b></span><span id="clock">00:00 / 00:15</span></div>
    <div id="stage" class="stage">
      <div class="scene-vignette"></div><div class="scene-grain"></div>
      <div class="scene-caption" id="caption"><small>THE STORM BRIDGE</small><b>Two forces. One collision.</b></div>
      <svg id="anime-scene" viewBox="0 0 900 1600" role="img" aria-label="Ren et Kael se font face sur un pont de pierre au milieu d'un orage">
        <defs>
          <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#070d20"/><stop offset=".55" stop-color="#182744"/><stop offset="1" stop-color="#090f1d"/></linearGradient>
          <radialGradient id="moon"><stop stop-color="#e5f3ff" stop-opacity=".9"/><stop offset=".25" stop-color="#8eb8e8" stop-opacity=".34"/><stop offset="1" stop-color="#7aa7df" stop-opacity="0"/></radialGradient>
          <linearGradient id="stone" x2=".2" y2="1"><stop stop-color="#35435a"/><stop offset=".3" stop-color="#1c293e"/><stop offset="1" stop-color="#080e1a"/></linearGradient>
          <linearGradient id="renCoat" x2="1" y2="1"><stop stop-color="#304c70"/><stop offset=".5" stop-color="#101e35"/><stop offset="1" stop-color="#080f1d"/></linearGradient>
          <linearGradient id="kaelArmor" x2="1" y2="1"><stop stop-color="#515365"/><stop offset=".35" stop-color="#1a1b2a"/><stop offset="1" stop-color="#080910"/></linearGradient>
          <linearGradient id="skin" x2="1" y2="1"><stop stop-color="#f0c3a6"/><stop offset="1" stop-color="#9b665e"/></linearGradient>
          <linearGradient id="blueAura"><stop stop-color="#2bcaff" stop-opacity="0"/><stop offset=".5" stop-color="#55dcff" stop-opacity=".8"/><stop offset="1" stop-color="#2bcaff" stop-opacity="0"/></linearGradient>
          <linearGradient id="redAura"><stop stop-color="#ff264c" stop-opacity="0"/><stop offset=".5" stop-color="#ff3a58" stop-opacity=".8"/><stop offset="1" stop-color="#ff264c" stop-opacity="0"/></linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="soft"><feGaussianBlur stdDeviation="28"/></filter>
        </defs>
        <rect width="900" height="1600" fill="url(#sky)"/>
        <circle cx="450" cy="390" r="250" fill="url(#moon)"/>
        <circle cx="450" cy="390" r="82" fill="#c7dcf5" opacity=".12"/>
        <g fill="#8da4c8" opacity=".12">
          <path d="M0 420 Q120 350 245 415 T500 405 T900 390 V660 H0Z"/><path d="M0 530 Q180 450 340 520 T650 500 T900 530 V760 H0Z" opacity=".7"/>
        </g>
        <g class="lightning" fill="none" stroke="#a9d8ff" stroke-width="8" filter="url(#glow)"><path d="M160 90 120 270 170 250 95 470"/><path d="M740 130 700 285 750 265 680 440"/></g>
        <path d="M0 940 130 850 270 910 450 820 640 900 780 845 900 940 V1600 H0Z" fill="#111b2d"/>
        <path d="M0 1080 Q220 980 450 1050 Q690 970 900 1080 V1600 H0Z" fill="#080d18"/>
        <g class="bridge">
          <path d="M0 1120 900 1120 900 1600 0 1600Z" fill="url(#stone)"/>
          <path d="M0 1120 900 1120" stroke="#77859a" stroke-width="12" opacity=".5"/>
          <path d="M0 1190 900 1190 M0 1350 900 1350 M0 1510 900 1510" stroke="#61718a" stroke-width="5" opacity=".18"/>
          <g stroke="#728098" stroke-width="5" opacity=".25"><path d="M110 1120 40 1600 M300 1120 265 1600 M590 1120 640 1600 M790 1120 870 1600"/></g>
          <path d="M445 1120 420 1240 455 1285 425 1390 475 1450 450 1600" fill="none" stroke="#050a13" stroke-width="16"/>
          <path d="M445 1120 420 1240 455 1285 425 1390 475 1450" fill="none" stroke="#8c9bb0" stroke-width="4" opacity=".5"/>
        </g>
        <g id="ren-aura" class="aura blue-aura" filter="url(#glow)"><ellipse cx="280" cy="1030" rx="120" ry="300" fill="url(#blueAura)" opacity=".35"/><path d="M200 1280 Q100 1100 245 880 Q180 1110 300 930 Q260 1160 350 1040" fill="none" stroke="#42d8ff" stroke-width="13" opacity=".7"/></g>
        <g id="kael-aura" class="aura red-aura" filter="url(#glow)"><ellipse cx="620" cy="1030" rx="120" ry="300" fill="url(#redAura)" opacity=".3"/><path d="M700 1280 Q800 1100 655 880 Q720 1110 600 930 Q640 1160 550 1040" fill="none" stroke="#ff3154" stroke-width="13" opacity=".7"/></g>
        <g id="ren" class="fighter ren">
          <ellipse cx="0" cy="18" rx="105" ry="22" fill="#02050b" opacity=".6"/>
          <g class="ren-body">
            <path d="M-42 -280 -88 -120 -105 5 -45 22 -5 -105 25 20 94 0 80 -150 48 -280Z" fill="url(#renCoat)" stroke="#547da6" stroke-width="7"/>
            <path d="M-40 -255 -65 -130 -32 -88 0 -120 38 -88 65 -130 43 -255Z" fill="#172a43" stroke="#62b8e9" stroke-width="6"/>
            <path d="M-34 -240 0 -175 34 -240 M-42 -145 0 -118 42 -145" fill="none" stroke="#91c9ee" stroke-width="5" opacity=".65"/>
            <path d="M-72 -270 -118 -230 -90 -145 -42 -174 M72 -270 118 -230 90 -145 42 -174" fill="#253b59" stroke="#6bbce9" stroke-width="7"/>
            <path d="M-38 -100 -65 20 -40 25 -8 -70 M40 -100 65 20 40 25 8 -70" fill="#111e32" stroke="#395d83" stroke-width="5"/>
            <path d="M-90 -120 -145 30 -180 140 -120 125 -45 -15 M90 -120 145 30 180 140 120 125 45 -15" fill="#10213a" stroke="#4776a2" stroke-width="6"/>
            <path d="M-145 30 -180 140 -130 115 -110 35 M145 30 180 140 130 115 110 35" fill="#233c5b"/>
            <path d="M-38 15 -50 150 -65 290 -12 290 10 150 34 15Z" fill="#101a2c" stroke="#526b89" stroke-width="6"/>
            <path d="M35 15 55 150 75 290 20 290 0 150Z" fill="#152238" stroke="#526b89" stroke-width="6"/>
            <path d="M-68 285 -82 330 -5 330 5 290 M72 285 90 330 15 330 8 290" fill="#0a1423" stroke="#5c799c" stroke-width="6"/>
            <path d="M-15 -235 -28 -170 -10 -145 8 -190 24 -240" fill="none" stroke="#3dd8ff" stroke-width="11" filter="url(#glow)"/>
            <path d="M-27 -210 -5 -180 18 -212" fill="none" stroke="#b4f2ff" stroke-width="4"/>
            <path d="M-45 -270 Q-30 -315 0 -315 Q40 -315 48 -270 L35 -230 -35 -230Z" fill="#c2cbd9"/>
            <path d="M-44 -280 -70 -305 -52 -250 -28 -265 -10 -310 8 -270 38 -305 44 -250 64 -285 42 -220 -35 -220Z" fill="#cbd6e5" stroke="#8aa5c2" stroke-width="4"/>
            <ellipse cy="-240" rx="45" ry="58" fill="url(#skin)" stroke="#192337" stroke-width="6"/>
            <path d="M-45 -258 -48 -300 -18 -320 10 -312 44 -295 43 -260 16 -275 -8 -263 -28 -270Z" fill="#aabbd0"/>
            <path d="M-35 -250 -8 -255 M10 -255 35 -250" stroke="#152238" stroke-width="8"/>
            <path d="M-31 -244 -10 -242 M10 -242 32 -244" stroke="#42d8ff" stroke-width="7" filter="url(#glow)"/>
            <path d="M0 -238 -5 -220 4 -217 M-13 -200 8 -198" fill="none" stroke="#8a5553" stroke-width="4"/>
          </g>
          <g class="ren-arm"><path d="M-85 -250 -125 -170 -170 -90 -135 -65 -80 -140 -45 -210Z" fill="#182b46" stroke="#5b83a9" stroke-width="7"/><path d="M-170 -90 -205 -25 -180 0 -130 -65Z" fill="#c3947f" stroke="#192337" stroke-width="6"/></g>
          <g class="ren-arm right"><path d="M85 -250 120 -185 150 -105 115 -85 70 -155 45 -210Z" fill="#1a2e49" stroke="#5b83a9" stroke-width="7"/><path d="M150 -105 180 -55 150 -35 115 -85Z" fill="#c3947f" stroke="#192337" stroke-width="6"/></g>
        </g>
        <g id="kael" class="fighter kael">
          <ellipse cx="0" cy="18" rx="105" ry="22" fill="#02050b" opacity=".65"/>
          <g class="kael-body">
            <path d="M-42 -280 -88 -120 -105 5 -45 22 -5 -105 25 20 94 0 80 -150 48 -280Z" fill="url(#kaelArmor)" stroke="#777082" stroke-width="7"/>
            <path d="M-42 -255 -66 -130 -28 -85 0 -120 35 -85 65 -130 42 -255Z" fill="#272634" stroke="#b04455" stroke-width="6"/>
            <path d="M-32 -238 0 -180 32 -238 M-42 -145 0 -120 42 -145" fill="none" stroke="#a44a5c" stroke-width="6"/>
            <path d="M-75 -270 -120 -230 -90 -145 -42 -174 M75 -270 120 -230 90 -145 42 -174" fill="#37313e" stroke="#8b5362" stroke-width="7"/>
            <path d="M-40 -100 -65 20 -40 25 -8 -70 M40 -100 65 20 40 25 8 -70" fill="#14131d" stroke="#5d4655" stroke-width="5"/>
            <path d="M-90 -120 -145 30 -180 140 -120 125 -45 -15 M90 -120 145 30 180 140 120 125 45 -15" fill="#191722" stroke="#6d4353" stroke-width="6"/>
            <path d="M-145 30 -180 140 -130 115 -110 35 M145 30 180 140 130 115 110 35" fill="#35202d"/>
            <path d="M-38 15 -50 150 -65 290 -12 290 10 150 34 15Z" fill="#171722" stroke="#615366" stroke-width="6"/>
            <path d="M35 15 55 150 75 290 20 290 0 150Z" fill="#201b29" stroke="#615366" stroke-width="6"/>
            <path d="M-68 285 -82 330 -5 330 5 290 M72 285 90 330 15 330 8 290" fill="#11111b" stroke="#755160" stroke-width="6"/>
            <path d="M-45 -270 Q-30 -315 0 -315 Q40 -315 48 -270 L35 -230 -35 -230Z" fill="#15141d"/>
            <path d="M-45 -280 -80 -315 -55 -250 -35 -265 -15 -330 5 -270 35 -330 48 -250 85 -300 44 -210 -35 -220Z" fill="#090a11" stroke="#383440" stroke-width="5"/>
            <path d="M35 -285 Q75 -250 65 -170 L95 -70 68 -105 45 -210" fill="#080910" stroke="#5b2637" stroke-width="5"/>
            <ellipse cy="-240" rx="45" ry="58" fill="url(#skin)" stroke="#191722" stroke-width="6"/>
            <path d="M-45 -258 -48 -300 -18 -320 10 -312 44 -295 43 -260 16 -275 -8 -263 -28 -270Z" fill="#111018"/>
            <path d="M-35 -250 -8 -255 M10 -255 35 -250" stroke="#211522" stroke-width="8"/>
            <path d="M-31 -244 -10 -242 M10 -242 32 -244" stroke="#ff405e" stroke-width="8" filter="url(#glow)"/>
            <path d="M0 -238 -5 -220 4 -217 M-13 -200 8 -198" fill="none" stroke="#754b50" stroke-width="4"/>
          </g>
          <g class="kael-arm"><path d="M-85 -250 -125 -170 -170 -90 -135 -65 -80 -140 -45 -210Z" fill="#262431" stroke="#885264" stroke-width="7"/><path d="M-170 -90 -205 -25 -180 0 -130 -65Z" fill="#bd8d7b" stroke="#191722" stroke-width="6"/></g>
          <g class="kael-arm right"><path d="M85 -250 120 -185 150 -105 115 -85 70 -155 45 -210Z" fill="#272430" stroke="#885264" stroke-width="7"/><path d="M150 -105 180 -55 150 -35 115 -85Z" fill="#bd8d7b" stroke="#191722" stroke-width="6"/></g>
        </g>
        <g id="impact" filter="url(#glow)" opacity="0"><circle cx="450" cy="1010" r="65" fill="#fff"/><path d="M450 850 480 970 590 910 510 1000 650 1040 500 1050 555 1180 455 1080 390 1210 415 1060 270 1100 400 1020 310 920 430 980Z" fill="#fff"/></g>
        <g id="slash" opacity="0" filter="url(#glow)"><path d="M300 1050 Q470 760 650 720" fill="none" stroke="#ff214d" stroke-width="44" opacity=".55"/><path d="M300 1050 Q470 760 650 720" fill="none" stroke="#ff456c" stroke-width="17"/><path d="M300 1050 Q470 760 650 720" fill="none" stroke="#ffe1e8" stroke-width="4"/></g>
        <g id="debris" opacity="0" fill="#c3d2e5"><path d="M330 1120 360 1080 378 1130Z M530 1110 565 1065 575 1130Z M450 1160 470 1120 488 1175Z"/></g>
      </svg>
      <div class="nameplate left"><b>REN</b><small>VOLT · BLUE ARC</small></div><div class="nameplate right"><b>KAEL</b><small>ABYSS · CRIMSON FLAME</small></div>
    </div>
    <div class="viewer-foot"><span>ANIMATIC PREVIEW · 9:16</span><span>SCENE 001 / 015 SEC</span></div>
  </section>
  <section class="transport">
    <div class="buttons"><button id="play" class="primary">Ⅱ PAUSE</button><button id="restart">↺ RESTART</button><button id="cinema">CINEMA VIEW</button></div>
    <label>SEQUENCE <input id="scrub" type="range" min="0" max="15" step=".01" value="0"></label>
  </section>
  <section class="roster"><article><i class="blue-dot"></i><span><b>REN</b><small>Electricity · close combat</small></span><strong>01</strong></article><article><i class="red-dot"></i><span><b>KAEL</b><small>Abyss flame · counter</small></span><strong>02</strong></article></section>
  <footer><span>EURO ANIME STUDIO</span><span>ORIGINAL CHARACTERS · V1.0</span></footer>
</main>`;

const $ = (s) => document.querySelector(s);
const ren = $("#ren"), kael = $("#kael"), impact = $("#impact"), slash = $("#slash"), debris = $("#debris");
const renAura = $("#ren-aura"), kaelAura = $("#kael-aura");
const stage = $("#stage");
let time = 0, playing = true, last = performance.now(), cinema = false;
const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
const pulse = (t,c,w) => clamp(1-Math.abs(t-c)/w);
const smooth = (a,b,t) => { const x=clamp((t-a)/(b-a)); return x*x*(3-2*x); };
function keyframes(t, frames) {
  for(let i=0;i<frames.length-1;i++){
    const a=frames[i],b=frames[i+1];
    if(t>=a.t && t<=b.t){const p=smooth(a.t,b.t,t);return {x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p,r:a.r+(b.r-a.r)*p};}
  }
  const f=t<frames[0].t?frames[0]:frames.at(-1); return {x:f.x,y:f.y,r:f.r};
}
const renTrack=[{t:0,x:270,y:1120,r:-2},{t:2.2,x:270,y:1120,r:0},{t:3.2,x:360,y:1080,r:13},{t:4.2,x:325,y:1120,r:-9},{t:5.7,x:345,y:1120,r:4},{t:6.2,x:385,y:1100,r:19},{t:7.1,x:350,y:1090,r:-16},{t:8.5,x:300,y:1110,r:-4},{t:9.6,x:340,y:1050,r:12},{t:10.8,x:410,y:1010,r:20},{t:11.7,x:350,y:1090,r:-8},{t:15,x:270,y:1120,r:0}];
const kaelTrack=[{t:0,x:630,y:1120,r:2},{t:2.2,x:630,y:1120,r:0},{t:3.2,x:560,y:1090,r:-12},{t:4.2,x:600,y:1120,r:8},{t:5.7,x:585,y:1120,r:-5},{t:6.2,x:545,y:1090,r:-20},{t:7.1,x:570,y:1080,r:14},{t:8.5,x:630,y:1110,r:3},{t:9.6,x:575,y:1040,r:-13},{t:10.8,x:490,y:1000,r:-20},{t:11.7,x:565,y:1090,r:9},{t:15,x:630,y:1120,r:0}];
function setPose(el,p,lean=0){el.setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${p.r+lean}) scale(1)`);}
function render(t){
  time=t;
  const r=keyframes(t,renTrack), k=keyframes(t,kaelTrack);
  const dash=pulse(t,3.2,.8), evade=pulse(t,4.0,.42), jab=pulse(t,5.72,.24), counter=pulse(t,6.18,.28), hit=pulse(t,7.05,.42), charge=pulse(t,9.0,1.35), clash=pulse(t,10.8,.72);
  setPose(ren,r,Math.sin(t*5)*1.2-evade*12+jab*8);
  setPose(kael,k,Math.sin(t*4+1)*1.1+counter*10);
  renAura.style.opacity=String(.24+charge*.75+dash*.5+clash*.4);
  kaelAura.style.opacity=String(.22+counter*.4+clash*.8);
  renAura.style.transformOrigin="280px 1030px"; renAura.style.transform=`scale(${1+Math.sin(t*5)*.05+charge*.25})`;
  kaelAura.style.transformOrigin="620px 1030px"; kaelAura.style.transform=`scale(${1+Math.sin(t*4)*.05+clash*.2})`;
  impact.style.opacity=String(clamp(clash*1.2));
  impact.style.transformOrigin="450px 1010px"; impact.style.transform=`scale(${.65+clash*.9})`;
  slash.style.opacity=String(clamp(pulse(t,9.85,.72)+pulse(t,10.25,.22)));
  debris.style.opacity=String(clamp(jab*.8+counter*.9+hit+clash));
  stage.style.setProperty("--shake",`${(clash*8+hit*3).toFixed(2)}px`);
  stage.classList.toggle("impact-frame",clash>.08);
  const captions=[[0,"THE STORM BRIDGE","Two forces. One collision."],[2.5,"VOLT IGNITION","Ren breaks the silence."],[4.0,"A NARROW ESCAPE","Kael reads the movement."],[5.7,"FIRST CONTACT","A guard. A counter."],[8.8,"ABYSS RELEASED","Crimson energy takes shape."],[10.8,"LIMIT BREAK","The bridge cannot contain it."]];
  const cap=[...captions].reverse().find(x=>t>=x[0])||captions[0];
  $("#caption").innerHTML=`<small>${cap[1]}</small><b>${cap[2]}</b>`;
  $("#clock").textContent=`00:${String(Math.floor(t)).padStart(2,"0")} / 00:15`;
  $("#scrub").value=String(t);
}
function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;if(playing){time+=dt;if(time>15)time=0;}render(time);requestAnimationFrame(frame);}
$("#play").addEventListener("click",()=>{playing=!playing;$("#play").textContent=playing?"Ⅱ PAUSE":"▶ PLAY";});
$("#restart").addEventListener("click",()=>{time=0;playing=true;$("#play").textContent="Ⅱ PAUSE";render(0);});
$("#scrub").addEventListener("input",e=>{time=Number(e.target.value);playing=false;$("#play").textContent="▶ PLAY";render(time);});
$("#cinema").addEventListener("click",()=>{cinema=!cinema;document.body.classList.toggle("cinema",cinema);$("#cinema").textContent=cinema?"EXIT CINEMA":"CINEMA VIEW";});
requestAnimationFrame(frame);
