var ce=Object.defineProperty;var re=(e,t,i)=>t in e?ce(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>re(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function i(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=i(s);fetch(s.href,a)}})();const K={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket."}},de=["coffee_triple","ink_50","him_triple","him_twice"],w={debts:[220,600,1050],ticketsPerDebt:4,basePrize:10,inkPrize:30,inkStampPrize:50,voidTabPenalty:50,maxStreak:5,cols:3},q="void_ticket_core2_save_v1",X="void_ticket_core2_settings_v1";function D(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const pe=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];function V(e,t){const i=[...pe];for(let s=i.length-1;s>0;s--){const a=Math.floor(D(e)*(s+1));[i[s],i[a]]=[i[a],i[s]]}return{cells:i.map((s,a)=>({idx:a,col:a%w.cols,row:Math.floor(a/w.cols),kind:s,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:1,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0}}function W(e){return e.debtIndex>0||e.totalTicketsPlayed>1}function ue(e){const t=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,i={rngState:t||1},o=V(i,[]);return o.himUsesLeft=0,{version:1,seed:t||1,rngState:i.rngState,debtIndex:0,remaining:w.debts[0],ticketsLeft:w.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],phase:"playing",ticket:o,seen:{intro:!1,ink:!1,him:!1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function Z(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function Q(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function he(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;if(i.revealed=!0,e.ticket.scratches++,i.kind==="void")return i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.streak=1,e.remaining+=w.voidTabPenalty,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,Q(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"};const o=i.kind,l=(e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?w.inkStampPrize:w.inkPrize:w.basePrize)*e.streak;e.ticket.pot+=l,e.ticket.symbolCounts[o]++;const p=e.ticket.symbolCounts[o];let m=!1,f=1,u=null,g=null;if(p===2||p===4){m=!0,e.ticket.pairsHit++,f=o==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=f,e.ticket.inkedCols[i.col]=!0,u=i.col;let c=e.ticket.cells.filter(r=>!r.revealed&&r.kind!=="void"&&r.col===i.col);if(c.length===0&&(c=e.ticket.cells.filter(r=>!r.revealed&&r.kind!=="void")),c.length>0){const r=c[Math.floor(D(e)*c.length)];r.kind="void",r.addedVoid=!0,e.ticket.colAddedVoids[r.col]++,g=r.col}}return e.ticket.cells.some(c=>!c.revealed)||J(e),{busted:!1,paired:m,pairCount:e.ticket.pairsHit,mult:f,prizeAdded:l,inkedCol:u,voidPlacedCol:g,debtCleared:e.remaining<=0,kind:o}}function me(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const o=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const s=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=s,{hitVoid:!0,mult:s,potBefore:o,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:o,potAfter:e.ticket.pot,kind:i.kind}}function J(e){if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=e.ticket.pot;e.ticket.lastCashOut=t,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-t),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(w.maxStreak,e.streak+1),Q(e.ticket);const i=e.remaining<=0;let o=!1;if(i)if(e.debtIndex>=w.debts.length-1)e.phase="won",o=!0;else{const s=de.filter(m=>!e.stamps.includes(m)),a=Math.floor(D(e)*s.length),l=s.splice(a,1)[0],p=s[Math.floor(D(e)*s.length)];e.stampChoices=[l,p],e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:t,debtCleared:i,runWon:o}}function fe(e){if(e.phase==="ticket_end"){if(e.remaining<=0){e.debtIndex>=w.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=V(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing"}}function ge(e,t){return e.phase!=="stamp_pick"||!e.stampChoices.includes(t)?!1:(e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=w.debts[e.debtIndex],e.ticketsLeft=w.ticketsPerDebt,e.streak=1,e.ticket=V(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing",!0)}function M(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(q):localStorage.setItem(q,JSON.stringify(e))}catch{}}function ee(){try{const e=localStorage.getItem(q);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==1||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function ke(){try{localStorage.removeItem(q)}catch{}}class ve{constructor(){A(this,"ctx",null);A(this,"buffers",new Map);A(this,"ambientStarted",!1);A(this,"ambientGain",null);A(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([o,s])=>{if(!this.buffers.has(o))try{const a=await fetch(s);if(!a.ok)return;const l=await a.arrayBuffer(),p=await t.decodeAudioData(l);this.buffers.set(o,p)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),o=this.buffers.get("rain");if(!i&&!o)return;this.ambientStarted=!0;const s=t.createGain();s.gain.value=this.volume*.18,s.connect(t.destination),this.ambientGain=s;for(const a of[i,o]){if(!a)continue;const l=t.createBufferSource();l.buffer=a,l.loop=!0,l.connect(s),l.start()}}playOne(t,i,o=1){if(this.volume<=.001)return;const s=this.ensureCtx();if(!s)return;const a=this.buffers.get(t);if(!a)return;const l=s.createBufferSource();l.buffer=a,l.playbackRate.value=o;const p=s.createGain();p.gain.value=this.volume*i,l.connect(p),p.connect(s.destination),l.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),o=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",o,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const P=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,H=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function te(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${P}
        ${H}
        <!-- Misregistered rust ink plate -->
        <rect x="24" y="25" width="46" height="47" rx="2.5" fill="#7c3323" opacity="0.32"/>
        <!-- Main ink body -->
        <rect x="22" y="23.5" width="46" height="47" rx="2.5" fill="#352b22" stroke="#18130f" stroke-width="2.4"/>
        <rect x="28" y="28.5" width="34" height="15" rx="1.5" fill="#b8a278" stroke="#18130f" stroke-width="2"/>
        <line x1="32" y1="36" x2="58" y2="36" stroke="#221a13" stroke-width="2.2" stroke-dasharray="8 2 4 2"/>
        <rect x="33" y="49" width="24" height="14" rx="1.5" fill="#7d3222" stroke="#18130f" stroke-width="1.6"/>
        <path d="M68 32 L78 32 L80 56 Q80 63 73 63 L68 63" fill="none" stroke="#1d1814" stroke-width="3.8" stroke-linecap="round"/>
        <rect x="16" y="68.5" width="58" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"oil":return`<svg viewBox="0 0 100 80" class="sym-svg sym-oil" aria-label="Oil Can">
        ${P}
        ${H}
        <!-- Misregistered ochre/olive plate -->
        <path d="M24 25 L80 25 L76 72 L28 72 Z" fill="#39493f" opacity="0.35"/>
        <path d="M22 23.5 L78 23.5 L74 70.5 L26 70.5 Z" fill="#313d36" stroke="#18130f" stroke-width="2.4"/>
        <path d="M76 30 L90 22 L87 38 L75 42 Z" fill="#1f1c18"/>
        <path d="M51.5 32.5 C51.5 32.5 62.5 46 62.5 54 A11 11 0 1 1 40.5 54 C40.5 46 51.5 32.5 51.5 32.5 Z" fill="#9e7226" opacity="0.4"/>
        <path d="M50 31 C50 31 61 45 61 53 A11 11 0 1 1 39 53 C39 45 50 31 50 31 Z" fill="#b88832" stroke="#18130f" stroke-width="2"/>
        <path d="M46 53 A4 4 0 0 0 50 58" fill="none" stroke="#dcc38b" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20" y="68.5" width="60" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"coffee":return`<svg viewBox="0 0 100 80" class="sym-svg sym-coffee" aria-label="Coffee Cup">
        ${P}
        ${H}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${P}
        ${H}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const y=new ve;function ye(){var t;try{const i=localStorage.getItem(X);if(i){const o=JSON.parse(i);return{volume:typeof o.volume=="number"?Math.max(0,Math.min(1,o.volume)):.7,reducedMotion:!!o.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function U(e){try{localStorage.setItem(X,JSON.stringify(e))}catch{}}const n={screen:"menu",run:null,himArmed:!1,settingsOpen:!1,settings:ye(),caption:[],captionTimer:null};y.setVolume(n.settings.volume);const b=document.getElementById("app");function x(e,t=5200){n.captionTimer!==null&&(window.clearTimeout(n.captionTimer),n.captionTimer=null),n.caption=e,F(),t>0&&(n.captionTimer=window.setTimeout(()=>{n.caption=[],n.captionTimer=null,F()},t))}function F(){const e=document.querySelector(".caption-strip");e&&(n.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=n.caption.map(t=>`<p>${ie(t)}</p>`).join("")))}function ie(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $(){y.preload().then(()=>y.startAmbience())}function be(){N()}function N(){$(),y.playClick(),n.run=ue(),n.himArmed=!1,M(n.run),n.screen="play",C(),n.run.seen.intro=!0,M(n.run),x(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0)}function we(){const e=ee();e&&($(),y.playClick(),n.run=e,n.himArmed=!1,n.screen="play",n.caption=[],C())}let _=null;function O(){_!==null&&(window.clearTimeout(_),_=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function I(e,t,i=1){O();const o=document.querySelector(".ticket-stage");if(!o)return;const s=document.createElement("div");s.textContent=e,s.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),o.prepend(s);const a=()=>{s.isConnected&&O()};s.addEventListener("animationend",l=>{l.target===s&&l.animationName==="stampSlam"&&a()}),s.addEventListener("animationcancel",l=>{l.target===s&&l.animationName==="stampSlam"&&a()}),s.classList.add("show"),_=window.setTimeout(a,n.settings.reducedMotion?650:1e3)}function se(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function ae(e,t,i=360){if(n.settings.reducedMotion)return;const o=document.querySelector(".reaching-glove"),s=document.querySelector(".booth"),a=document.querySelector(`.cell[data-idx="${t*3+e}"]`),l=document.querySelector(".countertop");if(!o||!a||!l)return;const p=l.getBoundingClientRect(),m=a.getBoundingClientRect(),f=Math.max(126,m.top-p.top-6),u=e===2?-6:e===1?-14:-20;o.style.top=`${f}px`,o.style.transform="translateX(56px) rotate(56deg)",s==null||s.classList.add("hand-reaching"),o.classList.add("active"),requestAnimationFrame(()=>{o.style.transform=`translateX(${u}px) rotate(56deg)`}),window.setTimeout(()=>{o.style.transform="translateX(56px) rotate(56deg)",window.setTimeout(()=>{o.classList.remove("active"),s==null||s.classList.remove("hand-reaching")},180)},i)}function j(e,t,i=4){if(!n.settings.reducedMotion)for(let o=0;o<i;o++){const s=document.createElement("div");s.className="flake",s.style.left=`${e+(Math.random()-.5)*14}px`,s.style.top=`${t+(Math.random()-.5)*14}px`,s.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),s.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(s),window.setTimeout(()=>s.remove(),440)}}function oe(e,t,i){const o=e.getBoundingClientRect(),s=Math.max(48,Math.round(o.width*(window.devicePixelRatio||1))),a=Math.max(32,Math.round(o.height*(window.devicePixelRatio||1)));(e.width!==s||e.height!==a)&&(e.width=s,e.height=a);const l=e.getContext("2d");if(!l)return;l.globalCompositeOperation="source-over";const p=l.createLinearGradient(0,0,s,a);p.addColorStop(0,"#a7a195"),p.addColorStop(.32,"#878176"),p.addColorStop(.62,"#b5afa2"),p.addColorStop(1,"#746e64"),l.fillStyle=p,l.fillRect(0,0,s,a);let m=i*2654435761>>>0;const f=()=>{m=m+1831565813|0;let u=Math.imul(m^m>>>15,1|m);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296};l.strokeStyle="rgba(255, 252, 240, 0.16)",l.lineWidth=1;for(let u=0;u<12;u++){const g=f()*s;l.beginPath(),l.moveTo(g,0),l.lineTo(g-a*.42,a),l.stroke()}for(let u=0;u<28;u++)l.fillStyle=f()>.5?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.18)",l.fillRect(f()*s,f()*a,2,2);if(t){const u=l.createLinearGradient(s*.16,0,s*.84,0);u.addColorStop(0,"rgba(18, 15, 22, 0)"),u.addColorStop(.28,"rgba(18, 15, 22, 0.22)"),u.addColorStop(.5,"rgba(14, 12, 18, 0.36)"),u.addColorStop(.72,"rgba(18, 15, 22, 0.20)"),u.addColorStop(1,"rgba(18, 15, 22, 0)"),l.fillStyle=u,l.fillRect(0,0,s,a);for(let g=0;g<4;g++){const h=s*(.32+g*.12);l.strokeStyle="rgba(14, 11, 18, 0.18)",l.lineWidth=2.5+g%2*1.5,l.beginPath(),l.moveTo(h,0),l.quadraticCurveTo(h+(g%2?3:-3),a*.5,h,a),l.stroke()}}l.strokeStyle="rgba(0, 0, 0, 0.34)",l.lineWidth=2,l.strokeRect(1,1,s-2,a-2)}function E(e,t,i,o,s){const a=e.getContext("2d");if(!a)return 0;const l=e.getBoundingClientRect(),p=e.width/Math.max(1,l.width),m=e.height/Math.max(1,l.height);a.save(),a.globalCompositeOperation="source-atop",a.strokeStyle="rgba(232, 228, 218, 0.65)",a.lineCap="round",a.lineWidth=22*p,a.beginPath(),a.moveTo(t*p,i*m),a.lineTo(o*p,s*m),a.stroke(),a.restore(),a.save(),a.globalCompositeOperation="destination-out",a.lineCap="round",a.lineJoin="round";const f=Math.max(3,Math.ceil(Math.hypot(o-t,s-i)/5));for(let k=0;k<=f;k++){const d=k/f,v=(t+(o-t)*d)*p,L=(i+(s-i)*d)*m,S=Math.sin(k*4.7+t)*2.4*p,le=Math.cos(k*3.3+i)*2.2*m,B=(7.2+k%3*1.4)*p;a.beginPath(),a.ellipse(v+S,L+le,B*1.15,B*.78,k%2?.25:-.22,0,Math.PI*2),a.fill()}a.restore(),a.save(),a.globalCompositeOperation="source-atop",a.fillStyle="rgba(240, 236, 224, 0.75)",a.fillRect((o-9)*p,(s+9)*m,3*p,1.8*m),a.fillRect((t+6)*p,(i+10)*m,2.5*p,1.6*m),a.fillStyle="rgba(38, 34, 28, 0.55)",a.fillRect((o-7)*p,(s+11)*m,3*p,1.2*m),a.restore();const u=a.getImageData(0,0,e.width,e.height).data;let g=0,h=0;const c=Math.max(1,Math.floor(e.width/8)),r=Math.max(1,Math.floor(e.height/6));for(let k=Math.floor(r/2);k<e.height;k+=r)for(let d=Math.floor(c/2);d<e.width;d+=c)h++,u[(k*e.width+d)*4+3]<30&&g++;return h>0?g/h:0}function z(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=he(t,e);if(i){if(M(t),y.playScratch(),i.busted){n.himArmed=!1,y.playVoid(),T({burnedStart:!0,debtPenaltyFlash:!0}),I("VOID!","red",2),x(["VOID! Pot lost and your tab grew. Streak reset."],4600);return}if(i.paired){y.playDouble(i.pairCount),se("angered"),i.inkedCol!==null&&ae(i.inkedCol,2,340);const o=i.mult===3?"TRIPLE!":"DOUBLE!";T({potBump:!0,pairedIdx:e}),I(o,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,M(t),x(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else T({potBump:!0}),t.ticket.scratches===1&&n.caption.length===2&&x(n.caption,2200)}}function Se(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;n.himArmed=!1,ae(i.col,i.row,320);const o=me(t,e);o&&(M(t),o.hitVoid?(y.playHimFlinch(),se("flinch"),T({potBump:!0}),I(o.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),x(["He hit his own VOID. Your pot multiplied."],3800)):(y.playHimTake(),T({}),I("HE TOOK HALF","red",1),x(["Prize under the foil. He took half your pot."],3800)))}function Le(){const e=n.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;n.himArmed=!1;const t=J(e);t&&(M(e),y.playCashOut(),T({burnedStart:!0}),I(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,M(e),x(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200)))}function xe(){const e=n.run;if(!e||e.phase!=="ticket_end")return;O(),y.playClick(),fe(e),n.himArmed=!1;const t=e.phase==="playing"&&W(e)&&!e.seen.him;t&&(e.seen.him=!0),M(e),C(),t?x(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):x([],0)}function Ce(e){const t=n.run;t&&(y.playDouble(2),O(),ge(t,e),n.himArmed=!1,x([],0),M(t),C())}function R(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function T(e){const t=n.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){C();return}const i=R(t.ticket.pot),o=document.querySelector(".collector");o&&(o.classList.remove("lean-1","lean-2","lean-3"),i&&o.classList.add(i));const s=document.querySelector(".booth");s&&(s.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&s.classList.add("pot-"+i));const a=document.querySelector("[data-pot]");a&&(a.textContent=`$${t.ticket.pot}`,e.potBump&&(a.classList.remove("pot-bump"),a.offsetWidth,a.classList.add("pot-bump"),window.setTimeout(()=>a.classList.remove("pot-bump"),220)));const l=document.querySelector("[data-left]");l&&(l.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(l.classList.remove("debt-penalty"),l.offsetWidth,l.classList.add("debt-penalty"),window.setTimeout(()=>l.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((c,r)=>c.classList.toggle("lit",r<t.streak));const m=document.querySelector(".ticket-stack");m&&(m.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const f=document.querySelector(".ticket-header");f&&(f.innerHTML=ne(t));for(let c=0;c<3;c++){const r=document.querySelector(`.col-ink-wash.col-${c}`);r&&r.classList.toggle("active",t.ticket.inkedCols[c])}const u=document.querySelector(".ticket-paper");u&&u.classList.toggle("armed-mode",n.himArmed);for(const c of t.ticket.cells){const r=document.querySelector(`.cell[data-idx="${c.idx}"]`);if(!r)continue;const k=r.classList.contains("inked-cell"),d=t.ticket.inkedCols[c.col];r.classList.toggle("inked-cell",d),r.classList.toggle("revealed",c.revealed),r.classList.toggle("by-him",c.byHim),r.classList.toggle("burned",c.burnedReveal),r.classList.toggle("void-hit",c.revealed&&!c.burnedReveal&&c.kind==="void");const v=c.revealed&&!c.byHim&&!c.burnedReveal&&Z(t.ticket,c.kind);r.classList.toggle("unmatched",v),e.pairedIdx===c.idx&&(r.classList.add("paired-flash"),window.setTimeout(()=>r.classList.remove("paired-flash"),400));const L=r.querySelector(".sym-wrap");L&&L.dataset.kind!==c.kind&&(L.dataset.kind=c.kind,L.innerHTML=te(c.kind));const S=r.querySelector(".foil-canvas");S&&(c.revealed?c.burnedReveal&&e.burnedStart?(S.classList.add("burning"),window.setTimeout(()=>S.remove(),540)):S.classList.contains("burning")||S.remove():d&&!k&&oe(S,!0,t.seed+c.idx*17))}const g=document.querySelector("[data-him-toggle]");if(g){const c=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;g.disabled=!c,g.classList.toggle("armed",n.himArmed&&c);const r=g.querySelector(".him-uses-pips");if(r){const k=t.stamps.includes("him_twice")?2:1;r.innerHTML=Array.from({length:k},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const h=document.querySelector("[data-cash-btn]");h&&(t.phase==="ticket_end"?(h.disabled=!1,h.classList.add("next-mode"),h.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(h.disabled=t.ticket.pot<=0,h.classList.remove("next-mode"),h.textContent="CASH OUT"))}function ne(e){const t=[0,1,2].map(o=>{const s=e.ticket.colAddedVoids[o];return`<div class="col-pip-tray">${Array.from({length:s},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function Me(e,t){let i=!1,o=0,s=0,a=0,l=0,p=0,m=0,f=!1;const u=h=>{const c=e.getBoundingClientRect();return{x:h.clientX-c.left,y:h.clientY-c.top}};e.addEventListener("pointerdown",h=>{var k,d;const c=n.run;if(!c||c.phase!=="playing"||c.ticket.ended||(k=c.ticket.cells[t])!=null&&k.revealed)return;if(h.preventDefault(),$(),n.himArmed){Se(t);return}i=!0,f=!1,m=performance.now(),p=0;const r=u(h);o=a=r.x,s=l=r.y,(d=e.setPointerCapture)==null||d.call(e,h.pointerId),E(e,r.x,r.y,r.x+.5,r.y+.5),j(h.clientX,h.clientY,2)}),e.addEventListener("pointermove",h=>{if(!i||f)return;h.preventDefault();const c=u(h),r=c.x-a,k=c.y-l,d=Math.hypot(r,k);if(d<1.5)return;p+=d;const v=E(e,a,l,c.x,c.y);a=c.x,l=c.y,d>5&&j(h.clientX,h.clientY,1),(p>=26||v>=.28)&&(f=!0,i=!1,z(t))});const g=h=>{if(!i||f)return;i=!1;const c=performance.now()-m;Math.hypot(a-o,l-s)<12&&c<260&&(f=!0,z(t))};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{i=!1})}function G(){return n.settingsOpen?`
    <div class="modal-backdrop" data-settings-backdrop>
      <div class="modal-card">
        <h2 class="modal-title">SETTINGS</h2>
        <div class="setting-row">
          <div class="setting-row-inline">
            <span class="setting-label">SOUND VOLUME</span>
          </div>
          <input class="setting-slider" type="range" min="0" max="100" value="${Math.round(n.settings.volume*100)}" aria-label="Sound volume" data-vol-slider />
        </div>
        <div class="setting-row-inline">
          <span class="setting-label">REDUCED MOTION</span>
          <button class="toggle-pill ${n.settings.reducedMotion?"on":""}" data-motion-toggle>
            ${n.settings.reducedMotion?"ON":"OFF"}
          </button>
        </div>
        ${n.screen==="play"?'<button class="menu-btn" data-back-menu>MAIN MENU</button>':""}
        <button class="menu-btn primary" data-close-settings>CLOSE</button>
      </div>
    </div>
  `:""}function Te(e){return e.phase!=="stamp_pick"?"":`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">DEBT PAID</h2>
        <p class="modal-sub">Pick one stamp to keep for the rest of the run.</p>
        <div class="stamp-choices">${e.stampChoices.map(i=>{const o=K[i];return`
        <button class="stamp-card" data-pick-stamp="${i}">
          <div class="stamp-card-name">${o.name}</div>
          <div class="stamp-card-desc">${o.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}function Ae(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won";return`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">${t?"TAB PAID":"TAB UNPAID"}</h2>
        <p class="modal-sub">
          ${t?"He slides the ledger shut and steps back from the glass.":"The booth light hums on. Your name stays on his ledger."}
        </p>
        <button class="menu-btn primary" data-new-run>NEW RUN</button>
        <button class="menu-btn" data-back-menu>MENU</button>
      </div>
    </div>
  `}function C(){var u,g,h,c,r,k;O();const e=n.settings.reducedMotion?"reduced-motion":"";if(n.screen==="menu"){const d=ee()!==null;b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-menu">
          <div class="menu-bg-booth">
            <div class="menu-bg-collector">
              <img class="collector-torso" src="./art/col-torso.png" alt="" />
              <img class="collector-head" src="./art/col-head-shadow.png" alt="" />
            </div>
          </div>
          <div class="menu-bg-counter"></div>
          <div class="menu-bg-counter-lip"></div>
          <div class="menu-title-wrap">
            <h1 class="menu-title">VOID<br/>TICKET</h1>
            <div class="menu-rule"></div>
            <div class="menu-plot">
              <p class="menu-plot-line">You signed the tab in the dark.</p>
              <p class="menu-plot-line second">He only takes what's under the foil.</p>
            </div>
          </div>
          <div class="menu-buttons">
            <button class="menu-btn primary" data-start>START</button>
            <button class="menu-btn" data-continue ${d?"":"disabled"}>CONTINUE</button>
            <button class="menu-btn" data-open-settings>SETTINGS</button>
          </div>
        </div>
        ${G()}
      </div>
    `,Y(),(u=b.querySelector("[data-start]"))==null||u.addEventListener("click",be),(g=b.querySelector("[data-continue]"))==null||g.addEventListener("click",we);return}if(n.screen==="plot"){b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(h=b.querySelector("[data-plot-advance]"))==null||h.addEventListener("click",N);return}const t=n.run,i=W(t),o=t.stamps.includes("him_twice")?2:1,s=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,a=t.phase==="ticket_end",l=Array.from({length:w.maxStreak},(d,v)=>`<span class="notch ${v<t.streak?"lit":""}"></span>`).join(""),p=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),m=t.stamps.map(d=>`<span class="stamp-seal" title="${K[d].name}"></span>`).join(""),f=t.ticket.cells.map(d=>{const v=t.ticket.inkedCols[d.col],L=d.revealed&&!d.byHim&&!d.burnedReveal&&Z(t.ticket,d.kind);return`
        <div class="${["cell",v?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",L?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${te(d.kind)}
          </div>
          ${d.revealed?"":`<canvas class="foil-canvas" data-foil="${d.idx}"></canvas>`}
        </div>
      `}).join("");b.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${R(t.ticket.pot)?"pot-"+R(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="booth-light"></div>
            <div class="collector ${R(t.ticket.pot)}">
              <img class="collector-torso" src="./art/col-torso.png" alt="" />
              <img class="collector-head" src="./art/col-head-shadow.png" alt="" />
            </div>
            <div class="booth-glass"></div>
          </div>
          <button class="booth-menu-btn" data-open-settings>MENU</button>
          <div class="booth-sill">
            <div class="booth-hand-wrap left"><img class="booth-hand" src="./art/glove-arm.png" alt="" /></div>
            <div class="booth-hand-wrap right"><img class="booth-hand" src="./art/glove-arm.png" alt="" /></div>
          </div>
        </div>

        <div class="countertop">
          <img class="reaching-glove" src="./art/glove-rest.png" alt="" />
          <div class="counter-surface"></div>
          <img class="prop-ashtray" src="./art/ashtray-cut.png" alt="" />
          <svg class="prop-pen" viewBox="0 0 18 120" aria-hidden="true">
            <rect x="6" y="10" width="6" height="86" rx="2" fill="#2c241d" stroke="#140f0b" stroke-width="1.2"/>
            <rect x="5.5" y="18" width="7" height="10" rx="1" fill="#a88446"/>
            <rect x="11.5" y="20" width="2.2" height="28" rx="1" fill="#b89452"/>
            <polygon points="6,96 12,96 9,113" fill="#b89452"/>
            <polygon points="8,108 10,108 9,116" fill="#181512"/>
          </svg>
          <div class="counter-front-edge"></div>
          <div class="caption-strip ${n.caption.length?"":"hidden"}">
            ${n.caption.map(d=>`<p>${ie(d)}</p>`).join("")}
          </div>
          <div class="counter-hud">
            <div class="register-strip">
              <div class="register-window">
                <span class="readout-label">POT</span>
                <span class="readout-val" data-pot>$${t.ticket.pot}</span>
              </div>
              <div class="streak-notches" aria-label="Streak">${l}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${p}</div>
              <div class="stamp-seals">${m}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
      <div class="ticket-paper ${n.himArmed?"armed-mode":""}">
              <div class="ticket-header">${ne(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${f}
              </div>
            </div>
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${n.himArmed&&s?"armed":""}" data-him-toggle ${s?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:o},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
                </div>
              </div>
            </button>`:""}
            <button
              class="cash-btn ${a?"next-mode":""}"
              data-cash-btn
              ${!a&&t.ticket.pot<=0?"disabled":""}
            >
              ${a?t.remaining<=0?"PICK STAMP":"NEXT TICKET":"CASH OUT"}
            </button>
          </div>
        </div>
      </div>
      ${Te(t)}
      ${Ae(t)}
      ${G()}
    </div>
  `,Y(),requestAnimationFrame(()=>{b.querySelectorAll(".foil-canvas").forEach(v=>{const L=Number(v.dataset.foil),S=t.ticket.cells[L];!S||S.revealed||(oe(v,t.ticket.inkedCols[S.col],t.seed+L*17),Me(v,L))})}),(c=b.querySelector("[data-him-toggle]"))==null||c.addEventListener("click",()=>{!n.run||n.run.phase!=="playing"||n.run.ticket.himUsesLeft<=0||($(),y.playClick(),n.himArmed=!n.himArmed,n.himArmed&&!n.run.seen.him?(n.run.seen.him=!0,M(n.run),x(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):n.himArmed&&x(["Tap a covered square for him to scratch."],3200),T({}))}),(r=b.querySelector("[data-cash-btn]"))==null||r.addEventListener("click",()=>{n.run&&($(),n.run.phase==="ticket_end"?xe():Le())}),b.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.pickStamp;Ce(v)})}),(k=b.querySelector("[data-new-run]"))==null||k.addEventListener("click",()=>{ke(),N()})}function Y(){var t,i,o,s;(t=b.querySelector("[data-open-settings]"))==null||t.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!0,C()}),(i=b.querySelector("[data-close-settings]"))==null||i.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,C()}),(o=b.querySelector("[data-back-menu]"))==null||o.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,n.screen="menu",C()});const e=b.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const a=Number(e.value)/100;n.settings.volume=a,y.setVolume(a),U(n.settings)}),(s=b.querySelector("[data-motion-toggle]"))==null||s.addEventListener("click",()=>{n.settings.reducedMotion=!n.settings.reducedMotion,U(n.settings),C()})}window.__vt={getState:()=>({screen:n.screen,run:n.run,himArmed:n.himArmed}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return E(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),E(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),E(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};C();
