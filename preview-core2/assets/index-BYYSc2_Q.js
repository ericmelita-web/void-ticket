var Oe=Object.defineProperty;var Pe=(e,t,i)=>t in e?Oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>Pe(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))l(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const le={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot.",starter:!0,unlockHint:"Available from the start."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus.",starter:!0,unlockHint:"Available from the start."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot.",starter:!0,unlockHint:"Available from the start."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket.",starter:!0,unlockHint:"Available from the start."},iron_nerve:{id:"iron_nerve",name:"IRON NERVE",desc:"Your first VOID on each debt doesn't touch your tab or streak.",starter:!1,unlockHint:"Bust on a VOID twice across runs."},rigged_ledger:{id:"rigged_ledger",name:"RIGGED LEDGER",desc:"Every cash-out shaves an extra bonus off your tab.",starter:!1,unlockHint:"Clear the first debt in any run."},cold_hand:{id:"cold_hand",name:"COLD HAND",desc:"Coffee squares pay double base value.",starter:!1,unlockHint:"Pay off The First Tab in full."}},B=["coffee_triple","ink_50","him_triple","him_twice"],Ne=["coffee_triple","ink_50","him_triple","him_twice","iron_nerve","rigged_ledger","cold_hand"],O=[{id:1,name:"THE FIRST TAB",twistTag:"STANDARD BOOTH",introLine:"Three debts on the ledger. Cash out before you hit his VOID.",debts:[360,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:null},{id:2,name:"HEAVY INTEREST",twistTag:"STEEP VOID PENALTY",introLine:"Every VOID you hit piles heavy interest onto your tab.",debts:[360,960,1800],ticketsPerDebt:4,voidTabPenalty:160,baseVoids:1,startInkedCol:null},{id:3,name:"SHORT STACK",twistTag:"FEWER TICKETS",introLine:"He deals a shorter stack—fewer tickets to clear each debt.",debts:[280,780,1450],ticketsPerDebt:3,voidTabPenalty:70,baseVoids:1,startInkedCol:null},{id:4,name:"WET INK",twistTag:"CENTER INKED",introLine:"The center column starts soaked in ink—higher pay, extra VOID inside.",debts:[340,940,1750],ticketsPerDebt:4,voidTabPenalty:65,baseVoids:1,startInkedCol:1},{id:5,name:"TWO IN THE DARK",twistTag:"DOUBLE BASE VOIDS",introLine:"Two base VOIDs hide under the foil on every ticket.",debts:[160,450,950],ticketsPerDebt:4,voidTabPenalty:120,baseVoids:2,startInkedCol:null,streakBonusPerStep:2,streakNote:"Cash-out streaks pay double here."}];function V(e){return O.find(t=>t.id===e)??O[0]}const R={debts:O[0].debts,ticketsPerDebt:O[0].ticketsPerDebt,basePrize:10,inkPrize:30,inkStampPrize:50,riggedLedgerBonus:25,voidTabPenalty:O[0].voidTabPenalty,maxStreak:5,cols:3},z="void_ticket_core2_save_v2",be="void_ticket_core2_meta_v2",ye="void_ticket_core2_settings_v1";function J(){return{version:2,highestUnlockedLevel:1,selectedLevel:1,unlockedStamps:[...B],stats:{totalBusts:0,debtsCleared:0,wins:0}}}function Ve(){var e,t,i;try{const l=localStorage.getItem(be);if(!l)return J();const a=JSON.parse(l);if(!a||a.version!==2)return J();const s=Math.max(1,Math.min(O.length,Number(a.highestUnlockedLevel)||1)),n=Math.max(1,Math.min(s,Number(a.selectedLevel)||1)),r=Array.isArray(a.unlockedStamps)?a.unlockedStamps.filter(m=>Ne.includes(m)):[],d=Array.from(new Set([...B,...r]));return{version:2,highestUnlockedLevel:s,selectedLevel:n,unlockedStamps:d,stats:{totalBusts:Math.max(0,Number((e=a.stats)==null?void 0:e.totalBusts)||0),debtsCleared:Math.max(0,Number((t=a.stats)==null?void 0:t.debtsCleared)||0),wins:Math.max(0,Number((i=a.stats)==null?void 0:i.wins)||0)}}}catch{return J()}}function re(e){try{localStorage.setItem(be,JSON.stringify(e))}catch{}}function Se(e,t){const i=[];t.busted&&e.stats.totalBusts++,t.debtCleared&&e.stats.debtsCleared++,t.wonLevelId&&(e.stats.wins++,t.wonLevelId>=e.highestUnlockedLevel&&e.highestUnlockedLevel<O.length&&(e.highestUnlockedLevel=Math.min(O.length,t.wonLevelId+1)));const l=(a,s)=>{s&&!e.unlockedStamps.includes(a)&&(e.unlockedStamps.push(a),i.push(a))};return l("iron_nerve",e.stats.totalBusts>=2),l("rigged_ledger",e.stats.debtsCleared>=1),l("cold_hand",e.highestUnlockedLevel>=2||e.stats.wins>=1),re(e),i}function G(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function ce(e,t,i=O[0]){const l=i.baseVoids,a=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];l>=2&&(a[13]="void");for(let r=a.length-1;r>0;r--){const d=Math.floor(G(e)*(r+1));[a[r],a[d]]=[a[d],a[r]]}const n={cells:a.map((r,d)=>({idx:d,col:d%R.cols,row:Math.floor(d/R.cols),kind:r,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:l,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0};if(i.startInkedCol!==null){const r=i.startInkedCol;n.inkedCols[r]=!0;const d=n.cells.filter(m=>m.col===r&&m.kind!=="void");if(d.length>0){const m=d[Math.floor(G(e)*d.length)];m.kind="void",m.addedVoid=!0,n.colAddedVoids[r]++}}return n}function Le(e){return e.levelId>1?!0:e.debtIndex>0||e.totalTicketsPlayed>1}function Re(e,t=1,i=B){const l=V(t),a=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,s={rngState:a||1},n=ce(s,[],l);l.id===1&&(n.himUsesLeft=0);const r=Array.from(new Set([...B,...i]));return{version:2,levelId:l.id,seed:a||1,rngState:s.rngState,debtIndex:0,remaining:l.debts[0],ticketsLeft:l.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],unlockedStampPool:r,ironNerveUsedThisDebt:!1,phase:"playing",ticket:n,seen:{intro:!1,ink:!1,him:l.id>1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function we(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function Te(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function De(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;const l=V(e.levelId);if(i.revealed=!0,e.ticket.scratches++,i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const v=e.stamps.includes("iron_nerve")&&!e.ironNerveUsedThisDebt;return v?e.ironNerveUsedThisDebt=!0:(e.streak=1,e.remaining+=l.voidTabPenalty),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,Te(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,ironNerveSaved:v,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"}}const a=i.kind;let n=e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?R.inkStampPrize:R.inkPrize:R.basePrize;a==="coffee"&&e.stamps.includes("cold_hand")&&(n*=2);const r=l.streakBonusPerStep??1,d=n*(1+(e.streak-1)*r);e.ticket.pot+=d,e.ticket.symbolCounts[a]++;const m=e.ticket.symbolCounts[a];let f=!1,g=1,S=null,c=null;if(m===2||m===4){f=!0,e.ticket.pairsHit++,g=a==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=g,e.ticket.inkedCols[i.col]=!0,S=i.col;let v=e.ticket.cells.filter(k=>!k.revealed&&k.kind!=="void"&&k.col===i.col);if(v.length===0&&(v=e.ticket.cells.filter(k=>!k.revealed&&k.kind!=="void")),v.length>0){const k=v[Math.floor(G(e)*v.length)];k.kind="void",k.addedVoid=!0,e.ticket.colAddedVoids[k.col]++,c=k.col}}return e.ticket.cells.some(v=>!v.revealed)||Me(e),{busted:!1,ironNerveSaved:!1,paired:f,pairCount:e.ticket.pairsHit,mult:g,prizeAdded:d,inkedCol:S,voidPlacedCol:c,debtCleared:e.remaining<=0,kind:a}}function qe(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const a=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=a,{hitVoid:!0,mult:a,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:i.kind}}function Me(e){var n;if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=V(e.levelId),i=e.stamps.includes("rigged_ledger")?R.riggedLedgerBonus:0,l=e.ticket.pot+i;e.ticket.lastCashOut=l,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-l),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(R.maxStreak,e.streak+1),Te(e.ticket);const a=e.remaining<=0;let s=!1;if(a)if(e.debtIndex>=t.debts.length-1)e.phase="won",s=!0;else{const d=((n=e.unlockedStampPool)!=null&&n.length?e.unlockedStampPool:B).filter(S=>!e.stamps.includes(S)),m=Math.floor(G(e)*d.length),f=d.splice(m,1)[0],g=d[Math.floor(G(e)*d.length)];e.stampChoices=[f,g].filter(Boolean),e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:l,debtCleared:a,runWon:s}}function He(e){if(e.phase!=="ticket_end")return;const t=V(e.levelId);if(e.remaining<=0){e.debtIndex>=t.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=ce(e,e.stamps,t),e.totalTicketsPlayed++,e.phase="playing"}function _e(e,t){if(e.phase!=="stamp_pick"||!e.stampChoices.includes(t))return!1;const i=V(e.levelId);return e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=i.debts[e.debtIndex],e.ticketsLeft=i.ticketsPerDebt,e.streak=1,e.ironNerveUsedThisDebt=!1,e.ticket=ce(e,e.stamps,i),e.totalTicketsPlayed++,e.phase="playing",!0}function P(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(z):localStorage.setItem(z,JSON.stringify(e))}catch{}}function xe(){try{const e=localStorage.getItem(z);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==2||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function ue(){try{localStorage.removeItem(z)}catch{}}class Be{constructor(){A(this,"ctx",null);A(this,"masterGain",null);A(this,"buffers",new Map);A(this,"ambientStarted",!1);A(this,"ambientGain",null);A(this,"volume",.7);A(this,"scrapeSrc",null);A(this,"scrapeNoiseBuf",null);A(this,"scrapeGain",null);A(this,"scrapeEdgeFilter",null);A(this,"scrapeGritFilter",null);A(this,"scrapeBodyFilter",null);A(this,"scrapeStopTimer",null)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08),this.volume<=.001&&this.stopScrape()}getAudioTap(){const t=this.ensureCtx();return!t||!this.masterGain?null:{ctx:t,node:this.masterGain}}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1,this.masterGain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureScrapeNodes(){const t=this.ensureCtx();if(!t||!this.masterGain)return!1;if(this.scrapeSrc&&this.scrapeGain&&this.scrapeEdgeFilter&&this.scrapeGritFilter&&this.scrapeBodyFilter)return!0;try{if(!this.scrapeNoiseBuf){const f=Math.floor(t.sampleRate*1.6),g=t.createBuffer(1,f,t.sampleRate),S=g.getChannelData(0);let c=0,u=0;for(let v=0;v<f;v++){const k=Math.random()*2-1,T=k-c*.72+u*.18;u=c,c=k;const b=Math.random()<.055?Math.random()>.5?1.85:-1.85:0,h=.65+.35*Math.sin(v*.27)*Math.cos(v*.061),x=(T*.72+b*.38)*h;S[v]=Math.max(-1,Math.min(1,x))}this.scrapeNoiseBuf=g}const i=t.createBufferSource();i.buffer=this.scrapeNoiseBuf,i.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=4800,l.Q.value=3.6;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=2600,a.Q.value=2.4;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1050,s.Q.value=1.6;const n=t.createGain();n.gain.value=.78;const r=t.createGain();r.gain.value=.62;const d=t.createGain();d.gain.value=.26;const m=t.createGain();return m.gain.value=0,i.connect(l),i.connect(a),i.connect(s),l.connect(n),a.connect(r),s.connect(d),n.connect(m),r.connect(m),d.connect(m),m.connect(this.masterGain),i.start(),this.scrapeSrc=i,this.scrapeGain=m,this.scrapeEdgeFilter=l,this.scrapeGritFilter=a,this.scrapeBodyFilter=s,!0}catch{return!1}}updateScrape(t){if(this.volume<=.001||t<16){this.stopScrape();return}if(!this.ensureScrapeNodes()||!this.ctx||!this.scrapeGain||!this.scrapeEdgeFilter||!this.scrapeGritFilter||!this.scrapeBodyFilter)return;const i=this.ctx.currentTime,l=Math.max(0,Math.min(1,(t-16)/620)),a=this.volume*(.14+l*.34),s=4100+l*3500,n=2050+l*1950,r=860+l*680;this.scrapeGain.gain.setTargetAtTime(a,i,.015),this.scrapeEdgeFilter.frequency.setTargetAtTime(s,i,.02),this.scrapeGritFilter.frequency.setTargetAtTime(n,i,.02),this.scrapeBodyFilter.frequency.setTargetAtTime(r,i,.02),this.scrapeSrc&&this.scrapeSrc.playbackRate.setTargetAtTime(.86+l*.56,i,.025),this.scrapeStopTimer!==null&&window.clearTimeout(this.scrapeStopTimer),this.scrapeStopTimer=window.setTimeout(()=>{this.scrapeStopTimer=null,this.stopScrape()},68)}stopScrape(){this.scrapeStopTimer!==null&&(window.clearTimeout(this.scrapeStopTimer),this.scrapeStopTimer=null),this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(0,this.ctx.currentTime,.014)}playDreadBeat(t=320){if(this.stopScrape(),this.volume<=.001)return;const i=this.ensureCtx();if(!i||!this.masterGain)return;const l=i.currentTime;if(this.ambientGain){const s=this.volume*.18;this.ambientGain.gain.cancelScheduledValues(l),this.ambientGain.gain.setTargetAtTime(s*.18,l,.02),this.ambientGain.gain.setTargetAtTime(s,l+t/1e3,.09)}const a=(s,n,r,d)=>{try{const m=l+s,f=i.createOscillator(),g=i.createBiquadFilter(),S=i.createGain();f.type="triangle",f.frequency.setValueAtTime(n,m),f.frequency.exponentialRampToValueAtTime(r,m+.11),g.type="lowpass",g.frequency.setValueAtTime(220,m),g.Q.value=1.4,S.gain.setValueAtTime(1e-4,m),S.gain.linearRampToValueAtTime(this.volume*d,m+.016),S.gain.exponentialRampToValueAtTime(1e-4,m+.145),f.connect(g),g.connect(S),S.connect(this.masterGain),f.start(m),f.stop(m+.16)}catch{}};a(0,118,48,.56),a(Math.min(.145,t/1e3*.48),96,42,.42)}async preload(){await this.unlockAndLoad()}startAmbience(){const t=this.ensureCtx();if(!t||!this.masterGain||this.ambientStarted||!this.buffers.has("ambient"))return;this.ambientStarted=!0;const i=t.createBufferSource();i.buffer=this.buffers.get("ambient"),i.loop=!0;const l=t.createGain();l.gain.value=this.volume*.18,i.connect(l),l.connect(this.masterGain),i.start(),this.ambientGain=l}async unlockAndLoad(){const t=this.ensureCtx();if(!t)return;const i={scratch:"./audio/scratch.mp3",stamp:"./audio/stamp.mp3",tray:"./audio/tray.mp3",thunder:"./audio/thunder.mp3",ambient:"./audio/ambient.mp3"};if(await Promise.all(Object.entries(i).map(async([l,a])=>{if(!this.buffers.has(l))try{const s=await fetch(a);if(!s.ok)return;const n=await s.arrayBuffer(),r=await t.decodeAudioData(n);this.buffers.set(l,r)}catch{}})),!this.ambientStarted&&this.buffers.has("ambient")&&this.masterGain){this.ambientStarted=!0;const l=t.createBufferSource();l.buffer=this.buffers.get("ambient"),l.loop=!0;const a=t.createGain();a.gain.value=this.volume*.18,l.connect(a),a.connect(this.masterGain),l.start(),this.ambientGain=a}}playOne(t,i=.7,l=1){if(this.volume<=.001)return;const a=this.ensureCtx();if(!a||!this.masterGain)return;const s=this.buffers.get(t);if(!s)return;const n=a.createBufferSource();n.buffer=s,n.playbackRate.value=l;const r=a.createGain();r.gain.value=this.volume*i,n.connect(r),r.connect(this.masterGain),n.start()}playScratch(){this.stopScrape(),this.playOne("scratch",.52,.96+Math.random()*.12)}playDouble(t){const i=Math.max(1,Math.min(3,t)),l=Math.min(1.68,1+(i-1)*.18),a=Math.min(1,.68+(i-1)*.16);if(this.playOne("stamp",a,l),i>=2&&this.volume>.001){const s=this.ensureCtx();if(s&&this.masterGain){const n=s.currentTime;try{const r=s.createOscillator(),d=s.createGain();r.type="triangle",r.frequency.setValueAtTime(i>=3?132:104,n),r.frequency.exponentialRampToValueAtTime(38,n+.24),d.gain.setValueAtTime(this.volume*(i>=3?.48:.34),n),d.gain.exponentialRampToValueAtTime(1e-4,n+.26),r.connect(d),d.connect(this.masterGain),r.start(n),r.stop(n+.28)}catch{}}}}playVoid(){this.stopScrape(),this.playOne("thunder",.78,.88),this.playOne("stamp",.88,.62)}playHimFlinch(){this.playOne("stamp",.84,1.38),this.playOne("tray",.52,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.stopScrape(),this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const U=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,K=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function Ce(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${U}
        ${K}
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
        ${U}
        ${K}
        <!-- Misregistered ochre/olive plate -->
        <path d="M24 25 L80 25 L76 72 L28 72 Z" fill="#39493f" opacity="0.35"/>
        <path d="M22 23.5 L78 23.5 L74 70.5 L26 70.5 Z" fill="#313d36" stroke="#18130f" stroke-width="2.4"/>
        <path d="M76 30 L90 22 L87 38 L75 42 Z" fill="#1f1c18"/>
        <path d="M51.5 32.5 C51.5 32.5 62.5 46 62.5 54 A11 11 0 1 1 40.5 54 C40.5 46 51.5 32.5 51.5 32.5 Z" fill="#9e7226" opacity="0.4"/>
        <path d="M50 31 C50 31 61 45 61 53 A11 11 0 1 1 39 53 C39 45 50 31 50 31 Z" fill="#b88832" stroke="#18130f" stroke-width="2"/>
        <path d="M46 53 A4 4 0 0 0 50 58" fill="none" stroke="#dcc38b" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20" y="68.5" width="60" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"coffee":return`<svg viewBox="0 0 100 80" class="sym-svg sym-coffee" aria-label="Coffee Cup">
        ${U}
        ${K}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${U}
        ${K}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const L=new Be;function Ge(){var t;try{const i=localStorage.getItem(ye);if(i){const l=JSON.parse(i);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function he(e){try{localStorage.setItem(ye,JSON.stringify(e))}catch{}}const pe=Ve(),o={screen:"menu",run:null,meta:pe,himArmed:!1,settingsOpen:!1,levelSelectOpen:!1,pendingLevelId:pe.selectedLevel,stampUnlockQueue:[],settings:Ge(),caption:[],captionTimer:null,lastRevealAt:0,dreadTimer:null,dreadIdx:null};L.setVolume(o.settings.volume);function Y(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}Y();window.addEventListener("resize",Y);var ke;(ke=window.visualViewport)==null||ke.addEventListener("resize",Y);var ge;(ge=window.visualViewport)==null||ge.addEventListener("scroll",Y);let ee=null;function Fe(){if(!o.run||o.screen!=="play")return;const e=o.run;M.querySelectorAll(".foil-canvas").forEach(t=>{const i=Number(t.dataset.foil),l=e.ticket.cells[i];!l||l.revealed||de(t,e.ticket.inkedCols[l.col],e.seed+i*17)})}window.addEventListener("resize",()=>{ee!==null&&window.clearTimeout(ee),ee=window.setTimeout(Fe,120)});const M=document.getElementById("app");function I(e,t=5200){o.captionTimer!==null&&(window.clearTimeout(o.captionTimer),o.captionTimer=null),o.caption=e,me(),t>0&&(o.captionTimer=window.setTimeout(()=>{o.caption=[],o.captionTimer=null,me()},t))}function me(){const e=document.querySelector(".caption-strip");e&&(o.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=o.caption.map(t=>`<p>${Ee(t)}</p>`).join("")))}function Ee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function H(){L.preload().then(()=>L.startAmbience())}function W(e){H(),L.playClick();const t=Math.max(1,Math.min(o.meta.highestUnlockedLevel,e??o.meta.selectedLevel));o.meta.selectedLevel=t,re(o.meta),o.pendingLevelId=t,o.levelSelectOpen=!1,o.screen="intro",E()}function Ue(){W(o.meta.selectedLevel)}function fe(){H(),L.playClick();const e=o.pendingLevelId||o.meta.selectedLevel||1;if(o.run=Re(void 0,e,o.meta.unlockedStamps),o.himArmed=!1,P(o.run),o.screen="play",E(),e===1)o.run.seen.intro=!0,P(o.run),I(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0);else{const t=V(e);I(t.streakNote?[t.introLine,t.streakNote]:[t.introLine],6200)}}function Ke(){const e=xe();e&&(H(),L.playClick(),o.run=e,o.himArmed=!1,o.screen="play",o.caption=[],E())}let Q=null;function F(){Q!==null&&(window.clearTimeout(Q),Q=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function q(e,t,i=1){F();const l=document.querySelector(".ticket-stage");if(!l)return;const a=document.createElement("div");a.textContent=e,a.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),l.prepend(a);const s=()=>{a.isConnected&&F()};a.addEventListener("animationend",n=>{n.target===a&&n.animationName==="stampSlam"&&s()}),a.addEventListener("animationcancel",n=>{n.target===a&&n.animationName==="stampSlam"&&s()}),a.classList.add("show"),Q=window.setTimeout(s,o.settings.reducedMotion?650:1e3)}function We(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function Ae(e=380){if(o.settings.reducedMotion)return;const t=document.querySelector(".collector");t&&(t.classList.remove("reaching"),t.offsetWidth,t.classList.add("reaching"),window.setTimeout(()=>{t.classList.remove("reaching")},e))}function Qe(e,t,i=440){if(o.settings.reducedMotion)return;Ae(i);const l=document.querySelector(`.cell[data-idx="${t*3+e}"]`);if(l){l.querySelectorAll(".him-slash-fx").forEach(n=>n.remove());const a=document.createElement("div");a.className="him-slash-fx",a.innerHTML=`
      <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path class="slash-path s1" d="M 10 14 Q 58 34 110 66" />
        <path class="slash-path s2" d="M 22 8 Q 66 30 106 52" />
        <path class="slash-path s3" d="M 8 28 Q 50 46 96 72" />
      </svg>
    `;const s=()=>{a.isConnected&&a.remove()};a.addEventListener("animationend",s,{once:!0}),a.addEventListener("animationcancel",s,{once:!0}),l.appendChild(a),window.setTimeout(s,Math.max(460,i+100))}}function se(e,t,i=5,l=0,a=0){if(!o.settings.reducedMotion)for(let s=0;s<i;s++){const n=document.createElement("div");n.className="flake"+(s%3===0?" curl":"");const r=(Math.random()-.5)*16,d=(Math.random()-.5)*12;n.style.left=`${e+r}px`,n.style.top=`${t+d}px`;const m=l*.25+(Math.random()-.5)*44,f=30+Math.random()*44+Math.max(0,a*.15),g=Math.round((Math.random()-.5)*320),S=(3.4+Math.random()*4.2).toFixed(1),c=(1.8+Math.random()*2.1).toFixed(1),u=Math.round(460+Math.random()*240);n.style.width=`${S}px`,n.style.height=`${c}px`,n.style.setProperty("--dx",`${m.toFixed(1)}px`),n.style.setProperty("--dy",`${f.toFixed(1)}px`),n.style.setProperty("--rot",`${g}deg`),n.style.setProperty("--dur",`${u}ms`),document.body.appendChild(n),window.setTimeout(()=>n.remove(),u+40)}}function je(e){const t=Math.max(1,Math.min(3,e)),i=document.querySelector(".collector");if(i&&(i.classList.remove("double-lean-1","double-lean-2","double-lean-3"),i.classList.add(`double-lean-${t}`)),o.settings.reducedMotion)return;const l=document.querySelector(".frame");l&&(l.classList.remove("shake-1","shake-2","shake-3"),l.offsetWidth,l.classList.add(`shake-${t}`),window.setTimeout(()=>l.classList.remove(`shake-${t}`),320+t*80));const a=document.querySelector(".screen-play");if(a){a.querySelectorAll(".double-flash-overlay").forEach(n=>n.remove());const s=document.createElement("div");s.className=`double-flash-overlay flash-${t}`,a.appendChild(s),window.setTimeout(()=>s.remove(),360+t*70)}}function ae(){var e,t;o.dreadTimer!==null&&(window.clearTimeout(o.dreadTimer),o.dreadTimer=null),o.dreadIdx=null,(e=document.querySelector(".screen-play"))==null||e.classList.remove("dread-active"),(t=document.querySelector(".collector"))==null||t.classList.remove("dread-tighten"),document.querySelectorAll(".cell.dread-hold").forEach(i=>i.classList.remove("dread-hold"))}function ne(e,t=280){var n;ae();const i=o.run;if(!i||i.phase!=="playing"||i.ticket.ended||(n=i.ticket.cells[e])!=null&&n.revealed)return;o.dreadIdx=e,L.playDreadBeat(t);const l=document.querySelector(".screen-play"),a=document.querySelector(".collector"),s=document.querySelector(`.cell[data-idx="${e}"]`);l==null||l.classList.add("dread-active"),o.settings.reducedMotion||a==null||a.classList.add("dread-tighten"),s==null||s.classList.add("dread-hold"),o.dreadTimer=window.setTimeout(()=>{ae(),oe(e)},t)}function de(e,t,i){const l=e.getBoundingClientRect(),a=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),s=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==a||e.height!==s)&&(e.width=a,e.height=s);const n=e.getContext("2d");if(!n)return;n.globalCompositeOperation="source-over";const r=n.createLinearGradient(0,0,a,s);r.addColorStop(0,"#8d877c"),r.addColorStop(.22,"#b9b4a8"),r.addColorStop(.41,"#e2ddd2"),r.addColorStop(.54,"#c4beb2"),r.addColorStop(.77,"#8a8479"),r.addColorStop(1,"#6c665c"),n.fillStyle=r,n.fillRect(0,0,a,s);const d=n.createLinearGradient(a*.08,0,a*.92,s);d.addColorStop(0,"rgba(255, 252, 242, 0)"),d.addColorStop(.45,"rgba(255, 252, 242, 0.28)"),d.addColorStop(.52,"rgba(255, 252, 242, 0.05)"),d.addColorStop(1,"rgba(255, 252, 242, 0)"),n.fillStyle=d,n.fillRect(0,0,a,s);let m=i*2654435761>>>0;const f=()=>{m=m+1831565813|0;let h=Math.imul(m^m>>>15,1|m);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296};n.save();for(let h=1;h<s;h+=2.2){const x=f()>.48;n.strokeStyle=x?`rgba(255, 252, 244, ${(.06+f()*.11).toFixed(2)})`:`rgba(32, 28, 22, ${(.05+f()*.09).toFixed(2)})`,n.lineWidth=.8+f()*.6,n.beginPath(),n.moveTo(0,h),n.lineTo(a,h-a*.045+(f()-.5)*1.6),n.stroke()}n.restore(),n.save(),n.strokeStyle="rgba(42, 38, 32, 0.11)",n.lineWidth=Math.max(1,a*.0065);const g=Math.max(9,Math.round(a*.13));for(let h=-s;h<a+s;h+=g)n.beginPath(),n.moveTo(h,0),n.lineTo(h+s*.72,s),n.stroke(),n.beginPath(),n.moveTo(h+s*.72,0),n.lineTo(h,s),n.stroke();const S=a*.5,c=s*.5,u=Math.max(6,Math.min(a,s)*.22),v=u*.32,k=(h,x,p)=>{n.beginPath();for(let w=0;w<8;w++){const y=w*Math.PI/4,C=w%2===0?u:v,$=S+h+Math.cos(y)*C,N=c+x+Math.sin(y)*C;w===0?n.moveTo($,N):n.lineTo($,N)}n.closePath(),n.fillStyle=p,n.fill()};k(1,1,"rgba(255, 250, 238, 0.30)"),k(-.8,-.8,"rgba(38, 33, 26, 0.20)"),n.fillStyle="rgba(38, 33, 26, 0.16)";for(const[h,x]of[[-1,0],[1,0]])n.beginPath(),n.arc(S+h*(u+7),c+x*4,1.5,0,Math.PI*2),n.fill();n.restore();for(let h=0;h<38;h++){n.fillStyle=f()>.45?"rgba(30, 24, 18, 0.18)":"rgba(255, 250, 238, 0.18)";const x=1+f()*1.7;n.fillRect(f()*a,f()*s,x,x)}const T=n.createRadialGradient(a*.5,s*.5,Math.min(a,s)*.25,a*.5,s*.5,Math.max(a,s)*.72);if(T.addColorStop(0,"rgba(42, 32, 18, 0)"),T.addColorStop(1,"rgba(34, 24, 12, 0.28)"),n.fillStyle=T,n.fillRect(0,0,a,s),t){const h=n.createLinearGradient(a*.12,0,a*.88,0);h.addColorStop(0,"rgba(14, 11, 18, 0)"),h.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),h.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),h.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),h.addColorStop(1,"rgba(14, 11, 18, 0)"),n.fillStyle=h,n.fillRect(0,0,a,s);for(let x=0;x<9;x++){const p=a*(.18+f()*.64);n.strokeStyle="rgba(10, 8, 14, 0.26)",n.lineWidth=1.4+f()*2.2,n.beginPath(),n.moveTo(p,0),n.lineTo(p+(f()-.5)*6,s),n.stroke()}}const b=Math.max(1.5,Math.min(a,s)*.032);n.strokeStyle="rgba(255, 252, 242, 0.58)",n.lineWidth=b,n.beginPath(),n.moveTo(b*.5,s-b*.5),n.lineTo(b*.5,b*.5),n.lineTo(a-b*.5,b*.5),n.stroke(),n.strokeStyle="rgba(18, 14, 10, 0.62)",n.lineWidth=b,n.beginPath(),n.moveTo(a-b*.5,b*.5),n.lineTo(a-b*.5,s-b*.5),n.lineTo(b*.5,s-b*.5),n.stroke()}function _(e,t,i,l,a){const s=e.getContext("2d");if(!s)return 0;const n=e.getBoundingClientRect(),r=e.width/Math.max(1,n.width),d=e.height/Math.max(1,n.height),m=l-t,f=a-i,g=Math.max(.5,Math.hypot(m,f)),S=Math.atan2(f,m),c=-f/g,u=m/g,v=15*r;s.save(),s.globalCompositeOperation="source-atop",s.lineCap="round",s.lineJoin="round",s.strokeStyle="rgba(18, 14, 10, 0.72)",s.lineWidth=v+3.6*r,s.beginPath(),s.moveTo((t+c*.8)*r,(i+u*.8+1)*d),s.lineTo((l+c*.8)*r,(a+u*.8+1)*d),s.stroke(),s.strokeStyle="rgba(214, 210, 200, 0.86)",s.lineWidth=v+2.4*r,s.beginPath(),s.moveTo((t-c*.7)*r,(i-u*.7-.6)*d),s.lineTo((l-c*.7)*r,(a-u*.7-.6)*d),s.stroke(),s.restore(),s.save(),s.globalCompositeOperation="destination-out",s.lineCap="round",s.lineJoin="round",s.lineWidth=v,s.beginPath(),s.moveTo(t*r,i*d),s.lineTo(l*r,a*d),s.stroke();const k=Math.max(2,Math.ceil(g/5));for(let y=0;y<=k;y++){const C=y/k,$=Math.sin(y*17.3+t*.83+i*.47),N=$>=0?1:-1,X=(t+m*C+c*N*(6.2+Math.abs($)*2.2))*r,Z=(i+f*C+u*N*(6.2+Math.abs($)*2.2))*d;s.beginPath(),s.arc(X,Z,(1.8+Math.abs($)*1.4)*r,0,Math.PI*2),s.fill()}s.restore(),s.save(),s.globalCompositeOperation="source-atop";const T=Math.min(4,Math.max(1,Math.floor(g/12)));for(let y=0;y<T;y++){const C=(y+.4)/T,$=y%2===0?1:-1,N=Math.sin(y*11.7+t*.5+i*.3),X=(t+m*C+c*$*(8.4+Math.abs(N)*1.4))*r,Z=(i+f*C+u*$*(8.4+Math.abs(N)*1.4))*d;s.save(),s.translate(X,Z),s.rotate(S+$*(.4+N*.3)),s.fillStyle="rgba(20, 16, 12, 0.78)",s.fillRect(-1.8*r,.4*d,3.6*r,1.1*d),s.fillStyle="rgba(220, 216, 206, 0.90)",s.fillRect(-1.9*r,-.8*d,3.8*r,1.2*d),s.restore()}s.restore();const b=s.getImageData(0,0,e.width,e.height).data;let h=0,x=0;const p=Math.max(1,Math.floor(e.width/10)),w=Math.max(1,Math.floor(e.height/7));for(let y=Math.floor(w/2);y<e.height;y+=w)for(let C=Math.floor(p/2);C<e.width;C+=p)x++,b[(y*e.width+C)*4+3]<30&&h++;return x>0?h/x:0}function oe(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=De(t,e);if(i){if(o.lastRevealAt=performance.now(),P(t),L.playScratch(),i.busted){o.himArmed=!1,L.playVoid();const l=Se(o.meta,{busted:!0});l.length>0&&(o.stampUnlockQueue.push(...l),t.unlockedStampPool=[...o.meta.unlockedStamps],P(t)),l.length>0||t.phase==="lost"?E():D({burnedStart:!0,debtPenaltyFlash:!i.ironNerveSaved}),i.ironNerveSaved?(q("IRON NERVE!","gold",2),I(["IRON NERVE! Pot lost, but your tab and streak were spared."],4600)):(q("VOID!","red",2),I(["VOID! Pot lost and your tab grew. Streak reset."],4600));return}if(i.paired){L.playDouble(i.pairCount),je(i.pairCount),i.inkedCol!==null&&Ae(380);const l=i.mult===3?"TRIPLE!":"DOUBLE!";D({potBump:!0,pairedIdx:e}),q(l,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,P(t),I(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else D({potBump:!0}),t.ticket.scratches===1&&o.caption.length===2&&I(o.caption,2200)}}function ze(e){const t=o.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;o.himArmed=!1,Qe(i.col,i.row,320);const l=qe(t,e);l&&(P(t),l.hitVoid?(L.playHimFlinch(),We("flinch"),D({potBump:!0}),q(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),I(["He hit his own VOID. Your pot multiplied."],3800)):(L.playHimTake(),D({}),q("HE TOOK HALF","red",1),I(["Prize under the foil. He took half your pot."],3800)))}function Ye(){const e=o.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;o.himArmed=!1;const t=Me(e);if(!t)return;let i=[];(t.debtCleared||t.runWon)&&(i=Se(o.meta,{debtCleared:t.debtCleared,wonLevelId:t.runWon?e.levelId:void 0}),i.length>0&&(o.stampUnlockQueue.push(...i),e.unlockedStampPool=[...o.meta.unlockedStamps])),P(e),L.playCashOut(),i.length>0||e.phase==="won"||e.phase==="lost"?E():D({burnedStart:!0}),q(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,P(e),I(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200))}function Xe(){const e=o.run;if(!e||e.phase!=="ticket_end")return;F(),L.playClick(),He(e),o.himArmed=!1;const t=e.phase==="playing"&&Le(e)&&!e.seen.him;t&&(e.seen.him=!0),P(e),E(),t?I(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):I([],0)}function Ze(e){const t=o.run;t&&(L.playDouble(2),F(),_e(t,e),o.himArmed=!1,I([],0),P(t),E())}function j(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function D(e){const t=o.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){E();return}const i=j(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),i&&l.classList.add(i));const a=document.querySelector(".booth");a&&(a.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&a.classList.add("pot-"+i));const s=document.querySelector("[data-pot]");s&&(s.textContent=`$${t.ticket.pot}`,e.potBump&&(s.classList.remove("pot-bump"),s.offsetWidth,s.classList.add("pot-bump"),window.setTimeout(()=>s.classList.remove("pot-bump"),220)));const n=document.querySelector("[data-left]");n&&(n.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(n.classList.remove("debt-penalty"),n.offsetWidth,n.classList.add("debt-penalty"),window.setTimeout(()=>n.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((c,u)=>c.classList.toggle("lit",u<t.streak));const d=document.querySelector(".ticket-stack");d&&(d.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const m=document.querySelector(".ticket-header");m&&(m.innerHTML=Ie(t));for(let c=0;c<3;c++){const u=document.querySelector(`.col-ink-wash.col-${c}`);u&&u.classList.toggle("active",t.ticket.inkedCols[c])}const f=document.querySelector(".ticket-paper");f&&f.classList.toggle("armed-mode",o.himArmed);for(const c of t.ticket.cells){const u=document.querySelector(`.cell[data-idx="${c.idx}"]`);if(!u)continue;const v=u.classList.contains("inked-cell"),k=t.ticket.inkedCols[c.col];u.classList.toggle("inked-cell",k),u.classList.toggle("revealed",c.revealed),u.classList.toggle("by-him",c.byHim),u.classList.toggle("burned",c.burnedReveal),u.classList.toggle("void-hit",c.revealed&&!c.burnedReveal&&c.kind==="void");const T=c.revealed&&!c.byHim&&!c.burnedReveal&&we(t.ticket,c.kind);u.classList.toggle("unmatched",T),e.pairedIdx===c.idx&&(u.classList.add("paired-flash"),window.setTimeout(()=>u.classList.remove("paired-flash"),400));const b=u.querySelector(".sym-wrap");b&&b.dataset.kind!==c.kind&&(b.dataset.kind=c.kind,b.innerHTML=Ce(c.kind));const h=u.querySelector(".foil-canvas");h&&(c.revealed?c.burnedReveal&&e.burnedStart?(h.classList.add("burning"),window.setTimeout(()=>h.remove(),540)):h.classList.contains("burning")||h.remove():k&&!v&&de(h,!0,t.seed+c.idx*17))}const g=document.querySelector("[data-him-toggle]");if(g){const c=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;g.disabled=!c,g.classList.toggle("armed",o.himArmed&&c);const u=g.querySelector(".him-uses-pips");if(u){const v=t.stamps.includes("him_twice")?2:1;u.innerHTML=Array.from({length:v},(k,T)=>`<span class="him-pip ${T<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const S=document.querySelector("[data-cash-btn]");S&&(t.phase==="ticket_end"?(S.disabled=!1,S.classList.add("next-mode"),S.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(S.disabled=t.ticket.pot<=0,S.classList.remove("next-mode"),S.textContent="CASH OUT"))}function Ie(e){const t=[0,1,2].map(l=>{const a=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:a},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function Je(e,t){let i=!1,l=0,a=0,s=0,n=0,r=0,d=0,m=0,f=!1;const g=c=>{const u=e.getBoundingClientRect();return{x:c.clientX-u.left,y:c.clientY-u.top}};e.addEventListener("pointerdown",c=>{var k,T;const u=o.run;if(!u||u.phase!=="playing"||u.ticket.ended||(k=u.ticket.cells[t])!=null&&k.revealed||o.dreadIdx!==null)return;if(c.preventDefault(),H(),o.himArmed){ze(t);return}i=!0,f=!1,m=r=performance.now(),d=0;const v=g(c);l=s=v.x,a=n=v.y,(T=e.setPointerCapture)==null||T.call(e,c.pointerId),_(e,v.x,v.y,v.x+1.2,v.y+.6),se(c.clientX,c.clientY,3)}),e.addEventListener("pointermove",c=>{var w;if(!i||f)return;c.preventDefault();const u=performance.now(),v=g(c),k=v.x-s,T=v.y-n,b=Math.hypot(k,T);if(b<1.5)return;const h=Math.max(.008,(u-r)/1e3),x=b/h;r=u,L.updateScrape(x),d+=b;const p=_(e,s,n,v.x,v.y);if(s=v.x,n=v.y,b>4&&se(c.clientX,c.clientY,b>11?4:2,k*3,T*2),p>=.52||d>=195){f=!0,i=!1,L.stopScrape();const y=o.run,C=u-o.lastRevealAt<900;!!y&&(y.ticket.pot>0||y.ticket.inkedCols[((w=y.ticket.cells[t])==null?void 0:w.col)??0]||y.ticket.scratches>=1)&&!C&&(p>=.45||u-m>=200)?ne(t,320):oe(t)}});const S=()=>{var k;if(L.stopScrape(),!i||f)return;i=!1;const c=performance.now(),u=c-m;if(Math.hypot(s-l,n-a)<12&&u<260||d>=28){f=!0;const T=o.run,b=c-o.lastRevealAt<900;!!T&&(T.ticket.pot>0||T.ticket.inkedCols[((k=T.ticket.cells[t])==null?void 0:k.col)??0])&&!b&&d>=28&&u>=220?ne(t,320):oe(t)}};e.addEventListener("pointerup",S),e.addEventListener("pointercancel",()=>{L.stopScrape(),i=!1})}function ve(){return o.settingsOpen?`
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
        <div class="stamp-choices">${e.stampChoices.map(i=>{const l=le[i];return`
        <button class="stamp-card" data-pick-stamp="${i}">
          <div class="stamp-card-name">${l.name}</div>
          <div class="stamp-card-desc">${l.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}const $e=["I","II","III","IV","V","VI"];function tt(){return o.levelSelectOpen?`
    <div class="modal-backdrop" data-level-select-modal>
      <div class="modal-card level-select-card">
        <div class="modal-eyebrow">THE LEDGER</div>
        <h2 class="modal-title">SELECT LEVEL</h2>
        <div class="level-list">${O.map(t=>{const i=t.id<=o.meta.highestUnlockedLevel,l=t.id===o.meta.selectedLevel;return`
      <button
        class="level-row ${i?"unlocked":"locked"} ${l?"selected":""}"
        data-select-level="${t.id}"
        ${i?"":"disabled"}
      >
        <div class="level-row-top">
          <span class="level-roman">LEVEL ${$e[t.id-1]??t.id}</span>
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
  `:""}function te(){if(o.stampUnlockQueue.length===0)return"";const e=o.stampUnlockQueue[0],t=le[e];return`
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
  `}function it(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won",i=t&&e.levelId<O.length,l=i?V(e.levelId+1):null;return`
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
  `}function E(){var f,g,S,c,u,v,k,T,b,h,x;F(),ae();const e=o.settings.reducedMotion?"reduced-motion":"";if(o.screen==="menu"){const p=xe()!==null;M.innerHTML=`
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
        ${ve()}
        ${te()}
      </div>
    `,ie(),(f=M.querySelector("[data-start]"))==null||f.addEventListener("click",Ue),(g=M.querySelector("[data-continue]"))==null||g.addEventListener("click",Ke),(S=M.querySelector("[data-open-levels]"))==null||S.addEventListener("click",()=>{L.playClick(),o.levelSelectOpen=!0,E()}),(c=M.querySelector("[data-close-levels]"))==null||c.addEventListener("click",()=>{L.playClick(),o.levelSelectOpen=!1,E()}),M.querySelectorAll("[data-select-level]").forEach(w=>{w.addEventListener("click",()=>{const y=Number(w.dataset.selectLevel);y>=1&&y<=o.meta.highestUnlockedLevel&&(L.playClick(),o.meta.selectedLevel=y,re(o.meta),E())})}),(u=M.querySelector("[data-play-selected-level]"))==null||u.addEventListener("click",()=>{W(o.meta.selectedLevel)});return}if(o.screen==="intro"){const p=V(o.pendingLevelId||o.meta.selectedLevel||1);M.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-intro">
          <div class="intro-bg-booth">
            <img class="menu-collector-art" src="./art/collector-rest.jpg" alt="" />
          </div>
          <div class="intro-card" data-level-intro-card>
            <div class="intro-eyebrow">LEVEL ${$e[p.id-1]??p.id}</div>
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
    `,ie(),(v=M.querySelector("[data-deal-level]"))==null||v.addEventListener("click",fe);return}if(o.screen==="plot"){M.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(k=M.querySelector("[data-plot-advance]"))==null||k.addEventListener("click",fe);return}const t=o.run,i=Le(t),l=t.stamps.includes("him_twice")?2:1,a=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,s=t.phase==="ticket_end",n=Array.from({length:R.maxStreak},(p,w)=>`<span class="notch ${w<t.streak?"lit":""}"></span>`).join(""),r=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),d=t.stamps.map(p=>`<span class="stamp-seal" title="${le[p].name}"></span>`).join(""),m=t.ticket.cells.map(p=>{const w=t.ticket.inkedCols[p.col],y=p.revealed&&!p.byHim&&!p.burnedReveal&&we(t.ticket,p.kind);return`
        <div class="${["cell",w?"inked-cell":"",p.revealed?"revealed":"",p.byHim?"by-him":"",p.burnedReveal?"burned":"",p.revealed&&!p.burnedReveal&&p.kind==="void"?"void-hit":"",y?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${p.idx}">
          <div class="sym-wrap" data-kind="${p.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${Ce(p.kind)}
          </div>
          ${p.revealed?"":`<canvas class="foil-canvas" data-foil="${p.idx}"></canvas>`}
        </div>
      `}).join("");M.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${j(t.ticket.pot)?"pot-"+j(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="collector ${j(t.ticket.pot)} ${t.ticket.pairsHit>0?"double-lean-"+Math.min(3,t.ticket.pairsHit):""}">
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
              <div class="streak-notches" aria-label="Streak">${n}</div>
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
              <div class="ticket-header">${Ie(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${m}
              </div>
            </div>
          </div>

          <div class="caption-strip ${o.caption.length?"":"hidden"}">
            ${o.caption.map(p=>`<p>${Ee(p)}</p>`).join("")}
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${o.himArmed&&a?"armed":""}" data-him-toggle ${a?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(p,w)=>`<span class="him-pip ${w<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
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
      ${et(t)}
      ${it(t)}
      ${ve()}
      ${te()}
    </div>
  `,ie(),requestAnimationFrame(()=>{M.querySelectorAll(".foil-canvas").forEach(w=>{const y=Number(w.dataset.foil),C=t.ticket.cells[y];!C||C.revealed||(de(w,t.ticket.inkedCols[C.col],t.seed+y*17),Je(w,y))})}),(T=M.querySelector("[data-him-toggle]"))==null||T.addEventListener("click",()=>{!o.run||o.run.phase!=="playing"||o.run.ticket.himUsesLeft<=0||(H(),L.playClick(),o.himArmed=!o.himArmed,o.himArmed&&!o.run.seen.him?(o.run.seen.him=!0,P(o.run),I(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):o.himArmed&&I(["Tap a covered square for him to scratch."],3200),D({}))}),(b=M.querySelector("[data-cash-btn]"))==null||b.addEventListener("click",()=>{o.run&&(H(),o.run.phase==="ticket_end"?Xe():Ye())}),M.querySelectorAll("[data-pick-stamp]").forEach(p=>{p.addEventListener("click",()=>{const w=p.dataset.pickStamp;Ze(w)})}),(h=M.querySelector("[data-new-run]"))==null||h.addEventListener("click",()=>{var p;ue(),W(((p=o.run)==null?void 0:p.levelId)??o.meta.selectedLevel)}),(x=M.querySelector("[data-next-level]"))==null||x.addEventListener("click",p=>{const w=Number(p.currentTarget.dataset.nextLevel)||1;ue(),W(w)})}function ie(){var t,i,l,a,s;(t=M.querySelector("[data-dismiss-stamp-unlock]"))==null||t.addEventListener("click",()=>{L.playClick(),o.stampUnlockQueue.shift(),E()}),(i=M.querySelector("[data-open-settings]"))==null||i.addEventListener("click",()=>{L.playClick(),o.settingsOpen=!0,E()}),(l=M.querySelector("[data-close-settings]"))==null||l.addEventListener("click",()=>{L.playClick(),o.settingsOpen=!1,E()}),(a=M.querySelector("[data-back-menu]"))==null||a.addEventListener("click",()=>{L.playClick(),o.settingsOpen=!1,o.screen="menu",E()});const e=M.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const n=Number(e.value)/100;o.settings.volume=n,L.setVolume(n),he(o.settings)}),(s=M.querySelector("[data-motion-toggle]"))==null||s.addEventListener("click",()=>{o.settings.reducedMotion=!o.settings.reducedMotion,he(o.settings),E()})}window.__vt={getState:()=>({screen:o.screen,run:o.run,himArmed:o.himArmed,meta:o.meta,stampUnlockQueue:o.stampUnlockQueue}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return _(t,i.width*.14,i.height*.22,i.width*.8,i.height*.28),_(t,i.width*.82,i.height*.28,i.width*.2,i.height*.42),_(t,i.width*.24,i.height*.44,i.width*.72,i.height*.38),se(i.left+i.width*.56,i.top+i.height*.42,10,18,12),!0},triggerDread:(e,t=320)=>(ne(e,t),!0),getAudioTap:()=>L.getAudioTap()};E();
