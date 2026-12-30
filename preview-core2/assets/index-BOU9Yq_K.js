var ue=Object.defineProperty;var he=(e,t,i)=>t in e?ue(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>he(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function i(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(s){if(s.ep)return;s.ep=!0;const a=i(s);fetch(s.href,a)}})();const ee={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket."}},me=["coffee_triple","ink_50","him_triple","him_twice"],L={debts:[220,600,1050],ticketsPerDebt:4,basePrize:10,inkPrize:30,inkStampPrize:50,voidTabPenalty:50,maxStreak:5,cols:3},V="void_ticket_core2_save_v1",te="void_ticket_core2_settings_v1";function D(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const fe=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];function F(e,t){const i=[...fe];for(let s=i.length-1;s>0;s--){const a=Math.floor(D(e)*(s+1));[i[s],i[a]]=[i[a],i[s]]}return{cells:i.map((s,a)=>({idx:a,col:a%L.cols,row:Math.floor(a/L.cols),kind:s,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:1,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0}}function ie(e){return e.debtIndex>0||e.totalTicketsPlayed>1}function ge(e){const t=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,i={rngState:t||1},l=F(i,[]);return l.himUsesLeft=0,{version:1,seed:t||1,rngState:i.rngState,debtIndex:0,remaining:L.debts[0],ticketsLeft:L.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],phase:"playing",ticket:l,seen:{intro:!1,ink:!1,him:!1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function se(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function ae(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function ve(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;if(i.revealed=!0,e.ticket.scratches++,i.kind==="void")return i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.streak=1,e.remaining+=L.voidTabPenalty,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,ae(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"};const l=i.kind,o=(e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?L.inkStampPrize:L.inkPrize:L.basePrize)*e.streak;e.ticket.pot+=o,e.ticket.symbolCounts[l]++;const u=e.ticket.symbolCounts[l];let h=!1,g=1,v=null,k=null;if(u===2||u===4){h=!0,e.ticket.pairsHit++,g=l==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=g,e.ticket.inkedCols[i.col]=!0,v=i.col;let r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void"&&c.col===i.col);if(r.length===0&&(r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void")),r.length>0){const c=r[Math.floor(D(e)*r.length)];c.kind="void",c.addedVoid=!0,e.ticket.colAddedVoids[c.col]++,k=c.col}}return e.ticket.cells.some(r=>!r.revealed)||oe(e),{busted:!1,paired:h,pairCount:e.ticket.pairsHit,mult:g,prizeAdded:o,inkedCol:v,voidPlacedCol:k,debtCleared:e.remaining<=0,kind:l}}function ke(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const s=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=s,{hitVoid:!0,mult:s,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:i.kind}}function oe(e){if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=e.ticket.pot;e.ticket.lastCashOut=t,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-t),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(L.maxStreak,e.streak+1),ae(e.ticket);const i=e.remaining<=0;let l=!1;if(i)if(e.debtIndex>=L.debts.length-1)e.phase="won",l=!0;else{const s=me.filter(h=>!e.stamps.includes(h)),a=Math.floor(D(e)*s.length),o=s.splice(a,1)[0],u=s[Math.floor(D(e)*s.length)];e.stampChoices=[o,u],e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:t,debtCleared:i,runWon:l}}function ye(e){if(e.phase==="ticket_end"){if(e.remaining<=0){e.debtIndex>=L.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=F(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing"}}function be(e,t){return e.phase!=="stamp_pick"||!e.stampChoices.includes(t)?!1:(e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=L.debts[e.debtIndex],e.ticketsLeft=L.ticketsPerDebt,e.streak=1,e.ticket=F(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing",!0)}function C(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(V):localStorage.setItem(V,JSON.stringify(e))}catch{}}function ne(){try{const e=localStorage.getItem(V);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==1||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function we(){try{localStorage.removeItem(V)}catch{}}class Se{constructor(){A(this,"ctx",null);A(this,"buffers",new Map);A(this,"ambientStarted",!1);A(this,"ambientGain",null);A(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([l,s])=>{if(!this.buffers.has(l))try{const a=await fetch(s);if(!a.ok)return;const o=await a.arrayBuffer(),u=await t.decodeAudioData(o);this.buffers.set(l,u)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),l=this.buffers.get("rain");if(!i&&!l)return;this.ambientStarted=!0;const s=t.createGain();s.gain.value=this.volume*.18,s.connect(t.destination),this.ambientGain=s;for(const a of[i,l]){if(!a)continue;const o=t.createBufferSource();o.buffer=a,o.loop=!0,o.connect(s),o.start()}}playOne(t,i,l=1){if(this.volume<=.001)return;const s=this.ensureCtx();if(!s)return;const a=this.buffers.get(t);if(!a)return;const o=s.createBufferSource();o.buffer=a,o.playbackRate.value=l;const u=s.createGain();u.gain.value=this.volume*i,o.connect(u),u.connect(s.destination),o.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),l=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",l,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const I=`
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
`;function le(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${I}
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
        ${I}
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
        ${I}
        ${H}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${I}
        ${H}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const y=new Se;function Le(){var t;try{const i=localStorage.getItem(te);if(i){const l=JSON.parse(i);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function j(e){try{localStorage.setItem(te,JSON.stringify(e))}catch{}}const n={screen:"menu",run:null,himArmed:!1,settingsOpen:!1,settings:Le(),caption:[],captionTimer:null};y.setVolume(n.settings.volume);function q(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}q();window.addEventListener("resize",q);var Q;(Q=window.visualViewport)==null||Q.addEventListener("resize",q);var J;(J=window.visualViewport)==null||J.addEventListener("scroll",q);let B=null;function xe(){if(!n.run||n.screen!=="play")return;const e=n.run;b.querySelectorAll(".foil-canvas").forEach(t=>{const i=Number(t.dataset.foil),l=e.ticket.cells[i];!l||l.revealed||z(t,e.ticket.inkedCols[l.col],e.seed+i*17)})}window.addEventListener("resize",()=>{B!==null&&window.clearTimeout(B),B=window.setTimeout(xe,120)});const b=document.getElementById("app");function x(e,t=5200){n.captionTimer!==null&&(window.clearTimeout(n.captionTimer),n.captionTimer=null),n.caption=e,Y(),t>0&&(n.captionTimer=window.setTimeout(()=>{n.caption=[],n.captionTimer=null,Y()},t))}function Y(){const e=document.querySelector(".caption-strip");e&&(n.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=n.caption.map(t=>`<p>${re(t)}</p>`).join("")))}function re(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $(){y.preload().then(()=>y.startAmbience())}function Me(){U()}function U(){$(),y.playClick(),n.run=ge(),n.himArmed=!1,C(n.run),n.screen="play",M(),n.run.seen.intro=!0,C(n.run),x(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0)}function Ce(){const e=ne();e&&($(),y.playClick(),n.run=e,n.himArmed=!1,n.screen="play",n.caption=[],M())}let R=null;function O(){R!==null&&(window.clearTimeout(R),R=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function P(e,t,i=1){O();const l=document.querySelector(".ticket-stage");if(!l)return;const s=document.createElement("div");s.textContent=e,s.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),l.prepend(s);const a=()=>{s.isConnected&&O()};s.addEventListener("animationend",o=>{o.target===s&&o.animationName==="stampSlam"&&a()}),s.addEventListener("animationcancel",o=>{o.target===s&&o.animationName==="stampSlam"&&a()}),s.classList.add("show"),R=window.setTimeout(a,n.settings.reducedMotion?650:1e3)}function ce(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function de(e,t,i=420){if(n.settings.reducedMotion)return;const l=e===0?"left":"right",s=document.querySelector(`.collector-arm.${l}`),a=document.querySelector(`.cell[data-idx="${t*3+e}"]`),o=document.querySelector(".screen-play");if(!s||!a||!o)return;const u=o.getBoundingClientRect(),h=a.getBoundingClientRect(),g=s.getBoundingClientRect(),v=g.left-u.left+g.width*.5,k=g.top-u.top+6,m=h.left-u.left+h.width*(e===0?.62:e===2?.38:.5),r=h.top-u.top+h.height*.5,c=m-v,p=Math.max(48,r-k),d=Math.hypot(c,p),f=Math.atan2(c,p)*180/Math.PI,w=Math.max(-34,Math.min(34,-f)),S=s.offsetHeight||106,N=Math.max(28,Math.min(260,d-S+12));s.classList.add("reaching"),s.style.setProperty("--reach-rot",`${w.toFixed(1)}deg`),s.style.setProperty("--reach-ext",`${Math.round(N)}px`),window.setTimeout(()=>{s.classList.remove("reaching"),s.style.removeProperty("--reach-rot"),s.style.removeProperty("--reach-ext")},i)}function K(e,t,i=4){if(!n.settings.reducedMotion)for(let l=0;l<i;l++){const s=document.createElement("div");s.className="flake",s.style.left=`${e+(Math.random()-.5)*14}px`,s.style.top=`${t+(Math.random()-.5)*14}px`,s.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),s.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(s),window.setTimeout(()=>s.remove(),440)}}function z(e,t,i){const l=e.getBoundingClientRect(),s=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),a=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==s||e.height!==a)&&(e.width=s,e.height=a);const o=e.getContext("2d");if(!o)return;o.globalCompositeOperation="source-over";const u=o.createLinearGradient(0,0,s,a);u.addColorStop(0,"#8f897e"),u.addColorStop(.24,"#b8b3a8"),u.addColorStop(.42,"#dfdad0"),u.addColorStop(.54,"#c6c0b4"),u.addColorStop(.76,"#8c867b"),u.addColorStop(1,"#6f6a60"),o.fillStyle=u,o.fillRect(0,0,s,a);const h=o.createLinearGradient(s*.1,0,s*.9,a);h.addColorStop(0,"rgba(255, 252, 242, 0)"),h.addColorStop(.46,"rgba(255, 252, 242, 0.24)"),h.addColorStop(.52,"rgba(255, 252, 242, 0.04)"),h.addColorStop(1,"rgba(255, 252, 242, 0)"),o.fillStyle=h,o.fillRect(0,0,s,a);let g=i*2654435761>>>0;const v=()=>{g=g+1831565813|0;let p=Math.imul(g^g>>>15,1|g);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296};o.save(),o.strokeStyle="rgba(42, 38, 32, 0.11)",o.lineWidth=Math.max(1,s*.008);const k=Math.max(10,Math.round(s*.16));for(let p=-a;p<s+a;p+=k)o.beginPath(),o.moveTo(p,0),o.lineTo(p+a*.65,a),o.stroke(),o.beginPath(),o.moveTo(p+a*.65,0),o.lineTo(p,a),o.stroke();const m=Math.max(9,Math.round(Math.min(s*.2,a*.34)));o.font=`700 ${m}px "Bebas Neue", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.translate(s*.5,a*.52),o.rotate(-.12),o.fillStyle="rgba(255, 250, 238, 0.26)",o.fillText("VOID",1,1),o.fillStyle="rgba(38, 33, 26, 0.18)",o.fillText("VOID",-.8,-.8),o.restore();for(let p=0;p<16;p++){const d=v()*s,f=v()*a,w=8+v()*(s*.28);o.strokeStyle=p%2===0?"rgba(255, 252, 240, 0.22)":"rgba(36, 31, 26, 0.16)",o.lineWidth=.9,o.beginPath(),o.moveTo(d,f),o.lineTo(d+w*.85,f+(v()-.5)*6),o.stroke()}for(let p=0;p<42;p++){o.fillStyle=v()>.45?"rgba(30, 24, 18, 0.19)":"rgba(255, 250, 238, 0.18)";const d=1+v()*1.8;o.fillRect(v()*s,v()*a,d,d)}const r=o.createRadialGradient(s*.5,a*.5,Math.min(s,a)*.25,s*.5,a*.5,Math.max(s,a)*.72);if(r.addColorStop(0,"rgba(42, 32, 18, 0)"),r.addColorStop(1,"rgba(34, 24, 12, 0.28)"),o.fillStyle=r,o.fillRect(0,0,s,a),t){const p=o.createLinearGradient(s*.12,0,s*.88,0);p.addColorStop(0,"rgba(14, 11, 18, 0)"),p.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),p.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),p.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),p.addColorStop(1,"rgba(14, 11, 18, 0)"),o.fillStyle=p,o.fillRect(0,0,s,a);for(let d=0;d<9;d++){const f=s*(.18+v()*.64);o.strokeStyle="rgba(10, 8, 14, 0.26)",o.lineWidth=1.4+v()*2.2,o.beginPath(),o.moveTo(f,0),o.lineTo(f+(v()-.5)*6,a),o.stroke()}}const c=Math.max(1.5,Math.min(s,a)*.032);o.strokeStyle="rgba(255, 252, 242, 0.58)",o.lineWidth=c,o.beginPath(),o.moveTo(c*.5,a-c*.5),o.lineTo(c*.5,c*.5),o.lineTo(s-c*.5,c*.5),o.stroke(),o.strokeStyle="rgba(18, 14, 10, 0.62)",o.lineWidth=c,o.beginPath(),o.moveTo(s-c*.5,c*.5),o.lineTo(s-c*.5,a-c*.5),o.lineTo(c*.5,a-c*.5),o.stroke()}function E(e,t,i,l,s){const a=e.getContext("2d");if(!a)return 0;const o=e.getBoundingClientRect(),u=e.width/Math.max(1,o.width),h=e.height/Math.max(1,o.height);a.save(),a.globalCompositeOperation="source-atop",a.strokeStyle="rgba(232, 228, 218, 0.65)",a.lineCap="round",a.lineWidth=22*u,a.beginPath(),a.moveTo(t*u,i*h),a.lineTo(l*u,s*h),a.stroke(),a.restore(),a.save(),a.globalCompositeOperation="destination-out",a.lineCap="round",a.lineJoin="round";const g=Math.max(3,Math.ceil(Math.hypot(l-t,s-i)/5));for(let p=0;p<=g;p++){const d=p/g,f=(t+(l-t)*d)*u,w=(i+(s-i)*d)*h,S=Math.sin(p*4.7+t)*2.4*u,N=Math.cos(p*3.3+i)*2.2*h,G=(7.2+p%3*1.4)*u;a.beginPath(),a.ellipse(f+S,w+N,G*1.15,G*.78,p%2?.25:-.22,0,Math.PI*2),a.fill()}a.restore(),a.save(),a.globalCompositeOperation="source-atop",a.fillStyle="rgba(240, 236, 224, 0.75)",a.fillRect((l-9)*u,(s+9)*h,3*u,1.8*h),a.fillRect((t+6)*u,(i+10)*h,2.5*u,1.6*h),a.fillStyle="rgba(38, 34, 28, 0.55)",a.fillRect((l-7)*u,(s+11)*h,3*u,1.2*h),a.restore();const v=a.getImageData(0,0,e.width,e.height).data;let k=0,m=0;const r=Math.max(1,Math.floor(e.width/8)),c=Math.max(1,Math.floor(e.height/6));for(let p=Math.floor(c/2);p<e.height;p+=c)for(let d=Math.floor(r/2);d<e.width;d+=r)m++,v[(p*e.width+d)*4+3]<30&&k++;return m>0?k/m:0}function W(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=ve(t,e);if(i){if(C(t),y.playScratch(),i.busted){n.himArmed=!1,y.playVoid(),T({burnedStart:!0,debtPenaltyFlash:!0}),P("VOID!","red",2),x(["VOID! Pot lost and your tab grew. Streak reset."],4600);return}if(i.paired){y.playDouble(i.pairCount),ce("angered"),i.inkedCol!==null&&de(i.inkedCol,2,340);const l=i.mult===3?"TRIPLE!":"DOUBLE!";T({potBump:!0,pairedIdx:e}),P(l,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,C(t),x(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else T({potBump:!0}),t.ticket.scratches===1&&n.caption.length===2&&x(n.caption,2200)}}function Te(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;n.himArmed=!1,de(i.col,i.row,320);const l=ke(t,e);l&&(C(t),l.hitVoid?(y.playHimFlinch(),ce("flinch"),T({potBump:!0}),P(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),x(["He hit his own VOID. Your pot multiplied."],3800)):(y.playHimTake(),T({}),P("HE TOOK HALF","red",1),x(["Prize under the foil. He took half your pot."],3800)))}function Ae(){const e=n.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;n.himArmed=!1;const t=oe(e);t&&(C(e),y.playCashOut(),T({burnedStart:!0}),P(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,C(e),x(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200)))}function Ee(){const e=n.run;if(!e||e.phase!=="ticket_end")return;O(),y.playClick(),ye(e),n.himArmed=!1;const t=e.phase==="playing"&&ie(e)&&!e.seen.him;t&&(e.seen.him=!0),C(e),M(),t?x(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):x([],0)}function $e(e){const t=n.run;t&&(y.playDouble(2),O(),be(t,e),n.himArmed=!1,x([],0),C(t),M())}function _(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function T(e){const t=n.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){M();return}const i=_(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),i&&l.classList.add(i));const s=document.querySelector(".booth");s&&(s.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&s.classList.add("pot-"+i));const a=document.querySelector("[data-pot]");a&&(a.textContent=`$${t.ticket.pot}`,e.potBump&&(a.classList.remove("pot-bump"),a.offsetWidth,a.classList.add("pot-bump"),window.setTimeout(()=>a.classList.remove("pot-bump"),220)));const o=document.querySelector("[data-left]");o&&(o.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(o.classList.remove("debt-penalty"),o.offsetWidth,o.classList.add("debt-penalty"),window.setTimeout(()=>o.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((r,c)=>r.classList.toggle("lit",c<t.streak));const h=document.querySelector(".ticket-stack");h&&(h.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const g=document.querySelector(".ticket-header");g&&(g.innerHTML=pe(t));for(let r=0;r<3;r++){const c=document.querySelector(`.col-ink-wash.col-${r}`);c&&c.classList.toggle("active",t.ticket.inkedCols[r])}const v=document.querySelector(".ticket-paper");v&&v.classList.toggle("armed-mode",n.himArmed);for(const r of t.ticket.cells){const c=document.querySelector(`.cell[data-idx="${r.idx}"]`);if(!c)continue;const p=c.classList.contains("inked-cell"),d=t.ticket.inkedCols[r.col];c.classList.toggle("inked-cell",d),c.classList.toggle("revealed",r.revealed),c.classList.toggle("by-him",r.byHim),c.classList.toggle("burned",r.burnedReveal),c.classList.toggle("void-hit",r.revealed&&!r.burnedReveal&&r.kind==="void");const f=r.revealed&&!r.byHim&&!r.burnedReveal&&se(t.ticket,r.kind);c.classList.toggle("unmatched",f),e.pairedIdx===r.idx&&(c.classList.add("paired-flash"),window.setTimeout(()=>c.classList.remove("paired-flash"),400));const w=c.querySelector(".sym-wrap");w&&w.dataset.kind!==r.kind&&(w.dataset.kind=r.kind,w.innerHTML=le(r.kind));const S=c.querySelector(".foil-canvas");S&&(r.revealed?r.burnedReveal&&e.burnedStart?(S.classList.add("burning"),window.setTimeout(()=>S.remove(),540)):S.classList.contains("burning")||S.remove():d&&!p&&z(S,!0,t.seed+r.idx*17))}const k=document.querySelector("[data-him-toggle]");if(k){const r=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;k.disabled=!r,k.classList.toggle("armed",n.himArmed&&r);const c=k.querySelector(".him-uses-pips");if(c){const p=t.stamps.includes("him_twice")?2:1;c.innerHTML=Array.from({length:p},(d,f)=>`<span class="him-pip ${f<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const m=document.querySelector("[data-cash-btn]");m&&(t.phase==="ticket_end"?(m.disabled=!1,m.classList.add("next-mode"),m.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(m.disabled=t.ticket.pot<=0,m.classList.remove("next-mode"),m.textContent="CASH OUT"))}function pe(e){const t=[0,1,2].map(l=>{const s=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:s},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function Oe(e,t){let i=!1,l=0,s=0,a=0,o=0,u=0,h=0,g=!1;const v=m=>{const r=e.getBoundingClientRect();return{x:m.clientX-r.left,y:m.clientY-r.top}};e.addEventListener("pointerdown",m=>{var p,d;const r=n.run;if(!r||r.phase!=="playing"||r.ticket.ended||(p=r.ticket.cells[t])!=null&&p.revealed)return;if(m.preventDefault(),$(),n.himArmed){Te(t);return}i=!0,g=!1,h=performance.now(),u=0;const c=v(m);l=a=c.x,s=o=c.y,(d=e.setPointerCapture)==null||d.call(e,m.pointerId),E(e,c.x,c.y,c.x+.5,c.y+.5),K(m.clientX,m.clientY,2)}),e.addEventListener("pointermove",m=>{if(!i||g)return;m.preventDefault();const r=v(m),c=r.x-a,p=r.y-o,d=Math.hypot(c,p);if(d<1.5)return;u+=d;const f=E(e,a,o,r.x,r.y);a=r.x,o=r.y,d>5&&K(m.clientX,m.clientY,1),(u>=26||f>=.28)&&(g=!0,i=!1,W(t))});const k=m=>{if(!i||g)return;i=!1;const r=performance.now()-h;Math.hypot(a-l,o-s)<12&&r<260&&(g=!0,W(t))};e.addEventListener("pointerup",k),e.addEventListener("pointercancel",()=>{i=!1})}function X(){return n.settingsOpen?`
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
  `:""}function Pe(e){return e.phase!=="stamp_pick"?"":`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">DEBT PAID</h2>
        <p class="modal-sub">Pick one stamp to keep for the rest of the run.</p>
        <div class="stamp-choices">${e.stampChoices.map(i=>{const l=ee[i];return`
        <button class="stamp-card" data-pick-stamp="${i}">
          <div class="stamp-card-name">${l.name}</div>
          <div class="stamp-card-desc">${l.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}function Ie(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won";return`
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
  `}function M(){var v,k,m,r,c,p;O();const e=n.settings.reducedMotion?"reduced-motion":"";if(n.screen==="menu"){const d=ne()!==null;b.innerHTML=`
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
        ${X()}
      </div>
    `,Z(),(v=b.querySelector("[data-start]"))==null||v.addEventListener("click",Me),(k=b.querySelector("[data-continue]"))==null||k.addEventListener("click",Ce);return}if(n.screen==="plot"){b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(m=b.querySelector("[data-plot-advance]"))==null||m.addEventListener("click",U);return}const t=n.run,i=ie(t),l=t.stamps.includes("him_twice")?2:1,s=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,a=t.phase==="ticket_end",o=Array.from({length:L.maxStreak},(d,f)=>`<span class="notch ${f<t.streak?"lit":""}"></span>`).join(""),u=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),h=t.stamps.map(d=>`<span class="stamp-seal" title="${ee[d].name}"></span>`).join(""),g=t.ticket.cells.map(d=>{const f=t.ticket.inkedCols[d.col],w=d.revealed&&!d.byHim&&!d.burnedReveal&&se(t.ticket,d.kind);return`
        <div class="${["cell",f?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",w?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${le(d.kind)}
          </div>
          ${d.revealed?"":`<canvas class="foil-canvas" data-foil="${d.idx}"></canvas>`}
        </div>
      `}).join("");b.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${_(t.ticket.pot)?"pot-"+_(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="booth-light"></div>
            <div class="collector ${_(t.ticket.pot)}">
              <img class="collector-torso" src="./art/col-torso.png" alt="" />
              <img class="collector-head" src="./art/col-head-shadow.png" alt="" />
            </div>
            <div class="booth-glass"></div>
          </div>
          <button class="booth-menu-btn" data-open-settings>MENU</button>
          <div class="booth-sill">
            <div class="arms-clip">
              <div class="collector-arm left">
                <div class="arm-limb">
                  <div class="arm-upper-sleeve"></div>
                  <img class="arm-glove-img" src="./art/glove-arm.png" alt="" />
                </div>
              </div>
              <div class="collector-arm right">
                <div class="arm-limb">
                  <div class="arm-upper-sleeve"></div>
                  <img class="arm-glove-img" src="./art/glove-arm.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="countertop">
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
          <div class="counter-hud">
            <div class="register-strip">
              <div class="register-window">
                <span class="readout-label">POT</span>
                <span class="readout-val" data-pot>$${t.ticket.pot}</span>
              </div>
              <div class="streak-notches" aria-label="Streak">${o}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${u}</div>
              <div class="stamp-seals">${h}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
      <div class="ticket-paper ${n.himArmed?"armed-mode":""}">
              <div class="ticket-header">${pe(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${g}
              </div>
            </div>
          </div>

          <div class="caption-strip ${n.caption.length?"":"hidden"}">
            ${n.caption.map(d=>`<p>${re(d)}</p>`).join("")}
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${n.himArmed&&s?"armed":""}" data-him-toggle ${s?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(d,f)=>`<span class="him-pip ${f<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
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
      ${Pe(t)}
      ${Ie(t)}
      ${X()}
    </div>
  `,Z(),requestAnimationFrame(()=>{b.querySelectorAll(".foil-canvas").forEach(f=>{const w=Number(f.dataset.foil),S=t.ticket.cells[w];!S||S.revealed||(z(f,t.ticket.inkedCols[S.col],t.seed+w*17),Oe(f,w))})}),(r=b.querySelector("[data-him-toggle]"))==null||r.addEventListener("click",()=>{!n.run||n.run.phase!=="playing"||n.run.ticket.himUsesLeft<=0||($(),y.playClick(),n.himArmed=!n.himArmed,n.himArmed&&!n.run.seen.him?(n.run.seen.him=!0,C(n.run),x(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):n.himArmed&&x(["Tap a covered square for him to scratch."],3200),T({}))}),(c=b.querySelector("[data-cash-btn]"))==null||c.addEventListener("click",()=>{n.run&&($(),n.run.phase==="ticket_end"?Ee():Ae())}),b.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.pickStamp;$e(f)})}),(p=b.querySelector("[data-new-run]"))==null||p.addEventListener("click",()=>{we(),U()})}function Z(){var t,i,l,s;(t=b.querySelector("[data-open-settings]"))==null||t.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!0,M()}),(i=b.querySelector("[data-close-settings]"))==null||i.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,M()}),(l=b.querySelector("[data-back-menu]"))==null||l.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,n.screen="menu",M()});const e=b.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const a=Number(e.value)/100;n.settings.volume=a,y.setVolume(a),j(n.settings)}),(s=b.querySelector("[data-motion-toggle]"))==null||s.addEventListener("click",()=>{n.settings.reducedMotion=!n.settings.reducedMotion,j(n.settings),M()})}window.__vt={getState:()=>({screen:n.screen,run:n.run,himArmed:n.himArmed}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return E(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),E(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),E(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};M();
