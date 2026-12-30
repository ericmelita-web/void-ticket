var Ie=Object.defineProperty;var Ae=(e,t,i)=>t in e?Ie(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var H=(e,t,i)=>Ae(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&l(a)}).observe(document,{childList:!0,subtree:!0});function i(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function l(s){if(s.ep)return;s.ep=!0;const n=i(s);fetch(s.href,n)}})();const J={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot.",starter:!0,unlockHint:"Available from the start."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus.",starter:!0,unlockHint:"Available from the start."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot.",starter:!0,unlockHint:"Available from the start."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket.",starter:!0,unlockHint:"Available from the start."},iron_nerve:{id:"iron_nerve",name:"IRON NERVE",desc:"Your first VOID on each debt doesn't touch your tab or streak.",starter:!1,unlockHint:"Bust on a VOID twice across runs."},rigged_ledger:{id:"rigged_ledger",name:"RIGGED LEDGER",desc:"Every cash-out shaves an extra bonus off your tab.",starter:!1,unlockHint:"Clear the first debt in any run."},cold_hand:{id:"cold_hand",name:"COLD HAND",desc:"Coffee squares pay double base value.",starter:!1,unlockHint:"Pay off The First Tab in full."}},R=["coffee_triple","ink_50","him_triple","him_twice"],Oe=["coffee_triple","ink_50","him_triple","him_twice","iron_nerve","rigged_ledger","cold_hand"],I=[{id:1,name:"THE FIRST TAB",twistTag:"STANDARD BOOTH",introLine:"Three debts on the ledger. Cash out before you hit his VOID.",debts:[360,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:null},{id:2,name:"HEAVY INTEREST",twistTag:"STEEP VOID PENALTY",introLine:"Every VOID you hit piles heavy interest onto your tab.",debts:[360,960,1800],ticketsPerDebt:4,voidTabPenalty:160,baseVoids:1,startInkedCol:null},{id:3,name:"SHORT STACK",twistTag:"FEWER TICKETS",introLine:"He deals a shorter stack—fewer tickets to clear each debt.",debts:[280,780,1450],ticketsPerDebt:3,voidTabPenalty:70,baseVoids:1,startInkedCol:null},{id:4,name:"WET INK",twistTag:"CENTER INKED",introLine:"The center column starts soaked in ink—higher pay, extra VOID inside.",debts:[340,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:1},{id:5,name:"TWO IN THE DARK",twistTag:"DOUBLE BASE VOIDS",introLine:"Two base VOIDs hide under the foil on every ticket.",debts:[160,450,950],ticketsPerDebt:4,voidTabPenalty:120,baseVoids:2,startInkedCol:null,streakBonusPerStep:2}];function O(e){return I.find(t=>t.id===e)??I[0]}const $={debts:I[0].debts,ticketsPerDebt:I[0].ticketsPerDebt,basePrize:10,inkPrize:30,inkStampPrize:50,riggedLedgerBonus:25,voidTabPenalty:I[0].voidTabPenalty,maxStreak:5,cols:3},z="void_ticket_core2_save_v2",fe="void_ticket_core2_meta_v2",ve="void_ticket_core2_settings_v1";function Y(){return{version:2,highestUnlockedLevel:1,selectedLevel:1,unlockedStamps:[...R],stats:{totalBusts:0,debtsCleared:0,wins:0}}}function $e(){var e,t,i;try{const l=localStorage.getItem(fe);if(!l)return Y();const s=JSON.parse(l);if(!s||s.version!==2)return Y();const n=Math.max(1,Math.min(I.length,Number(s.highestUnlockedLevel)||1)),a=Math.max(1,Math.min(n,Number(s.selectedLevel)||1)),r=Array.isArray(s.unlockedStamps)?s.unlockedStamps.filter(k=>Oe.includes(k)):[],u=Array.from(new Set([...R,...r]));return{version:2,highestUnlockedLevel:n,selectedLevel:a,unlockedStamps:u,stats:{totalBusts:Math.max(0,Number((e=s.stats)==null?void 0:e.totalBusts)||0),debtsCleared:Math.max(0,Number((t=s.stats)==null?void 0:t.debtsCleared)||0),wins:Math.max(0,Number((i=s.stats)==null?void 0:i.wins)||0)}}}catch{return Y()}}function ee(e){try{localStorage.setItem(fe,JSON.stringify(e))}catch{}}function ke(e,t){const i=[];t.busted&&e.stats.totalBusts++,t.debtCleared&&e.stats.debtsCleared++,t.wonLevelId&&(e.stats.wins++,t.wonLevelId>=e.highestUnlockedLevel&&e.highestUnlockedLevel<I.length&&(e.highestUnlockedLevel=Math.min(I.length,t.wonLevelId+1)));const l=(s,n)=>{n&&!e.unlockedStamps.includes(s)&&(e.unlockedStamps.push(s),i.push(s))};return l("iron_nerve",e.stats.totalBusts>=2),l("rigged_ledger",e.stats.debtsCleared>=1),l("cold_hand",e.highestUnlockedLevel>=2||e.stats.wins>=1),ee(e),i}function U(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function te(e,t,i=I[0]){const l=i.baseVoids,s=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];l>=2&&(s[13]="void");for(let r=s.length-1;r>0;r--){const u=Math.floor(U(e)*(r+1));[s[r],s[u]]=[s[u],s[r]]}const a={cells:s.map((r,u)=>({idx:u,col:u%$.cols,row:Math.floor(u/$.cols),kind:r,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:l,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0};if(i.startInkedCol!==null){const r=i.startInkedCol;a.inkedCols[r]=!0;const u=a.cells.filter(k=>k.col===r&&k.kind!=="void");if(u.length>0){const k=u[Math.floor(U(e)*u.length)];k.kind="void",k.addedVoid=!0,a.colAddedVoids[r]++}}return a}function ge(e){return e.levelId>1?!0:e.debtIndex>0||e.totalTicketsPlayed>1}function Pe(e,t=1,i=R){const l=O(t),s=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,n={rngState:s||1},a=te(n,[],l);l.id===1&&(a.himUsesLeft=0);const r=Array.from(new Set([...R,...i]));return{version:2,levelId:l.id,seed:s||1,rngState:n.rngState,debtIndex:0,remaining:l.debts[0],ticketsLeft:l.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],unlockedStampPool:r,ironNerveUsedThisDebt:!1,phase:"playing",ticket:a,seen:{intro:!1,ink:!1,him:l.id>1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function be(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function ye(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function Ne(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;const l=O(e.levelId);if(i.revealed=!0,e.ticket.scratches++,i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const f=e.stamps.includes("iron_nerve")&&!e.ironNerveUsedThisDebt;return f?e.ironNerveUsedThisDebt=!0:(e.streak=1,e.remaining+=l.voidTabPenalty),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,ye(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,ironNerveSaved:f,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"}}const s=i.kind;let a=e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?$.inkStampPrize:$.inkPrize:$.basePrize;s==="coffee"&&e.stamps.includes("cold_hand")&&(a*=2);const r=l.streakBonusPerStep??1,u=a*(1+(e.streak-1)*r);e.ticket.pot+=u,e.ticket.symbolCounts[s]++;const k=e.ticket.symbolCounts[s];let g=!1,w=1,h=null,c=null;if(k===2||k===4){g=!0,e.ticket.pairsHit++,w=s==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=w,e.ticket.inkedCols[i.col]=!0,h=i.col;let f=e.ticket.cells.filter(v=>!v.revealed&&v.kind!=="void"&&v.col===i.col);if(f.length===0&&(f=e.ticket.cells.filter(v=>!v.revealed&&v.kind!=="void")),f.length>0){const v=f[Math.floor(U(e)*f.length)];v.kind="void",v.addedVoid=!0,e.ticket.colAddedVoids[v.col]++,c=v.col}}return e.ticket.cells.some(f=>!f.revealed)||Le(e),{busted:!1,ironNerveSaved:!1,paired:g,pairCount:e.ticket.pairsHit,mult:w,prizeAdded:u,inkedCol:h,voidPlacedCol:c,debtCleared:e.remaining<=0,kind:s}}function He(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const s=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=s,{hitVoid:!0,mult:s,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:i.kind}}function Le(e){var a;if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=O(e.levelId),i=e.stamps.includes("rigged_ledger")?$.riggedLedgerBonus:0,l=e.ticket.pot+i;e.ticket.lastCashOut=l,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-l),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min($.maxStreak,e.streak+1),ye(e.ticket);const s=e.remaining<=0;let n=!1;if(s)if(e.debtIndex>=t.debts.length-1)e.phase="won",n=!0;else{const u=((a=e.unlockedStampPool)!=null&&a.length?e.unlockedStampPool:R).filter(h=>!e.stamps.includes(h)),k=Math.floor(U(e)*u.length),g=u.splice(k,1)[0],w=u[Math.floor(U(e)*u.length)];e.stampChoices=[g,w].filter(Boolean),e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:l,debtCleared:s,runWon:n}}function Ve(e){if(e.phase!=="ticket_end")return;const t=O(e.levelId);if(e.remaining<=0){e.debtIndex>=t.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=te(e,e.stamps,t),e.totalTicketsPlayed++,e.phase="playing"}function _e(e,t){if(e.phase!=="stamp_pick"||!e.stampChoices.includes(t))return!1;const i=O(e.levelId);return e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=i.debts[e.debtIndex],e.ticketsLeft=i.ticketsPerDebt,e.streak=1,e.ironNerveUsedThisDebt=!1,e.ticket=te(e,e.stamps,i),e.totalTicketsPlayed++,e.phase="playing",!0}function A(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(z):localStorage.setItem(z,JSON.stringify(e))}catch{}}function Se(){try{const e=localStorage.getItem(z);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==2||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function ne(){try{localStorage.removeItem(z)}catch{}}class De{constructor(){H(this,"ctx",null);H(this,"buffers",new Map);H(this,"ambientStarted",!1);H(this,"ambientGain",null);H(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([l,s])=>{if(!this.buffers.has(l))try{const n=await fetch(s);if(!n.ok)return;const a=await n.arrayBuffer(),r=await t.decodeAudioData(a);this.buffers.set(l,r)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),l=this.buffers.get("rain");if(!i&&!l)return;this.ambientStarted=!0;const s=t.createGain();s.gain.value=this.volume*.18,s.connect(t.destination),this.ambientGain=s;for(const n of[i,l]){if(!n)continue;const a=t.createBufferSource();a.buffer=n,a.loop=!0,a.connect(s),a.start()}}playOne(t,i,l=1){if(this.volume<=.001)return;const s=this.ensureCtx();if(!s)return;const n=this.buffers.get(t);if(!n)return;const a=s.createBufferSource();a.buffer=n,a.playbackRate.value=l;const r=s.createGain();r.gain.value=this.volume*i,a.connect(r),r.connect(s.destination),a.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),l=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",l,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const B=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,F=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function we(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${B}
        ${F}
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
        ${B}
        ${F}
        <!-- Misregistered ochre/olive plate -->
        <path d="M24 25 L80 25 L76 72 L28 72 Z" fill="#39493f" opacity="0.35"/>
        <path d="M22 23.5 L78 23.5 L74 70.5 L26 70.5 Z" fill="#313d36" stroke="#18130f" stroke-width="2.4"/>
        <path d="M76 30 L90 22 L87 38 L75 42 Z" fill="#1f1c18"/>
        <path d="M51.5 32.5 C51.5 32.5 62.5 46 62.5 54 A11 11 0 1 1 40.5 54 C40.5 46 51.5 32.5 51.5 32.5 Z" fill="#9e7226" opacity="0.4"/>
        <path d="M50 31 C50 31 61 45 61 53 A11 11 0 1 1 39 53 C39 45 50 31 50 31 Z" fill="#b88832" stroke="#18130f" stroke-width="2"/>
        <path d="M46 53 A4 4 0 0 0 50 58" fill="none" stroke="#dcc38b" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20" y="68.5" width="60" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"coffee":return`<svg viewBox="0 0 100 80" class="sym-svg sym-coffee" aria-label="Coffee Cup">
        ${B}
        ${F}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${B}
        ${F}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const S=new De;function Re(){var t;try{const i=localStorage.getItem(ve);if(i){const l=JSON.parse(i);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function oe(e){try{localStorage.setItem(ve,JSON.stringify(e))}catch{}}const le=$e(),o={screen:"menu",run:null,meta:le,himArmed:!1,settingsOpen:!1,levelSelectOpen:!1,pendingLevelId:le.selectedLevel,stampUnlockQueue:[],settings:Re(),caption:[],captionTimer:null};S.setVolume(o.settings.volume);function W(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}W();window.addEventListener("resize",W);var me;(me=window.visualViewport)==null||me.addEventListener("resize",W);var he;(he=window.visualViewport)==null||he.addEventListener("scroll",W);let Q=null;function Ue(){if(!o.run||o.screen!=="play")return;const e=o.run;b.querySelectorAll(".foil-canvas").forEach(t=>{const i=Number(t.dataset.foil),l=e.ticket.cells[i];!l||l.revealed||ie(t,e.ticket.inkedCols[l.col],e.seed+i*17)})}window.addEventListener("resize",()=>{Q!==null&&window.clearTimeout(Q),Q=window.setTimeout(Ue,120)});const b=document.getElementById("app");function E(e,t=5200){o.captionTimer!==null&&(window.clearTimeout(o.captionTimer),o.captionTimer=null),o.caption=e,ce(),t>0&&(o.captionTimer=window.setTimeout(()=>{o.caption=[],o.captionTimer=null,ce()},t))}function ce(){const e=document.querySelector(".caption-strip");e&&(o.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=o.caption.map(t=>`<p>${Ce(t)}</p>`).join("")))}function Ce(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _(){S.preload().then(()=>S.startAmbience())}function K(e){_(),S.playClick();const t=Math.max(1,Math.min(o.meta.highestUnlockedLevel,e??o.meta.selectedLevel));o.meta.selectedLevel=t,ee(o.meta),o.pendingLevelId=t,o.levelSelectOpen=!1,o.screen="intro",T()}function qe(){K(o.meta.selectedLevel)}function re(){_(),S.playClick();const e=o.pendingLevelId||o.meta.selectedLevel||1;if(o.run=Pe(void 0,e,o.meta.unlockedStamps),o.himArmed=!1,A(o.run),o.screen="play",T(),e===1)o.run.seen.intro=!0,A(o.run),E(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0);else{const t=O(e);E([t.introLine],5400)}}function Be(){const e=Se();e&&(_(),S.playClick(),o.run=e,o.himArmed=!1,o.screen="play",o.caption=[],T())}let j=null;function q(){j!==null&&(window.clearTimeout(j),j=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function V(e,t,i=1){q();const l=document.querySelector(".ticket-stage");if(!l)return;const s=document.createElement("div");s.textContent=e,s.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),l.prepend(s);const n=()=>{s.isConnected&&q()};s.addEventListener("animationend",a=>{a.target===s&&a.animationName==="stampSlam"&&n()}),s.addEventListener("animationcancel",a=>{a.target===s&&a.animationName==="stampSlam"&&n()}),s.classList.add("show"),j=window.setTimeout(n,o.settings.reducedMotion?650:1e3)}function Te(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function Me(e,t,i=440){if(o.settings.reducedMotion)return;const l=document.querySelector(".collector"),s=document.querySelector(`.cell[data-idx="${t*3+e}"]`);if(l&&(l.classList.remove("reaching"),l.offsetWidth,l.classList.add("reaching"),window.setTimeout(()=>{l.classList.remove("reaching")},i)),s){s.querySelectorAll(".him-slash-fx").forEach(a=>a.remove());const n=document.createElement("div");n.className="him-slash-fx",n.innerHTML=`
      <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path class="slash-path s1" d="M 10 14 Q 58 34 110 66" />
        <path class="slash-path s2" d="M 22 8 Q 66 30 106 52" />
        <path class="slash-path s3" d="M 8 28 Q 50 46 96 72" />
      </svg>
    `,s.appendChild(n),window.setTimeout(()=>n.remove(),Math.max(480,i+140))}}function de(e,t,i=4){if(!o.settings.reducedMotion)for(let l=0;l<i;l++){const s=document.createElement("div");s.className="flake",s.style.left=`${e+(Math.random()-.5)*14}px`,s.style.top=`${t+(Math.random()-.5)*14}px`,s.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),s.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(s),window.setTimeout(()=>s.remove(),440)}}function ie(e,t,i){const l=e.getBoundingClientRect(),s=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),n=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==s||e.height!==n)&&(e.width=s,e.height=n);const a=e.getContext("2d");if(!a)return;a.globalCompositeOperation="source-over";const r=a.createLinearGradient(0,0,s,n);r.addColorStop(0,"#8f897e"),r.addColorStop(.24,"#b8b3a8"),r.addColorStop(.42,"#dfdad0"),r.addColorStop(.54,"#c6c0b4"),r.addColorStop(.76,"#8c867b"),r.addColorStop(1,"#6f6a60"),a.fillStyle=r,a.fillRect(0,0,s,n);const u=a.createLinearGradient(s*.1,0,s*.9,n);u.addColorStop(0,"rgba(255, 252, 242, 0)"),u.addColorStop(.46,"rgba(255, 252, 242, 0.24)"),u.addColorStop(.52,"rgba(255, 252, 242, 0.04)"),u.addColorStop(1,"rgba(255, 252, 242, 0)"),a.fillStyle=u,a.fillRect(0,0,s,n);let k=i*2654435761>>>0;const g=()=>{k=k+1831565813|0;let p=Math.imul(k^k>>>15,1|k);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296};a.save(),a.strokeStyle="rgba(42, 38, 32, 0.12)",a.lineWidth=Math.max(1,s*.007);const w=Math.max(9,Math.round(s*.13));for(let p=-n;p<s+n;p+=w)a.beginPath(),a.moveTo(p,0),a.lineTo(p+n*.72,n),a.stroke(),a.beginPath(),a.moveTo(p+n*.72,0),a.lineTo(p,n),a.stroke();const h=s*.5,c=n*.5,m=Math.max(6,Math.min(s,n)*.22),f=m*.32,v=(p,C,d)=>{a.beginPath();for(let L=0;L<8;L++){const x=L*Math.PI/4,P=L%2===0?m:f,se=h+p+Math.cos(x)*P,ae=c+C+Math.sin(x)*P;L===0?a.moveTo(se,ae):a.lineTo(se,ae)}a.closePath(),a.fillStyle=d,a.fill()};v(1,1,"rgba(255, 250, 238, 0.30)"),v(-.8,-.8,"rgba(38, 33, 26, 0.20)"),a.fillStyle="rgba(38, 33, 26, 0.16)";for(const[p,C]of[[-1,0],[1,0]])a.beginPath(),a.arc(h+p*(m+7),c+C*4,1.5,0,Math.PI*2),a.fill();a.restore();for(let p=0;p<16;p++){const C=g()*s,d=g()*n,L=8+g()*(s*.28);a.strokeStyle=p%2===0?"rgba(255, 252, 240, 0.22)":"rgba(36, 31, 26, 0.16)",a.lineWidth=.9,a.beginPath(),a.moveTo(C,d),a.lineTo(C+L*.85,d+(g()-.5)*6),a.stroke()}for(let p=0;p<42;p++){a.fillStyle=g()>.45?"rgba(30, 24, 18, 0.19)":"rgba(255, 250, 238, 0.18)";const C=1+g()*1.8;a.fillRect(g()*s,g()*n,C,C)}const M=a.createRadialGradient(s*.5,n*.5,Math.min(s,n)*.25,s*.5,n*.5,Math.max(s,n)*.72);if(M.addColorStop(0,"rgba(42, 32, 18, 0)"),M.addColorStop(1,"rgba(34, 24, 12, 0.28)"),a.fillStyle=M,a.fillRect(0,0,s,n),t){const p=a.createLinearGradient(s*.12,0,s*.88,0);p.addColorStop(0,"rgba(14, 11, 18, 0)"),p.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),p.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),p.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),p.addColorStop(1,"rgba(14, 11, 18, 0)"),a.fillStyle=p,a.fillRect(0,0,s,n);for(let C=0;C<9;C++){const d=s*(.18+g()*.64);a.strokeStyle="rgba(10, 8, 14, 0.26)",a.lineWidth=1.4+g()*2.2,a.beginPath(),a.moveTo(d,0),a.lineTo(d+(g()-.5)*6,n),a.stroke()}}const y=Math.max(1.5,Math.min(s,n)*.032);a.strokeStyle="rgba(255, 252, 242, 0.58)",a.lineWidth=y,a.beginPath(),a.moveTo(y*.5,n-y*.5),a.lineTo(y*.5,y*.5),a.lineTo(s-y*.5,y*.5),a.stroke(),a.strokeStyle="rgba(18, 14, 10, 0.62)",a.lineWidth=y,a.beginPath(),a.moveTo(s-y*.5,y*.5),a.lineTo(s-y*.5,n-y*.5),a.lineTo(y*.5,n-y*.5),a.stroke()}function D(e,t,i,l,s){const n=e.getContext("2d");if(!n)return 0;const a=e.getBoundingClientRect(),r=e.width/Math.max(1,a.width),u=e.height/Math.max(1,a.height);n.save(),n.globalCompositeOperation="source-atop",n.strokeStyle="rgba(232, 228, 218, 0.65)",n.lineCap="round",n.lineWidth=22*r,n.beginPath(),n.moveTo(t*r,i*u),n.lineTo(l*r,s*u),n.stroke(),n.restore(),n.save(),n.globalCompositeOperation="destination-out",n.lineCap="round",n.lineJoin="round";const k=Math.max(3,Math.ceil(Math.hypot(l-t,s-i)/5));for(let f=0;f<=k;f++){const v=f/k,M=(t+(l-t)*v)*r,y=(i+(s-i)*v)*u,p=Math.sin(f*4.7+t)*2.4*r,C=Math.cos(f*3.3+i)*2.2*u,d=(7.2+f%3*1.4)*r;n.beginPath(),n.ellipse(M+p,y+C,d*1.15,d*.78,f%2?.25:-.22,0,Math.PI*2),n.fill()}n.restore(),n.save(),n.globalCompositeOperation="source-atop",n.fillStyle="rgba(240, 236, 224, 0.75)",n.fillRect((l-9)*r,(s+9)*u,3*r,1.8*u),n.fillRect((t+6)*r,(i+10)*u,2.5*r,1.6*u),n.fillStyle="rgba(38, 34, 28, 0.55)",n.fillRect((l-7)*r,(s+11)*u,3*r,1.2*u),n.restore();const g=n.getImageData(0,0,e.width,e.height).data;let w=0,h=0;const c=Math.max(1,Math.floor(e.width/8)),m=Math.max(1,Math.floor(e.height/6));for(let f=Math.floor(m/2);f<e.height;f+=m)for(let v=Math.floor(c/2);v<e.width;v+=c)h++,g[(f*e.width+v)*4+3]<30&&w++;return h>0?w/h:0}function ue(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=Ne(t,e);if(i){if(A(t),S.playScratch(),i.busted){o.himArmed=!1,S.playVoid();const l=ke(o.meta,{busted:!0});l.length>0&&(o.stampUnlockQueue.push(...l),t.unlockedStampPool=[...o.meta.unlockedStamps],A(t)),l.length>0||t.phase==="lost"?T():N({burnedStart:!0,debtPenaltyFlash:!i.ironNerveSaved}),i.ironNerveSaved?(V("IRON NERVE!","gold",2),E(["IRON NERVE! Pot lost, but your tab and streak were spared."],4600)):(V("VOID!","red",2),E(["VOID! Pot lost and your tab grew. Streak reset."],4600));return}if(i.paired){S.playDouble(i.pairCount),Te("angered"),i.inkedCol!==null&&Me(i.inkedCol,2,340);const l=i.mult===3?"TRIPLE!":"DOUBLE!";N({potBump:!0,pairedIdx:e}),V(l,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,A(t),E(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else N({potBump:!0}),t.ticket.scratches===1&&o.caption.length===2&&E(o.caption,2200)}}function Fe(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;o.himArmed=!1,Me(i.col,i.row,320);const l=He(t,e);l&&(A(t),l.hitVoid?(S.playHimFlinch(),Te("flinch"),N({potBump:!0}),V(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),E(["He hit his own VOID. Your pot multiplied."],3800)):(S.playHimTake(),N({}),V("HE TOOK HALF","red",1),E(["Prize under the foil. He took half your pot."],3800)))}function Ke(){const e=o.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;o.himArmed=!1;const t=Le(e);if(!t)return;let i=[];(t.debtCleared||t.runWon)&&(i=ke(o.meta,{debtCleared:t.debtCleared,wonLevelId:t.runWon?e.levelId:void 0}),i.length>0&&(o.stampUnlockQueue.push(...i),e.unlockedStampPool=[...o.meta.unlockedStamps])),A(e),S.playCashOut(),i.length>0||e.phase==="won"||e.phase==="lost"?T():N({burnedStart:!0}),V(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,A(e),E(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200))}function je(){const e=o.run;if(!e||e.phase!=="ticket_end")return;q(),S.playClick(),Ve(e),o.himArmed=!1;const t=e.phase==="playing"&&ge(e)&&!e.seen.him;t&&(e.seen.him=!0),A(e),T(),t?E(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):E([],0)}function Ge(e){const t=o.run;t&&(S.playDouble(2),q(),_e(t,e),o.himArmed=!1,E([],0),A(t),T())}function G(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function N(e){const t=o.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){T();return}const i=G(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),i&&l.classList.add(i));const s=document.querySelector(".booth");s&&(s.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&s.classList.add("pot-"+i));const n=document.querySelector("[data-pot]");n&&(n.textContent=`$${t.ticket.pot}`,e.potBump&&(n.classList.remove("pot-bump"),n.offsetWidth,n.classList.add("pot-bump"),window.setTimeout(()=>n.classList.remove("pot-bump"),220)));const a=document.querySelector("[data-left]");a&&(a.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(a.classList.remove("debt-penalty"),a.offsetWidth,a.classList.add("debt-penalty"),window.setTimeout(()=>a.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((c,m)=>c.classList.toggle("lit",m<t.streak));const u=document.querySelector(".ticket-stack");u&&(u.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const k=document.querySelector(".ticket-header");k&&(k.innerHTML=Ee(t));for(let c=0;c<3;c++){const m=document.querySelector(`.col-ink-wash.col-${c}`);m&&m.classList.toggle("active",t.ticket.inkedCols[c])}const g=document.querySelector(".ticket-paper");g&&g.classList.toggle("armed-mode",o.himArmed);for(const c of t.ticket.cells){const m=document.querySelector(`.cell[data-idx="${c.idx}"]`);if(!m)continue;const f=m.classList.contains("inked-cell"),v=t.ticket.inkedCols[c.col];m.classList.toggle("inked-cell",v),m.classList.toggle("revealed",c.revealed),m.classList.toggle("by-him",c.byHim),m.classList.toggle("burned",c.burnedReveal),m.classList.toggle("void-hit",c.revealed&&!c.burnedReveal&&c.kind==="void");const M=c.revealed&&!c.byHim&&!c.burnedReveal&&be(t.ticket,c.kind);m.classList.toggle("unmatched",M),e.pairedIdx===c.idx&&(m.classList.add("paired-flash"),window.setTimeout(()=>m.classList.remove("paired-flash"),400));const y=m.querySelector(".sym-wrap");y&&y.dataset.kind!==c.kind&&(y.dataset.kind=c.kind,y.innerHTML=we(c.kind));const p=m.querySelector(".foil-canvas");p&&(c.revealed?c.burnedReveal&&e.burnedStart?(p.classList.add("burning"),window.setTimeout(()=>p.remove(),540)):p.classList.contains("burning")||p.remove():v&&!f&&ie(p,!0,t.seed+c.idx*17))}const w=document.querySelector("[data-him-toggle]");if(w){const c=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;w.disabled=!c,w.classList.toggle("armed",o.himArmed&&c);const m=w.querySelector(".him-uses-pips");if(m){const f=t.stamps.includes("him_twice")?2:1;m.innerHTML=Array.from({length:f},(v,M)=>`<span class="him-pip ${M<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const h=document.querySelector("[data-cash-btn]");h&&(t.phase==="ticket_end"?(h.disabled=!1,h.classList.add("next-mode"),h.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(h.disabled=t.ticket.pot<=0,h.classList.remove("next-mode"),h.textContent="CASH OUT"))}function Ee(e){const t=[0,1,2].map(l=>{const s=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:s},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function ze(e,t){let i=!1,l=0,s=0,n=0,a=0,r=0,u=0,k=!1;const g=h=>{const c=e.getBoundingClientRect();return{x:h.clientX-c.left,y:h.clientY-c.top}};e.addEventListener("pointerdown",h=>{var f,v;const c=o.run;if(!c||c.phase!=="playing"||c.ticket.ended||(f=c.ticket.cells[t])!=null&&f.revealed)return;if(h.preventDefault(),_(),o.himArmed){Fe(t);return}i=!0,k=!1,u=performance.now(),r=0;const m=g(h);l=n=m.x,s=a=m.y,(v=e.setPointerCapture)==null||v.call(e,h.pointerId),D(e,m.x,m.y,m.x+.5,m.y+.5),de(h.clientX,h.clientY,2)}),e.addEventListener("pointermove",h=>{if(!i||k)return;h.preventDefault();const c=g(h),m=c.x-n,f=c.y-a,v=Math.hypot(m,f);if(v<1.5)return;r+=v;const M=D(e,n,a,c.x,c.y);n=c.x,a=c.y,v>5&&de(h.clientX,h.clientY,1),(r>=26||M>=.28)&&(k=!0,i=!1,ue(t))});const w=h=>{if(!i||k)return;i=!1;const c=performance.now()-u;Math.hypot(n-l,a-s)<12&&c<260&&(k=!0,ue(t))};e.addEventListener("pointerup",w),e.addEventListener("pointercancel",()=>{i=!1})}function pe(){return o.settingsOpen?`
    <div class="modal-backdrop" data-settings-backdrop>
      <div class="modal-card">
        <h2 class="modal-title">SETTINGS</h2>
        <div class="setting-row">
          <div class="setting-row-inline">
            <span class="setting-label">SOUND VOLUME</span>
          </div>
          <input class="setting-slider" type="range" min="0" max="100" value="${Math.round(o.settings.volume*100)}" aria-label="Sound volume" data-vol-slider />
        </div>
        <div class="setting-row-inline">
          <span class="setting-label">REDUCED MOTION</span>
          <button class="toggle-pill ${o.settings.reducedMotion?"on":""}" data-motion-toggle>
            ${o.settings.reducedMotion?"ON":"OFF"}
          </button>
        </div>
        ${o.screen==="play"?'<button class="menu-btn" data-back-menu>MAIN MENU</button>':""}
        <button class="menu-btn primary" data-close-settings>CLOSE</button>
      </div>
    </div>
  `:""}function We(e){return e.phase!=="stamp_pick"?"":`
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
  `}const xe=["I","II","III","IV","V","VI"];function Ye(){return o.levelSelectOpen?`
    <div class="modal-backdrop" data-level-select-modal>
      <div class="modal-card level-select-card">
        <div class="modal-eyebrow">THE LEDGER</div>
        <h2 class="modal-title">SELECT LEVEL</h2>
        <div class="level-list">${I.map(t=>{const i=t.id<=o.meta.highestUnlockedLevel,l=t.id===o.meta.selectedLevel;return`
      <button
        class="level-row ${i?"unlocked":"locked"} ${l?"selected":""}"
        data-select-level="${t.id}"
        ${i?"":"disabled"}
      >
        <div class="level-row-top">
          <span class="level-roman">LEVEL ${xe[t.id-1]??t.id}</span>
          <span class="level-badge">${i?t.twistTag:"LOCKED"}</span>
        </div>
        <div class="level-row-name">${t.name}</div>
      </button>
    `}).join("")}</div>
        <div class="level-modal-actions">
          <button class="menu-btn primary" data-play-selected-level>PLAY LEVEL</button>
          <button class="menu-btn" data-close-levels>BACK</button>
        </div>
      </div>
    </div>
  `:""}function Z(){if(o.stampUnlockQueue.length===0)return"";const e=o.stampUnlockQueue[0],t=J[e];return`
    <div class="modal-backdrop stamp-unlock-backdrop" data-stamp-unlock-modal>
      <div class="modal-card stamp-unlock-card">
        <div class="modal-eyebrow">NEW STAMP UNLOCKED</div>
        <div class="stamp-wax-emblem" aria-hidden="true"><span>★</span></div>
        <h2 class="modal-title stamp-unlock-name">${t.name}</h2>
        <p class="stamp-unlock-desc">${t.desc}</p>
        <p class="stamp-unlock-note">Added to your ledger stamp pool for future runs.</p>
        <button class="menu-btn primary" data-dismiss-stamp-unlock>KEEP STAMP</button>
      </div>
    </div>
  `}function Qe(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won",i=t&&e.levelId<I.length,l=i?O(e.levelId+1):null;return`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">${t?"TAB PAID":"TAB UNPAID"}</h2>
        <p class="modal-sub">
          ${t?l?`He slides the ledger shut. ${l.name} is now unlocked.`:"He slides the ledger shut and steps back from the glass.":"The booth light hums on. Your name stays on his ledger."}
        </p>
        ${i?`<button class="menu-btn primary" data-next-level="${e.levelId+1}">NEXT LEVEL</button>`:""}
        <button class="menu-btn ${i?"":"primary"}" data-new-run>NEW RUN</button>
        <button class="menu-btn" data-back-menu>MENU</button>
      </div>
    </div>
  `}function T(){var g,w,h,c,m,f,v,M,y,p,C;q();const e=o.settings.reducedMotion?"reduced-motion":"";if(o.screen==="menu"){const d=Se()!==null;b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-menu">
          <div class="menu-bg-booth">
            <div class="menu-bg-collector">
              <img class="menu-collector-art" src="./art/collector-rest.jpg" alt="" />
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
            ${o.meta.highestUnlockedLevel>=2?`<button class="menu-btn level-btn" data-open-levels>LEVELS · ${O(o.meta.selectedLevel).name}</button>`:""}
            <button class="menu-btn" data-continue ${d?"":"disabled"}>CONTINUE</button>
            <button class="menu-btn" data-open-settings>SETTINGS</button>
          </div>
        </div>
        ${Ye()}
        ${pe()}
        ${Z()}
      </div>
    `,X(),(g=b.querySelector("[data-start]"))==null||g.addEventListener("click",qe),(w=b.querySelector("[data-continue]"))==null||w.addEventListener("click",Be),(h=b.querySelector("[data-open-levels]"))==null||h.addEventListener("click",()=>{S.playClick(),o.levelSelectOpen=!0,T()}),(c=b.querySelector("[data-close-levels]"))==null||c.addEventListener("click",()=>{S.playClick(),o.levelSelectOpen=!1,T()}),b.querySelectorAll("[data-select-level]").forEach(L=>{L.addEventListener("click",()=>{const x=Number(L.dataset.selectLevel);x>=1&&x<=o.meta.highestUnlockedLevel&&(S.playClick(),o.meta.selectedLevel=x,ee(o.meta),T())})}),(m=b.querySelector("[data-play-selected-level]"))==null||m.addEventListener("click",()=>{K(o.meta.selectedLevel)});return}if(o.screen==="intro"){const d=O(o.pendingLevelId||o.meta.selectedLevel||1);b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-intro">
          <div class="intro-bg-booth">
            <img class="menu-collector-art" src="./art/collector-rest.jpg" alt="" />
          </div>
          <div class="intro-card" data-level-intro-card>
            <div class="intro-eyebrow">LEVEL ${xe[d.id-1]??d.id}</div>
            <h1 class="intro-title">${d.name}</h1>
            <div class="intro-twist-pill">${d.twistTag}</div>
            <p class="intro-line">${d.introLine}</p>
            <div class="intro-actions">
              <button class="menu-btn primary" data-deal-level>DEAL TICKETS</button>
              <button class="menu-btn" data-back-menu>BACK</button>
            </div>
          </div>
        </div>
        ${Z()}
      </div>
    `,X(),(f=b.querySelector("[data-deal-level]"))==null||f.addEventListener("click",re);return}if(o.screen==="plot"){b.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(v=b.querySelector("[data-plot-advance]"))==null||v.addEventListener("click",re);return}const t=o.run,i=ge(t),l=t.stamps.includes("him_twice")?2:1,s=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,n=t.phase==="ticket_end",a=Array.from({length:$.maxStreak},(d,L)=>`<span class="notch ${L<t.streak?"lit":""}"></span>`).join(""),r=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),u=t.stamps.map(d=>`<span class="stamp-seal" title="${J[d].name}"></span>`).join(""),k=t.ticket.cells.map(d=>{const L=t.ticket.inkedCols[d.col],x=d.revealed&&!d.byHim&&!d.burnedReveal&&be(t.ticket,d.kind);return`
        <div class="${["cell",L?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",x?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${we(d.kind)}
          </div>
          ${d.revealed?"":`<canvas class="foil-canvas" data-foil="${d.idx}"></canvas>`}
        </div>
      `}).join("");b.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${G(t.ticket.pot)?"pot-"+G(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="collector ${G(t.ticket.pot)}">
              <img class="collector-art collector-rest" src="./art/collector-rest.jpg" alt="" />
              <img class="collector-art collector-reach" src="./art/collector-reach.jpg" alt="" />
            </div>
            <div class="booth-glass"></div>
          </div>
          <button class="booth-menu-btn" data-open-settings>MENU</button>
          <div class="booth-sill"></div>
        </div>

        <div class="countertop">
          <div class="counter-hud">
            <div class="register-strip">
              <div class="register-window">
                <span class="readout-label">POT</span>
                <span class="readout-val" data-pot>$${t.ticket.pot}</span>
              </div>
              <div class="streak-notches" aria-label="Streak">${a}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${r}</div>
              <div class="stamp-seals">${u}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
            <div class="ticket-paper ${o.himArmed?"armed-mode":""}">
              <div class="ticket-header">${Ee(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${k}
              </div>
            </div>
          </div>

          <div class="caption-strip ${o.caption.length?"":"hidden"}">
            ${o.caption.map(d=>`<p>${Ce(d)}</p>`).join("")}
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${o.himArmed&&s?"armed":""}" data-him-toggle ${s?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(d,L)=>`<span class="him-pip ${L<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
                </div>
              </div>
            </button>`:""}
            <button
              class="cash-btn ${n?"next-mode":""}"
              data-cash-btn
              ${!n&&t.ticket.pot<=0?"disabled":""}
            >
              ${n?t.remaining<=0?"PICK STAMP":"NEXT TICKET":"CASH OUT"}
            </button>
          </div>
        </div>
      </div>
      ${We(t)}
      ${Qe(t)}
      ${pe()}
      ${Z()}
    </div>
  `,X(),requestAnimationFrame(()=>{b.querySelectorAll(".foil-canvas").forEach(L=>{const x=Number(L.dataset.foil),P=t.ticket.cells[x];!P||P.revealed||(ie(L,t.ticket.inkedCols[P.col],t.seed+x*17),ze(L,x))})}),(M=b.querySelector("[data-him-toggle]"))==null||M.addEventListener("click",()=>{!o.run||o.run.phase!=="playing"||o.run.ticket.himUsesLeft<=0||(_(),S.playClick(),o.himArmed=!o.himArmed,o.himArmed&&!o.run.seen.him?(o.run.seen.him=!0,A(o.run),E(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):o.himArmed&&E(["Tap a covered square for him to scratch."],3200),N({}))}),(y=b.querySelector("[data-cash-btn]"))==null||y.addEventListener("click",()=>{o.run&&(_(),o.run.phase==="ticket_end"?je():Ke())}),b.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const L=d.dataset.pickStamp;Ge(L)})}),(p=b.querySelector("[data-new-run]"))==null||p.addEventListener("click",()=>{var d;ne(),K(((d=o.run)==null?void 0:d.levelId)??o.meta.selectedLevel)}),(C=b.querySelector("[data-next-level]"))==null||C.addEventListener("click",d=>{const L=Number(d.currentTarget.dataset.nextLevel)||1;ne(),K(L)})}function X(){var t,i,l,s,n;(t=b.querySelector("[data-dismiss-stamp-unlock]"))==null||t.addEventListener("click",()=>{S.playClick(),o.stampUnlockQueue.shift(),T()}),(i=b.querySelector("[data-open-settings]"))==null||i.addEventListener("click",()=>{S.playClick(),o.settingsOpen=!0,T()}),(l=b.querySelector("[data-close-settings]"))==null||l.addEventListener("click",()=>{S.playClick(),o.settingsOpen=!1,T()}),(s=b.querySelector("[data-back-menu]"))==null||s.addEventListener("click",()=>{S.playClick(),o.settingsOpen=!1,o.screen="menu",T()});const e=b.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const a=Number(e.value)/100;o.settings.volume=a,S.setVolume(a),oe(o.settings)}),(n=b.querySelector("[data-motion-toggle]"))==null||n.addEventListener("click",()=>{o.settings.reducedMotion=!o.settings.reducedMotion,oe(o.settings),T()})}window.__vt={getState:()=>({screen:o.screen,run:o.run,himArmed:o.himArmed,meta:o.meta,stampUnlockQueue:o.stampUnlockQueue}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return D(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),D(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),D(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};T();
