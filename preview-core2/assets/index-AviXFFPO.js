var he=Object.defineProperty;var ue=(e,t,i)=>t in e?he(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>ue(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&l(a)}).observe(document,{childList:!0,subtree:!0});function i(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(s){if(s.ep)return;s.ep=!0;const o=i(s);fetch(s.href,o)}})();const J={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket."}},fe=["coffee_triple","ink_50","him_triple","him_twice"],S={debts:[220,600,1050],ticketsPerDebt:4,basePrize:10,inkPrize:30,inkStampPrize:50,voidTabPenalty:50,maxStreak:5,cols:3},V="void_ticket_core2_save_v1",ee="void_ticket_core2_settings_v1";function q(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const me=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];function U(e,t){const i=[...me];for(let s=i.length-1;s>0;s--){const o=Math.floor(q(e)*(s+1));[i[s],i[o]]=[i[o],i[s]]}return{cells:i.map((s,o)=>({idx:o,col:o%S.cols,row:Math.floor(o/S.cols),kind:s,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:1,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0}}function te(e){return e.debtIndex>0||e.totalTicketsPlayed>1}function ke(e){const t=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,i={rngState:t||1},l=U(i,[]);return l.himUsesLeft=0,{version:1,seed:t||1,rngState:i.rngState,debtIndex:0,remaining:S.debts[0],ticketsLeft:S.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],phase:"playing",ticket:l,seen:{intro:!1,ink:!1,him:!1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function ie(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function se(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function ge(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;if(i.revealed=!0,e.ticket.scratches++,i.kind==="void")return i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.streak=1,e.remaining+=S.voidTabPenalty,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,se(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"};const l=i.kind,a=(e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?S.inkStampPrize:S.inkPrize:S.basePrize)*e.streak;e.ticket.pot+=a,e.ticket.symbolCounts[l]++;const h=e.ticket.symbolCounts[l];let f=!1,g=1,k=null,y=null;if(h===2||h===4){f=!0,e.ticket.pairsHit++,g=l==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=g,e.ticket.inkedCols[i.col]=!0,k=i.col;let r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void"&&c.col===i.col);if(r.length===0&&(r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void")),r.length>0){const c=r[Math.floor(q(e)*r.length)];c.kind="void",c.addedVoid=!0,e.ticket.colAddedVoids[c.col]++,y=c.col}}return e.ticket.cells.some(r=>!r.revealed)||oe(e),{busted:!1,paired:f,pairCount:e.ticket.pairsHit,mult:g,prizeAdded:a,inkedCol:k,voidPlacedCol:y,debtCleared:e.remaining<=0,kind:l}}function ve(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const s=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=s,{hitVoid:!0,mult:s,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:i.kind}}function oe(e){if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=e.ticket.pot;e.ticket.lastCashOut=t,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-t),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(S.maxStreak,e.streak+1),se(e.ticket);const i=e.remaining<=0;let l=!1;if(i)if(e.debtIndex>=S.debts.length-1)e.phase="won",l=!0;else{const s=fe.filter(f=>!e.stamps.includes(f)),o=Math.floor(q(e)*s.length),a=s.splice(o,1)[0],h=s[Math.floor(q(e)*s.length)];e.stampChoices=[a,h],e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:t,debtCleared:i,runWon:l}}function ye(e){if(e.phase==="ticket_end"){if(e.remaining<=0){e.debtIndex>=S.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=U(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing"}}function be(e,t){return e.phase!=="stamp_pick"||!e.stampChoices.includes(t)?!1:(e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=S.debts[e.debtIndex],e.ticketsLeft=S.ticketsPerDebt,e.streak=1,e.ticket=U(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing",!0)}function M(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(V):localStorage.setItem(V,JSON.stringify(e))}catch{}}function ae(){try{const e=localStorage.getItem(V);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==1||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function we(){try{localStorage.removeItem(V)}catch{}}class Se{constructor(){A(this,"ctx",null);A(this,"buffers",new Map);A(this,"ambientStarted",!1);A(this,"ambientGain",null);A(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([l,s])=>{if(!this.buffers.has(l))try{const o=await fetch(s);if(!o.ok)return;const a=await o.arrayBuffer(),h=await t.decodeAudioData(a);this.buffers.set(l,h)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),l=this.buffers.get("rain");if(!i&&!l)return;this.ambientStarted=!0;const s=t.createGain();s.gain.value=this.volume*.18,s.connect(t.destination),this.ambientGain=s;for(const o of[i,l]){if(!o)continue;const a=t.createBufferSource();a.buffer=o,a.loop=!0,a.connect(s),a.start()}}playOne(t,i,l=1){if(this.volume<=.001)return;const s=this.ensureCtx();if(!s)return;const o=this.buffers.get(t);if(!o)return;const a=s.createBufferSource();a.buffer=o,a.playbackRate.value=l;const h=s.createGain();h.gain.value=this.volume*i,a.connect(h),h.connect(s.destination),a.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),l=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",l,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const I=`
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
`;function ne(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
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
      </svg>`}}const v=new Se;function Ce(){var t;try{const i=localStorage.getItem(ee);if(i){const l=JSON.parse(i);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function j(e){try{localStorage.setItem(ee,JSON.stringify(e))}catch{}}const n={screen:"menu",run:null,himArmed:!1,settingsOpen:!1,settings:Ce(),caption:[],captionTimer:null};v.setVolume(n.settings.volume);function D(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}D();window.addEventListener("resize",D);var Z;(Z=window.visualViewport)==null||Z.addEventListener("resize",D);var X;(X=window.visualViewport)==null||X.addEventListener("scroll",D);let N=null;function Le(){if(!n.run||n.screen!=="play")return;const e=n.run;b.querySelectorAll(".foil-canvas").forEach(t=>{const i=Number(t.dataset.foil),l=e.ticket.cells[i];!l||l.revealed||F(t,e.ticket.inkedCols[l.col],e.seed+i*17)})}window.addEventListener("resize",()=>{N!==null&&window.clearTimeout(N),N=window.setTimeout(Le,120)});const b=document.getElementById("app");function L(e,t=5200){n.captionTimer!==null&&(window.clearTimeout(n.captionTimer),n.captionTimer=null),n.caption=e,z(),t>0&&(n.captionTimer=window.setTimeout(()=>{n.caption=[],n.captionTimer=null,z()},t))}function z(){const e=document.querySelector(".caption-strip");e&&(n.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=n.caption.map(t=>`<p>${le(t)}</p>`).join("")))}function le(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $(){v.preload().then(()=>v.startAmbience())}function xe(){B()}function B(){$(),v.playClick(),n.run=ke(),n.himArmed=!1,M(n.run),n.screen="play",x(),n.run.seen.intro=!0,M(n.run),L(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0)}function Me(){const e=ae();e&&($(),v.playClick(),n.run=e,n.himArmed=!1,n.screen="play",n.caption=[],x())}let R=null;function O(){R!==null&&(window.clearTimeout(R),R=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function P(e,t,i=1){O();const l=document.querySelector(".ticket-stage");if(!l)return;const s=document.createElement("div");s.textContent=e,s.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),l.prepend(s);const o=()=>{s.isConnected&&O()};s.addEventListener("animationend",a=>{a.target===s&&a.animationName==="stampSlam"&&o()}),s.addEventListener("animationcancel",a=>{a.target===s&&a.animationName==="stampSlam"&&o()}),s.classList.add("show"),R=window.setTimeout(o,n.settings.reducedMotion?650:1e3)}function re(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function ce(e,t,i=420){if(n.settings.reducedMotion)return;const l=e===0?"left":"right",s=document.querySelector(`.arm-unit.${l}`),o=document.querySelector(`.cell[data-idx="${t*3+e}"]`);if(s&&(s.classList.remove("lunging"),s.offsetWidth,s.classList.add("lunging"),window.setTimeout(()=>{s.classList.remove("lunging")},i)),o){o.querySelectorAll(".him-slash-fx").forEach(h=>h.remove());const a=document.createElement("div");a.className="him-slash-fx",a.innerHTML=`
      <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path class="slash-path s1" d="M 10 14 Q 58 34 110 66" />
        <path class="slash-path s2" d="M 22 8 Q 66 30 106 52" />
        <path class="slash-path s3" d="M 8 28 Q 50 46 96 72" />
      </svg>
    `,o.appendChild(a),window.setTimeout(()=>a.remove(),Math.max(480,i+140))}}function Q(e,t,i=4){if(!n.settings.reducedMotion)for(let l=0;l<i;l++){const s=document.createElement("div");s.className="flake",s.style.left=`${e+(Math.random()-.5)*14}px`,s.style.top=`${t+(Math.random()-.5)*14}px`,s.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),s.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(s),window.setTimeout(()=>s.remove(),440)}}function F(e,t,i){const l=e.getBoundingClientRect(),s=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),o=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==s||e.height!==o)&&(e.width=s,e.height=o);const a=e.getContext("2d");if(!a)return;a.globalCompositeOperation="source-over";const h=a.createLinearGradient(0,0,s,o);h.addColorStop(0,"#8f897e"),h.addColorStop(.24,"#b8b3a8"),h.addColorStop(.42,"#dfdad0"),h.addColorStop(.54,"#c6c0b4"),h.addColorStop(.76,"#8c867b"),h.addColorStop(1,"#6f6a60"),a.fillStyle=h,a.fillRect(0,0,s,o);const f=a.createLinearGradient(s*.1,0,s*.9,o);f.addColorStop(0,"rgba(255, 252, 242, 0)"),f.addColorStop(.46,"rgba(255, 252, 242, 0.24)"),f.addColorStop(.52,"rgba(255, 252, 242, 0.04)"),f.addColorStop(1,"rgba(255, 252, 242, 0)"),a.fillStyle=f,a.fillRect(0,0,s,o);let g=i*2654435761>>>0;const k=()=>{g=g+1831565813|0;let p=Math.imul(g^g>>>15,1|g);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296};a.save(),a.strokeStyle="rgba(42, 38, 32, 0.11)",a.lineWidth=Math.max(1,s*.008);const y=Math.max(10,Math.round(s*.16));for(let p=-o;p<s+o;p+=y)a.beginPath(),a.moveTo(p,0),a.lineTo(p+o*.65,o),a.stroke(),a.beginPath(),a.moveTo(p+o*.65,0),a.lineTo(p,o),a.stroke();const u=Math.max(9,Math.round(Math.min(s*.2,o*.34)));a.font=`700 ${u}px "Bebas Neue", sans-serif`,a.textAlign="center",a.textBaseline="middle",a.translate(s*.5,o*.52),a.rotate(-.12),a.fillStyle="rgba(255, 250, 238, 0.26)",a.fillText("VOID",1,1),a.fillStyle="rgba(38, 33, 26, 0.18)",a.fillText("VOID",-.8,-.8),a.restore();for(let p=0;p<16;p++){const d=k()*s,m=k()*o,w=8+k()*(s*.28);a.strokeStyle=p%2===0?"rgba(255, 252, 240, 0.22)":"rgba(36, 31, 26, 0.16)",a.lineWidth=.9,a.beginPath(),a.moveTo(d,m),a.lineTo(d+w*.85,m+(k()-.5)*6),a.stroke()}for(let p=0;p<42;p++){a.fillStyle=k()>.45?"rgba(30, 24, 18, 0.19)":"rgba(255, 250, 238, 0.18)";const d=1+k()*1.8;a.fillRect(k()*s,k()*o,d,d)}const r=a.createRadialGradient(s*.5,o*.5,Math.min(s,o)*.25,s*.5,o*.5,Math.max(s,o)*.72);if(r.addColorStop(0,"rgba(42, 32, 18, 0)"),r.addColorStop(1,"rgba(34, 24, 12, 0.28)"),a.fillStyle=r,a.fillRect(0,0,s,o),t){const p=a.createLinearGradient(s*.12,0,s*.88,0);p.addColorStop(0,"rgba(14, 11, 18, 0)"),p.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),p.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),p.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),p.addColorStop(1,"rgba(14, 11, 18, 0)"),a.fillStyle=p,a.fillRect(0,0,s,o);for(let d=0;d<9;d++){const m=s*(.18+k()*.64);a.strokeStyle="rgba(10, 8, 14, 0.26)",a.lineWidth=1.4+k()*2.2,a.beginPath(),a.moveTo(m,0),a.lineTo(m+(k()-.5)*6,o),a.stroke()}}const c=Math.max(1.5,Math.min(s,o)*.032);a.strokeStyle="rgba(255, 252, 242, 0.58)",a.lineWidth=c,a.beginPath(),a.moveTo(c*.5,o-c*.5),a.lineTo(c*.5,c*.5),a.lineTo(s-c*.5,c*.5),a.stroke(),a.strokeStyle="rgba(18, 14, 10, 0.62)",a.lineWidth=c,a.beginPath(),a.moveTo(s-c*.5,c*.5),a.lineTo(s-c*.5,o-c*.5),a.lineTo(c*.5,o-c*.5),a.stroke()}function E(e,t,i,l,s){const o=e.getContext("2d");if(!o)return 0;const a=e.getBoundingClientRect(),h=e.width/Math.max(1,a.width),f=e.height/Math.max(1,a.height);o.save(),o.globalCompositeOperation="source-atop",o.strokeStyle="rgba(232, 228, 218, 0.65)",o.lineCap="round",o.lineWidth=22*h,o.beginPath(),o.moveTo(t*h,i*f),o.lineTo(l*h,s*f),o.stroke(),o.restore(),o.save(),o.globalCompositeOperation="destination-out",o.lineCap="round",o.lineJoin="round";const g=Math.max(3,Math.ceil(Math.hypot(l-t,s-i)/5));for(let p=0;p<=g;p++){const d=p/g,m=(t+(l-t)*d)*h,w=(i+(s-i)*d)*f,C=Math.sin(p*4.7+t)*2.4*h,pe=Math.cos(p*3.3+i)*2.2*f,G=(7.2+p%3*1.4)*h;o.beginPath(),o.ellipse(m+C,w+pe,G*1.15,G*.78,p%2?.25:-.22,0,Math.PI*2),o.fill()}o.restore(),o.save(),o.globalCompositeOperation="source-atop",o.fillStyle="rgba(240, 236, 224, 0.75)",o.fillRect((l-9)*h,(s+9)*f,3*h,1.8*f),o.fillRect((t+6)*h,(i+10)*f,2.5*h,1.6*f),o.fillStyle="rgba(38, 34, 28, 0.55)",o.fillRect((l-7)*h,(s+11)*f,3*h,1.2*f),o.restore();const k=o.getImageData(0,0,e.width,e.height).data;let y=0,u=0;const r=Math.max(1,Math.floor(e.width/8)),c=Math.max(1,Math.floor(e.height/6));for(let p=Math.floor(c/2);p<e.height;p+=c)for(let d=Math.floor(r/2);d<e.width;d+=r)u++,k[(p*e.width+d)*4+3]<30&&y++;return u>0?y/u:0}function K(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=ge(t,e);if(i){if(M(t),v.playScratch(),i.busted){n.himArmed=!1,v.playVoid(),T({burnedStart:!0,debtPenaltyFlash:!0}),P("VOID!","red",2),L(["VOID! Pot lost and your tab grew. Streak reset."],4600);return}if(i.paired){v.playDouble(i.pairCount),re("angered"),i.inkedCol!==null&&ce(i.inkedCol,2,340);const l=i.mult===3?"TRIPLE!":"DOUBLE!";T({potBump:!0,pairedIdx:e}),P(l,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,M(t),L(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else T({potBump:!0}),t.ticket.scratches===1&&n.caption.length===2&&L(n.caption,2200)}}function Te(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;n.himArmed=!1,ce(i.col,i.row,320);const l=ve(t,e);l&&(M(t),l.hitVoid?(v.playHimFlinch(),re("flinch"),T({potBump:!0}),P(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),L(["He hit his own VOID. Your pot multiplied."],3800)):(v.playHimTake(),T({}),P("HE TOOK HALF","red",1),L(["Prize under the foil. He took half your pot."],3800)))}function Ae(){const e=n.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;n.himArmed=!1;const t=oe(e);t&&(M(e),v.playCashOut(),T({burnedStart:!0}),P(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,M(e),L(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200)))}function Ee(){const e=n.run;if(!e||e.phase!=="ticket_end")return;O(),v.playClick(),ye(e),n.himArmed=!1;const t=e.phase==="playing"&&te(e)&&!e.seen.him;t&&(e.seen.him=!0),M(e),x(),t?L(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):L([],0)}function $e(e){const t=n.run;t&&(v.playDouble(2),O(),be(t,e),n.himArmed=!1,L([],0),M(t),x())}function _(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function T(e){const t=n.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){x();return}const i=_(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),i&&l.classList.add(i));const s=document.querySelector(".booth");s&&(s.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&s.classList.add("pot-"+i));const o=document.querySelector("[data-pot]");o&&(o.textContent=`$${t.ticket.pot}`,e.potBump&&(o.classList.remove("pot-bump"),o.offsetWidth,o.classList.add("pot-bump"),window.setTimeout(()=>o.classList.remove("pot-bump"),220)));const a=document.querySelector("[data-left]");a&&(a.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(a.classList.remove("debt-penalty"),a.offsetWidth,a.classList.add("debt-penalty"),window.setTimeout(()=>a.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((r,c)=>r.classList.toggle("lit",c<t.streak));const f=document.querySelector(".ticket-stack");f&&(f.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const g=document.querySelector(".ticket-header");g&&(g.innerHTML=de(t));for(let r=0;r<3;r++){const c=document.querySelector(`.col-ink-wash.col-${r}`);c&&c.classList.toggle("active",t.ticket.inkedCols[r])}const k=document.querySelector(".ticket-paper");k&&k.classList.toggle("armed-mode",n.himArmed);for(const r of t.ticket.cells){const c=document.querySelector(`.cell[data-idx="${r.idx}"]`);if(!c)continue;const p=c.classList.contains("inked-cell"),d=t.ticket.inkedCols[r.col];c.classList.toggle("inked-cell",d),c.classList.toggle("revealed",r.revealed),c.classList.toggle("by-him",r.byHim),c.classList.toggle("burned",r.burnedReveal),c.classList.toggle("void-hit",r.revealed&&!r.burnedReveal&&r.kind==="void");const m=r.revealed&&!r.byHim&&!r.burnedReveal&&ie(t.ticket,r.kind);c.classList.toggle("unmatched",m),e.pairedIdx===r.idx&&(c.classList.add("paired-flash"),window.setTimeout(()=>c.classList.remove("paired-flash"),400));const w=c.querySelector(".sym-wrap");w&&w.dataset.kind!==r.kind&&(w.dataset.kind=r.kind,w.innerHTML=ne(r.kind));const C=c.querySelector(".foil-canvas");C&&(r.revealed?r.burnedReveal&&e.burnedStart?(C.classList.add("burning"),window.setTimeout(()=>C.remove(),540)):C.classList.contains("burning")||C.remove():d&&!p&&F(C,!0,t.seed+r.idx*17))}const y=document.querySelector("[data-him-toggle]");if(y){const r=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;y.disabled=!r,y.classList.toggle("armed",n.himArmed&&r);const c=y.querySelector(".him-uses-pips");if(c){const p=t.stamps.includes("him_twice")?2:1;c.innerHTML=Array.from({length:p},(d,m)=>`<span class="him-pip ${m<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const u=document.querySelector("[data-cash-btn]");u&&(t.phase==="ticket_end"?(u.disabled=!1,u.classList.add("next-mode"),u.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(u.disabled=t.ticket.pot<=0,u.classList.remove("next-mode"),u.textContent="CASH OUT"))}function de(e){const t=[0,1,2].map(l=>{const s=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:s},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function Oe(e,t){let i=!1,l=0,s=0,o=0,a=0,h=0,f=0,g=!1;const k=u=>{const r=e.getBoundingClientRect();return{x:u.clientX-r.left,y:u.clientY-r.top}};e.addEventListener("pointerdown",u=>{var p,d;const r=n.run;if(!r||r.phase!=="playing"||r.ticket.ended||(p=r.ticket.cells[t])!=null&&p.revealed)return;if(u.preventDefault(),$(),n.himArmed){Te(t);return}i=!0,g=!1,f=performance.now(),h=0;const c=k(u);l=o=c.x,s=a=c.y,(d=e.setPointerCapture)==null||d.call(e,u.pointerId),E(e,c.x,c.y,c.x+.5,c.y+.5),Q(u.clientX,u.clientY,2)}),e.addEventListener("pointermove",u=>{if(!i||g)return;u.preventDefault();const r=k(u),c=r.x-o,p=r.y-a,d=Math.hypot(c,p);if(d<1.5)return;h+=d;const m=E(e,o,a,r.x,r.y);o=r.x,a=r.y,d>5&&Q(u.clientX,u.clientY,1),(h>=26||m>=.28)&&(g=!0,i=!1,K(t))});const y=u=>{if(!i||g)return;i=!1;const r=performance.now()-f;Math.hypot(o-l,a-s)<12&&r<260&&(g=!0,K(t))};e.addEventListener("pointerup",y),e.addEventListener("pointercancel",()=>{i=!1})}function Y(){return n.settingsOpen?`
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
        <div class="stamp-choices">${e.stampChoices.map(i=>{const l=J[i];return`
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
  `}function x(){var k,y,u,r,c,p;O();const e=n.settings.reducedMotion?"reduced-motion":"";if(n.screen==="menu"){const d=ae()!==null;b.innerHTML=`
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
        ${Y()}
      </div>
    `,W(),(k=b.querySelector("[data-start]"))==null||k.addEventListener("click",xe),(y=b.querySelector("[data-continue]"))==null||y.addEventListener("click",Me);return}if(n.screen==="plot"){b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(u=b.querySelector("[data-plot-advance]"))==null||u.addEventListener("click",B);return}const t=n.run,i=te(t),l=t.stamps.includes("him_twice")?2:1,s=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,o=t.phase==="ticket_end",a=Array.from({length:S.maxStreak},(d,m)=>`<span class="notch ${m<t.streak?"lit":""}"></span>`).join(""),h=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),f=t.stamps.map(d=>`<span class="stamp-seal" title="${J[d].name}"></span>`).join(""),g=t.ticket.cells.map(d=>{const m=t.ticket.inkedCols[d.col],w=d.revealed&&!d.byHim&&!d.burnedReveal&&ie(t.ticket,d.kind);return`
        <div class="${["cell",m?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",w?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${ne(d.kind)}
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
            <div class="collector-arms-layer" aria-hidden="true">
              <div class="arm-unit left">
                <div class="arm-inner">
                  <svg class="arm-sleeve-svg" viewBox="0 0 195 110" overflow="visible">
                    <defs>
                      <pattern id="coatPatL" patternUnits="userSpaceOnUse" width="64" height="64">
                        <image href="./art/coat-cloth.png" width="64" height="64" />
                      </pattern>
                      <linearGradient id="armShadeL" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#060605" stop-opacity="0.92" />
                        <stop offset="38%" stop-color="#2c2a24" stop-opacity="0.26" />
                        <stop offset="100%" stop-color="#050504" stop-opacity="0.88" />
                      </linearGradient>
                      <linearGradient id="shoulderFadeL" x1="1" y1="0" x2="0.45" y2="0.65">
                        <stop offset="0%" stop-color="#0c0d0b" stop-opacity="0.92" />
                        <stop offset="100%" stop-color="#0c0d0b" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <!-- Grounded contact shadow on the wooden counter under elbow & forearm -->
                    <path d="M 90 54 Q 116 66 150 68" fill="none" stroke="rgba(4,2,1,0.68)" stroke-width="22" stroke-linecap="round" />
                    <!-- Thick worn coat arm: shoulder inside torso (152,32) -> wide elbow on ledge (94,48) -> thick forearm to wrist (148,62) -->
                    <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="#181714" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="url(#coatPatL)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.58" />
                    <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="url(#armShadeL)" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
                    <!-- Blend shoulder root seamlessly into coat torso -->
                    <path d="M 152 32 C 136 33, 118 36, 106 42" fill="none" stroke="url(#shoulderFadeL)" stroke-width="30" stroke-linecap="round" />
                    <!-- Inner elbow fabric crease -->
                    <path d="M 108 46 Q 116 51 124 52" fill="none" stroke="rgba(3,3,2,0.88)" stroke-width="3" stroke-linecap="round" />
                    <path d="M 102 51 Q 112 56 126 57" fill="none" stroke="rgba(165,156,138,0.16)" stroke-width="1.4" stroke-linecap="round" />
                  </svg>
                  <img class="arm-glove-hand" src="./art/glove-hand.png" alt="" />
                </div>
              </div>
              <div class="arm-unit right">
                <div class="arm-mirror">
                  <div class="arm-inner">
                    <svg class="arm-sleeve-svg" viewBox="0 0 195 110" overflow="visible">
                      <defs>
                        <pattern id="coatPatR" patternUnits="userSpaceOnUse" width="64" height="64">
                          <image href="./art/coat-cloth.png" width="64" height="64" />
                        </pattern>
                        <linearGradient id="armShadeR" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#060605" stop-opacity="0.92" />
                          <stop offset="38%" stop-color="#2c2a24" stop-opacity="0.26" />
                          <stop offset="100%" stop-color="#050504" stop-opacity="0.88" />
                        </linearGradient>
                        <linearGradient id="shoulderFadeR" x1="1" y1="0" x2="0.45" y2="0.65">
                          <stop offset="0%" stop-color="#0c0d0b" stop-opacity="0.92" />
                          <stop offset="100%" stop-color="#0c0d0b" stop-opacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M 90 54 Q 116 66 150 68" fill="none" stroke="rgba(4,2,1,0.68)" stroke-width="22" stroke-linecap="round" />
                      <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="#181714" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="url(#coatPatR)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.58" />
                      <path d="M 152 32 C 132 34, 106 39, 94 48 C 88 53, 94 60, 106 61 C 122 63, 136 63, 148 62" fill="none" stroke="url(#armShadeR)" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M 152 32 C 136 33, 118 36, 106 42" fill="none" stroke="url(#shoulderFadeR)" stroke-width="30" stroke-linecap="round" />
                      <path d="M 108 46 Q 116 51 124 52" fill="none" stroke="rgba(3,3,2,0.88)" stroke-width="3" stroke-linecap="round" />
                      <path d="M 102 51 Q 112 56 126 57" fill="none" stroke="rgba(165,156,138,0.16)" stroke-width="1.4" stroke-linecap="round" />
                    </svg>
                    <img class="arm-glove-hand" src="./art/glove-hand.png" alt="" />
                  </div>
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
              <div class="streak-notches" aria-label="Streak">${a}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${h}</div>
              <div class="stamp-seals">${f}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
      <div class="ticket-paper ${n.himArmed?"armed-mode":""}">
              <div class="ticket-header">${de(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${g}
              </div>
            </div>
          </div>

          <div class="caption-strip ${n.caption.length?"":"hidden"}">
            ${n.caption.map(d=>`<p>${le(d)}</p>`).join("")}
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${n.himArmed&&s?"armed":""}" data-him-toggle ${s?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(d,m)=>`<span class="him-pip ${m<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
                </div>
              </div>
            </button>`:""}
            <button
              class="cash-btn ${o?"next-mode":""}"
              data-cash-btn
              ${!o&&t.ticket.pot<=0?"disabled":""}
            >
              ${o?t.remaining<=0?"PICK STAMP":"NEXT TICKET":"CASH OUT"}
            </button>
          </div>
        </div>
      </div>
      ${Pe(t)}
      ${Ie(t)}
      ${Y()}
    </div>
  `,W(),requestAnimationFrame(()=>{b.querySelectorAll(".foil-canvas").forEach(m=>{const w=Number(m.dataset.foil),C=t.ticket.cells[w];!C||C.revealed||(F(m,t.ticket.inkedCols[C.col],t.seed+w*17),Oe(m,w))})}),(r=b.querySelector("[data-him-toggle]"))==null||r.addEventListener("click",()=>{!n.run||n.run.phase!=="playing"||n.run.ticket.himUsesLeft<=0||($(),v.playClick(),n.himArmed=!n.himArmed,n.himArmed&&!n.run.seen.him?(n.run.seen.him=!0,M(n.run),L(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):n.himArmed&&L(["Tap a covered square for him to scratch."],3200),T({}))}),(c=b.querySelector("[data-cash-btn]"))==null||c.addEventListener("click",()=>{n.run&&($(),n.run.phase==="ticket_end"?Ee():Ae())}),b.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.pickStamp;$e(m)})}),(p=b.querySelector("[data-new-run]"))==null||p.addEventListener("click",()=>{we(),B()})}function W(){var t,i,l,s;(t=b.querySelector("[data-open-settings]"))==null||t.addEventListener("click",()=>{v.playClick(),n.settingsOpen=!0,x()}),(i=b.querySelector("[data-close-settings]"))==null||i.addEventListener("click",()=>{v.playClick(),n.settingsOpen=!1,x()}),(l=b.querySelector("[data-back-menu]"))==null||l.addEventListener("click",()=>{v.playClick(),n.settingsOpen=!1,n.screen="menu",x()});const e=b.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const o=Number(e.value)/100;n.settings.volume=o,v.setVolume(o),j(n.settings)}),(s=b.querySelector("[data-motion-toggle]"))==null||s.addEventListener("click",()=>{n.settings.reducedMotion=!n.settings.reducedMotion,j(n.settings),x()})}window.__vt={getState:()=>({screen:n.screen,run:n.run,himArmed:n.himArmed}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return E(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),E(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),E(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};x();
