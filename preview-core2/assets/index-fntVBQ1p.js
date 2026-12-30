var ge=Object.defineProperty;var ve=(e,t,i)=>t in e?ge(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var O=(e,t,i)=>ve(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))l(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const oe={coffee_triple:{id:"coffee_triple",name:"COFFEE TRIPLE",desc:"Coffee pairs triple your pot."},ink_50:{id:"ink_50",name:"HEAVY INK",desc:"Inked prizes pay a bonus."},him_triple:{id:"him_triple",name:"BACKFIRE",desc:"A VOID he scratches triples your pot."},him_twice:{id:"him_twice",name:"SECOND COIN",desc:"Make him scratch twice per ticket."}},ye=["coffee_triple","ink_50","him_triple","him_twice"],M={debts:[220,600,1050],ticketsPerDebt:4,basePrize:10,inkPrize:30,inkStampPrize:50,voidTabPenalty:50,maxStreak:5,cols:3},D="void_ticket_core2_save_v1",ne="void_ticket_core2_settings_v1";function B(e){let t=e.rngState+1831565813|0;e.rngState=t>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const be=["pump","pump","pump","pump","pump","oil","oil","oil","oil","oil","coffee","coffee","coffee","coffee","void"];function j(e,t){const i=[...be];for(let a=i.length-1;a>0;a--){const s=Math.floor(B(e)*(a+1));[i[a],i[s]]=[i[s],i[a]]}return{cells:i.map((a,s)=>({idx:s,col:s%M.cols,row:Math.floor(s/M.cols),kind:a,revealed:!1,byHim:!1,addedVoid:!1,burnedReveal:!1})),inkedCols:[!1,!1,!1],colAddedVoids:[0,0,0],baseVoidLeft:1,pot:0,himUsesLeft:t.includes("him_twice")?2:1,scratches:0,pairsHit:0,symbolCounts:{pump:0,oil:0,coffee:0},ended:!1,busted:!1,cashedOut:!1,lastCashOut:0}}function le(e){return e.debtIndex>0||e.totalTicketsPlayed>1}function we(e){const t=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,i={rngState:t||1},l=j(i,[]);return l.himUsesLeft=0,{version:1,seed:t||1,rngState:i.rngState,debtIndex:0,remaining:M.debts[0],ticketsLeft:M.ticketsPerDebt,streak:1,stamps:[],stampChoices:[],phase:"playing",ticket:l,seen:{intro:!1,ink:!1,him:!1,streak:!1},totalTicketsPlayed:1,totalBusts:0}}function re(e,t){if(t==="void")return!1;const i=e.symbolCounts[t];return i===1||i===3}function ce(e){for(const t of e.cells)t.revealed||(t.revealed=!0,t.burnedReveal=!0)}function Se(e,t){if(e.phase!=="playing"||e.ticket.ended)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;if(i.revealed=!0,e.ticket.scratches++,i.kind==="void")return i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1),e.ticket.pot=0,e.ticket.ended=!0,e.ticket.busted=!0,e.streak=1,e.remaining+=M.voidTabPenalty,e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.totalBusts++,ce(e.ticket),e.phase=e.ticketsLeft===0?"lost":"ticket_end",{busted:!0,paired:!1,pairCount:e.ticket.pairsHit,mult:1,prizeAdded:0,inkedCol:null,voidPlacedCol:null,debtCleared:!1,kind:"void"};const l=i.kind,o=(e.ticket.inkedCols[i.col]?e.stamps.includes("ink_50")?M.inkStampPrize:M.inkPrize:M.basePrize)*e.streak;e.ticket.pot+=o,e.ticket.symbolCounts[l]++;const u=e.ticket.symbolCounts[l];let m=!1,y=1,k=null,w=null;if(u===2||u===4){m=!0,e.ticket.pairsHit++,y=l==="coffee"&&e.stamps.includes("coffee_triple")?3:2,e.ticket.pot*=y,e.ticket.inkedCols[i.col]=!0,k=i.col;let r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void"&&c.col===i.col);if(r.length===0&&(r=e.ticket.cells.filter(c=>!c.revealed&&c.kind!=="void")),r.length>0){const c=r[Math.floor(B(e)*r.length)];c.kind="void",c.addedVoid=!0,e.ticket.colAddedVoids[c.col]++,w=c.col}}return e.ticket.cells.some(r=>!r.revealed)||de(e),{busted:!1,paired:m,pairCount:e.ticket.pairsHit,mult:y,prizeAdded:o,inkedCol:k,voidPlacedCol:w,debtCleared:e.remaining<=0,kind:l}}function Le(e,t){if(e.phase!=="playing"||e.ticket.ended||e.ticket.himUsesLeft<=0)return null;const i=e.ticket.cells[t];if(!i||i.revealed)return null;i.revealed=!0,i.byHim=!0,e.ticket.himUsesLeft--;const l=e.ticket.pot;if(i.kind==="void"){i.addedVoid?e.ticket.colAddedVoids[i.col]=Math.max(0,e.ticket.colAddedVoids[i.col]-1):e.ticket.baseVoidLeft=Math.max(0,e.ticket.baseVoidLeft-1);const a=e.stamps.includes("him_triple")?3:2;return e.ticket.pot*=a,{hitVoid:!0,mult:a,potBefore:l,potAfter:e.ticket.pot,kind:"void"}}else return e.ticket.pot=Math.floor(e.ticket.pot/2),{hitVoid:!1,mult:.5,potBefore:l,potAfter:e.ticket.pot,kind:i.kind}}function de(e){if(e.phase!=="playing"||e.ticket.ended||e.ticket.pot<=0)return null;const t=e.ticket.pot;e.ticket.lastCashOut=t,e.ticket.pot=0,e.ticket.ended=!0,e.ticket.cashedOut=!0,e.remaining=Math.max(0,e.remaining-t),e.ticketsLeft=Math.max(0,e.ticketsLeft-1),e.streak=Math.min(M.maxStreak,e.streak+1),ce(e.ticket);const i=e.remaining<=0;let l=!1;if(i)if(e.debtIndex>=M.debts.length-1)e.phase="won",l=!0;else{const a=ye.filter(m=>!e.stamps.includes(m)),s=Math.floor(B(e)*a.length),o=a.splice(s,1)[0],u=a[Math.floor(B(e)*a.length)];e.stampChoices=[o,u],e.phase="ticket_end"}else e.ticketsLeft===0?e.phase="lost":e.phase="ticket_end";return{banked:t,debtCleared:i,runWon:l}}function Me(e){if(e.phase==="ticket_end"){if(e.remaining<=0){e.debtIndex>=M.debts.length-1?e.phase="won":e.phase="stamp_pick";return}if(e.ticketsLeft<=0){e.phase="lost";return}e.ticket=j(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing"}}function xe(e,t){return e.phase!=="stamp_pick"||!e.stampChoices.includes(t)?!1:(e.stamps.push(t),e.stampChoices=[],e.debtIndex++,e.remaining=M.debts[e.debtIndex],e.ticketsLeft=M.ticketsPerDebt,e.streak=1,e.ticket=j(e,e.stamps),e.totalTicketsPlayed++,e.phase="playing",!0)}function A(e){try{e.phase==="won"||e.phase==="lost"?localStorage.removeItem(D):localStorage.setItem(D,JSON.stringify(e))}catch{}}function pe(){try{const e=localStorage.getItem(D);if(!e)return null;const t=JSON.parse(e);return!t||t.version!==1||!t.ticket||!Array.isArray(t.ticket.cells)||t.phase==="won"||t.phase==="lost"?null:t}catch{return null}}function Ce(){try{localStorage.removeItem(D)}catch{}}class Te{constructor(){O(this,"ctx",null);O(this,"buffers",new Map);O(this,"ambientStarted",!1);O(this,"ambientGain",null);O(this,"volume",.7)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.volume*.18,this.ctx.currentTime,.08)}ensureCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}async preload(){const t=this.ensureCtx();if(!t)return;const i=[["scratch","./audio/scratch.wav"],["stamp","./audio/stamp.wav"],["tray","./audio/tray.wav"],["hum","./audio/hum.mp3"],["rain","./audio/rain.mp3"],["thunder","./audio/thunder.mp3"]];await Promise.all(i.map(async([l,a])=>{if(!this.buffers.has(l))try{const s=await fetch(a);if(!s.ok)return;const o=await s.arrayBuffer(),u=await t.decodeAudioData(o);this.buffers.set(l,u)}catch{}}))}startAmbience(){if(this.ambientStarted)return;const t=this.ensureCtx();if(!t)return;const i=this.buffers.get("hum"),l=this.buffers.get("rain");if(!i&&!l)return;this.ambientStarted=!0;const a=t.createGain();a.gain.value=this.volume*.18,a.connect(t.destination),this.ambientGain=a;for(const s of[i,l]){if(!s)continue;const o=t.createBufferSource();o.buffer=s,o.loop=!0,o.connect(a),o.start()}}playOne(t,i,l=1){if(this.volume<=.001)return;const a=this.ensureCtx();if(!a)return;const s=this.buffers.get(t);if(!s)return;const o=a.createBufferSource();o.buffer=s,o.playbackRate.value=l;const u=a.createGain();u.gain.value=this.volume*i,o.connect(u),u.connect(a.destination),o.start()}playScratch(){this.playOne("scratch",.55,.96+Math.random()*.12)}playDouble(t){const i=Math.min(1.65,1+(t-1)*.16),l=Math.min(1,.65+(t-1)*.12);this.playOne("stamp",l,i)}playVoid(){this.playOne("thunder",.75,.9),this.playOne("stamp",.85,.65)}playHimFlinch(){this.playOne("stamp",.8,1.38),this.playOne("tray",.5,1.15)}playHimTake(){this.playOne("tray",.6,.85)}playCashOut(){this.playOne("tray",.65,1.05),this.playOne("stamp",.6,1.18)}playClick(){this.playOne("tray",.35,1.4)}}const R=`
  <g opacity="0.22" fill="#2b2116">
    <circle cx="14" cy="14" r="1.1"/><circle cx="84" cy="18" r="0.9"/>
    <circle cx="29" cy="68" r="1.2"/><circle cx="77" cy="64" r="1.0"/>
    <circle cx="63" cy="16" r="0.8"/><circle cx="42" cy="72" r="0.9"/>
  </g>
`,V=`
  <!-- Slight print misregistration shadow plate -->
  <path d="M19.5 20 Q19.5 10.5 29.5 10.5 L73.5 10.5 Q83.5 10.5 83.5 20 L83.5 24 L19.5 24 Z" fill="#5e472d" opacity="0.45"/>
  <!-- Main dark stamped top cap -->
  <path d="M18 19 Q18 9 28 9 L72 9 Q82 9 82 19 L82 23.5 L18 23.5 Z" fill="#1d1814"/>
  <rect x="24" y="13.5" width="52" height="3.5" rx="1" fill="#463a2c" opacity="0.8"/>
  <line x1="22" y1="21.5" x2="78" y2="21.5" stroke="#0d0a08" stroke-width="1.2" stroke-dasharray="6 3"/>
`;function ue(e){switch(e){case"pump":return`<svg viewBox="0 0 100 80" class="sym-svg sym-pump" aria-label="Gas Pump">
        ${R}
        ${V}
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
        ${R}
        ${V}
        <!-- Misregistered ochre/olive plate -->
        <path d="M24 25 L80 25 L76 72 L28 72 Z" fill="#39493f" opacity="0.35"/>
        <path d="M22 23.5 L78 23.5 L74 70.5 L26 70.5 Z" fill="#313d36" stroke="#18130f" stroke-width="2.4"/>
        <path d="M76 30 L90 22 L87 38 L75 42 Z" fill="#1f1c18"/>
        <path d="M51.5 32.5 C51.5 32.5 62.5 46 62.5 54 A11 11 0 1 1 40.5 54 C40.5 46 51.5 32.5 51.5 32.5 Z" fill="#9e7226" opacity="0.4"/>
        <path d="M50 31 C50 31 61 45 61 53 A11 11 0 1 1 39 53 C39 45 50 31 50 31 Z" fill="#b88832" stroke="#18130f" stroke-width="2"/>
        <path d="M46 53 A4 4 0 0 0 50 58" fill="none" stroke="#dcc38b" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20" y="68.5" width="60" height="5.5" rx="1.5" fill="#1d1814"/>
      </svg>`;case"coffee":return`<svg viewBox="0 0 100 80" class="sym-svg sym-coffee" aria-label="Coffee Cup">
        ${R}
        ${V}
        <!-- Misregistered sleeve plate -->
        <path d="M27 37.5 L77 37.5 L75 57.5 L29 57.5 Z" fill="#6b3e20" opacity="0.35"/>
        <path d="M23 23.5 L77 23.5 L70 71.5 L30 71.5 Z" fill="#baa57c" stroke="#1d1814" stroke-width="2.4"/>
        <path d="M25 36 L75 36 L73 56 L27 56 Z" fill="#633b20" stroke="#1d1814" stroke-width="2"/>
        <circle cx="50" cy="46" r="5.8" fill="#c7b289" stroke="#1d1814" stroke-width="1.8"/>
        <path d="M76 32 Q88 32 88 45 Q88 56 74 56" fill="none" stroke="#1d1814" stroke-width="4.2" stroke-linecap="round"/>
      </svg>`;case"void":return`<svg viewBox="0 0 100 80" class="sym-svg sym-void" aria-label="VOID">
        ${R}
        ${V}
        <rect x="16" y="23.5" width="68" height="48.5" rx="2.5" fill="#120d0d" stroke="#75211c" stroke-width="2.4"/>
        <path d="M24 31 L76 64 M76 31 L24 64" stroke="#591815" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Slight misregistered stamp echo -->
        <text x="51.5" y="56.5" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#5e1612" opacity="0.65">VOID</text>
        <text x="50" y="55" text-anchor="middle" font-family="'Bebas Neue', sans-serif" font-size="29" letter-spacing="2.5" fill="#c94336">VOID</text>
      </svg>`}}const b=new Te;function Ae(){var t;try{const i=localStorage.getItem(ne);if(i){const l=JSON.parse(i);return{volume:typeof l.volume=="number"?Math.max(0,Math.min(1,l.volume)):.7,reducedMotion:!!l.reducedMotion}}}catch{}return{volume:.7,reducedMotion:!!(typeof window<"u"&&((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches))}}function Z(e){try{localStorage.setItem(ne,JSON.stringify(e))}catch{}}const n={screen:"menu",run:null,himArmed:!1,settingsOpen:!1,settings:Ae(),caption:[],captionTimer:null};b.setVolume(n.settings.volume);function U(){const e=window.visualViewport,t=e?e.height:window.innerHeight;t>0&&document.documentElement.style.setProperty("--vvh",`${Math.round(t)}px`)}U();window.addEventListener("resize",U);var se;(se=window.visualViewport)==null||se.addEventListener("resize",U);var ae;(ae=window.visualViewport)==null||ae.addEventListener("scroll",U);let F=null;function Ee(){if(!n.run||n.screen!=="play")return;const e=n.run;S.querySelectorAll(".foil-canvas").forEach(t=>{const i=Number(t.dataset.foil),l=e.ticket.cells[i];!l||l.revealed||G(t,e.ticket.inkedCols[l.col],e.seed+i*17)})}window.addEventListener("resize",()=>{F!==null&&window.clearTimeout(F),F=window.setTimeout(Ee,120)});const S=document.getElementById("app");function x(e,t=5200){n.captionTimer!==null&&(window.clearTimeout(n.captionTimer),n.captionTimer=null),n.caption=e,X(),t>0&&(n.captionTimer=window.setTimeout(()=>{n.caption=[],n.captionTimer=null,X()},t))}function X(){const e=document.querySelector(".caption-strip");e&&(n.caption.length===0?(e.classList.add("hidden"),e.innerHTML=""):(e.classList.remove("hidden"),e.innerHTML=n.caption.map(t=>`<p>${he(t)}</p>`).join("")))}function he(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I(){b.preload().then(()=>b.startAmbience())}function $e(){z()}function z(){I(),b.playClick(),n.run=we(),n.himArmed=!1,A(n.run),n.screen="play",T(),n.run.seen.intro=!0,A(n.run),x(["Swipe a square. Matching pairs double your pot.","Hit a VOID and you lose the pot and add to your tab. Cash out anytime."],0)}function Oe(){const e=pe();e&&(I(),b.playClick(),n.run=e,n.himArmed=!1,n.screen="play",n.caption=[],T())}let q=null;function H(){q!==null&&(window.clearTimeout(q),q=null),document.querySelectorAll(".stamp-impact").forEach(e=>{e.style.opacity="0",e.style.display="none",e.remove()})}function _(e,t,i=1){H();const l=document.querySelector(".ticket-stage");if(!l)return;const a=document.createElement("div");a.textContent=e,a.className="stamp-impact "+t+(i>=3?" big-3":i===2?" big-2":""),l.prepend(a);const s=()=>{a.isConnected&&H()};a.addEventListener("animationend",o=>{o.target===a&&o.animationName==="stampSlam"&&s()}),a.addEventListener("animationcancel",o=>{o.target===a&&o.animationName==="stampSlam"&&s()}),a.classList.add("show"),q=window.setTimeout(s,n.settings.reducedMotion?650:1e3)}function me(e){const t=document.querySelector(".collector");t&&(t.classList.remove("flinch","angered"),t.offsetWidth,t.classList.add(e),window.setTimeout(()=>t.classList.remove(e),500))}function fe(e,t,i=440){if(n.settings.reducedMotion)return;const l=document.querySelector(".collector"),a=document.querySelector(`.cell[data-idx="${t*3+e}"]`);if(l&&(l.classList.remove("reaching"),l.offsetWidth,l.classList.add("reaching"),window.setTimeout(()=>{l.classList.remove("reaching")},i)),a){a.querySelectorAll(".him-slash-fx").forEach(o=>o.remove());const s=document.createElement("div");s.className="him-slash-fx",s.innerHTML=`
      <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path class="slash-path s1" d="M 10 14 Q 58 34 110 66" />
        <path class="slash-path s2" d="M 22 8 Q 66 30 106 52" />
        <path class="slash-path s3" d="M 8 28 Q 50 46 96 72" />
      </svg>
    `,a.appendChild(s),window.setTimeout(()=>s.remove(),Math.max(480,i+140))}}function J(e,t,i=4){if(!n.settings.reducedMotion)for(let l=0;l<i;l++){const a=document.createElement("div");a.className="flake",a.style.left=`${e+(Math.random()-.5)*14}px`,a.style.top=`${t+(Math.random()-.5)*14}px`,a.style.setProperty("--dx",`${(Math.random()-.5)*34}px`),a.style.setProperty("--dy",`${14+Math.random()*24}px`),document.body.appendChild(a),window.setTimeout(()=>a.remove(),440)}}function G(e,t,i){const l=e.getBoundingClientRect(),a=Math.max(56,Math.round(l.width*(window.devicePixelRatio||1))),s=Math.max(36,Math.round(l.height*(window.devicePixelRatio||1)));(e.width!==a||e.height!==s)&&(e.width=a,e.height=s);const o=e.getContext("2d");if(!o)return;o.globalCompositeOperation="source-over";const u=o.createLinearGradient(0,0,a,s);u.addColorStop(0,"#8f897e"),u.addColorStop(.24,"#b8b3a8"),u.addColorStop(.42,"#dfdad0"),u.addColorStop(.54,"#c6c0b4"),u.addColorStop(.76,"#8c867b"),u.addColorStop(1,"#6f6a60"),o.fillStyle=u,o.fillRect(0,0,a,s);const m=o.createLinearGradient(a*.1,0,a*.9,s);m.addColorStop(0,"rgba(255, 252, 242, 0)"),m.addColorStop(.46,"rgba(255, 252, 242, 0.24)"),m.addColorStop(.52,"rgba(255, 252, 242, 0.04)"),m.addColorStop(1,"rgba(255, 252, 242, 0)"),o.fillStyle=m,o.fillRect(0,0,a,s);let y=i*2654435761>>>0;const k=()=>{y=y+1831565813|0;let p=Math.imul(y^y>>>15,1|y);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296};o.save(),o.strokeStyle="rgba(42, 38, 32, 0.12)",o.lineWidth=Math.max(1,a*.007);const w=Math.max(9,Math.round(a*.13));for(let p=-s;p<a+s;p+=w)o.beginPath(),o.moveTo(p,0),o.lineTo(p+s*.72,s),o.stroke(),o.beginPath(),o.moveTo(p+s*.72,0),o.lineTo(p,s),o.stroke();const h=a*.5,r=s*.5,c=Math.max(6,Math.min(a,s)*.22),g=c*.32,d=(p,L,C)=>{o.beginPath();for(let E=0;E<8;E++){const K=E*Math.PI/4,Y=E%2===0?c:g,W=h+p+Math.cos(K)*Y,Q=r+L+Math.sin(K)*Y;E===0?o.moveTo(W,Q):o.lineTo(W,Q)}o.closePath(),o.fillStyle=C,o.fill()};d(1,1,"rgba(255, 250, 238, 0.30)"),d(-.8,-.8,"rgba(38, 33, 26, 0.20)"),o.fillStyle="rgba(38, 33, 26, 0.16)";for(const[p,L]of[[-1,0],[1,0]])o.beginPath(),o.arc(h+p*(c+7),r+L*4,1.5,0,Math.PI*2),o.fill();o.restore();for(let p=0;p<16;p++){const L=k()*a,C=k()*s,E=8+k()*(a*.28);o.strokeStyle=p%2===0?"rgba(255, 252, 240, 0.22)":"rgba(36, 31, 26, 0.16)",o.lineWidth=.9,o.beginPath(),o.moveTo(L,C),o.lineTo(L+E*.85,C+(k()-.5)*6),o.stroke()}for(let p=0;p<42;p++){o.fillStyle=k()>.45?"rgba(30, 24, 18, 0.19)":"rgba(255, 250, 238, 0.18)";const L=1+k()*1.8;o.fillRect(k()*a,k()*s,L,L)}const v=o.createRadialGradient(a*.5,s*.5,Math.min(a,s)*.25,a*.5,s*.5,Math.max(a,s)*.72);if(v.addColorStop(0,"rgba(42, 32, 18, 0)"),v.addColorStop(1,"rgba(34, 24, 12, 0.28)"),o.fillStyle=v,o.fillRect(0,0,a,s),t){const p=o.createLinearGradient(a*.12,0,a*.88,0);p.addColorStop(0,"rgba(14, 11, 18, 0)"),p.addColorStop(.24,"rgba(16, 12, 22, 0.34)"),p.addColorStop(.5,"rgba(12, 9, 16, 0.54)"),p.addColorStop(.76,"rgba(16, 12, 22, 0.30)"),p.addColorStop(1,"rgba(14, 11, 18, 0)"),o.fillStyle=p,o.fillRect(0,0,a,s);for(let L=0;L<9;L++){const C=a*(.18+k()*.64);o.strokeStyle="rgba(10, 8, 14, 0.26)",o.lineWidth=1.4+k()*2.2,o.beginPath(),o.moveTo(C,0),o.lineTo(C+(k()-.5)*6,s),o.stroke()}}const f=Math.max(1.5,Math.min(a,s)*.032);o.strokeStyle="rgba(255, 252, 242, 0.58)",o.lineWidth=f,o.beginPath(),o.moveTo(f*.5,s-f*.5),o.lineTo(f*.5,f*.5),o.lineTo(a-f*.5,f*.5),o.stroke(),o.strokeStyle="rgba(18, 14, 10, 0.62)",o.lineWidth=f,o.beginPath(),o.moveTo(a-f*.5,f*.5),o.lineTo(a-f*.5,s-f*.5),o.lineTo(f*.5,s-f*.5),o.stroke()}function P(e,t,i,l,a){const s=e.getContext("2d");if(!s)return 0;const o=e.getBoundingClientRect(),u=e.width/Math.max(1,o.width),m=e.height/Math.max(1,o.height);s.save(),s.globalCompositeOperation="source-atop",s.strokeStyle="rgba(232, 228, 218, 0.65)",s.lineCap="round",s.lineWidth=22*u,s.beginPath(),s.moveTo(t*u,i*m),s.lineTo(l*u,a*m),s.stroke(),s.restore(),s.save(),s.globalCompositeOperation="destination-out",s.lineCap="round",s.lineJoin="round";const y=Math.max(3,Math.ceil(Math.hypot(l-t,a-i)/5));for(let g=0;g<=y;g++){const d=g/y,v=(t+(l-t)*d)*u,f=(i+(a-i)*d)*m,p=Math.sin(g*4.7+t)*2.4*u,L=Math.cos(g*3.3+i)*2.2*m,C=(7.2+g%3*1.4)*u;s.beginPath(),s.ellipse(v+p,f+L,C*1.15,C*.78,g%2?.25:-.22,0,Math.PI*2),s.fill()}s.restore(),s.save(),s.globalCompositeOperation="source-atop",s.fillStyle="rgba(240, 236, 224, 0.75)",s.fillRect((l-9)*u,(a+9)*m,3*u,1.8*m),s.fillRect((t+6)*u,(i+10)*m,2.5*u,1.6*m),s.fillStyle="rgba(38, 34, 28, 0.55)",s.fillRect((l-7)*u,(a+11)*m,3*u,1.2*m),s.restore();const k=s.getImageData(0,0,e.width,e.height).data;let w=0,h=0;const r=Math.max(1,Math.floor(e.width/8)),c=Math.max(1,Math.floor(e.height/6));for(let g=Math.floor(c/2);g<e.height;g+=c)for(let d=Math.floor(r/2);d<e.width;d+=r)h++,k[(g*e.width+d)*4+3]<30&&w++;return h>0?w/h:0}function ee(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=Se(t,e);if(i){if(A(t),b.playScratch(),i.busted){n.himArmed=!1,b.playVoid(),$({burnedStart:!0,debtPenaltyFlash:!0}),_("VOID!","red",2),x(["VOID! Pot lost and your tab grew. Streak reset."],4600);return}if(i.paired){b.playDouble(i.pairCount),me("angered"),i.inkedCol!==null&&fe(i.inkedCol,2,340);const l=i.mult===3?"TRIPLE!":"DOUBLE!";$({potBump:!0,pairedIdx:e}),_(l,"gold",Math.min(3,i.pairCount)),t.seen.ink||(t.seen.ink=!0,A(t),x(["Each pair angers him. He inks the column, hides a VOID, and triples its prizes."],6400))}else $({potBump:!0}),t.ticket.scratches===1&&n.caption.length===2&&x(n.caption,2200)}}function Pe(e){const t=n.run;if(!t||t.phase!=="playing"||t.ticket.ended)return;const i=t.ticket.cells[e];if(!i||i.revealed)return;n.himArmed=!1,fe(i.col,i.row,320);const l=Le(t,e);l&&(A(t),l.hitVoid?(b.playHimFlinch(),me("flinch"),$({potBump:!0}),_(l.mult===3?"TRIPLE!":"HE FLINCHED!","gold",2),x(["He hit his own VOID. Your pot multiplied."],3800)):(b.playHimTake(),$({}),_("HE TOOK HALF","red",1),x(["Prize under the foil. He took half your pot."],3800)))}function Ie(){const e=n.run;if(!e||e.phase!=="playing"||e.ticket.pot<=0)return;n.himArmed=!1;const t=de(e);t&&(A(e),b.playCashOut(),$({burnedStart:!0}),_(t.debtCleared?"DEBT PAID":"CASHED OUT","gold",2),e.seen.streak||(e.seen.streak=!0,A(e),x(["Each cash-out lights a streak notch, multiplying every prize. A VOID resets it."],6200)))}function He(){const e=n.run;if(!e||e.phase!=="ticket_end")return;H(),b.playClick(),Me(e),n.himArmed=!1;const t=e.phase==="playing"&&le(e)&&!e.seen.him;t&&(e.seen.him=!0),A(e),T(),t?x(["Tap Make Him Scratch, then tap a square.","If he hits a VOID, your pot doubles. A prize cuts it in half."],6800):x([],0)}function _e(e){const t=n.run;t&&(b.playDouble(2),H(),xe(t,e),n.himArmed=!1,x([],0),A(t),T())}function N(e){return e>=260?"lean-3":e>=120?"lean-2":e>=40?"lean-1":""}function $(e){const t=n.run;if(!t)return;if(t.phase==="won"||t.phase==="lost"||t.phase==="stamp_pick"){T();return}const i=N(t.ticket.pot),l=document.querySelector(".collector");l&&(l.classList.remove("lean-1","lean-2","lean-3"),i&&l.classList.add(i));const a=document.querySelector(".booth");a&&(a.classList.remove("pot-lean-1","pot-lean-2","pot-lean-3"),i&&a.classList.add("pot-"+i));const s=document.querySelector("[data-pot]");s&&(s.textContent=`$${t.ticket.pot}`,e.potBump&&(s.classList.remove("pot-bump"),s.offsetWidth,s.classList.add("pot-bump"),window.setTimeout(()=>s.classList.remove("pot-bump"),220)));const o=document.querySelector("[data-left]");o&&(o.textContent=`$${t.remaining}`,e.debtPenaltyFlash&&(o.classList.remove("debt-penalty"),o.offsetWidth,o.classList.add("debt-penalty"),window.setTimeout(()=>o.classList.remove("debt-penalty"),500))),document.querySelectorAll(".notch").forEach((r,c)=>r.classList.toggle("lit",c<t.streak));const m=document.querySelector(".ticket-stack");m&&(m.innerHTML=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""));const y=document.querySelector(".ticket-header");y&&(y.innerHTML=ke(t));for(let r=0;r<3;r++){const c=document.querySelector(`.col-ink-wash.col-${r}`);c&&c.classList.toggle("active",t.ticket.inkedCols[r])}const k=document.querySelector(".ticket-paper");k&&k.classList.toggle("armed-mode",n.himArmed);for(const r of t.ticket.cells){const c=document.querySelector(`.cell[data-idx="${r.idx}"]`);if(!c)continue;const g=c.classList.contains("inked-cell"),d=t.ticket.inkedCols[r.col];c.classList.toggle("inked-cell",d),c.classList.toggle("revealed",r.revealed),c.classList.toggle("by-him",r.byHim),c.classList.toggle("burned",r.burnedReveal),c.classList.toggle("void-hit",r.revealed&&!r.burnedReveal&&r.kind==="void");const v=r.revealed&&!r.byHim&&!r.burnedReveal&&re(t.ticket,r.kind);c.classList.toggle("unmatched",v),e.pairedIdx===r.idx&&(c.classList.add("paired-flash"),window.setTimeout(()=>c.classList.remove("paired-flash"),400));const f=c.querySelector(".sym-wrap");f&&f.dataset.kind!==r.kind&&(f.dataset.kind=r.kind,f.innerHTML=ue(r.kind));const p=c.querySelector(".foil-canvas");p&&(r.revealed?r.burnedReveal&&e.burnedStart?(p.classList.add("burning"),window.setTimeout(()=>p.remove(),540)):p.classList.contains("burning")||p.remove():d&&!g&&G(p,!0,t.seed+r.idx*17))}const w=document.querySelector("[data-him-toggle]");if(w){const r=t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0;w.disabled=!r,w.classList.toggle("armed",n.himArmed&&r);const c=w.querySelector(".him-uses-pips");if(c){const g=t.stamps.includes("him_twice")?2:1;c.innerHTML=Array.from({length:g},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}}const h=document.querySelector("[data-cash-btn]");h&&(t.phase==="ticket_end"?(h.disabled=!1,h.classList.add("next-mode"),h.textContent=t.remaining<=0?"PICK STAMP":"NEXT TICKET"):(h.disabled=t.ticket.pot<=0,h.classList.remove("next-mode"),h.textContent="CASH OUT"))}function ke(e){const t=[0,1,2].map(l=>{const a=e.ticket.colAddedVoids[l];return`<div class="col-pip-tray">${Array.from({length:a},()=>'<span class="void-pip"></span>').join("")}</div>`}).join(""),i=e.ticket.baseVoidLeft>0?'<span class="void-pip base" title="Hidden VOID"></span>':"";return t+i}function Re(e,t){let i=!1,l=0,a=0,s=0,o=0,u=0,m=0,y=!1;const k=h=>{const r=e.getBoundingClientRect();return{x:h.clientX-r.left,y:h.clientY-r.top}};e.addEventListener("pointerdown",h=>{var g,d;const r=n.run;if(!r||r.phase!=="playing"||r.ticket.ended||(g=r.ticket.cells[t])!=null&&g.revealed)return;if(h.preventDefault(),I(),n.himArmed){Pe(t);return}i=!0,y=!1,m=performance.now(),u=0;const c=k(h);l=s=c.x,a=o=c.y,(d=e.setPointerCapture)==null||d.call(e,h.pointerId),P(e,c.x,c.y,c.x+.5,c.y+.5),J(h.clientX,h.clientY,2)}),e.addEventListener("pointermove",h=>{if(!i||y)return;h.preventDefault();const r=k(h),c=r.x-s,g=r.y-o,d=Math.hypot(c,g);if(d<1.5)return;u+=d;const v=P(e,s,o,r.x,r.y);s=r.x,o=r.y,d>5&&J(h.clientX,h.clientY,1),(u>=26||v>=.28)&&(y=!0,i=!1,ee(t))});const w=h=>{if(!i||y)return;i=!1;const r=performance.now()-m;Math.hypot(s-l,o-a)<12&&r<260&&(y=!0,ee(t))};e.addEventListener("pointerup",w),e.addEventListener("pointercancel",()=>{i=!1})}function te(){return n.settingsOpen?`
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
  `:""}function Ve(e){return e.phase!=="stamp_pick"?"":`
    <div class="modal-backdrop">
      <div class="modal-card">
        <h2 class="modal-title">DEBT PAID</h2>
        <p class="modal-sub">Pick one stamp to keep for the rest of the run.</p>
        <div class="stamp-choices">${e.stampChoices.map(i=>{const l=oe[i];return`
        <button class="stamp-card" data-pick-stamp="${i}">
          <div class="stamp-card-name">${l.name}</div>
          <div class="stamp-card-desc">${l.desc}</div>
        </button>
      `}).join("")}</div>
      </div>
    </div>
  `}function qe(e){if(e.phase!=="won"&&e.phase!=="lost")return"";const t=e.phase==="won";return`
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
  `}function T(){var k,w,h,r,c,g;H();const e=n.settings.reducedMotion?"reduced-motion":"";if(n.screen==="menu"){const d=pe()!==null;S.innerHTML=`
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
            <button class="menu-btn" data-continue ${d?"":"disabled"}>CONTINUE</button>
            <button class="menu-btn" data-open-settings>SETTINGS</button>
          </div>
        </div>
        ${te()}
      </div>
    `,ie(),(k=S.querySelector("[data-start]"))==null||k.addEventListener("click",$e),(w=S.querySelector("[data-continue]"))==null||w.addEventListener("click",Oe);return}if(n.screen==="plot"){S.innerHTML=`
      <div class="frame ${e}">
        <div class="screen-plot" data-plot-advance>
          <div class="plot-lines">
            <p class="plot-line">You signed the tab in the dark.</p>
            <p class="plot-line second">He only takes what's under the foil.</p>
          </div>
          <button class="menu-btn primary" style="width:200px">PLAY</button>
        </div>
      </div>
    `,(h=S.querySelector("[data-plot-advance]"))==null||h.addEventListener("click",z);return}const t=n.run,i=le(t),l=t.stamps.includes("him_twice")?2:1,a=i&&t.phase==="playing"&&!t.ticket.ended&&t.ticket.himUsesLeft>0,s=t.phase==="ticket_end",o=Array.from({length:M.maxStreak},(d,v)=>`<span class="notch ${v<t.streak?"lit":""}"></span>`).join(""),u=Array.from({length:t.ticketsLeft},()=>'<div class="mini-ticket"></div>').join(""),m=t.stamps.map(d=>`<span class="stamp-seal" title="${oe[d].name}"></span>`).join(""),y=t.ticket.cells.map(d=>{const v=t.ticket.inkedCols[d.col],f=d.revealed&&!d.byHim&&!d.burnedReveal&&re(t.ticket,d.kind);return`
        <div class="${["cell",v?"inked-cell":"",d.revealed?"revealed":"",d.byHim?"by-him":"",d.burnedReveal?"burned":"",d.revealed&&!d.burnedReveal&&d.kind==="void"?"void-hit":"",f?"unmatched":""].filter(Boolean).join(" ")}" data-idx="${d.idx}">
          <div class="sym-wrap" data-kind="${d.kind}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            ${ue(d.kind)}
          </div>
          ${d.revealed?"":`<canvas class="foil-canvas" data-foil="${d.idx}"></canvas>`}
        </div>
      `}).join("");S.innerHTML=`
    <div class="frame ${e}">
      <div class="screen-play">
        <div class="booth ${N(t.ticket.pot)?"pot-"+N(t.ticket.pot):""}">
          <div class="booth-window-clip">
            <div class="collector ${N(t.ticket.pot)}">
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
              <div class="streak-notches" aria-label="Streak">${o}</div>
            </div>

            <div class="hud-center">
              <div class="ticket-stack" aria-label="Tickets left">${u}</div>
              <div class="stamp-seals">${m}</div>
            </div>

            <div class="tab-slip">
              <span class="readout-label">LEFT TO PAY</span>
              <span class="readout-val debt-val" data-left>$${t.remaining}</span>
            </div>
          </div>

          <div class="ticket-stage">
            <div class="ticket-paper ${n.himArmed?"armed-mode":""}">
              <div class="ticket-header">${ke(t)}</div>
              <div class="ticket-grid">
                <div class="col-ink-wash col-0 ${t.ticket.inkedCols[0]?"active":""}"></div>
                <div class="col-ink-wash col-1 ${t.ticket.inkedCols[1]?"active":""}"></div>
                <div class="col-ink-wash col-2 ${t.ticket.inkedCols[2]?"active":""}"></div>
                ${y}
              </div>
            </div>
            <img class="player-hand left" src="./art/player-hand-left.png" alt="" />
            <img class="player-hand right" src="./art/player-hand-right.png" alt="" />
          </div>

          <div class="caption-strip ${n.caption.length?"":"hidden"}">
            ${n.caption.map(d=>`<p>${he(d)}</p>`).join("")}
          </div>

          <div class="action-bar ${i?"":"ticket1-pure"}">
            ${i?`<button class="him-toggle ${n.himArmed&&a?"armed":""}" data-him-toggle ${a?"":"disabled"}>
              <img class="him-coin-img" src="./art/quarter.png" alt="" />
              <div class="him-toggle-text">
                <span class="him-toggle-title">MAKE HIM SCRATCH</span>
                <div class="him-uses-pips">
                  ${Array.from({length:l},(d,v)=>`<span class="him-pip ${v<t.ticket.himUsesLeft?"lit":""}"></span>`).join("")}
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
      ${Ve(t)}
      ${qe(t)}
      ${te()}
    </div>
  `,ie(),requestAnimationFrame(()=>{S.querySelectorAll(".foil-canvas").forEach(v=>{const f=Number(v.dataset.foil),p=t.ticket.cells[f];!p||p.revealed||(G(v,t.ticket.inkedCols[p.col],t.seed+f*17),Re(v,f))})}),(r=S.querySelector("[data-him-toggle]"))==null||r.addEventListener("click",()=>{!n.run||n.run.phase!=="playing"||n.run.ticket.himUsesLeft<=0||(I(),b.playClick(),n.himArmed=!n.himArmed,n.himArmed&&!n.run.seen.him?(n.run.seen.him=!0,A(n.run),x(["Tap any covered square for him to scratch.","If he hits a VOID, your pot doubles. A prize cuts it in half."],4500)):n.himArmed&&x(["Tap a covered square for him to scratch."],3200),$({}))}),(c=S.querySelector("[data-cash-btn]"))==null||c.addEventListener("click",()=>{n.run&&(I(),n.run.phase==="ticket_end"?He():Ie())}),S.querySelectorAll("[data-pick-stamp]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.pickStamp;_e(v)})}),(g=S.querySelector("[data-new-run]"))==null||g.addEventListener("click",()=>{Ce(),z()})}function ie(){var t,i,l,a;(t=S.querySelector("[data-open-settings]"))==null||t.addEventListener("click",()=>{b.playClick(),n.settingsOpen=!0,T()}),(i=S.querySelector("[data-close-settings]"))==null||i.addEventListener("click",()=>{b.playClick(),n.settingsOpen=!1,T()}),(l=S.querySelector("[data-back-menu]"))==null||l.addEventListener("click",()=>{b.playClick(),n.settingsOpen=!1,n.screen="menu",T()});const e=S.querySelector("[data-vol-slider]");e==null||e.addEventListener("input",()=>{const s=Number(e.value)/100;n.settings.volume=s,b.setVolume(s),Z(n.settings)}),(a=S.querySelector("[data-motion-toggle]"))==null||a.addEventListener("click",()=>{n.settings.reducedMotion=!n.settings.reducedMotion,Z(n.settings),T()})}window.__vt={getState:()=>({screen:n.screen,run:n.run,himArmed:n.himArmed}),partialScratch:e=>{const t=document.querySelector(`.foil-canvas[data-foil="${e}"]`);if(!t)return!1;const i=t.getBoundingClientRect();return P(t,i.width*.14,i.height*.18,i.width*.78,i.height*.24),P(t,i.width*.84,i.height*.22,i.width*.22,i.height*.34),P(t,i.width*.26,i.height*.36,i.width*.66,i.height*.3),!0}};T();
