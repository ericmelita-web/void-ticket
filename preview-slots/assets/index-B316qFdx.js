(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const m={title:"VOID TICKET",subtitle:"Spin the ticket. Feed the bag. Pay the booth.",startBtn:"START",pullBtn:"PULL",pickTitle:"He slides three across. Take one.",skipBtn:"LEAVE IT",dueWarning:e=>`He collects in ${e}.`,dueNow:"He collects now.",paidLine:"Paid. Next time it's more.",cantPayLine:"Short. The booth goes dark.",playAgainBtn:"SIT AGAIN",continueBtn:"KEEP PULLING",voidAddedLine:"He drops a VOID in your bag.",introLines:["Pull. Everything in your bag pays.","Neighbors feed, steal and double.","Every fifth pull, he collects."]},k={slug:{id:"slug",name:"Slug",art:"./art/slots/slug.webp",tooltip:"Pays $1. He takes them anyway.",basePay:1,offerWeight:11,removable:!0},coin_roll:{id:"coin_roll",name:"Coin Roll",art:"./art/slots/coin_roll.webp",tooltip:"+$1 for each Slug beside it.",basePay:1,offerWeight:9,removable:!0,params:{perAdjSlug:1}},stray_dog:{id:"stray_dog",name:"Stray Dog",art:"./art/slots/stray_dog.webp",tooltip:"Eats a Bone or Donut beside it: +$10.",basePay:1,offerWeight:9,removable:!0,params:{eatBonus:10,eatTargets:["old_bone","stale_donut"]}},stale_donut:{id:"stale_donut",name:"Stale Donut",art:"./art/slots/stale_donut.webp",tooltip:"Pays $1. Something will want it.",basePay:1,offerWeight:10,removable:!0},old_bone:{id:"old_bone",name:"Old Bone",art:"./art/slots/old_bone.webp",tooltip:"Pays $1. The dog remembers.",basePay:1,offerWeight:10,removable:!0,params:{boneBesideDirtBonus:2}},pickpocket:{id:"pickpocket",name:"Pickpocket",art:"./art/slots/pickpocket.webp",tooltip:"Takes $1 from each neighbor. Pays $3.",basePay:3,offerWeight:9,removable:!0,params:{stealPerNeighbor:1}},loaded_die:{id:"loaded_die",name:"Loaded Die",art:"./art/slots/loaded_die.webp",tooltip:"Doubles a neighbor. 1 in 4 it's gone.",basePay:1,offerWeight:8,removable:!0,params:{doubleNeighbor:!0,vanishChance:.25}},grave_dirt:{id:"grave_dirt",name:"Grave Dirt",art:"./art/slots/grave_dirt.webp",tooltip:"Pays $1. Something was buried here.",basePay:1,offerWeight:10,removable:!0},dead_watch:{id:"dead_watch",name:"Dead Watch",art:"./art/slots/dead_watch.webp",tooltip:"Pays $1 more every spin it survives.",basePay:0,offerWeight:5,removable:!0,params:{watchGrowPerSpin:1,watchMaxPay:5}},ink_pot:{id:"ink_pot",name:"Ink Pot",art:"./art/slots/ink_pot.webp",tooltip:"Turns receipts beside it into $5.",basePay:1,offerWeight:8,removable:!0,params:{receiptOverridePay:5}},receipt:{id:"receipt",name:"Receipt",art:"./art/slots/receipt.webp",tooltip:"Pays $2. Smudges easily.",basePay:2,offerWeight:9,removable:!0},tip_jar:{id:"tip_jar",name:"Tip Jar",art:"./art/slots/tip_jar.webp",tooltip:"+$4 beside a Coin Roll.",basePay:0,offerWeight:7,removable:!0,params:{tipBesideCoinRollBonus:4}},bolt_cutter:{id:"bolt_cutter",name:"Bolt Cutter",art:"./art/slots/bolt_cutter.webp",tooltip:"Opens a Cash Drawer beside it.",basePay:1,offerWeight:8,removable:!0},cash_drawer:{id:"cash_drawer",name:"Cash Drawer",art:"./art/slots/cash_drawer.webp",tooltip:"Pays $15 with a Bolt Cutter beside it.",basePay:2,offerWeight:8,removable:!0,params:{drawerOpenPay:15}},void_mark:{id:"void_mark",name:"VOID",art:"./art/slots/void_mark.webp",tooltip:"Pays $0. Stays. He adds one per due.",basePay:0,offerWeight:0,removable:!1}},ae=Object.keys(k),ie=ae.filter(e=>k[e].offerWeight>0),ee=4,M=5,h=ee*M,te=5,U=[25,50,100,190,350,620];function oe(e){if(e<U.length)return U[e];let o=U[U.length-1];for(let t=U.length;t<=e;t++)o=Math.round(o*1.75/10)*10;return o}function le(e){const o=e+1831565813>>>0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,[((t^t>>>14)>>>0)/4294967296,o]}function K(e){const[o,t]=le(e.rngState);return e.rngState=t,o}function Z(e,o){for(let t=e.length-1;t>0;t--){const a=Math.floor(K(o)*(t+1)),s=e[t];e[t]=e[a],e[a]=s}return e}function H(e){const o=Math.floor(e/M),t=e%M,a=[];for(let s=-1;s<=1;s++)for(let i=-1;i<=1;i++){if(s===0&&i===0)continue;const r=o+s,u=t+i;r>=0&&r<ee&&u>=0&&u<M&&a.push(r*M+u)}return a}function Y(e,o){return{uid:e.nextUid++,symbolId:o,spinsSurvived:0}}function R(e=Date.now()>>>0){const o={seed:e,rngState:e>>>0,nextUid:1,coins:0,spinNumber:0,spinsUntilDue:te,collectionIndex:0,currentDue:oe(0),collectionsPaid:0,bag:[],grid:new Array(h).fill(null),lastSpin:null,offers:[],phase:"spin",lastDuePaid:0},t=["slug","slug","coin_roll","receipt","old_bone"];for(const a of t)o.bag.push(Y(o,a));return o}function Q(e){const o=[...ie],t=[];for(let a=0;a<3&&o.length>0;a++){const s=o.reduce((u,g)=>u+k[g].offerWeight,0);let i=K(e)*s,r=0;for(let u=0;u<o.length;u++)if(i-=k[o[u]].offerWeight,i<=0){r=u;break}t.push(o[r]),o.splice(r,1)}return t}function se(e,o){var A,B,P,b,D,L,N,y,j,G,F,X;const t=new Array(h).fill(0),a=new Array(h).fill(void 0),s=new Array(h).fill(void 0),i=new Array(h).fill(!1),r=new Array(h).fill(!1);for(let n=0;n<h;n++){const p=e[n];if(!p)continue;const f=k[p.symbolId],w=H(n);if(p.symbolId==="dead_watch"){const c=((A=f.params)==null?void 0:A.watchGrowPerSpin)??1,d=((B=f.params)==null?void 0:B.watchMaxPay)??8;t[n]=Math.min(d,f.basePay+p.spinsSurvived*c)}else if(p.symbolId==="receipt"){const c=w.find(d=>{var v;return((v=e[d])==null?void 0:v.symbolId)==="ink_pot"});c!==void 0?(t[n]=(P=k.ink_pot.params)==null?void 0:P.receiptOverridePay,a[n]="INKED",s[n]=c):t[n]=f.basePay}else t[n]=f.basePay}for(let n=0;n<h;n++){const p=e[n];if(!p||i[n])continue;const f=k[p.symbolId],w=H(n);if(p.symbolId==="coin_roll"){const c=((b=f.params)==null?void 0:b.perAdjSlug)??1;let d=0;for(const v of w)((D=e[v])==null?void 0:D.symbolId)==="slug"&&d++;d>0&&(t[n]+=d*c,a[n]=`+${d*c}`)}else if(p.symbolId==="old_bone"){const c=((L=f.params)==null?void 0:L.boneBesideDirtBonus)??2,d=w.filter(v=>{var O;return((O=e[v])==null?void 0:O.symbolId)==="grave_dirt"});d.length>0&&(t[n]+=d.length*c,a[n]="DUG",s[n]=d[0])}else if(p.symbolId==="tip_jar"){const c=((N=f.params)==null?void 0:N.tipBesideCoinRollBonus)??4,d=w.filter(v=>{var O;return((O=e[v])==null?void 0:O.symbolId)==="coin_roll"});d.length>0&&(t[n]+=c,a[n]="TIP",s[n]=d[0])}else if(p.symbolId==="stray_dog"){const c=((y=f.params)==null?void 0:y.eatTargets)??["old_bone","stale_donut"],d=w.find(v=>e[v]&&!i[v]&&c.includes(e[v].symbolId));d!==void 0&&(i[d]=!0,t[d]=0,a[d]="EATEN",t[n]+=((j=f.params)==null?void 0:j.eatBonus)??10,a[n]="FED",s[n]=d)}else if(p.symbolId==="cash_drawer"){const c=w.find(d=>e[d]&&!i[d]&&e[d].symbolId==="bolt_cutter");c!==void 0&&(i[c]=!0,t[c]=0,a[c]="SPENT",t[n]=((G=f.params)==null?void 0:G.drawerOpenPay)??15,a[n]="OPEN",s[n]=c)}}for(let n=0;n<h;n++){const p=e[n];if(!p||p.symbolId!=="pickpocket")continue;const f=(F=k.pickpocket.params)==null?void 0:F.stealPerNeighbor;let w=!1;for(const c of H(n))e[c]&&!i[c]&&t[c]>0&&(t[c]=Math.max(0,t[c]-f),a[c]||(a[c]="-$1"),w=!0);w&&(a[n]="STOLE")}for(let n=0;n<h;n++){const p=e[n];if(!p||p.symbolId!=="loaded_die")continue;const f=H(n).filter(c=>e[c]&&!i[c]&&t[c]>0);if(f.length>0){f.sort((d,v)=>t[v]-t[d]);const c=f[0];t[c]*=2,a[c]="x2",s[n]=c}const w=(X=k.loaded_die.params)==null?void 0:X.vanishChance;K(o)<w&&(r[n]=!0,a[n]="GONE")}const u=[],g=[];let x=0;for(let n=0;n<h;n++){const p=e[n];if(!p)continue;const f=t[n];x+=f,(i[n]||r[n])&&g.push(p.uid),u.push({cellIndex:n,uid:p.uid,symbolId:p.symbolId,payout:f,tag:a[n],consumed:i[n],vanished:r[n],partnerCell:s[n]})}return{grid:e,events:u,totalPayout:x,removedUids:g}}function re(e){if(e.phase!=="spin")throw new Error(`Cannot spin in phase ${e.phase}`);const o=[...e.bag];Z(o,e);const t=o.slice(0,h),a=Array.from({length:h},(r,u)=>u);Z(a,e);const s=new Array(h).fill(null);for(let r=0;r<t.length;r++)s[a[r]]=t[r];const i=se(s,e);if(e.grid=s,e.lastSpin=i,e.coins+=i.totalPayout,e.spinNumber+=1,e.spinsUntilDue-=1,i.removedUids.length>0){const r=new Set(i.removedUids);e.bag=e.bag.filter(u=>!r.has(u.uid))}for(const r of e.bag)r.spinsSurvived+=1;return e.spinsUntilDue<=0?e.coins>=e.currentDue?(e.lastDuePaid=e.currentDue,e.coins-=e.currentDue,e.collectionsPaid+=1,e.collectionIndex+=1,e.currentDue=oe(e.collectionIndex),e.spinsUntilDue=te,e.bag.push(Y(e,"void_mark")),e.offers=Q(e),e.phase="collection_paid"):(e.phase="game_over",e.offers=[]):(e.offers=Q(e),e.phase="pick"),i}function ce(e){e.phase==="collection_paid"&&(e.phase="pick")}function de(e,o){if(e.phase!=="pick")throw new Error(`Cannot pick in phase ${e.phase}`);const t=e.offers[o];if(!t)throw new Error(`Invalid offer index ${o}`);return e.bag.push(Y(e,t)),e.offers=[],e.phase="spin",t}function ue(e){if(e.phase!=="pick")throw new Error(`Cannot skip in phase ${e.phase}`);e.offers=[],e.phase="spin"}let I=null,V=!1;function W(e,o,t="triangle",a=.08){if(!V)try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return;I||(I=new s),I.state==="suspended"&&I.resume();const i=I.createOscillator(),r=I.createGain();i.type=t,i.frequency.value=e,r.gain.setValueAtTime(a,I.currentTime),r.gain.exponentialRampToValueAtTime(.001,I.currentTime+o),i.connect(r),r.connect(I.destination),i.start(),i.stop(I.currentTime+o)}catch{}}const T={pull:()=>W(165,.14,"sawtooth",.07),coin:e=>W(460+Math.min(e,10)*32,.09,"triangle",.05),paid:()=>W(320,.22,"triangle",.08),dark:()=>W(98,.34,"sawtooth",.1),pick:()=>W(380,.09,"sine",.06)};let z="title",l=R(ne()),S=null,_=!1,C=new Map,E=0,q=[];function ne(){const o=new URLSearchParams(window.location.search).get("seed");return o&&/^\d+$/.test(o)?Number(o)>>>0:Date.now()>>>0}function J(){for(const e of q)window.clearTimeout(e);q=[]}function pe(){return l.phase==="game_over"?"./art/c31-collector-threat.jpg":l.phase==="collection_paid"?"./art/collector-reach.jpg":l.spinsUntilDue<=1?"./art/collector-lean.jpg":l.phase==="pick"?"./art/collector-tap.jpg":"./art/collector-rest.jpg"}function fe(){return _?m.dueWarning(l.spinsUntilDue):l.phase==="game_over"?m.cantPayLine:l.phase==="collection_paid"?m.paidLine:l.phase==="pick"?m.pickTitle:m.dueWarning(l.spinsUntilDue)}function me(e){const o=document.querySelector("[data-coin-target]");if(!e||!o)return;const t=e.getBoundingClientRect(),a=o.getBoundingClientRect(),s=document.createElement("div");s.className="slots-fly-coin",s.style.left=`${t.left+t.width/2-8}px`,s.style.top=`${t.top+t.height/2-8}px`,s.style.opacity="1",document.body.appendChild(s);const i=a.left+a.width/2-(t.left+t.width/2),r=a.top+a.height/2-(t.top+t.height/2);requestAnimationFrame(()=>{s.style.transform=`translate(${i}px, ${r}px) scale(0.7)`,s.style.opacity="0.15"});const u=window.setTimeout(()=>s.remove(),460);q.push(u)}function he(){if(_||l.phase!=="spin")return;S=null,J(),C.clear();const e=l.coins,o=re(l);E=e,_=!0,T.pull(),$();const t=o.events,a=Math.max(1,t.length),s=Math.min(55,Math.floor(780/a)),i=130;t.forEach((g,x)=>{const A=window.setTimeout(()=>{if(C.set(g.cellIndex,g),g.payout>0){E+=g.payout,T.coin(x);const B=document.querySelector(`[data-cell-index="${g.cellIndex}"]`);me(B)}ye(g),be()},i+x*s);q.push(A)});const r=i+t.length*s+260,u=window.setTimeout(()=>{_=!1,E=l.coins,l.phase==="collection_paid"&&T.paid(),l.phase==="game_over"&&T.dark(),$()},r);q.push(u)}function be(){const e=document.querySelector("[data-coin-value]");e&&(e.textContent=`$${E}`)}function ye(e){const o=document.querySelector(`[data-cell-index="${e.cellIndex}"]`);if(!o)return;const t=o.querySelector(".slots-pop");t&&t.remove();const a=document.createElement("div");a.className=e.payout>0?"slots-pop":"slots-pop is-zero";const s=e.tag?` ${e.tag}`:"";a.textContent=e.payout>0?`+$${e.payout}${s}`:e.tag||"$0",o.appendChild(a),(e.consumed||e.vanished)&&o.classList.add("is-consumed")}function ge(e){var o;e.innerHTML=`
    <div class="slots-frame">
      <div class="slots-title-screen">
        <img class="slots-title-bg" src="./art/collector-rest.jpg" alt="The Collector behind the dark booth" />
        <div class="slots-title-vignette"></div>
        <div class="slots-title-card">
          <h1 class="slots-title-h1">${m.title}</h1>
          <p class="slots-title-sub">${m.subtitle}</p>
          <button type="button" class="slots-primary-btn" data-action="start">${m.startBtn}</button>
        </div>
      </div>
    </div>
  `,(o=e.querySelector("[data-action='start']"))==null||o.addEventListener("click",()=>{T.pick(),z="play",l=R(ne()),E=l.coins,S=null,C.clear(),$()})}function ve(e){var u,g,x,A,B;const o=l.spinNumber===0&&!_,t=S!==null?l.grid[S]:null,a=t?k[t.symbolId]:null,s=l.spinsUntilDue<=1,i=Array.from({length:h},(P,b)=>{const D=l.grid[b],L=S===b;if(!D)return`<div class="slots-cell is-empty" data-cell-index="${b}"></div>`;const N=k[D.symbolId],y=C.get(b),j=(y==null?void 0:y.consumed)||(y==null?void 0:y.vanished),G=D.symbolId==="void_mark",F=y?`<div class="slots-pop ${y.payout>0?"":"is-zero"}">${y.payout>0?`+$${y.payout}${y.tag?` ${y.tag}`:""}`:y.tag||"$0"}</div>`:"";return`
      <button
        type="button"
        class="slots-cell ${L?"is-selected":""} ${_?"is-spinning":""} ${j?"is-consumed":""} ${G?"is-void":""}"
        data-cell-index="${b}"
        data-symbol-id="${D.symbolId}"
        aria-label="${N.name}: ${N.tooltip}"
      >
        <img class="slots-symbol-img" src="${N.art}" alt="${N.name}" />
        ${F}
      </button>
    `}).join("");let r="";if(!_&&l.phase==="pick"){const P=l.offers.map((b,D)=>{const L=k[b];return`
          <button type="button" class="slots-pick-card" data-pick-index="${D}" data-offer-id="${b}">
            <img class="slots-pick-icon" src="${L.art}" alt="${L.name}" />
            <div class="slots-pick-text">
              <span class="slots-pick-name">${L.name}</span>
              <span class="slots-pick-desc">${L.tooltip}</span>
            </div>
          </button>
        `}).join("");r=`
      <div class="slots-overlay" data-overlay="pick">
        <div class="slots-pick-box">
          <p class="slots-pick-title">${m.pickTitle}</p>
          <div class="slots-pick-list">${P}</div>
          <button type="button" class="slots-skip-btn" data-action="skip">${m.skipBtn}</button>
        </div>
      </div>
    `}else!_&&l.phase==="collection_paid"?r=`
      <div class="slots-overlay slots-overlay-full" data-overlay="collection">
        <div class="slots-modal-card">
          <h2 class="slots-modal-title">${m.paidLine}</h2>
          <p class="slots-modal-line">Paid $${l.lastDuePaid}. Next due: $${l.currentDue}.</p>
          <div class="slots-modal-void-row">
            <img class="slots-modal-void-icon" src="./art/slots/void_mark.webp" alt="VOID" />
            <span>${m.voidAddedLine}</span>
          </div>
          <button type="button" class="slots-primary-btn" data-action="ack-collection">${m.continueBtn}</button>
        </div>
      </div>
    `:!_&&l.phase==="game_over"&&(r=`
      <div class="slots-overlay slots-overlay-full" data-overlay="gameover">
        <div class="slots-modal-card is-gameover">
          <h2 class="slots-modal-title">${m.cantPayLine}</h2>
          <p class="slots-modal-line">Needed $${l.currentDue}. You had $${l.coins}.</p>
          <p class="slots-modal-line">Collections paid: ${l.collectionsPaid} · Pulls: ${l.spinNumber}</p>
          <button type="button" class="slots-primary-btn" data-action="restart">${m.playAgainBtn}</button>
        </div>
      </div>
    `);e.innerHTML=`
    <div class="slots-frame">
      <header class="slots-booth">
        <img class="slots-collector-img" src="${pe()}" alt="The Collector" />
        <div class="slots-booth-vignette"></div>
        <img class="slots-prop-candle" src="./art/duel/candle-lit.webp" alt="" aria-hidden="true" />
        <img class="slots-prop-pile" src="./art/duel/ticket-pile.webp" alt="" aria-hidden="true" />
        <button type="button" class="slots-mute-btn" data-action="mute" aria-label="Toggle sound">${V?"MUTED":"SFX"}</button>
        <p class="slots-caption" data-caption>${fe()}</p>
      </header>

      <section class="slots-readouts" aria-label="Booth readouts">
        <div class="slots-readout" data-readout="coins" data-coin-target>
          <span class="slots-readout-label">COINS</span>
          <span class="slots-readout-val">
            <img class="slots-coin-mini" src="./art/quarter.png" alt="" aria-hidden="true" />
            <span data-coin-value>$${E}</span>
          </span>
        </div>
        <div class="slots-readout" data-readout="due">
          <span class="slots-readout-label">DUE</span>
          <span class="slots-readout-val is-due">$${l.currentDue}</span>
        </div>
        <div class="slots-readout" data-readout="spins">
          <span class="slots-readout-label">SPINS LEFT</span>
          <span class="slots-readout-val ${s?"is-urgent":""}">${l.spinsUntilDue}</span>
        </div>
      </section>

      <main class="slots-stage">
        ${o?`<div class="slots-intro-slip" data-intro>
                <p>${m.introLines[0]}</p>
                <p>${m.introLines[1]}</p>
                <p>${m.introLines[2]}</p>
              </div>`:""}
        <div class="slots-ticket" data-ticket>
          <div class="slots-grid" data-grid>${i}</div>
        </div>
        ${a?`<div class="slots-tooltip" data-tooltip>
                <span class="slots-tooltip-name">${a.name}:</span>
                <span>${a.tooltip}</span>
              </div>`:""}
      </main>

      <footer class="slots-counter">
        <button
          type="button"
          class="slots-pull-btn"
          data-action="pull"
          ${_||l.phase!=="spin"?"disabled":""}
        >${m.pullBtn}</button>
      </footer>

      ${r}
    </div>
  `,(u=e.querySelector("[data-action='mute']"))==null||u.addEventListener("click",()=>{V=!V,$()}),(g=e.querySelector("[data-action='pull']"))==null||g.addEventListener("click",he),e.querySelectorAll("[data-cell-index][data-symbol-id]").forEach(P=>{P.addEventListener("click",()=>{const b=Number(P.dataset.cellIndex);S=S===b?null:b,$()})}),e.querySelectorAll("[data-pick-index]").forEach(P=>{P.addEventListener("click",()=>{const b=Number(P.dataset.pickIndex);de(l,b),T.pick(),C.clear(),S=null,$()})}),(x=e.querySelector("[data-action='skip']"))==null||x.addEventListener("click",()=>{ue(l),T.pick(),C.clear(),S=null,$()}),(A=e.querySelector("[data-action='ack-collection']"))==null||A.addEventListener("click",()=>{ce(l),T.pick(),$()}),(B=e.querySelector("[data-action='restart']"))==null||B.addEventListener("click",()=>{J(),_=!1,l=R(Date.now()>>>0),E=l.coins,S=null,C.clear(),T.pick(),$()})}function $(){const e=document.getElementById("app");e&&(z==="title"?ge(e):ve(e))}window.__SLOTS_DEBUG__={getState:()=>l,setSeed:e=>{J(),_=!1,l=R(e>>>0),E=l.coins,C.clear(),S=null,z==="play"&&$()},resolveFixedGrid:(e,o=42)=>{const t=R(o>>>0),a=new Array(h).fill(null);for(let s=0;s<Math.min(h,e.length);s++){const i=e[s];i&&(a[s]={uid:s+1,symbolId:i,spinsSurvived:i==="dead_watch"?3:0})}return se(a,t)},setCoinsAndSpins:(e,o)=>{l.coins=e,l.spinsUntilDue=o,E=e,$()},forceRender:()=>$()};$();
