var Ne=Object.defineProperty;var Ve=(e,t,s)=>t in e?Ne(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var O=(e,t,s)=>Ve(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))l(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(n){if(n.ep)return;n.ep=!0;const a=s(n);fetch(n.href,a)}})();const oe={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot.",starter:!0,unlockHint:"Available from the start."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus.",starter:!0,unlockHint:"Available from the start."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot.",starter:!0,unlockHint:"Available from the start."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket.",starter:!0,unlockHint:"Available from the start."},iron_nerve:{id:"iron_nerve",name:"IRON NERVE",desc:"Your first VOID on each debt doesn't touch your tab or streak.",starter:!1,unlockHint:"Bust on a VOID twice across runs."},rigged_ledger:{id:"rigged_ledger",name:"RIGGED LEDGER",desc:"Every cash-out shaves an extra bonus off your tab.",starter:!1,unlockHint:"Clear the first debt in any run."},cold_hand:{id:"cold_hand",name:"COLD HAND",desc:"Coffee squares pay double base value.",starter:!1,unlockHint:"Pay off The First Tab in full."}},F=["coffee_triple","ink_50","him_triple","him_twice"],He=["coffee_triple","ink_50","him_triple","him_twice","iron_nerve","rigged_ledger","cold_hand"],P=[{id:1,name:"THE FIRST TAB",twistTag:"STANDARD BOOTH",introLine:"Three debts on the ledger. Cash out before you hit his VOID.",debts:[360,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:null},{id:2,name:"HEAVY INTEREST",twistTag:"STEEP VOID PENALTY",introLine:"Every VOID you hit piles heavy interest onto your tab.",debts:[360,960,1800],ticketsPerDebt:4,voidTabPenalty:160,baseVoids:1,startInkedCol:null},{id:3,name:"SHORT STACK",twistTag:"FEWER TICKETS",introLine:"He deals a shorter stack—fewer tickets to clear each debt.",debts:[280,780,1450],ticketsPerDebt:3,voidTabPenalty:70,baseVoids:1,startInkedCol:null},{id:4,name:"WET INK",twistTag:"CENTER INKED",introLine:"The center column starts soaked in ink—higher pay, extra VOID inside.",debts:[340,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:1},{id:5,name:"TWO IN THE DARK",twistTag:"DOUBLE BASE VOIDS",introLine:"Two base VOIDs hide under the foil on every ticket.",debts:[160,450,950],ticketsPerDebt:4,voidTabPenalty:120,baseVoids:2,startInkedCol:null,streakBonusPerStep:2,streakNote:"Cash-out streaks pay double here."}];function V(e){return P.find(t=>t.id===e)??P[0]}const D={debts:P[0].debts,ticketsPerDebt:P[0].ticketsPerDebt,basePrize:10,inkPrize:30,inkStampPrize:50,riggedLedgerBonus:25,voidTabPenalty:P[0].voidTabPenalty,maxStreak:5,cols:3},X="void_ticket_core2_save_v2",ge="void_ticket_core2_meta_v2",be="void_ticket_core2_settings_v1";function J(){return{version:2,highestUnlockedLevel:1,selectedLevel:1,unlockedStamps:[...F],stats:{totalBusts:0,debtsCleared:0,wins:0}}}function De(){var e,t,s;try{const l=localStorage.getItem(ge);if(!l)return J();const n=JSON.parse(l);if(!n||n.version!==2)return J();const a=Math.max(1,Math.min(P.length,Number(n.highestUnlockedLevel)||1)),i=Math.max(1,Math.min(a,Number(n.selectedLevel)||1)),r=Array.isArray(n.unlockedStamps)?n.unlockedStamps.filter(f=>He.includes(f)):[],d=Array.from(new Set([...F,...r]));return{version:2,highestUnlockedLevel:a,selectedLevel:i,unlockedStamps:d,stats:{totalBusts:Math.max(0,Number((e=n.stats)==null?void 0:e.totalBusts)||0),debtsCleared:Math.max(0,Number((t=n.stats)==null?void 0:t.debtsCleared)||0),wins:Math.max(0,Number((s=n.stats)==null?void 0:s.wins)||0)}}}catch{return J()}}function le(e){try{localStorage.setItem(ge,JSON.stringify(e))}catch{}}function ye(e,t){const s=[];t.busted&&e.stats.totalBusts++,t.debtCleared&&e.stats.debtsCleared++,t.wonLevelId&&(e.stats.wins++,t.wonLevelId>=e.highestUnlockedLevel&&e.highestUnlockedLevel<P.length&&(e.highestUnlockedLevel=Math.min(P.length,t.wonLevelId+1)));const l=(n,a)=>{a&&!e.unlockedStamps.includes(n)&&(e.unlockedStamps.push(n),s.push(n))};return l("iron_nerve",e.stats.totalBusts>=2),l("rigged_ledger",e.stats.debtsCleared>=1),l("cold_hand",e.highestUnlockedLevel>=2||e.stats.wins>=1),le(e),s}function G(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}function re(e,t,s=P[0]){const l=s.baseVoids,n=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];l>=2&&(n[13]="void");for(let r=n.length-1;r>0;r--){const d=Math.floor(G(e)*(r+1));[n[r],n[d]]=[n[d],n[r]]}const i={cells:n.map((r,d)=>({idx:d,col:d%D.cols,row:Math.floor(d/D.cols),kind:r,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:l,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0};if(s.startInkedCol!==null){const r=s.startInkedCol;i.inkedCols[r]=!0;const d=i.cells.filter(f=>f.col===r&&f.kind!=="void");if(d.length>0){const f=d[Math.floor(G(e)*d.length)];f.kind="void",f.addedVoid=!0,i.colAddedVoids[r]++}}return i}function Se(e){return e.levelId>1?!0:e.debtIndex>0||e.totalTicketsPlayed>1}function Re(e,t=1,s=F){const l=V(t),n=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,a={rngState:n||1},i=re(a,[],l);l.id===1&&(i.himUsesLeft=0);const r=Array.from(new Set([...F,...s]));return{version:2,levelId:l.id,seed:n||1,rngState:a.rngState,debtIndex:0,remaining:l.debts[0],ticketsLeft:l.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],unlockedStampPool:r,ironNerveUsedThisDebt:!1,phase:"playing",ticket:i,seen:{intro:!1,ink:!1,him:l.id>1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function Le(e,t){if(t==="void")return!1;const s=e.symbolCounts[t];return s===1||s===3}function we(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function _e(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const s=e.ticket.cells[t];if(!s||s.revealed)return null;const l=V(e.levelId);if(s.revealed=!0,e.ticket.scratches++,s.kind==="void"){s.addedVoid?e.ticket.colAddedVoids[s.col]=Math.max(0,e.ticket.colAddedVoids[s.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const k=e.stamps.includes("iron_nerve")&&!e.ironNerveUsedThisDebt;return k?e.ironNerveUsedThisDebt=!0:(e.streak=1,e.remaining+=l.voidTabPenalty),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,we(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,ironNerveSaved:k,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"}}const n=s.kind;let i=e.ticket.inkedCols[s.col]?e.stamps.includes("ink_50")?D.inkStampPrize:D.inkPrize:D.basePrize;n==="coffee"&&e.stamps.includes("cold_hand")&&(i*=2);const r=l.streakBonusPerStep??1,d=i*(1+(e.streak-1)*r);e.ticket.pot+=d,e.ticket.symbolCounts[n]++;const f=e.ticket.symbolCounts[n];let v=!1,L=1,g=null,c=null;if(f===2||f===4){v=!0,e.ticket.pairsHit++,L=n==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=L,e.ticket.inkedCols[s.col]=!0,g=s.col;let k=e.ticket.cells.filter(y=>!y.revealed&&y.kind!=="void"&&y.col===s.col);if(k.length===0&&(k=e.ticket.cells.filter(y=>!y.revealed&&y.kind!=="void")),k.length>0){const y=k[Math.floor(G(e)*k.length)];y.kind="void",y.addedVoid=!0,e.ticket.colAddedVoids[y.col]++,c=y.col}}return e.ticket.cells.some(k=>!k.revealed)||Te(e),{busted:!1,ironNerveSaved:!1,paired:v,pairCount:e.ticket.pairsHit,mult:L,prizeAdded:d,inkedCol:g,voidPlacedCol:c,debtCleared:e.remaining<=0,kind:n}}function qe(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const s=e.ticket.cells[t];if(!s||s.revealed)return null;s.revealed=!0,s.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(s.kind==="void"){s.addedVoid?e.ticket.colAddedVoids[s.col]=Math.max(0,e.ticket.colAddedVoids[s.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const n=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=n,{hitVoid:!0,mult:n,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:s.kind}}function Te(e){var i;if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=V(e.levelId),s=e.stamps.includes("rigged_ledger")?D.riggedLedgerBonus:0,l=e.ticket.pot+s;e.ticket.lastCashOut=l,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-l),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(D.maxStreak,e.streak+1),we(e.ticket);const n=e.remaining<=0;let a=!1;if(n)if(e.debtIndex>=t.debts.length-1)e.phase="won",a=!0;else{const d=((i=e.unlockedStampPool)!=null&&i.length?e.unlockedStampPool:F).filter(g=>!e.stamps.includes(g)),f=Math.floor(G(e)*d.length),v=d.splice(f,1)[0],L=d[Math.floor(G(e)*d.length)];e.stampChoices=[v,L].filter(Boolean),e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:l,debtCleared:n,runWon:a}}function Be(e){if(e.phase!=="ticket_end")return;const t=V(e.levelId);if(e.remaining<=0){e.debtIndex>=t.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=re(e,e.stamps,t),e.totalTicketsPlayed++,e.phase="playing"}function Ue(e,t){if(e.phase!=="stamp_pick"||!e.stampChoices.includes(t))return!1;const s=V(e.levelId);return e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=s.debts[e.debtIndex],e.ticketsLeft=s.ticketsPerDebt,e.streak=1,e.ironNerveUsedThisDebt=!1,e.ticket=re(e,e.stamps,s),e.totalTicketsPlayed++,e.phase="playing",!0}function N(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(X):localStorage.setItem(X,JSON.stringify(e))}catch{}}function Me(){try{const e=localStorage.getItem(X);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==2||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function de(){try{localStorage.removeItem(X)}catch{}}class Fe{constructor(){O(this,"ctx",null);O(this,"buffers",new Map);O(this,"ambientStarted",!1);O(this,"ambientGain",null);O(this,"volume",.7);O(this,"scrapeSrc",null);O(this,"scrapeNoiseBuf",null);O(this,"scrapeGain",null);O(this,"scrapeHiFilter",null);O(this,"scrapeLoFilter",null);O(this,"scrapeStopTimer",null)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08),this.volume<=.001&&this.stopScrape()}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureScrapeNodes(){const t=this.ensureCtx();if(!t)return!1;if(this.scrapeSrc&&this.scrapeGain&&this.scrapeHiFilter&&this.scrapeLoFilter)return!0;try{if(!this.scrapeNoiseBuf){const d=Math.floor(t.sampleRate*1.5),f=t.createBuffer(1,d,t.sampleRate),v=f.getChannelData(0);let L=0;for(let g=0;g<d;g++){const c=Math.random()*2-1,u=.72+.28*Math.sin(g*.19)*Math.cos(g*.043),k=(c-L*.35)*u;L=c,v[g]=Math.max(-1,Math.min(1,k))}this.scrapeNoiseBuf=f}const s=t.createBufferSource();s.buffer=this.scrapeNoiseBuf,s.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=2600,l.Q.value=2.6;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=920,n.Q.value=1.8;const a=t.createGain();a.gain.value=.65;const i=t.createGain();i.gain.value=.45;const r=t.createGain();return r.gain.value=0,s.connect(l),s.connect(n),l.connect(a),n.connect(i),a.connect(r),i.connect(r),r.connect(t.destination),s.start(),this.scrapeSrc=s,this.scrapeGain=r,this.scrapeHiFilter=l,this.scrapeLoFilter=n,!0}catch{return!1}}updateScrape(t){if(this.volume<=.001||t<18){this.stopScrape();return}if(!this.ensureScrapeNodes()||!this.ctx||!this.scrapeGain||!this.scrapeHiFilter||!this.scrapeLoFilter)return;const s=this.ctx.currentTime,l=Math.max(0,Math.min(1,(t-20)/720)),n=this.volume*(.09+l*.28),a=1950+l*2550,i=680+l*620;this.scrapeGain.gain.setTargetAtTime(n,s,.018),this.scrapeHiFilter.frequency.setTargetAtTime(a,s,.025),this.scrapeLoFilter.frequency.setTargetAtTime(i,s,.025),this.scrapeStopTimer!==null&&window.clearTimeout(this.scrapeStopTimer),this.scrapeStopTimer=window.setTimeout(()=>{this.scrapeStopTimer=null,this.stopScrape()},75)}stopScrape(){this.scrapeStopTimer!==null&&(window.clearTimeout(this.scrapeStopTimer),this.scrapeStopTimer=null),this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(0,this.ctx.currentTime,.016)}playDreadBeat(t=280){if(this.stopScrape(),this.volume<=.001)return;const s=this.ensureCtx();if(!s)return;const l=s.currentTime;if(this.ambientGain){const a=this.volume*.18;this.ambientGain.gain.cancelScheduledValues(l),this.ambientGain.gain.setTargetAtTime(a*.22,l,.025),this.ambientGain.gain.setTargetAtTime(a,l+t/1e3,.09)}const n=(a,i,r,d)=>{try{const f=s.createOscillator(),v=s.createGain();f.type="sine",f.frequency.setValueAtTime(i,l+a),f.frequency.exponentialRampToValueAtTime(r,l+a+.12),v.gain.setValueAtTime(1e-4,l+a),v.gain.linearRampToValueAtTime(this.volume*d,l+a+.018),v.gain.exponentialRampToValueAtTime(1e-4,l+a+.14),f.connect(v),v.connect(s.destination),f.start(l+a),f.stop(l+a+.15)}catch{}};n(0,64,38,.34),n(.11,56,34,.22)}async preload(){const t=this.ensureCtx();if(!t)return;const s=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(s.map(async([l,n])=>{if(!this.buffers.has(l))try{const a=await fetch(n);if(!a.ok)return;const i=await a.arrayBuffer(),r=await t.decodeAudioData(i);this.buffers.set(l,r)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const s=this.buffers.get("hum"),l=this.buffers.get("rain");if(!s&&!l)return;this.ambientStarted=!0;const n=t.createGain();n.gain.value=this.volume*.18,n.connect(t.destination),this.ambientGain=n;for(const a of[s,l]){if(!a)continue;const i=t.createBufferSource();i.buffer=a,i.loop=!0,i.connect(n),i.start()}}playOne(t,s,l=1){if(this.volume<=.001)return;const n=this.ensureCtx();if(!n)return;const a=this.buffers.get(t);if(!a)return;const i=n.createBufferSource();i.buffer=a,i.playbackRate.value=l;const r=n.createGain();r.gain.value=this.volume*s,i.connect(r),r.connect(n.destination),i.start()}playScratch(){this.stopScrape(),this.playOne("scratch",.52,.96+Math.random()*.12)}playDouble(t){const s=Math.max(1,Math.min(3,t)),l=Math.min(1.68,1+(s-1)*.18),n=Math.min(1,.66+(s-1)*.16);if(this.playOne("stamp",n,l),s>=2&&this.volume>.001){const a=this.ensureCtx();if(a){const i=a.currentTime;try{const r=a.createOscillator(),d=a.createGain();r.type="triangle",r.frequency.setValueAtTime(s>=3?110:88,i),r.frequency.exponentialRampToValueAtTime(34,i+.22),d.gain.setValueAtTime(this.volume*(s>=3?.42:.28),i),d.gain.exponentialRampToValueAtTime(1e-4,i+.24),r.connect(d),d.connect(a.destination),r.start(i),r.stop(i+.25)}catch{}}}}playVoid(){this.stopScrape(),this.playOne("thunder",.78,.88),this.playOne("stamp",.88,.62)}playHimFlinch(){this.playOne("stamp",.84,1.38),this.playOne("tray",.52,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.stopScrape(),this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const z=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,Y=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function xe(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${z}
        ${Y}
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
        ${z}
        ${Y}
        <!-- Misregistered ochre/olive plate -->
        <path d="M24 25 L80 25 L76 72 L28 72 Z" fill="#39493f" opacity="0.35"/>
        <path d="M22 23.5 L78 23.5 L74 70.5 L26 70.5 Z" fill="#313d36" stroke="#18130f" stroke-width="2.4"/>
        <path d="M76 30 L90 22 L87 38 L75 42 Z" fill="#1f1c18"/>
        <path d="M51.5 32.5 C51.5 32.5 62.5 46 62.5 54 A11 11 0 1 1 40.5 54 C40.5 46 51.5 32.5 51.5 32.5 Z" fill="#9e7226" opacity="0.4"/>
        <path d="M50 31 C50 31 61 45 61 53 A11 11 0 1 1 39 53 C39 45 50 31 50 31 Z" fill="#b88832" stroke="#18130f" stroke-width="2"/>
        <path d="M46 53 A4 4 0 0 0 50 58" fill="none" stroke="#dcc38b" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20" y="68.5" width="60" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"coffee":return`<svg viewBox="0 0 100 80" class="sym-svg sym-coffee" aria-label="Coffee Cup">
        ${z}
        ${Y}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${z}
        ${Y}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const w=new Fe;function Ge(){var t;try{const s=localStorage.getItem(be);if(s){const l=JSON.parse(s);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function ue(e){try{localStorage.setItem(be,JSON.stringify(e))}catch{}}const pe=De(),o={screen:"menu",run:null,meta:pe,himArmed:!1,settingsOpen:!1,levelSelectOpen:!1,pendingLevelId:pe.selectedLevel,stampUnlockQueue:[],settings:Ge(),caption:[],captionTimer:null,lastRevealAt:0,dreadTimer:null,dreadIdx:null};w.setVolume(o.settings.volume);function Z(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}Z();window.addEventListener("resize",Z);var ve;(ve=window.visualViewport)==null||ve.addEventListener("resize",Z);var ke;(ke=window.visualViewport)==null||ke.addEventListener("scroll",Z);let ee=null;function Ke(){if(!o.run||o.screen!=="play")return;const e=o.run;T.querySelectorAll(".foil-canvas").forEach(t=>{const s=Number(t.dataset.foil),l=e.ticket.cells[s];!l||l.revealed||ce(t,e.ticket.inkedCols[l.col],e.seed+s*17)})}window.addEventListener("resize",()=>{ee!==null&&window.clearTimeout(ee),ee=window.setTimeout(Ke,120)});const T=document.getElementById("app");function A(e,t=5200){o.captionTimer!==null&&(window.clearTimeout(o.captionTimer),o.captionTimer=null),o.caption=e,he(),t>0&&(o.captionTimer=window.setTimeout(()=>{o.caption=[],o.captionTimer=null,he()},t))}function he(){const e=document.querySelector(".caption-strip");e&&(o.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=o.caption.map(t=>`<p>${Ce(t)}</p>`).join("")))}function Ce(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function B(){w.preload().then(()=>w.startAmbience())}function j(e){B(),w.playClick();const t=Math.max(1,Math.min(o.meta.highestUnlockedLevel,e??o.meta.selectedLevel));o.meta.selectedLevel=t,le(o.meta),o.pendingLevelId=t,o.levelSelectOpen=!1,o.screen="intro",E()}function ze(){j(o.meta.selectedLevel)}function me(){B(),w.playClick();const e=o.pendingLevelId||o.meta.selectedLevel||1;if(o.run=Re(void 0,e,o.meta.unlockedStamps),o.himArmed=!1,N(o.run),o.screen="play",E(),e===1)o.run.seen.intro=!0,N(o.run),A(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0);else{const t=V(e);A(t.streakNote?[t.introLine,t.streakNote]:[t.introLine],6200)}}function Ye(){const e=Me();e&&(B(),w.playClick(),o.run=e,o.himArmed=!1,o.screen="play",o.caption=[],E())}let Q=null;function K(){Q!==null&&(window.clearTimeout(Q),Q=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function q(e,t,s=1){K();const l=document.querySelector(".ticket-stage");if(!l)return;const n=document.createElement("div");n.textContent=e,n.className="stamp-impact "+t+(s>=3?" big-3":s===2?" big-2":""),l.prepend(n);const a=()=>{n.isConnected&&K()};n.addEventListener("animationend",i=>{i.target===n&&i.animationName==="stampSlam"&&a()}),n.addEventListener("animationcancel",i=>{i.target===n&&i.animationName==="stampSlam"&&a()}),n.classList.add("show"),Q=window.setTimeout(a,o.settings.reducedMotion?650:1e3)}function Ee(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function Ae(e,t,s=440){if(o.settings.reducedMotion)return;const l=document.querySelector(".collector"),n=document.querySelector(`.cell[data-idx="${t*3+e}"]`);if(l&&(l.classList.remove("reaching"),l.offsetWidth,l.classList.add("reaching"),window.setTimeout(()=>{l.classList.remove("reaching")},s)),n){n.querySelectorAll(".him-slash-fx").forEach(i=>i.remove());const a=document.createElement("div");a.className="him-slash-fx",a.innerHTML=`
      <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path class="slash-path s1" d="M 10 14 Q 58 34 110 66" />
        <path class="slash-path s2" d="M 22 8 Q 66 30 106 52" />
        <path class="slash-path s3" d="M 8 28 Q 50 46 96 72" />
      </svg>
    `,n.appendChild(a),window.setTimeout(()=>a.remove(),Math.max(480,s+140))}}function ie(e,t,s=5,l=0,n=0){if(!o.settings.reducedMotion)for(let a=0;a<s;a++){const i=document.createElement("div");i.className="flake"+(a%3===0?" curl":"");const r=(Math.random()-.5)*16,d=(Math.random()-.5)*12;i.style.left=`${e+r}px`,i.style.top=`${t+d}px`;const f=l*.25+(Math.random()-.5)*44,v=30+Math.random()*44+Math.max(0,n*.15),L=Math.round((Math.random()-.5)*320),g=(3.4+Math.random()*4.2).toFixed(1),c=(1.8+Math.random()*2.1).toFixed(1),u=Math.round(460+Math.random()*240);i.style.width=`${g}px`,i.style.height=`${c}px`,i.style.setProperty("--dx",`${f.toFixed(1)}px`),i.style.setProperty("--dy",`${v.toFixed(1)}px`),i.style.setProperty("--rot",`${L}deg`),i.style.setProperty("--dur",`${u}ms`),document.body.appendChild(i),window.setTimeout(()=>i.remove(),u+40)}}function je(e){const t=Math.max(1,Math.min(3,e)),s=document.querySelector(".collector");if(s&&(s.classList.remove("double-lean-1","double-lean-2","double-lean-3"),s.classList.add(`double-lean-${t}`)),o.settings.reducedMotion)return;const l=document.querySelector(".frame");l&&(l.classList.remove("shake-1","shake-2","shake-3"),l.offsetWidth,l.classList.add(`shake-${t}`),window.setTimeout(()=>l.classList.remove(`shake-${t}`),320+t*80));const n=document.querySelector(".screen-play");if(n){n.querySelectorAll(".double-flash-overlay").forEach(i=>i.remove());const a=document.createElement("div");a.className=`double-flash-overlay flash-${t}`,n.appendChild(a),window.setTimeout(()=>a.remove(),360+t*70)}}function ae(){var e,t;o.dreadTimer!==null&&(window.clearTimeout(o.dreadTimer),o.dreadTimer=null),o.dreadIdx=null,(e=document.querySelector(".screen-play"))==null||e.classList.remove("dread-active"),(t=document.querySelector(".collector"))==null||t.classList.remove("dread-tighten"),document.querySelectorAll(".cell.dread-hold").forEach(s=>s.classList.remove("dread-hold"))}function Ie(e,t=280){var i;ae();const s=o.run;if(!s||s.phase!=="playing"||s.ticket.ended||(i=s.ticket.cells[e])!=null&&i.revealed)return;o.dreadIdx=e,w.playDreadBeat(t);const l=document.querySelector(".screen-play"),n=document.querySelector(".collector"),a=document.querySelector(`.cell[data-idx="${e}"]`);l==null||l.classList.add("dread-active"),o.settings.reducedMotion||n==null||n.classList.add("dread-tighten"),a==null||a.classList.add("dread-hold"),o.dreadTimer=window.setTimeout(()=>{ae(),ne(e)},t)}function ce(e,t,s){const l=e.getBoundingClientRect(),n=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),a=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==n||e.height!==a)&&(e.width=n,e.height=a);const i=e.getContext("2d");if(!i)return;i.globalCompositeOperation="source-over";const r=i.createLinearGradient(0,0,n,a);r.addColorStop(0,"#8d877c"),r.addColorStop(.22,"#b9b4a8"),r.addColorStop(.41,"#e2ddd2"),r.addColorStop(.54,"#c4beb2"),r.addColorStop(.77,"#8a8479"),r.addColorStop(1,"#6c665c"),i.fillStyle=r,i.fillRect(0,0,n,a);const d=i.createLinearGradient(n*.08,0,n*.92,a);d.addColorStop(0,"rgba(255, 252, 242, 0)"),d.addColorStop(.45,"rgba(255, 252, 242, 0.28)"),d.addColorStop(.52,"rgba(255, 252, 242, 0.05)"),d.addColorStop(1,"rgba(255, 252, 242, 0)"),i.fillStyle=d,i.fillRect(0,0,n,a);let f=s*2654435761>>>0;const v=()=>{f=f+1831565813|0;let h=Math.imul(f^f>>>15,1|f);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296};i.save();for(let h=1;h<a;h+=2.2){const x=v()>.48;i.strokeStyle=x?`rgba(255, 252, 244, ${(.06+v()*.11).toFixed(2)})`:`rgba(32, 28, 22, ${(.05+v()*.09).toFixed(2)})`,i.lineWidth=.8+v()*.6,i.beginPath(),i.moveTo(0,h),i.lineTo(n,h-n*.045+(v()-.5)*1.6),i.stroke()}i.restore(),i.save(),i.strokeStyle="rgba(42, 38, 32, 0.11)",i.lineWidth=Math.max(1,n*.0065);const L=Math.max(9,Math.round(n*.13));for(let h=-a;h<n+a;h+=L)i.beginPath(),i.moveTo(h,0),i.lineTo(h+a*.72,a),i.stroke(),i.beginPath(),i.moveTo(h+a*.72,0),i.lineTo(h,a),i.stroke();const g=n*.5,c=a*.5,u=Math.max(6,Math.min(n,a)*.22),k=u*.32,y=(h,x,p)=>{i.beginPath();for(let m=0;m<8;m++){const S=m*Math.PI/4,M=m%2===0?u:k,I=g+h+Math.cos(S)*M,$=c+x+Math.sin(S)*M;m===0?i.moveTo(I,$):i.lineTo(I,$)}i.closePath(),i.fillStyle=p,i.fill()};y(1,1,"rgba(255, 250, 238, 0.30)"),y(-.8,-.8,"rgba(38, 33, 26, 0.20)"),i.fillStyle="rgba(38, 33, 26, 0.16)";for(const[h,x]of[[-1,0],[1,0]])i.beginPath(),i.arc(g+h*(u+7),c+x*4,1.5,0,Math.PI*2),i.fill();i.restore();for(let h=0;h<38;h++){i.fillStyle=v()>.45?"rgba(30, 24, 18, 0.18)":"rgba(255, 250, 238, 0.18)";const x=1+v()*1.7;i.fillRect(v()*n,v()*a,x,x)}const C=i.createRadialGradient(n*.5,a*.5,Math.min(n,a)*.25,n*.5,a*.5,Math.max(n,a)*.72);if(C.addColorStop(0,"rgba(42, 32, 18, 0)"),C.addColorStop(1,"rgba(34, 24, 12, 0.28)"),i.fillStyle=C,i.fillRect(0,0,n,a),t){const h=i.createLinearGradient(n*.12,0,n*.88,0);h.addColorStop(0,"rgba(14, 11, 18, 0)"),h.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),h.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),h.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),h.addColorStop(1,"rgba(14, 11, 18, 0)"),i.fillStyle=h,i.fillRect(0,0,n,a);for(let x=0;x<9;x++){const p=n*(.18+v()*.64);i.strokeStyle="rgba(10, 8, 14, 0.26)",i.lineWidth=1.4+v()*2.2,i.beginPath(),i.moveTo(p,0),i.lineTo(p+(v()-.5)*6,a),i.stroke()}}const b=Math.max(1.5,Math.min(n,a)*.032);i.strokeStyle="rgba(255, 252, 242, 0.58)",i.lineWidth=b,i.beginPath(),i.moveTo(b*.5,a-b*.5),i.lineTo(b*.5,b*.5),i.lineTo(n-b*.5,b*.5),i.stroke(),i.strokeStyle="rgba(18, 14, 10, 0.62)",i.lineWidth=b,i.beginPath(),i.moveTo(n-b*.5,b*.5),i.lineTo(n-b*.5,a-b*.5),i.lineTo(b*.5,a-b*.5),i.stroke()}function U(e,t,s,l,n){const a=e.getContext("2d");if(!a)return 0;const i=e.getBoundingClientRect(),r=e.width/Math.max(1,i.width),d=e.height/Math.max(1,i.height),f=l-t,v=n-s,L=Math.max(.5,Math.hypot(f,v)),g=Math.atan2(v,f),c=-v/L,u=f/L,k=Math.max(4,Math.ceil(L/3.4));a.save(),a.globalCompositeOperation="source-atop";for(let m=0;m<=k;m++){const S=m/k,M=t+f*S,I=s+v*S,$=Math.sin(m*12.7+t*.73+s*.41),H=Math.cos(m*7.9+l*.51),_=(6.8+Math.abs($)*3.1)*r;a.fillStyle=`rgba(22, 18, 14, ${(.32+Math.abs(H)*.22).toFixed(2)})`,a.beginPath(),a.ellipse((M+c*(1.8+$*1.4))*r,(I+u*(1.8+$*1.4)+1.1)*d,_*1.14,_*.8,g+H*.35,0,Math.PI*2),a.fill(),a.fillStyle=`rgba(246, 242, 232, ${(.44+Math.abs($)*.34).toFixed(2)})`,a.beginPath(),a.ellipse((M-c*(.9+H*1.2))*r,(I-u*(.9+H*1.2)-.6)*d,_*1.08,_*.74,g+$*.3,0,Math.PI*2),a.fill()}a.restore(),a.save(),a.globalCompositeOperation="destination-out";for(let m=0;m<=k;m++){const S=m/k,M=Math.sin(m*12.7+t*.73+s*.41),I=Math.cos(m*7.9+l*.51),$=(t+f*S+c*M*2.6)*r,H=(s+v*S+u*M*2.6)*d,_=(6.6+Math.abs(I)*3)*r,Pe=(4.6+Math.abs(M)*2.4)*d;a.beginPath(),a.ellipse($,H,_,Pe,g*.5+I*.28,0,Math.PI*2),a.fill()}a.restore(),a.save(),a.globalCompositeOperation="source-atop";const y=Math.min(7,Math.max(3,Math.floor(L/12)));for(let m=0;m<y;m++){const S=(m+.25)/y,M=m%2===0?1:-1,I=Math.sin(m*9.3+t),$=(t+f*S+c*M*(7.2+Math.abs(I)*2.4))*r,H=(s+v*S+u*M*(7.2+Math.abs(I)*2.4))*d;a.save(),a.translate($,H),a.rotate(g+M*(.4+I*.35)),a.fillStyle="rgba(250, 246, 236, 0.85)",a.fillRect(-2.2*r,-.9*d,4.4*r,1.7*d),a.fillStyle="rgba(28, 22, 16, 0.55)",a.fillRect(-1.8*r,.8*d,3.8*r,1*d),a.restore()}a.restore();const C=a.getImageData(0,0,e.width,e.height).data;let b=0,h=0;const x=Math.max(1,Math.floor(e.width/8)),p=Math.max(1,Math.floor(e.height/6));for(let m=Math.floor(p/2);m<e.height;m+=p)for(let S=Math.floor(x/2);S<e.width;S+=x)h++,C[(m*e.width+S)*4+3]<30&&b++;return h>0?b/h:0}function ne(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const s=_e(t,e);if(s){if(o.lastRevealAt=performance.now(),N(t),w.playScratch(),s.busted){o.himArmed=!1,w.playVoid();const l=ye(o.meta,{busted:!0});l.length>0&&(o.stampUnlockQueue.push(...l),t.unlockedStampPool=[...o.meta.unlockedStamps],N(t)),l.length>0||t.phase==="lost"?E():R({burnedStart:!0,debtPenaltyFlash:!s.ironNerveSaved}),s.ironNerveSaved?(q("IRON NERVE!","gold",2),A(["IRON NERVE! Pot lost, but your tab and streak were spared."],4600)):(q("VOID!","red",2),A(["VOID! Pot lost and your tab grew. Streak reset."],4600));return}if(s.paired){w.playDouble(s.pairCount),Ee("angered"),je(s.pairCount),s.inkedCol!==null&&Ae(s.inkedCol,2,340);const l=s.mult===3?"TRIPLE!":"DOUBLE!";R({potBump:!0,pairedIdx:e}),q(l,"gold",Math.min(3,s.pairCount)),t.seen.ink||(t.seen.ink=!0,N(t),A(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else R({potBump:!0}),t.ticket.scratches===1&&o.caption.length===2&&A(o.caption,2200)}}function Qe(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const s=t.ticket.cells[e];if(!s||s.revealed)return;o.himArmed=!1,Ae(s.col,s.row,320);const l=qe(t,e);l&&(N(t),l.hitVoid?(w.playHimFlinch(),Ee("flinch"),R({potBump:!0}),q(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),A(["He hit his own VOID. Your pot multiplied."],3800)):(w.playHimTake(),R({}),q("HE TOOK HALF","red",1),A(["Prize under the foil. He took half your pot."],3800)))}function We(){const e=o.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;o.himArmed=!1;const t=Te(e);if(!t)return;let s=[];(t.debtCleared||t.runWon)&&(s=ye(o.meta,{debtCleared:t.debtCleared,wonLevelId:t.runWon?e.levelId:void 0}),s.length>0&&(o.stampUnlockQueue.push(...s),e.unlockedStampPool=[...o.meta.unlockedStamps])),N(e),w.playCashOut(),s.length>0||e.phase==="won"||e.phase==="lost"?E():R({burnedStart:!0}),q(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,N(e),A(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200))}function Xe(){const e=o.run;if(!e||e.phase!=="ticket_end")return;K(),w.playClick(),Be(e),o.himArmed=!1;const t=e.phase==="playing"&&Se(e)&&!e.seen.him;t&&(e.seen.him=!0),N(e),E(),t?A(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):A([],0)}function Ze(e){const t=o.run;t&&(w.playDouble(2),K(),Ue(t,e),o.himArmed=!1,A([],0),N(t),E())}function W(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function R(e){const t=o.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){E();return}const s=W(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),s&&l.classList.add(s));const n=document.querySelector(".booth");n&&(n.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),s&&n.classList.add("pot-"+s));const a=document.querySelector("[data-pot]");a&&(a.textContent=`$${t.ticket.pot}`,e.potBump&&(a.classList.remove("pot-bump"),a.offsetWidth,a.classList.add("pot-bump"),window.setTimeout(()=>a.classList.remove("pot-bump"),220)));const i=document.querySelector("[data-left]");i&&(i.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(i.classList.remove("debt-penalty"),i.offsetWidth,i.classList.add("debt-penalty"),window.setTimeout(()=>i.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((c,u)=>c.classList.toggle("lit",u<t.streak));const d=document.querySelector(".ticket-stack");d&&(d.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const f=document.querySelector(".ticket-header");f&&(f.innerHTML=$e(t));for(let c=0;c<3;c++){const u=document.querySelector(`.col-ink-wash.col-${c}`);u&&u.classList.toggle("active",t.ticket.inkedCols[c])}const v=document.querySelector(".ticket-paper");v&&v.classList.toggle("armed-mode",o.himArmed);for(const c of t.ticket.cells){const u=document.querySelector(`.cell[data-idx="${c.idx}"]`);if(!u)continue;const k=u.classList.contains("inked-cell"),y=t.ticket.inkedCols[c.col];u.classList.toggle("inked-cell",y),u.classList.toggle("revealed",c.revealed),u.classList.toggle("by-him",c.byHim),u.classList.toggle("burned",c.burnedReveal),u.classList.toggle("void-hit",c.revealed&&!c.burnedReveal&&c.kind==="void");const C=c.revealed&&!c.byHim&&!c.burnedReveal&&Le(t.ticket,c.kind);u.classList.toggle("unmatched",C),e.pairedIdx===c.idx&&(u.classList.add("paired-flash"),window.setTimeout(()=>u.classList.remove("paired-flash"),400));const b=u.querySelector(".sym-wrap");b&&b.dataset.kind!==c.kind&&(b.dataset.kind=c.kind,b.innerHTML=xe(c.kind));const h=u.querySelector(".foil-canvas");h&&(c.revealed?c.burnedReveal&&e.burnedStart?(h.classList.add("burning"),window.setTimeout(()=>h.remove(),540)):h.classList.contains("burning")||h.remove():y&&!k&&ce(h,!0,t.seed+c.idx*17))}const L=document.querySelector("[data-him-toggle]");if(L){const c=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;L.disabled=!c,L.classList.toggle("armed",o.himArmed&&c);const u=L.querySelector(".him-uses-pips");if(u){const k=t.stamps.includes("him_twice")?2:1;u.innerHTML=Array.from({length:k},(y,C)=>`<span class="him-pip ${C<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const g=document.querySelector("[data-cash-btn]");g&&(t.phase==="ticket_end"?(g.disabled=!1,g.classList.add("next-mode"),g.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(g.disabled=t.ticket.pot<=0,g.classList.remove("next-mode"),g.textContent="CASH OUT"))}function $e(e){const t=[0,1,2].map(l=>{const n=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:n},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),s=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+s}function Je(e,t){let s=!1,l=0,n=0,a=0,i=0,r=0,d=0,f=0,v=!1;const L=c=>{const u=e.getBoundingClientRect();return{x:c.clientX-u.left,y:c.clientY-u.top}};e.addEventListener("pointerdown",c=>{var y,C;const u=o.run;if(!u||u.phase!=="playing"||u.ticket.ended||(y=u.ticket.cells[t])!=null&&y.revealed||o.dreadIdx!==null)return;if(c.preventDefault(),B(),o.himArmed){Qe(t);return}s=!0,v=!1,f=r=performance.now(),d=0;const k=L(c);l=a=k.x,n=i=k.y,(C=e.setPointerCapture)==null||C.call(e,c.pointerId),U(e,k.x,k.y,k.x+1.2,k.y+.6),ie(c.clientX,c.clientY,3)}),e.addEventListener("pointermove",c=>{var m;if(!s||v)return;c.preventDefault();const u=performance.now(),k=L(c),y=k.x-a,C=k.y-i,b=Math.hypot(y,C);if(b<1.5)return;const h=Math.max(.008,(u-r)/1e3),x=b/h;r=u,w.updateScrape(x),d+=b;const p=U(e,a,i,k.x,k.y);if(a=k.x,i=k.y,b>4&&ie(c.clientX,c.clientY,b>11?4:2,y*3,C*2),d>=28||p>=.3){v=!0,s=!1,w.stopScrape();const S=o.run,M=u-o.lastRevealAt<900;!!S&&(S.ticket.pot>0||S.ticket.inkedCols[((m=S.ticket.cells[t])==null?void 0:m.col)??0])&&!M&&(p>=.55||u-f>=180)?Ie(t,280):ne(t)}});const g=()=>{if(w.stopScrape(),!s||v)return;s=!1;const c=performance.now()-f;Math.hypot(a-l,i-n)<12&&c<260&&(v=!0,ne(t))};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{w.stopScrape(),s=!1})}function fe(){return o.settingsOpen?`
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
  `:""}function et(e){return e.phase!=="stamp_pick"?"":`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">DEBT PAID</h2>
        <p class="modal-sub">Pick one stamp to keep for the rest of the run.</p>
        <div class="stamp-choices">${e.stampChoices.map(s=>{const l=oe[s];return`
        <button class="stamp-card" data-pick-stamp="${s}">
          <div class="stamp-card-name">${l.name}</div>
          <div class="stamp-card-desc">${l.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}const Oe=["I","II","III","IV","V","VI"];function tt(){return o.levelSelectOpen?`
    <div class="modal-backdrop" data-level-select-modal>
      <div class="modal-card level-select-card">
        <div class="modal-eyebrow">THE LEDGER</div>
        <h2 class="modal-title">SELECT LEVEL</h2>
        <div class="level-list">${P.map(t=>{const s=t.id<=o.meta.highestUnlockedLevel,l=t.id===o.meta.selectedLevel;return`
      <button
        class="level-row ${s?"unlocked":"locked"} ${l?"selected":""}"
        data-select-level="${t.id}"
        ${s?"":"disabled"}
      >
        <div class="level-row-top">
          <span class="level-roman">LEVEL ${Oe[t.id-1]??t.id}</span>
          <span class="level-badge">${s?t.twistTag:"LOCKED"}</span>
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
  `:""}function te(){if(o.stampUnlockQueue.length===0)return"";const e=o.stampUnlockQueue[0],t=oe[e];return`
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
  `}function st(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won",s=t&&e.levelId<P.length,l=s?V(e.levelId+1):null;return`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">${t?"TAB PAID":"TAB UNPAID"}</h2>
        <p class="modal-sub">
          ${t?l?`He slides the ledger shut. ${l.name} is now unlocked.`:"He slides the ledger shut and steps back from the glass.":"The booth light hums on. Your name stays on his ledger."}
        </p>
        ${s?`<button class="menu-btn primary" data-next-level="${e.levelId+1}">NEXT LEVEL</button>`:""}
        <button class="menu-btn ${s?"":"primary"}" data-new-run>NEW RUN</button>
        <button class="menu-btn" data-back-menu>MENU</button>
      </div>
    </div>
  `}function E(){var v,L,g,c,u,k,y,C,b,h,x;K(),ae();const e=o.settings.reducedMotion?"reduced-motion":"";if(o.screen==="menu"){const p=Me()!==null;T.innerHTML=`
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
            ${o.meta.highestUnlockedLevel>=2?`<button class="menu-btn level-btn" data-open-levels>LEVELS · ${V(o.meta.selectedLevel).name}</button>`:""}
            <button class="menu-btn" data-continue ${p?"":"disabled"}>CONTINUE</button>
            <button class="menu-btn" data-open-settings>SETTINGS</button>
          </div>
        </div>
        ${tt()}
        ${fe()}
        ${te()}
      </div>
    `,se(),(v=T.querySelector("[data-start]"))==null||v.addEventListener("click",ze),(L=T.querySelector("[data-continue]"))==null||L.addEventListener("click",Ye),(g=T.querySelector("[data-open-levels]"))==null||g.addEventListener("click",()=>{w.playClick(),o.levelSelectOpen=!0,E()}),(c=T.querySelector("[data-close-levels]"))==null||c.addEventListener("click",()=>{w.playClick(),o.levelSelectOpen=!1,E()}),T.querySelectorAll("[data-select-level]").forEach(m=>{m.addEventListener("click",()=>{const S=Number(m.dataset.selectLevel);S>=1&&S<=o.meta.highestUnlockedLevel&&(w.playClick(),o.meta.selectedLevel=S,le(o.meta),E())})}),(u=T.querySelector("[data-play-selected-level]"))==null||u.addEventListener("click",()=>{j(o.meta.selectedLevel)});return}if(o.screen==="intro"){const p=V(o.pendingLevelId||o.meta.selectedLevel||1);T.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-intro">
          <div class="intro-bg-booth">
            <img class="menu-collector-art" src="./art/collector-rest.jpg" alt="" />
          </div>
          <div class="intro-card" data-level-intro-card>
            <div class="intro-eyebrow">LEVEL ${Oe[p.id-1]??p.id}</div>
            <h1 class="intro-title">${p.name}</h1>
            <div class="intro-twist-pill">${p.twistTag}</div>
            <p class="intro-line">${p.introLine}</p>
            ${p.streakNote?`<p class="intro-streak-note" data-l5-streak-note>${p.streakNote}</p>`:""}
            <div class="intro-actions">
              <button class="menu-btn primary" data-deal-level>DEAL TICKETS</button>
              <button class="menu-btn" data-back-menu>BACK</button>
            </div>
          </div>
        </div>
        ${te()}
      </div>
    `,se(),(k=T.querySelector("[data-deal-level]"))==null||k.addEventListener("click",me);return}if(o.screen==="plot"){T.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(y=T.querySelector("[data-plot-advance]"))==null||y.addEventListener("click",me);return}const t=o.run,s=Se(t),l=t.stamps.includes("him_twice")?2:1,n=s&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,a=t.phase==="ticket_end",i=Array.from({length:D.maxStreak},(p,m)=>`<span class="notch ${m<t.streak?"lit":""}"></span>`).join(""),r=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),d=t.stamps.map(p=>`<span class="stamp-seal" title="${oe[p].name}"></span>`).join(""),f=t.ticket.cells.map(p=>{const m=t.ticket.inkedCols[p.col],S=p.revealed&&!p.byHim&&!p.burnedReveal&&Le(t.ticket,p.kind);return`
        <div class="${["cell",m?"inked-cell":"",p.revealed?"revealed":"",p.byHim?"by-him":"",p.burnedReveal?"burned":"",p.revealed&&!p.burnedReveal&&p.kind==="void"?"void-hit":"",S?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${p.idx}">
          <div class="sym-wrap" data-kind="${p.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${xe(p.kind)}
          </div>
          ${p.revealed?"":`<canvas class="foil-canvas" data-foil="${p.idx}"></canvas>`}
        </div>
      `}).join("");T.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${W(t.ticket.pot)?"pot-"+W(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="collector ${W(t.ticket.pot)} ${t.ticket.pairsHit>0?"double-lean-"+Math.min(3,t.ticket.pairsHit):""}">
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
              <div class="streak-notches" aria-label="Streak">${i}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${r}</div>
              <div class="stamp-seals">${d}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
            <div class="ticket-paper ${o.himArmed?"armed-mode":""}">
              <div class="ticket-header">${$e(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${f}
              </div>
            </div>
          </div>

          <div class="caption-strip ${o.caption.length?"":"hidden"}">
            ${o.caption.map(p=>`<p>${Ce(p)}</p>`).join("")}
          </div>

          <div class="action-bar ${s?"":"ticket1-pure"}">
            ${s?`<button class="him-toggle ${o.himArmed&&n?"armed":""}" data-him-toggle ${n?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(p,m)=>`<span class="him-pip ${m<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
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
      ${et(t)}
      ${st(t)}
      ${fe()}
      ${te()}
    </div>
  `,se(),requestAnimationFrame(()=>{T.querySelectorAll(".foil-canvas").forEach(m=>{const S=Number(m.dataset.foil),M=t.ticket.cells[S];!M||M.revealed||(ce(m,t.ticket.inkedCols[M.col],t.seed+S*17),Je(m,S))})}),(C=T.querySelector("[data-him-toggle]"))==null||C.addEventListener("click",()=>{!o.run||o.run.phase!=="playing"||o.run.ticket.himUsesLeft<=0||(B(),w.playClick(),o.himArmed=!o.himArmed,o.himArmed&&!o.run.seen.him?(o.run.seen.him=!0,N(o.run),A(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):o.himArmed&&A(["Tap a covered square for him to scratch."],3200),R({}))}),(b=T.querySelector("[data-cash-btn]"))==null||b.addEventListener("click",()=>{o.run&&(B(),o.run.phase==="ticket_end"?Xe():We())}),T.querySelectorAll("[data-pick-stamp]").forEach(p=>{p.addEventListener("click",()=>{const m=p.dataset.pickStamp;Ze(m)})}),(h=T.querySelector("[data-new-run]"))==null||h.addEventListener("click",()=>{var p;de(),j(((p=o.run)==null?void 0:p.levelId)??o.meta.selectedLevel)}),(x=T.querySelector("[data-next-level]"))==null||x.addEventListener("click",p=>{const m=Number(p.currentTarget.dataset.nextLevel)||1;de(),j(m)})}function se(){var t,s,l,n,a;(t=T.querySelector("[data-dismiss-stamp-unlock]"))==null||t.addEventListener("click",()=>{w.playClick(),o.stampUnlockQueue.shift(),E()}),(s=T.querySelector("[data-open-settings]"))==null||s.addEventListener("click",()=>{w.playClick(),o.settingsOpen=!0,E()}),(l=T.querySelector("[data-close-settings]"))==null||l.addEventListener("click",()=>{w.playClick(),o.settingsOpen=!1,E()}),(n=T.querySelector("[data-back-menu]"))==null||n.addEventListener("click",()=>{w.playClick(),o.settingsOpen=!1,o.screen="menu",E()});const e=T.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const i=Number(e.value)/100;o.settings.volume=i,w.setVolume(i),ue(o.settings)}),(a=T.querySelector("[data-motion-toggle]"))==null||a.addEventListener("click",()=>{o.settings.reducedMotion=!o.settings.reducedMotion,ue(o.settings),E()})}window.__vt={getState:()=>({screen:o.screen,run:o.run,himArmed:o.himArmed,meta:o.meta,stampUnlockQueue:o.stampUnlockQueue}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const s=t.getBoundingClientRect();return U(t,s.width*.14,s.height*.22,s.width*.8,s.height*.28),U(t,s.width*.82,s.height*.28,s.width*.2,s.height*.42),U(t,s.width*.24,s.height*.44,s.width*.72,s.height*.38),ie(s.left+s.width*.56,s.top+s.height*.42,10,18,12),!0},triggerDread:(e,t=320)=>(Ie(e,t),!0)};E();
