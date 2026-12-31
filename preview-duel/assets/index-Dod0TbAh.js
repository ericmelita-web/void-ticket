(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function a(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=a(r);fetch(r.href,n)}})();const o={GAME_TITLE:"VOID TICKET",BTN_START:"START",BTN_STAMP_HIM:"STAMP HIM",BTN_STAMP_ME:"STAMP ME",BTN_SIT_AGAIN:"SIT AGAIN",BTN_NEXT_DEBT:"NEXT DEBT",BTN_MUTE:"MUTE",BTN_SOUND:"SOUND",MIX_FORMAT:(e,l)=>`${e} VOID. ${l} BLANK.`,RULES_INTRO:["VOID on him costs a mark. On you, a candle.","BLANK on yourself and you go again.","Three each. Last one lit wins."],TRICKS:{loupe:{name:"Loupe",effect:"Peek at the top ticket.",hisCue:"He lifts the corner. Looks."},eraser:{name:"Eraser",effect:"Discard the top ticket, face up.",hisCue:"He rubs one out of the stack."},heavy_ink:{name:"Heavy Ink",effect:"Your next VOID costs two.",hisCue:"He loads the pen heavy."},seal:{name:"Seal",effect:"He skips his next turn.",hisCue:"He seals your hand. You wait."},warm_tea:{name:"Warm Tea",effect:"Get one candle back. Three at most.",hisCue:"He sips. One mark comes back."},mirror:{name:"Mirror",effect:"Flip the top ticket. VOID or BLANK.",hisCue:"He turns the top one over."}},COLLECTOR_LINES:{smug:["Go on. It's your ink.","Take your time. I have all of it."],nervous:["Count again. I'll wait.","That shouldn't have been blank."],angry:["Stamp it. Now.","Don't touch my pen."],stampSelf:"My stamp. My risk.",stampPlayer:"Hold still."},TURN_YOURS:"YOUR TURN",TURN_HIS:"HIS TURN",LAND_VOID_HIM:"VOID. He loses a mark.",LAND_VOID_YOU:"VOID. A candle goes out.",LAND_BLANK:"BLANK. Nothing happens.",END_DEBT_WON:"He crosses one off. Slowly.",END_RUN_LOST:"Your last candle goes out.",END_RUN_WON:"The ledger shuts. For now.",DEBT_STARTS:["First debt. He's in no hurry.","Second debt. More ink in the pen.","Last debt. He sets the pen down slower."],LABEL_CANDLES:"CANDLES",LABEL_MARKS:"MARKS",LABEL_STACK:"STACK",LABEL_TAB:"TAB",LABEL_PICK_TRICK:"Take one for the next debt.",CUE_LOUPE_VOID:"Top ticket: VOID.",CUE_LOUPE_BLANK:"Top ticket: BLANK.",CUE_ERASER_VOID:"Discarded: VOID.",CUE_ERASER_BLANK:"Discarded: BLANK.",CUE_MIRROR_DONE:"Top ticket flipped.",CUE_HEAVY_DONE:"Next VOID costs two.",CUE_SEAL_DONE:"He skips his next turn.",CUE_TEA_DONE:"One candle relit.",CUE_REDEAL:"Fresh stack."},C=["loupe","eraser","heavy_ink","seal","warm_tea","mirror"],E=[{id:1,tabValue:120,minTickets:6,maxTickets:7,minVoids:2,maxVoids:3,playerTricksPerDeal:2,collectorTricksPerDeal:1,playerMaxCandles:3,collectorMaxMarks:3,aiBlusterRate:.48,aiTrickUseRate:.28},{id:2,tabValue:240,minTickets:7,maxTickets:8,minVoids:3,maxVoids:4,playerTricksPerDeal:2,collectorTricksPerDeal:2,playerMaxCandles:3,collectorMaxMarks:3,aiBlusterRate:.1,aiTrickUseRate:.82},{id:3,tabValue:400,minTickets:7,maxTickets:8,minVoids:4,maxVoids:5,playerTricksPerDeal:1,collectorTricksPerDeal:3,playerMaxCandles:3,collectorMaxMarks:3,aiBlusterRate:0,aiTrickUseRate:1}],j=4;function I(e){let l=e.rngState>>>0;return l^=l<<13,l^=l>>>17,l^=l<<5,e.rngState=l>>>0||1,(e.rngState>>>0)/4294967296}function R(e,l,a){return l+Math.floor(I(e)*(a-l+1))}function U(e,l){for(let a=l.length-1;a>0;a--){const i=Math.floor(I(e)*(a+1)),r=l[a];l[a]=l[i],l[i]=r}return l}function L(e){return E[Math.max(0,Math.min(E.length-1,e))]}function P(e){let l=0,a=0;for(const i of e)i==="void"?l++:a++;return{voids:l,blanks:a}}function w(e,l,a){const i=l==="player"?e.playerItems:e.collectorItems;for(let r=0;r<a&&!(i.length>=j);r++){const n=C[Math.floor(I(e)*C.length)];i.push(n)}}function N(e,l=!0){const a=L(e.debtIndex),i=R(e,a.minTickets,a.maxTickets),r=Math.min(a.maxVoids,i-2),n=Math.min(a.minVoids,r),c=R(e,n,r),s=i-c,d=[];for(let p=0;p<c;p++)d.push("void");for(let p=0;p<s;p++)d.push("blank");U(e,d),e.stack=d,e.dealInitialVoids=c,e.dealInitialBlanks=s,e.playerPeekedTop=null,e.collectorKnownTop=null,e.heavyInkActive=!1,e.dealNumber++,e.roundInDebt++,l&&(w(e,"player",a.playerTricksPerDeal),w(e,"collector",a.collectorTricksPerDeal))}function Y(e){const l=(e??Date.now()^Math.floor(Math.random()*4294967295))>>>0||1,a=L(0),i=E.reduce((n,c)=>n+c.tabValue,0),r={seed:l,rngState:l,debtIndex:0,dealNumber:0,roundInDebt:0,phase:"playing",turn:"player",playerCandles:a.playerMaxCandles,playerMaxCandles:a.playerMaxCandles,collectorMarks:a.collectorMaxMarks,collectorMaxMarks:a.collectorMaxMarks,coinsPaid:0,totalTab:i,stack:[],dealInitialVoids:0,dealInitialBlanks:0,playerItems:[],collectorItems:[],playerPeekedTop:null,collectorKnownTop:null,heavyInkActive:!1,sealedSide:null,collectorMood:"neutral",collectorLine:o.DEBT_STARTS[0],lastCue:o.TURN_YOURS,lastStamp:null,stampSeq:0,draftChoices:[],introShown:!1};return N(r,!0),r}function g(e,l){if(l==="neutral")return"";const a=o.COLLECTOR_LINES[l];return a[Math.floor(I(e)*a.length)]}function v(e,l,a){if(e.phase!=="playing"||e.turn!==l)return!1;const r=(l==="player"?e.playerItems:e.collectorItems)[a];return!(!r||r==="warm_tea"&&(l==="player"&&e.playerCandles>=e.playerMaxCandles||l==="collector"&&e.collectorMarks>=e.collectorMaxMarks)||r==="heavy_ink"&&e.heavyInkActive||r==="seal"&&e.sealedSide===(l==="player"?"collector":"player")||(r==="loupe"||r==="eraser"||r==="mirror")&&e.stack.length===0)}function V(e,l,a){const i=l==="player"?e.playerItems:e.collectorItems,r=i[a];if(!r||!v(e,l,a))return{ok:!1,trick:r??"loupe",actor:l,cue:""};i.splice(a,1);const n=l==="player"?"collector":"player";let c,s=l==="collector"?o.TRICKS[r].hisCue:"";if(r==="loupe"){const d=e.stack[0];c=d,l==="player"?(e.playerPeekedTop=d,s=d==="void"?o.CUE_LOUPE_VOID:o.CUE_LOUPE_BLANK):e.collectorKnownTop=d}else if(r==="eraser"){const d=e.stack.shift();c=d,e.playerPeekedTop=null,e.collectorKnownTop=null,l==="player"&&(s=d==="void"?o.CUE_ERASER_VOID:o.CUE_ERASER_BLANK),e.stack.length===0&&(N(e,!0),s=s?`${s} ${o.CUE_REDEAL}`:o.CUE_REDEAL)}else if(r==="heavy_ink")e.heavyInkActive=!0,l==="player"&&(s=o.CUE_HEAVY_DONE);else if(r==="seal")e.sealedSide=n,l==="player"&&(s=o.CUE_SEAL_DONE);else if(r==="warm_tea")l==="player"?(e.playerCandles=Math.min(e.playerMaxCandles,e.playerCandles+1),s=o.CUE_TEA_DONE):e.collectorMarks=Math.min(e.collectorMaxMarks,e.collectorMarks+1);else if(r==="mirror"){const d=e.stack[0]==="void"?"blank":"void";e.stack[0]=d,e.playerPeekedTop!==null&&(e.playerPeekedTop=d),e.collectorKnownTop!==null&&(e.collectorKnownTop=d),l==="player"&&(s=o.CUE_MIRROR_DONE)}return e.lastCue=s,l==="player"&&(r==="heavy_ink"||r==="seal")&&(e.collectorMood="nervous",e.collectorLine=g(e,"nervous")),{ok:!0,trick:r,actor:l,revealed:c,cue:s}}function K(e,l,a){if(e.phase!=="playing"||e.turn!==l||e.stack.length===0)return{ok:!1,actor:l,target:a,face:"blank",damage:0,extraTurn:!1,redealt:!1,phase:e.phase,cue:""};const i=e.stack.shift(),r=i==="void"?e.heavyInkActive?2:1:0;e.heavyInkActive=!1,e.playerPeekedTop=null,e.collectorKnownTop=null,e.stampSeq++,e.lastStamp={actor:l,target:a,face:i,damage:r,seq:e.stampSeq};let n=o.LAND_BLANK,c=!1;if(i==="void"?a==="collector"?(e.collectorMarks=Math.max(0,e.collectorMarks-r),n=o.LAND_VOID_HIM,e.collectorMood=e.collectorMarks<=1?"angry":"nervous",e.collectorLine=g(e,e.collectorMood)):(e.playerCandles=Math.max(0,e.playerCandles-r),n=o.LAND_VOID_YOU,e.collectorMood="smug",e.collectorLine=g(e,"smug")):(n=o.LAND_BLANK,a===l?(c=!0,l==="player"?(e.collectorMood="nervous",e.collectorLine=g(e,"nervous")):(e.collectorMood="smug",e.collectorLine=g(e,"smug"))):l==="player"?(e.collectorMood="smug",e.collectorLine=g(e,"smug")):(e.collectorMood="angry",e.collectorLine=g(e,"angry"))),e.collectorMarks<=0){const p=L(e.debtIndex);if(e.coinsPaid+=p.tabValue,e.debtIndex>=E.length-1)e.phase="won",e.collectorMood="angry",e.collectorLine=o.END_RUN_WON;else{e.phase="debt_won",e.collectorMood="nervous",e.collectorLine=o.END_DEBT_WON;const _=U(e,[...C]);e.draftChoices=[_[0],_[1]]}return e.lastCue=n,{ok:!0,actor:l,target:a,face:i,damage:r,extraTurn:!1,redealt:!1,phase:e.phase,cue:n}}if(e.playerCandles<=0)return e.phase="lost",e.collectorMood="smug",e.collectorLine=o.END_RUN_LOST,e.lastCue=n,{ok:!0,actor:l,target:a,face:i,damage:r,extraTurn:!1,redealt:!1,phase:e.phase,cue:n};let s=c?l:l==="player"?"collector":"player";e.sealedSide===s&&(e.sealedSide=null,s=s==="player"?"collector":"player"),e.turn=s;let d=!1;return e.stack.length===0&&(N(e,!0),d=!0),e.lastCue=n,{ok:!0,actor:l,target:a,face:i,damage:r,extraTurn:c,redealt:d,phase:e.phase,cue:n}}function G(e,l){if(e.phase!=="debt_won")return!1;e.debtIndex=Math.min(E.length-1,e.debtIndex+1);const a=L(e.debtIndex);return e.phase="playing",e.turn=e.debtIndex===2?"collector":"player",e.roundInDebt=0,e.playerCandles=a.playerMaxCandles,e.playerMaxCandles=a.playerMaxCandles,e.collectorMarks=a.collectorMaxMarks,e.collectorMaxMarks=a.collectorMaxMarks,e.playerItems=[],e.collectorItems=[],l&&e.playerItems.push(l),e.draftChoices=[],e.sealedSide=null,e.heavyInkActive=!1,e.collectorMood="neutral",e.collectorLine=o.DEBT_STARTS[e.debtIndex]??"",e.lastCue=e.turn==="collector"?o.TURN_HIS:o.TURN_YOURS,N(e,!0),!0}function Q(e){const l=L(e.debtIndex),{voids:a,blanks:i}=P(e.stack),r=a+i,n=e.collectorKnownTop,c=n==="void"?1:n==="blank"?0:r>0?a/r:.5,s=e.collectorItems;if(s.length>0&&I(e)<l.aiTrickUseRate){const p=s.indexOf("warm_tea");if(p>=0&&v(e,"collector",p)&&e.collectorMarks<e.collectorMaxMarks)return{kind:"trick",idx:p,trick:"warm_tea"};const _=s.indexOf("loupe");if(_>=0&&n===null&&a>0&&i>0&&v(e,"collector",_))return{kind:"trick",idx:_,trick:"loupe"};const b=s.indexOf("mirror");if(b>=0&&v(e,"collector",b)&&(n==="blank"||n===null&&c<.35))return{kind:"trick",idx:b,trick:"mirror"};const T=s.indexOf("heavy_ink");if(T>=0&&v(e,"collector",T)&&c>=.65)return{kind:"trick",idx:T,trick:"heavy_ink"};const f=s.indexOf("seal");if(f>=0&&v(e,"collector",f)&&r>=2)return{kind:"trick",idx:f,trick:"seal"};const M=s.indexOf("eraser");if(M>=0&&v(e,"collector",M)&&n===null&&r>=2&&c>.35&&c<.65)return{kind:"trick",idx:M,trick:"eraser"}}let d=c>=.5?"player":"collector";return n===null&&a>0&&i>0&&I(e)<l.aiBlusterRate&&(d=d==="player"?"collector":"player"),{kind:"stamp",target:d}}let m=null,x=!1;function A(e,l,a="triangle",i=.09){if(!x)try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;m||(m=new r),m.state==="suspended"&&m.resume();const n=m.createOscillator(),c=m.createGain();n.type=a,n.frequency.value=e,c.gain.setValueAtTime(i,m.currentTime),c.gain.exponentialRampToValueAtTime(.001,m.currentTime+l),n.connect(c),c.connect(m.destination),n.start(),n.stop(m.currentTime+l)}catch{}}const y={stampVoid:()=>A(125,.22,"sawtooth",.11),stampBlank:()=>A(310,.12,"triangle",.07),trick:()=>A(440,.14,"sine",.07),click:()=>A(220,.06,"triangle",.05)};function H(e){const l="#e9d4a6";switch(e){case"loupe":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><line x1="15" y1="15" x2="20" y2="20"/></svg>`;case"eraser":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><path d="M4 15l7-8 9 7-6 6H7z"/><line x1="4" y1="20" x2="20" y2="20"/></svg>`;case"heavy_ink":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><path d="M12 3c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z"/></svg>`;case"seal":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/></svg>`;case"warm_tea":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><path d="M5 10h11v5a5 5 0 0 1-10 0v-5z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 6c0-1 1-2 1-3M12 6c0-1 1-2 1-3"/></svg>`;case"mirror":return`<svg viewBox="0 0 24 24" fill="none" stroke="${l}" stroke-width="2" aria-hidden="true"><rect x="6" y="3" width="12" height="15" rx="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="9" y1="22" x2="15" y2="22"/></svg>`}}const t={screen:"title",state:null,aiBusy:!1,aiTimer:null,introIdx:0,introTimer:null,introActive:!1,captionLine:"",collectorQuote:"",poseOverride:null},h=document.getElementById("app");function O(){t.aiTimer!==null&&(window.clearTimeout(t.aiTimer),t.aiTimer=null),t.introTimer!==null&&(window.clearTimeout(t.introTimer),t.introTimer=null),t.aiBusy=!1}function q(){t.introTimer!==null&&(window.clearTimeout(t.introTimer),t.introTimer=null),t.introActive=!1}function F(){const e=t.state;if(!e||e.introShown||e.debtIndex!==0||e.dealNumber!==1)return;e.introShown=!0,t.introActive=!0,t.introIdx=0,t.captionLine=o.RULES_INTRO[0],t.collectorQuote=o.DEBT_STARTS[0],u();const l=()=>{if(t.introActive){if(t.introIdx++,t.introIdx>=o.RULES_INTRO.length){t.introActive=!1,t.introTimer=null;return}t.captionLine=o.RULES_INTRO[t.introIdx],u(),t.introTimer=window.setTimeout(l,2400)}};t.introTimer=window.setTimeout(l,2400)}function $(e){O(),t.screen="table",t.state=Y(e),t.poseOverride=null,t.captionLine=o.RULES_INTRO[0],t.collectorQuote=t.state.collectorLine,F()}function W(e){return t.poseOverride?t.poseOverride:e==="angry"?"reach":e==="nervous"?"lean":e==="smug"?"tap":"rest"}function S(){const e=t.state;!e||e.phase!=="playing"||e.turn!=="collector"||t.aiTimer===null&&(t.aiBusy=!0,u(),t.aiTimer=window.setTimeout(()=>{t.aiTimer=null;const l=t.state;if(!l||l.phase!=="playing"||l.turn!=="collector"){t.aiBusy=!1,u();return}const a=Q(l);if(a.kind==="trick"){const n=V(l,"collector",a.idx);if(n.ok){y.trick(),t.poseOverride="lean",t.captionLine=n.cue,t.collectorQuote="",u(),t.aiTimer=window.setTimeout(()=>{t.aiTimer=null,t.poseOverride=null,S()},620);return}}const i=a.kind==="stamp"?a.target:"player";t.poseOverride=i==="player"?"reach":"lean";const r=K(l,"collector",i);r.ok&&(r.face==="void"?y.stampVoid():y.stampBlank(),t.captionLine=r.cue,t.collectorQuote=i==="collector"?o.COLLECTOR_LINES.stampSelf:o.COLLECTOR_LINES.stampPlayer),t.aiBusy=!1,u(),window.setTimeout(()=>{t.poseOverride&&(t.poseOverride=null,u())},520),l.phase==="playing"&&l.turn==="collector"&&S()},560))}function z(e){const l=t.state;if(!l||t.aiBusy||!v(l,"player",e))return;q();const a=V(l,"player",e);a.ok&&(y.trick(),t.captionLine=a.cue,t.collectorQuote=l.collectorLine,u())}function B(e){const l=t.state;if(!l||t.aiBusy||l.phase!=="playing"||l.turn!=="player")return;q();const a=K(l,"player",e);a.ok&&(a.face==="void"?y.stampVoid():y.stampBlank(),t.captionLine=a.cue,t.collectorQuote=l.collectorLine,u(),l.phase==="playing"&&l.turn==="collector"&&S())}function X(e){const l=t.state;!l||l.phase!=="debt_won"||(y.click(),O(),G(l,e),t.captionLine=l.lastCue,t.collectorQuote=l.collectorLine,u(),l.turn==="collector"&&S())}function k(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function J(){return`
    <div class="duel-frame">
      <div class="duel-title-screen" data-screen="title">
        <img class="duel-title-bg" src="./art/collector-rest.jpg" alt="Hooded Collector behind the booth window" />
        <div class="duel-title-vignette"></div>
        <div class="duel-title-card">
          <h1 class="duel-title-h1">${o.GAME_TITLE}</h1>
          <p class="duel-title-sub">${o.RULES_INTRO[0]}</p>
          <button type="button" class="duel-primary-btn" data-start>${o.BTN_START}</button>
        </div>
      </div>
    </div>
  `}function Z(e){if(e.phase==="debt_won"){const l=L(e.debtIndex),a=e.draftChoices.map(i=>`
      <button type="button" class="draft-btn" data-draft-trick="${i}">
        ${H(i)}
        <strong>${k(o.TRICKS[i].name)}</strong>
        <span>${k(o.TRICKS[i].effect)}</span>
      </button>
    `).join("");return`
      <div class="duel-modal-backdrop" data-modal="debt_won">
        <div class="duel-modal-card">
          <img class="duel-modal-art" src="./art/ending-paid-in-full-full.jpg" alt="Ledger on counter" />
          <div class="duel-modal-body">
            <h2 class="duel-modal-title">DEBT ${l.id} PAID</h2>
            <p class="duel-modal-line">${k(o.END_DEBT_WON)}</p>
            <p class="duel-modal-tab">+$${l.tabValue} · ${o.LABEL_TAB} $${e.coinsPaid} / $${e.totalTab}</p>
            <p class="duel-modal-line">${k(o.LABEL_PICK_TRICK)}</p>
            <div class="draft-grid">${a}</div>
          </div>
        </div>
      </div>
    `}return e.phase==="won"?`
      <div class="duel-modal-backdrop" data-modal="won">
        <div class="duel-modal-card">
          <img class="duel-modal-art" src="./art/ending-paid-in-full-full.jpg" alt="Closed ledger on counter" />
          <div class="duel-modal-body">
            <h2 class="duel-modal-title">${o.GAME_TITLE}</h2>
            <p class="duel-modal-line">${k(o.END_RUN_WON)}</p>
            <p class="duel-modal-tab">${o.LABEL_TAB} $${e.coinsPaid} / $${e.totalTab}</p>
            <button type="button" class="duel-primary-btn" data-sit-again>${o.BTN_SIT_AGAIN}</button>
          </div>
        </div>
      </div>
    `:e.phase==="lost"?`
      <div class="duel-modal-backdrop" data-modal="lost">
        <div class="duel-modal-card">
          <img class="duel-modal-art" src="./art/ending-tab-unpaid-full.jpg" alt="Open stained ledger and crumpled ticket" />
          <div class="duel-modal-body">
            <h2 class="duel-modal-title">${o.GAME_TITLE}</h2>
            <p class="duel-modal-line">${k(o.END_RUN_LOST)}</p>
            <p class="duel-modal-tab">${o.LABEL_TAB} $${e.coinsPaid} / $${e.totalTab}</p>
            <button type="button" class="duel-primary-btn" data-sit-again>${o.BTN_SIT_AGAIN}</button>
          </div>
        </div>
      </div>
    `:""}function ee(e){const{voids:l,blanks:a}=P(e.stack),i=W(e.collectorMood),r=e.collectorMood==="angry"||i==="reach"?"pose-angry":e.collectorMood==="nervous"||i==="lean"?"pose-lean":"",n=Array.from({length:e.collectorMaxMarks},(T,f)=>`<span class="mark-pip ${f<e.collectorMarks?"":"lost"}" data-mark-pip="${f}"></span>`).join(""),c=e.collectorItems.map(()=>'<span class="collector-trick-dot" aria-hidden="true"></span>').join(""),s=Array.from({length:e.playerMaxCandles},(T,f)=>`<span class="candle-icon ${f<e.playerCandles?"":"out"}" data-candle-pip="${f}"></span>`).join(""),d=[];e.playerPeekedTop&&d.push(`<span class="stack-flag ${e.playerPeekedTop==="blank"?"peek-blank":""}" data-peek-flag>TOP: ${e.playerPeekedTop.toUpperCase()}</span>`),e.heavyInkActive&&d.push('<span class="stack-flag" data-heavy-flag>×2 INK</span>'),e.sealedSide&&d.push('<span class="stack-flag" data-seal-flag>SEALED</span>');const p=e.lastStamp?`<div class="flip-card ${e.lastStamp.face==="void"?"is-void":"is-blank"}" data-flip-card data-stamp-seq="${e.lastStamp.seq}">
        <span class="flip-stamp-word">${e.lastStamp.face.toUpperCase()}</span>
        <span class="flip-target-sub">${e.lastStamp.target==="collector"?"ON HIM":"ON YOU"}</span>
      </div>`:'<div class="flip-card empty" data-flip-card>READY</div>',_=e.playerItems.length?e.playerItems.map((T,f)=>{const M=!t.aiBusy&&v(e,"player",f),D=o.TRICKS[T];return`<button type="button" class="trick-btn" data-trick-idx="${f}" data-trick-id="${T}" title="${k(D.effect)}" ${M?"":"disabled"}>
          ${H(T)}
          <span>${k(D.name)}</span>
        </button>`}).join(""):'<div class="trick-tray-empty">No tricks left this deal.</div>',b=!t.aiBusy&&e.phase==="playing"&&e.turn==="player"&&e.stack.length>0;return`
    <div class="duel-frame" data-screen="table" data-debt="${e.debtIndex+1}" data-mood="${e.collectorMood}">
      <div class="duel-booth" data-booth>
        <div class="collector-layer ${r}">
          <img class="collector-art ${i==="rest"?"active":""}" src="./art/collector-rest.jpg" alt="" />
          <img class="collector-art ${i==="lean"?"active":""}" src="./art/collector-lean.jpg" alt="" />
          <img class="collector-art ${i==="tap"?"active":""}" src="./art/collector-tap.jpg" alt="" />
          <img class="collector-art ${i==="reach"?"active":""}" src="./art/collector-reach.jpg" alt="" />
        </div>
        <div class="booth-top-bar">
          <div class="collector-hud" data-collector-hud>
            <span class="hud-debt-tag">DEBT ${e.debtIndex+1}/${E.length} · $${e.coinsPaid}/$${e.totalTab}</span>
            <div class="marks-row">
              <span class="marks-label">${o.LABEL_MARKS}</span>
              ${n}
            </div>
            ${c?`<div class="collector-tricks-mini" aria-label="Collector tricks">${c}</div>`:""}
          </div>
          <button type="button" class="mute-btn" data-mute-btn>${x?o.BTN_SOUND:o.BTN_MUTE}</button>
        </div>
        <div class="collector-hands-zone" data-hands-zone aria-hidden="true"></div>
      </div>

      <div class="duel-counter">
        <div class="mix-receipt" data-mix-receipt>
          <span class="mix-text" data-mix-text>${o.MIX_FORMAT(l,a)}</span>
          <span class="turn-tag ${e.turn==="collector"?"his-turn":""}" data-turn-tag>${e.turn==="collector"?o.TURN_HIS:o.TURN_YOURS}</span>
        </div>

        <div class="duel-table-area" data-table-area>
          <div class="candles-box" data-candles-box>
            <span class="candles-label">${o.LABEL_CANDLES}</span>
            <div class="candles-row">${s}</div>
          </div>

          <div class="ticket-stack-wrap" data-ticket-stack>
            <div class="ticket-stack-cards">
              ${e.stack.length>=3?'<div class="stack-card back-2"></div>':""}
              ${e.stack.length>=2?'<div class="stack-card back-1"></div>':""}
              <div class="stack-card top-card">
                <span>VOID</span>
                <span>TICKET</span>
              </div>
            </div>
            <span class="stack-count-badge" data-stack-count>${o.LABEL_STACK}: ${e.stack.length}</span>
            ${d.length?`<div class="stack-flags">${d.join("")}</div>`:""}
          </div>

          <div class="flip-stage" data-flip-stage>
            ${p}
          </div>
        </div>

        <div class="duel-caption" data-duel-caption role="status">
          <div data-caption-line>${k(t.captionLine||e.lastCue)}</div>
          ${t.collectorQuote?`<div class="collector-quote" data-collector-quote>“${k(t.collectorQuote)}”</div>`:""}
        </div>

        <div class="duel-controls">
          <div class="trick-tray" data-trick-tray>${_}</div>
          <div class="stamp-actions">
            <button type="button" class="stamp-btn stamp-him" data-stamp-him ${b?"":"disabled"}>${o.BTN_STAMP_HIM}</button>
            <button type="button" class="stamp-btn stamp-me" data-stamp-me ${b?"":"disabled"}>${o.BTN_STAMP_ME}</button>
          </div>
        </div>
      </div>

      ${Z(e)}
    </div>
  `}function u(){var e,l,a,i,r;if(t.screen==="title"||!t.state){h.innerHTML=J(),(e=h.querySelector("[data-start]"))==null||e.addEventListener("click",()=>{y.click(),$()});return}h.innerHTML=ee(t.state),(l=h.querySelector("[data-mute-btn]"))==null||l.addEventListener("click",()=>{x=!x,u()}),(a=h.querySelector("[data-stamp-him]"))==null||a.addEventListener("click",()=>B("collector")),(i=h.querySelector("[data-stamp-me]"))==null||i.addEventListener("click",()=>B("player")),h.querySelectorAll("[data-trick-idx]").forEach(n=>{n.addEventListener("click",()=>{const c=Number(n.dataset.trickIdx);Number.isNaN(c)||z(c)})}),h.querySelectorAll("[data-draft-trick]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.draftTrick;c&&X(c)})}),(r=h.querySelector("[data-sit-again]"))==null||r.addEventListener("click",()=>{y.click(),$()})}window.__vtDuel={getState:()=>t.state,getScreen:()=>t.screen,setState:e=>{O(),t.screen="table",t.state=e,t.captionLine=e.lastCue,t.collectorQuote=e.collectorLine,u(),e.phase==="playing"&&e.turn==="collector"&&S()},startSeeded:e=>$(e),render:u};u();
