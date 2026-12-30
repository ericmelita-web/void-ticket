var ne=Object.defineProperty;var le=(e,t,i)=>t in e?ne(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>le(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const G={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay $50."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket."}},ce=["coffee_triple","ink_50","him_triple","him_twice"],w={debts:[220,600,1050],ticketsPerDebt:4,basePrize:10,inkPrize:30,inkStampPrize:50,voidTabPenalty:50,maxStreak:5,cols:3},_="void_ticket_core2_save_v1",Y="void_ticket_core2_settings_v1";function R(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const re=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];function D(e,t){const i=[...re];for(let a=i.length-1;a>0;a--){const s=Math.floor(R(e)*(a+1));[i[a],i[s]]=[i[s],i[a]]}return{cells:i.map((a,s)=>({idx:s,col:s%w.cols,row:Math.floor(s/w.cols),kind:a,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:1,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0}}function K(e){return e.debtIndex>0||e.totalTicketsPlayed>1}function de(e){const t=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,i={rngState:t||1},o=D(i,[]);return o.himUsesLeft=0,{version:1,seed:t||1,rngState:i.rngState,debtIndex:0,remaining:w.debts[0],ticketsLeft:w.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],phase:"playing",ticket:o,seen:{intro:!1,ink:!1,him:!1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function W(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function X(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function pe(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;if(i.revealed=!0,e.ticket.scratches++,i.kind==="void")return i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.streak=1,e.remaining+=w.voidTabPenalty,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,X(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"};const o=i.kind,l=(e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?w.inkStampPrize:w.inkPrize:w.basePrize)*e.streak;e.ticket.pot+=l,e.ticket.symbolCounts[o]++;const p=e.ticket.symbolCounts[o];let m=!1,f=1,u=null,g=null;if(p===2||p===4){m=!0,e.ticket.pairsHit++,f=o==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=f,e.ticket.inkedCols[i.col]=!0,u=i.col;let c=e.ticket.cells.filter(r=>!r.revealed&&r.kind!=="void"&&r.col===i.col);if(c.length===0&&(c=e.ticket.cells.filter(r=>!r.revealed&&r.kind!=="void")),c.length>0){const r=c[Math.floor(R(e)*c.length)];r.kind="void",r.addedVoid=!0,e.ticket.colAddedVoids[r.col]++,g=r.col}}return e.ticket.cells.some(c=>!c.revealed)||Z(e),{busted:!1,paired:m,pairCount:e.ticket.pairsHit,mult:f,prizeAdded:l,inkedCol:u,voidPlacedCol:g,debtCleared:e.remaining<=0,kind:o}}function ue(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const o=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const a=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=a,{hitVoid:!0,mult:a,potBefore:o,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:o,potAfter:e.ticket.pot,kind:i.kind}}function Z(e){if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=e.ticket.pot;e.ticket.lastCashOut=t,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-t),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(w.maxStreak,e.streak+1),X(e.ticket);const i=e.remaining<=0;let o=!1;if(i)if(e.debtIndex>=w.debts.length-1)e.phase="won",o=!0;else{const a=ce.filter(m=>!e.stamps.includes(m)),s=Math.floor(R(e)*a.length),l=a.splice(s,1)[0],p=a[Math.floor(R(e)*a.length)];e.stampChoices=[l,p],e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:t,debtCleared:i,runWon:o}}function he(e){if(e.phase==="ticket_end"){if(e.remaining<=0){e.debtIndex>=w.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=D(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing"}}function me(e,t){return e.phase!=="stamp_pick"||!e.stampChoices.includes(t)?!1:(e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=w.debts[e.debtIndex],e.ticketsLeft=w.ticketsPerDebt,e.streak=1,e.ticket=D(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing",!0)}function M(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(_):localStorage.setItem(_,JSON.stringify(e))}catch{}}function Q(){try{const e=localStorage.getItem(_);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==1||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function fe(){try{localStorage.removeItem(_)}catch{}}class ge{constructor(){A(this,"ctx",null);A(this,"buffers",new Map);A(this,"ambientStarted",!1);A(this,"ambientGain",null);A(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([o,a])=>{if(!this.buffers.has(o))try{const s=await fetch(a);if(!s.ok)return;const l=await s.arrayBuffer(),p=await t.decodeAudioData(l);this.buffers.set(o,p)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),o=this.buffers.get("rain");if(!i&&!o)return;this.ambientStarted=!0;const a=t.createGain();a.gain.value=this.volume*.18,a.connect(t.destination),this.ambientGain=a;for(const s of[i,o]){if(!s)continue;const l=t.createBufferSource();l.buffer=s,l.loop=!0,l.connect(a),l.start()}}playOne(t,i,o=1){if(this.volume<=.001)return;const a=this.ensureCtx();if(!a)return;const s=this.buffers.get(t);if(!s)return;const l=a.createBufferSource();l.buffer=s,l.playbackRate.value=o;const p=a.createGain();p.gain.value=this.volume*i,l.connect(p),p.connect(a.destination),l.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),o=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",o,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const I=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,P=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function J(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${I}
        ${P}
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
        ${P}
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
        ${P}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${I}
        ${P}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const y=new ge;function ke(){var t;try{const i=localStorage.getItem(Y);if(i){const o=JSON.parse(i);return{volume:typeof o.volume=="number"?Math.max(0,Math.min(1,o.volume)):.7,reducedMotion:!!o.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function N(e){try{localStorage.setItem(Y,JSON.stringify(e))}catch{}}const n={screen:"menu",run:null,himArmed:!1,settingsOpen:!1,settings:ke(),caption:[],captionTimer:null};y.setVolume(n.settings.volume);const b=document.getElementById("app");function x(e,t=5200){n.captionTimer!==null&&(window.clearTimeout(n.captionTimer),n.captionTimer=null),n.caption=e,B(),t>0&&(n.captionTimer=window.setTimeout(()=>{n.caption=[],n.captionTimer=null,B()},t))}function B(){const e=document.querySelector(".caption-strip");e&&(n.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=n.caption.map(t=>`<p>${ee(t)}</p>`).join("")))}function ee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function E(){y.preload().then(()=>y.startAmbience())}function ve(){q()}function q(){E(),y.playClick(),n.run=de(),n.himArmed=!1,M(n.run),n.screen="play",C(),n.run.seen.intro=!0,M(n.run),x(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot (+$50 tab). Cash out anytime."],0)}function ye(){const e=Q();e&&(E(),y.playClick(),n.run=e,n.himArmed=!1,n.screen="play",n.caption=[],C())}function O(e,t,i=1){const o=document.querySelector(".stamp-impact");o&&(o.textContent=e,o.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),o.offsetWidth,o.classList.add("show"),n.settings.reducedMotion&&window.setTimeout(()=>o.classList.remove("show"),650))}function te(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function ie(e,t,i=360){if(n.settings.reducedMotion)return;const o=document.querySelector(".reaching-glove"),a=document.querySelector(".booth"),s=document.querySelector(`.cell[data-idx="${t*3+e}"]`),l=document.querySelector(".countertop");if(!o||!s||!l)return;const p=l.getBoundingClientRect(),m=s.getBoundingClientRect(),f=Math.max(126,m.top-p.top-6),u=e===2?-6:e===1?-14:-20;o.style.top=`${f}px`,o.style.transform="translateX(56px) rotate(56deg)",a==null||a.classList.add("hand-reaching"),o.classList.add("active"),requestAnimationFrame(()=>{o.style.transform=`translateX(${u}px) rotate(56deg)`}),window.setTimeout(()=>{o.style.transform="translateX(56px) rotate(56deg)",window.setTimeout(()=>{o.classList.remove("active"),a==null||a.classList.remove("hand-reaching")},180)},i)}function U(e,t,i=4){if(!n.settings.reducedMotion)for(let o=0;o<i;o++){const a=document.createElement("div");a.className="flake",a.style.left=`${e+(Math.random()-.5)*14}px`,a.style.top=`${t+(Math.random()-.5)*14}px`,a.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),a.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(a),window.setTimeout(()=>a.remove(),440)}}function se(e,t,i){const o=e.getBoundingClientRect(),a=Math.max(48,Math.round(o.width*(window.devicePixelRatio||1))),s=Math.max(32,Math.round(o.height*(window.devicePixelRatio||1)));(e.width!==a||e.height!==s)&&(e.width=a,e.height=s);const l=e.getContext("2d");if(!l)return;l.globalCompositeOperation="source-over";const p=l.createLinearGradient(0,0,a,s);p.addColorStop(0,"#a7a195"),p.addColorStop(.32,"#878176"),p.addColorStop(.62,"#b5afa2"),p.addColorStop(1,"#746e64"),l.fillStyle=p,l.fillRect(0,0,a,s);let m=i*2654435761>>>0;const f=()=>{m=m+1831565813|0;let u=Math.imul(m^m>>>15,1|m);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296};l.strokeStyle="rgba(255, 252, 240, 0.16)",l.lineWidth=1;for(let u=0;u<12;u++){const g=f()*a;l.beginPath(),l.moveTo(g,0),l.lineTo(g-s*.42,s),l.stroke()}for(let u=0;u<28;u++)l.fillStyle=f()>.5?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.18)",l.fillRect(f()*a,f()*s,2,2);if(t){const u=l.createLinearGradient(a*.16,0,a*.84,0);u.addColorStop(0,"rgba(18, 15, 22, 0)"),u.addColorStop(.28,"rgba(18, 15, 22, 0.22)"),u.addColorStop(.5,"rgba(14, 12, 18, 0.36)"),u.addColorStop(.72,"rgba(18, 15, 22, 0.20)"),u.addColorStop(1,"rgba(18, 15, 22, 0)"),l.fillStyle=u,l.fillRect(0,0,a,s);for(let g=0;g<4;g++){const h=a*(.32+g*.12);l.strokeStyle="rgba(14, 11, 18, 0.18)",l.lineWidth=2.5+g%2*1.5,l.beginPath(),l.moveTo(h,0),l.quadraticCurveTo(h+(g%2?3:-3),s*.5,h,s),l.stroke()}}l.strokeStyle="rgba(0, 0, 0, 0.34)",l.lineWidth=2,l.strokeRect(1,1,a-2,s-2)}function $(e,t,i,o,a){const s=e.getContext("2d");if(!s)return 0;const l=e.getBoundingClientRect(),p=e.width/Math.max(1,l.width),m=e.height/Math.max(1,l.height);s.save(),s.globalCompositeOperation="source-atop",s.strokeStyle="rgba(232, 228, 218, 0.65)",s.lineCap="round",s.lineWidth=22*p,s.beginPath(),s.moveTo(t*p,i*m),s.lineTo(o*p,a*m),s.stroke(),s.restore(),s.save(),s.globalCompositeOperation="destination-out",s.lineCap="round",s.lineJoin="round";const f=Math.max(3,Math.ceil(Math.hypot(o-t,a-i)/5));for(let k=0;k<=f;k++){const d=k/f,v=(t+(o-t)*d)*p,S=(i+(a-i)*d)*m,L=Math.sin(k*4.7+t)*2.4*p,oe=Math.cos(k*3.3+i)*2.2*m,V=(7.2+k%3*1.4)*p;s.beginPath(),s.ellipse(v+L,S+oe,V*1.15,V*.78,k%2?.25:-.22,0,Math.PI*2),s.fill()}s.restore(),s.save(),s.globalCompositeOperation="source-atop",s.fillStyle="rgba(240, 236, 224, 0.75)",s.fillRect((o-9)*p,(a+9)*m,3*p,1.8*m),s.fillRect((t+6)*p,(i+10)*m,2.5*p,1.6*m),s.fillStyle="rgba(38, 34, 28, 0.55)",s.fillRect((o-7)*p,(a+11)*m,3*p,1.2*m),s.restore();const u=s.getImageData(0,0,e.width,e.height).data;let g=0,h=0;const c=Math.max(1,Math.floor(e.width/8)),r=Math.max(1,Math.floor(e.height/6));for(let k=Math.floor(r/2);k<e.height;k+=r)for(let d=Math.floor(c/2);d<e.width;d+=c)h++,u[(k*e.width+d)*4+3]<30&&g++;return h>0?g/h:0}function F(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=pe(t,e);if(i){if(M(t),y.playScratch(),i.busted){n.himArmed=!1,y.playVoid(),T({burnedStart:!0,debtPenaltyFlash:!0}),O("VOID!","red",2),x(["VOID! Pot lost and +$50 added to your tab. Streak reset."],4600);return}if(i.paired){y.playDouble(i.pairCount),te("angered"),i.inkedCol!==null&&ie(i.inkedCol,2,340);const o=i.mult===3?"TRIPLE!":"DOUBLE!";T({potBump:!0,pairedIdx:e}),O(o,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,M(t),x(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else T({potBump:!0}),t.ticket.scratches===1&&n.caption.length===2&&x(n.caption,2200)}}function be(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;n.himArmed=!1,ie(i.col,i.row,320);const o=ue(t,e);o&&(M(t),o.hitVoid?(y.playHimFlinch(),te("flinch"),T({potBump:!0}),O(o.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),x(["He hit his own VOID. Your pot multiplied."],3800)):(y.playHimTake(),T({}),O("HE TOOK HALF","red",1),x(["Prize under the foil. He took half your pot."],3800)))}function we(){const e=n.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;n.himArmed=!1;const t=Z(e);t&&(M(e),y.playCashOut(),T({burnedStart:!0}),O(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,M(e),x(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200)))}function Le(){const e=n.run;if(!e||e.phase!=="ticket_end")return;y.playClick(),he(e),n.himArmed=!1;const t=e.phase==="playing"&&K(e)&&!e.seen.him;t&&(e.seen.him=!0),M(e),C(),t?x(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):x([],0)}function Se(e){const t=n.run;t&&(y.playDouble(2),me(t,e),n.himArmed=!1,x([],0),M(t),C())}function H(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function T(e){const t=n.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){C();return}const i=H(t.ticket.pot),o=document.querySelector(".collector");o&&(o.classList.remove("lean-1","lean-2","lean-3"),i&&o.classList.add(i));const a=document.querySelector(".booth");a&&(a.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&a.classList.add("pot-"+i));const s=document.querySelector("[data-pot]");s&&(s.textContent=`$${t.ticket.pot}`,e.potBump&&(s.classList.remove("pot-bump"),s.offsetWidth,s.classList.add("pot-bump"),window.setTimeout(()=>s.classList.remove("pot-bump"),220)));const l=document.querySelector("[data-left]");l&&(l.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(l.classList.remove("debt-penalty"),l.offsetWidth,l.classList.add("debt-penalty"),window.setTimeout(()=>l.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((c,r)=>c.classList.toggle("lit",r<t.streak));const m=document.querySelector(".ticket-stack");m&&(m.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const f=document.querySelector(".ticket-header");f&&(f.innerHTML=ae(t));for(let c=0;c<3;c++){const r=document.querySelector(`.col-ink-wash.col-${c}`);r&&r.classList.toggle("active",t.ticket.inkedCols[c])}const u=document.querySelector(".ticket-paper");u&&u.classList.toggle("armed-mode",n.himArmed);for(const c of t.ticket.cells){const r=document.querySelector(`.cell[data-idx="${c.idx}"]`);if(!r)continue;const k=r.classList.contains("inked-cell"),d=t.ticket.inkedCols[c.col];r.classList.toggle("inked-cell",d),r.classList.toggle("revealed",c.revealed),r.classList.toggle("by-him",c.byHim),r.classList.toggle("burned",c.burnedReveal),r.classList.toggle("void-hit",c.revealed&&!c.burnedReveal&&c.kind==="void");const v=c.revealed&&!c.byHim&&!c.burnedReveal&&W(t.ticket,c.kind);r.classList.toggle("unmatched",v),e.pairedIdx===c.idx&&(r.classList.add("paired-flash"),window.setTimeout(()=>r.classList.remove("paired-flash"),400));const S=r.querySelector(".sym-wrap");S&&S.dataset.kind!==c.kind&&(S.dataset.kind=c.kind,S.innerHTML=J(c.kind));const L=r.querySelector(".foil-canvas");L&&(c.revealed?c.burnedReveal&&e.burnedStart?(L.classList.add("burning"),window.setTimeout(()=>L.remove(),540)):L.classList.contains("burning")||L.remove():d&&!k&&se(L,!0,t.seed+c.idx*17))}const g=document.querySelector("[data-him-toggle]");if(g){const c=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;g.disabled=!c,g.classList.toggle("armed",n.himArmed&&c);const r=g.querySelector(".him-uses-pips");if(r){const k=t.stamps.includes("him_twice")?2:1;r.innerHTML=Array.from({length:k},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const h=document.querySelector("[data-cash-btn]");h&&(t.phase==="ticket_end"?(h.disabled=!1,h.classList.add("next-mode"),h.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(h.disabled=t.ticket.pot<=0,h.classList.remove("next-mode"),h.textContent="CASH OUT"))}function ae(e){const t=[0,1,2].map(o=>{const a=e.ticket.colAddedVoids[o],s=e.ticket.inkedCols[o],l=Array.from({length:a},()=>'<span class="void-pip"></span>').join("");return`<div class="col-pip-tray ${s?"inked":""}">${s?'<span class="col-x3-stamp">×3</span>':""}${l}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function xe(e,t){let i=!1,o=0,a=0,s=0,l=0,p=0,m=0,f=!1;const u=h=>{const c=e.getBoundingClientRect();return{x:h.clientX-c.left,y:h.clientY-c.top}};e.addEventListener("pointerdown",h=>{var k,d;const c=n.run;if(!c||c.phase!=="playing"||c.ticket.ended||(k=c.ticket.cells[t])!=null&&k.revealed)return;if(h.preventDefault(),E(),n.himArmed){be(t);return}i=!0,f=!1,m=performance.now(),p=0;const r=u(h);o=s=r.x,a=l=r.y,(d=e.setPointerCapture)==null||d.call(e,h.pointerId),$(e,r.x,r.y,r.x+.5,r.y+.5),U(h.clientX,h.clientY,2)}),e.addEventListener("pointermove",h=>{if(!i||f)return;h.preventDefault();const c=u(h),r=c.x-s,k=c.y-l,d=Math.hypot(r,k);if(d<1.5)return;p+=d;const v=$(e,s,l,c.x,c.y);s=c.x,l=c.y,d>5&&U(h.clientX,h.clientY,1),(p>=26||v>=.28)&&(f=!0,i=!1,F(t))});const g=h=>{if(!i||f)return;i=!1;const c=performance.now()-m;Math.hypot(s-o,l-a)<12&&c<260&&(f=!0,F(t))};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{i=!1})}function j(){if(!n.settingsOpen)return"";const e=Math.round(n.settings.volume*100);return`
    <div class="modal-backdrop" data-settings-backdrop>
      <div class="modal-card">
        <h2 class="modal-title">SETTINGS</h2>
        <div class="setting-row">
          <div class="setting-row-inline">
            <span class="setting-label">SOUND VOLUME</span>
            <span class="setting-label" data-vol-label>${e}%</span>
          </div>
          <input class="setting-slider" type="range" min="0" max="100" value="${e}" data-vol-slider />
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
  `}function Ce(e){return e.phase!=="stamp_pick"?"":`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">DEBT PAID</h2>
        <p class="modal-sub">Pick one stamp to keep for the rest of the run.</p>
        <div class="stamp-choices">${e.stampChoices.map(i=>{const o=G[i];return`
        <button class="stamp-card" data-pick-stamp="${i}">
          <div class="stamp-card-name">${o.name}</div>
          <div class="stamp-card-desc">${o.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}function Me(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won";return`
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
  `}function C(){var u,g,h,c,r,k;const e=n.settings.reducedMotion?"reduced-motion":"";if(n.screen==="menu"){const d=Q()!==null;b.innerHTML=`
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
        ${j()}
      </div>
    `,z(),(u=b.querySelector("[data-start]"))==null||u.addEventListener("click",ve),(g=b.querySelector("[data-continue]"))==null||g.addEventListener("click",ye);return}if(n.screen==="plot"){b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(h=b.querySelector("[data-plot-advance]"))==null||h.addEventListener("click",q);return}const t=n.run,i=K(t),o=t.stamps.includes("him_twice")?2:1,a=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,s=t.phase==="ticket_end",l=Array.from({length:w.maxStreak},(d,v)=>`<span class="notch ${v<t.streak?"lit":""}"></span>`).join(""),p=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),m=t.stamps.map(d=>`<span class="stamp-seal" title="${G[d].name}"></span>`).join(""),f=t.ticket.cells.map(d=>{const v=t.ticket.inkedCols[d.col],S=d.revealed&&!d.byHim&&!d.burnedReveal&&W(t.ticket,d.kind);return`
        <div class="${["cell",v?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",S?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${J(d.kind)}
          </div>
          ${d.revealed?"":`<canvas class="foil-canvas" data-foil="${d.idx}"></canvas>`}
        </div>
      `}).join("");b.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${H(t.ticket.pot)?"pot-"+H(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="booth-light"></div>
            <div class="collector ${H(t.ticket.pot)}">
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
            ${n.caption.map(d=>`<p>${ee(d)}</p>`).join("")}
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
            <div class="stamp-impact"></div>
      <div class="ticket-paper ${n.himArmed?"armed-mode":""}">
              <div class="ticket-header">${ae(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${f}
              </div>
            </div>
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${n.himArmed&&a?"armed":""}" data-him-toggle ${a?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:o},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
                </div>
              </div>
            </button>`:""}
            <button
              class="cash-btn ${s?"next-mode":""}"
              data-cash-btn
              ${!s&&t.ticket.pot<=0?"disabled":""}
            >
              ${s?t.remaining<=0?"PICK STAMP":"NEXT TICKET":"CASH OUT"}
            </button>
          </div>
        </div>
      </div>
      ${Ce(t)}
      ${Me(t)}
      ${j()}
    </div>
  `,z(),requestAnimationFrame(()=>{b.querySelectorAll(".foil-canvas").forEach(v=>{const S=Number(v.dataset.foil),L=t.ticket.cells[S];!L||L.revealed||(se(v,t.ticket.inkedCols[L.col],t.seed+S*17),xe(v,S))})}),(c=b.querySelector("[data-him-toggle]"))==null||c.addEventListener("click",()=>{!n.run||n.run.phase!=="playing"||n.run.ticket.himUsesLeft<=0||(E(),y.playClick(),n.himArmed=!n.himArmed,n.himArmed&&!n.run.seen.him?(n.run.seen.him=!0,M(n.run),x(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):n.himArmed&&x(["Tap a covered square for him to scratch."],3200),T({}))}),(r=b.querySelector("[data-cash-btn]"))==null||r.addEventListener("click",()=>{n.run&&(E(),n.run.phase==="ticket_end"?Le():we())}),b.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.pickStamp;Se(v)})}),(k=b.querySelector("[data-new-run]"))==null||k.addEventListener("click",()=>{fe(),q()})}function z(){var t,i,o,a;(t=b.querySelector("[data-open-settings]"))==null||t.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!0,C()}),(i=b.querySelector("[data-close-settings]"))==null||i.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,C()}),(o=b.querySelector("[data-back-menu]"))==null||o.addEventListener("click",()=>{y.playClick(),n.settingsOpen=!1,n.screen="menu",C()});const e=b.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const s=Number(e.value)/100;n.settings.volume=s,y.setVolume(s),N(n.settings);const l=b.querySelector("[data-vol-label]");l&&(l.textContent=`${Math.round(s*100)}%`)}),(a=b.querySelector("[data-motion-toggle]"))==null||a.addEventListener("click",()=>{n.settings.reducedMotion=!n.settings.reducedMotion,N(n.settings),C()})}window.__vt={getState:()=>({screen:n.screen,run:n.run,himArmed:n.himArmed}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return $(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),$(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),$(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};C();
