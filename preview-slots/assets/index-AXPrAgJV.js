(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const ie={spare_void:{id:"spare_void",name:"Spare VOID",effect:"One more VOID goes in your bag.",announce:"One more for your bag.",backfire:"It slips. The VOID lands on his side."},cold_spot:{id:"cold_spot",name:"Cold Spot",effect:"One symbol stops paying for 5 deals.",announce:"That one rests for five deals.",backfire:"The chill finds his side instead."},house_cut:{id:"house_cut",name:"House Cut",effect:"He takes 25% of your next 3 deals.",announce:"I'll take a quarter. Three deals.",backfire:"His hand comes back empty."},slugged:{id:"slugged",name:"Slugged",effect:"Your best symbol turns into a Slug.",announce:"Your favorite. Not anymore.",backfire:"The slug ends up in his pocket."}},h={title:"VOID TICKET",subtitle:"Deal the ticket. Feed the bag. Pay the booth.",startBtn:"START",dealBtn:"DEAL",dealsLeftLabel:"DEALS LEFT",pickTitle:"He slides three across. Take one.",skipBtn:"LEAVE IT",dueWarning:e=>`He collects in ${e}.`,paidLine:"Paid. Next time it's more.",cantPayLine:"Short. The booth goes dark.",playAgainBtn:"SIT AGAIN",introLines:["Deal. Everything in your bag pays.","Neighbors feed, steal and double.","Every sixth deal, he collects."],meddle:{bribeBtn:"BRIBE",cheatBtn:"CHEAT",takeBtn:"TAKE IT",bribePrice:e=>`Bribe: $${e}`,tokenSingular:"Marked Card",tokenPlural:"Marked Cards",tokenEarned:"Paid with room to spare. Marked Card.",tokenTooltip:"Spend one to turn his curse back on him.",afterBribe:"He pockets it. Nothing happens. This time.",afterTake:"He applies it slowly."}},he=6,z=[30,80,155,220,285,355,430],Ce=1.25,De=["slug","slug","slug","coin_roll","old_bone","grave_dirt","stale_donut","receipt"],P={slug:{id:"slug",name:"Slug",art:"./art/slots/slug.webp",tooltip:"Pays $1. He takes them anyway.",basePay:1,offerWeight:10,removable:!0},coin_roll:{id:"coin_roll",name:"Coin Roll",art:"./art/slots/coin_roll.webp",tooltip:"+$1 for each Slug beside it.",basePay:1,offerWeight:9,removable:!0,params:{perAdjSlug:1}},stray_dog:{id:"stray_dog",name:"Stray Dog",art:"./art/slots/stray_dog.webp",tooltip:"Eats a Bone or Donut beside it: +$10.",basePay:1,offerWeight:9,removable:!0,params:{eatBonus:10,eatTargets:["old_bone","stale_donut"]}},stale_donut:{id:"stale_donut",name:"Stale Donut",art:"./art/slots/stale_donut.webp",tooltip:"Pays $1. Something will want it.",basePay:1,offerWeight:9,removable:!0},old_bone:{id:"old_bone",name:"Old Bone",art:"./art/slots/old_bone.webp",tooltip:"Pays $1. The dog remembers.",basePay:1,offerWeight:10,removable:!0,params:{boneBesideDirtBonus:3}},pickpocket:{id:"pickpocket",name:"Pickpocket",art:"./art/slots/pickpocket.webp",tooltip:"Takes $1 from each neighbor. Pays $3.",basePay:3,offerWeight:9,removable:!0,params:{stealPerNeighbor:1,pocketStolen:!1}},loaded_die:{id:"loaded_die",name:"Loaded Die",art:"./art/slots/loaded_die.webp",tooltip:"Doubles a neighbor. 1 in 4 it's gone.",basePay:1,offerWeight:8,removable:!0,params:{doubleNeighbor:!0,vanishChance:.25}},grave_dirt:{id:"grave_dirt",name:"Grave Dirt",art:"./art/slots/grave_dirt.webp",tooltip:"Pays $1. Something was buried here.",basePay:1,offerWeight:10,removable:!0},dead_watch:{id:"dead_watch",name:"Dead Watch",art:"./art/slots/dead_watch.webp",tooltip:"Pays $1 more every deal it survives.",basePay:0,offerWeight:5,removable:!0,params:{watchGrowPerDeal:1,watchMaxPay:7}},ink_pot:{id:"ink_pot",name:"Ink Pot",art:"./art/slots/ink_pot.webp",tooltip:"Turns receipts beside it into $5.",basePay:1,offerWeight:8,removable:!0,params:{receiptOverridePay:5}},receipt:{id:"receipt",name:"Receipt",art:"./art/slots/receipt.webp",tooltip:"Pays $2. Smudges easily.",basePay:2,offerWeight:9,removable:!0},tip_jar:{id:"tip_jar",name:"Tip Jar",art:"./art/slots/tip_jar.webp",tooltip:"+$4 beside a Coin Roll.",basePay:0,offerWeight:7,removable:!0,params:{tipBesideCoinRollBonus:4}},bolt_cutter:{id:"bolt_cutter",name:"Bolt Cutter",art:"./art/slots/bolt_cutter.webp",tooltip:"Opens a Cash Drawer beside it.",basePay:1,offerWeight:9,removable:!0},cash_drawer:{id:"cash_drawer",name:"Cash Drawer",art:"./art/slots/cash_drawer.webp",tooltip:"Pays $15 with a Bolt Cutter beside it.",basePay:2,offerWeight:9,removable:!0,params:{drawerOpenPay:15}},void_mark:{id:"void_mark",name:"VOID",art:"./art/slots/void_mark.webp",tooltip:"Pays $0. Stays. He adds one per due.",basePay:0,offerWeight:0,removable:!1}},Ie=Object.keys(P),Se=Ie.filter(e=>P[e].offerWeight>0),V=5,be=3,$=V*be,ue=["spare_void","cold_spot","house_cut","slugged"];function ge(e){if(e<z.length)return z[e];let o=z[z.length-1];for(let t=z.length;t<=e;t++)o=Math.round(o*Ce/10)*10;return o}function Pe(e){const o=e+1831565813>>>0;let t=Math.imul(o^o>>>15,1|o);return t=t+Math.imul(t^t>>>7,61|t)^t,[((t^t>>>14)>>>0)/4294967296,o]}function J(e){const[o,t]=Pe(e.rngState);return e.rngState=t,o}function pe(e,o){for(let t=e.length-1;t>0;t--){const n=Math.floor(J(o)*(t+1)),s=e[t];e[t]=e[n],e[n]=s}return e}function ee(e){const o=Math.floor(e/V),t=e%V,n=[];for(let s=-1;s<=1;s++)for(let i=-1;i<=1;i++){if(s===0&&i===0)continue;const d=o+s,r=t+i;d>=0&&d<be&&r>=0&&r<V&&n.push(d*V+r)}return n}function le(e,o){return{uid:e.nextUid++,symbolId:o,dealsSurvived:0,totalEarned:0,frozenDeals:0}}function ae(e=Date.now()>>>0){const o={seed:e,rngState:e>>>0,nextUid:1,coins:0,dealNumber:0,dealsUntilDue:he,collectionIndex:0,currentDue:ge(0),collectionsPaid:0,markedCards:0,houseCutDeals:0,bonusCutDeals:0,bag:[],grid:new Array($).fill(null),lastDeal:null,offers:[],pendingMeddle:null,lastOutcomeLine:"",phase:"deal",lastDuePaid:0};for(const t of De)o.bag.push(le(o,t));return o}function fe(e){const o=[...Se],t=[];for(let n=0;n<3&&o.length>0;n++){const s=o.reduce((r,c)=>r+P[c].offerWeight,0);let i=J(e)*s,d=0;for(let r=0;r<o.length;r++)if(i-=P[o[r]].offerWeight,i<=0){d=r;break}t.push(o[d]),o.splice(d,1)}return t}function ye(e,o){var x,m,p,y,D,B,k,Q,X,Z,ce;const t=new Array($).fill(0),n=new Array($).fill(void 0),s=Array.from({length:$},()=>[]),i=new Array($).fill(!1),d=new Array($).fill(!1),r=new Array($).fill(!1);for(let l=0;l<$;l++){const b=e[l];if(!b)continue;if(b.frozenDeals>0){r[l]=!0,t[l]=0,n[l]="COLD";continue}const v=P[b.symbolId],A=ee(l);if(b.symbolId==="dead_watch"){const u=((x=v.params)==null?void 0:x.watchGrowPerDeal)??1,f=((m=v.params)==null?void 0:m.watchMaxPay)??6;t[l]=Math.min(f,v.basePay+b.dealsSurvived*u)}else if(b.symbolId==="receipt"){const u=A.find(f=>{var _;return((_=e[f])==null?void 0:_.symbolId)==="ink_pot"&&!r[f]});u!==void 0?(t[l]=(p=P.ink_pot.params)==null?void 0:p.receiptOverridePay,n[l]="INKED",s[l].push({fromCell:u,toCell:l,kind:"ink"})):t[l]=v.basePay}else t[l]=v.basePay}for(let l=0;l<$;l++){const b=e[l];if(!b||i[l]||r[l])continue;const v=P[b.symbolId],A=ee(l);if(b.symbolId==="coin_roll"){const u=((y=v.params)==null?void 0:y.perAdjSlug)??1,f=A.filter(_=>{var q;return((q=e[_])==null?void 0:q.symbolId)==="slug"});if(f.length>0){t[l]+=f.length*u,n[l]=`+${f.length*u}`;for(const _ of f)s[l].push({fromCell:_,toCell:l,kind:"boost"})}}else if(b.symbolId==="old_bone"){const u=((D=v.params)==null?void 0:D.boneBesideDirtBonus)??3,f=A.filter(_=>{var q;return((q=e[_])==null?void 0:q.symbolId)==="grave_dirt"});f.length>0&&(t[l]+=f.length*u,n[l]="DUG",s[l].push({fromCell:f[0],toCell:l,kind:"boost"}))}else if(b.symbolId==="tip_jar"){const u=((B=v.params)==null?void 0:B.tipBesideCoinRollBonus)??4,f=A.filter(_=>{var q;return((q=e[_])==null?void 0:q.symbolId)==="coin_roll"});f.length>0&&(t[l]+=u,n[l]="TIP",s[l].push({fromCell:f[0],toCell:l,kind:"boost"}))}else if(b.symbolId==="stray_dog"){const u=((k=v.params)==null?void 0:k.eatTargets)??["old_bone","stale_donut"],f=A.find(_=>e[_]&&!i[_]&&u.includes(e[_].symbolId));f!==void 0&&(i[f]=!0,t[f]=0,n[f]="EATEN",t[l]+=((Q=v.params)==null?void 0:Q.eatBonus)??10,n[l]="FED",s[l].push({fromCell:l,toCell:f,kind:"feed"}))}else if(b.symbolId==="cash_drawer"){const u=A.find(f=>e[f]&&!i[f]&&e[f].symbolId==="bolt_cutter");u!==void 0&&(i[u]=!0,t[u]=0,n[u]="SPENT",t[l]=((X=v.params)==null?void 0:X.drawerOpenPay)??15,n[l]="OPEN",s[l].push({fromCell:u,toCell:l,kind:"open"}))}}for(let l=0;l<$;l++){const b=e[l];if(!b||b.symbolId!=="pickpocket"||r[l])continue;const v=(Z=P.pickpocket.params)==null?void 0:Z.stealPerNeighbor;let A=0;for(const u of ee(l))if(e[u]&&!i[u]&&t[u]>0){const f=Math.min(t[u],v);t[u]-=f,A+=f,n[u]||(n[u]=`-$${f}`),s[l].push({fromCell:l,toCell:u,kind:"steal"})}A>0&&(n[l]="STOLE")}for(let l=0;l<$;l++){const b=e[l];if(!b||b.symbolId!=="loaded_die"||r[l])continue;const v=ee(l).filter(u=>e[u]&&!i[u]&&t[u]>0);if(v.length>0){v.sort((f,_)=>t[_]-t[f]);const u=v[0];t[u]*=2,n[u]="x2",s[l].push({fromCell:l,toCell:u,kind:"double"})}const A=(ce=P.loaded_die.params)==null?void 0:ce.vanishChance;J(o)<A&&(d[l]=!0,n[l]="GONE")}const c=[],w=[];let C=0;for(let l=0;l<$;l++){const b=e[l];if(!b)continue;const v=t[l];C+=v,b.totalEarned+=v,(i[l]||d[l])&&w.push(b.uid),c.push({cellIndex:l,uid:b.uid,symbolId:b.symbolId,payout:v,tag:n[l],consumed:i[l],vanished:d[l],frozen:r[l],links:s[l]})}let g=0,E=0;o.houseCutDeals>0&&(g=Math.floor(C*.25)),o.bonusCutDeals>0&&(E=Math.ceil(C*.25));const M=Math.max(0,C-g+E);return{grid:e,events:c,grossPayout:C,houseCutTaken:g,bonusCutGained:E,totalPayout:M,removedUids:w}}function Ee(e){const o=e.filter(t=>t.symbolId!=="void_mark"&&t.symbolId!=="slug");if(o.length!==0)return[...o].sort((t,n)=>n.totalEarned!==t.totalEarned?n.totalEarned-t.totalEarned:P[n.symbolId].basePay-P[t.symbolId].basePay)[0]}function Te(e,o,t,n){const s=n??ue[Math.floor(J(e)*ue.length)],i=Math.max(1,Math.round(o*.2));let d;if(s==="cold_spot"){const r=e.bag.filter(c=>c.symbolId!=="void_mark");r.length>0&&(d=r[Math.floor(J(e)*r.length)])}else s==="slugged"&&(d=Ee(e.bag));return{curseId:s,bribeCost:i,targetUid:d==null?void 0:d.uid,targetSymbolId:d==null?void 0:d.symbolId,earnedMarkedCard:t,paidAmount:o}}function Le(e,o){if(e.phase!=="deal")throw new Error(`Cannot deal in phase ${e.phase}`);const t=[...e.bag];pe(t,e);const n=t.slice(0,$),s=Array.from({length:$},(r,c)=>c);pe(s,e);const i=new Array($).fill(null);for(let r=0;r<n.length;r++)i[s[r]]=n[r];const d=ye(i,e);if(e.grid=i,e.lastDeal=d,e.coins+=d.totalPayout,e.dealNumber+=1,e.dealsUntilDue-=1,e.lastOutcomeLine="",e.houseCutDeals>0&&(e.houseCutDeals-=1),e.bonusCutDeals>0&&(e.bonusCutDeals-=1),d.removedUids.length>0){const r=new Set(d.removedUids);e.bag=e.bag.filter(c=>!r.has(c.uid))}for(const r of e.bag)r.dealsSurvived+=1,r.frozenDeals>0&&(r.frozenDeals-=1);if(e.dealsUntilDue<=0)if(e.coins>=e.currentDue){const r=e.currentDue,w=e.coins-r>=Math.ceil(r*.5);w&&(e.markedCards+=1),e.lastDuePaid=r,e.coins-=r,e.collectionsPaid+=1,e.collectionIndex+=1,e.currentDue=ge(e.collectionIndex),e.dealsUntilDue=he,e.bag.push(le(e,"void_mark")),e.pendingMeddle=Te(e,r,w,o),e.offers=fe(e),e.phase="meddle"}else e.phase="game_over",e.offers=[],e.pendingMeddle=null;else e.offers=fe(e),e.phase="pick";return d}function Me(e,o){if(e.phase!=="meddle"||!e.pendingMeddle)throw new Error(`No active meddle in phase ${e.phase}`);const t=e.pendingMeddle;let n="";if(o==="bribe"){if(e.coins<t.bribeCost)throw new Error("Not enough coins to bribe");e.coins-=t.bribeCost,n=h.meddle.afterBribe}else if(o==="cheat"){if(e.markedCards<1)throw new Error("No Marked Card to cheat");if(e.markedCards-=1,n=ie[t.curseId].backfire,t.curseId==="spare_void"){const s=e.bag.findIndex(i=>i.symbolId==="void_mark");s>=0&&e.bag.splice(s,1),e.currentDue=Math.max(10,Math.round(e.currentDue*.85/5)*5)}else t.curseId==="cold_spot"?e.currentDue=Math.max(10,Math.round(e.currentDue*.8/5)*5):t.curseId==="house_cut"?e.bonusCutDeals+=3:t.curseId==="slugged"&&(e.coins+=15)}else if(n=h.meddle.afterTake,t.curseId==="spare_void")e.bag.push(le(e,"void_mark"));else if(t.curseId==="cold_spot"&&t.targetUid!==void 0){const s=e.bag.find(i=>i.uid===t.targetUid);s&&(s.frozenDeals=5)}else if(t.curseId==="house_cut")e.houseCutDeals+=3;else if(t.curseId==="slugged"&&t.targetUid!==void 0){const s=e.bag.find(i=>i.uid===t.targetUid);s&&(s.symbolId="slug")}return e.pendingMeddle=null,e.lastOutcomeLine=n,e.phase="pick",n}function xe(e,o){if(e.phase!=="pick")throw new Error(`Cannot pick in phase ${e.phase}`);const t=e.offers[o];if(!t)throw new Error(`Invalid offer index ${o}`);return e.bag.push(le(e,t)),e.offers=[],e.phase="deal",t}function re(e){if(e.phase!=="pick")throw new Error(`Cannot skip in phase ${e.phase}`);e.offers=[],e.phase="deal"}let W=null,Y=!1;function H(e,o,t="triangle",n=.08,s=0){if(!Y)try{const i=window.AudioContext||window.webkitAudioContext;if(!i)return;W||(W=new i),W.state==="suspended"&&W.resume();const d=W.currentTime+s,r=W.createOscillator(),c=W.createGain();r.type=t,r.frequency.setValueAtTime(e,d),c.gain.setValueAtTime(n,d),c.gain.exponentialRampToValueAtTime(.001,d+o),r.connect(c),c.connect(W.destination),r.start(d),r.stop(d+o)}catch{}}const N={dealFlip:()=>{H(145,.09,"triangle",.07,0),H(215,.08,"triangle",.05,.06)},pop:e=>H(340+Math.min(e,10)*28,.08,"triangle",.06),coinClink:()=>{H(1180,.07,"sine",.045,0),H(1640,.08,"sine",.035,.03)},meddle:()=>H(120,.24,"sawtooth",.08),dark:()=>H(88,.36,"sawtooth",.1),pick:()=>H(410,.09,"sine",.06)},me=150,Ae=340,Be=2200;let ve="title",a=ae(ke()),O=null,F=!1,I=!1,T=!1,L=!1,j=!1,G=new Map,te=[],U=0,ne=[],K=[],R=null,oe=[];function ke(){const o=new URLSearchParams(window.location.search).get("seed");return o&&/^\d+$/.test(o)?Number(o)>>>0:Date.now()>>>0}function $e(){var e;return((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)??!1}function de(){for(const e of K)window.clearTimeout(e);K=[],R!==null&&(window.clearTimeout(R),R=null);for(const e of oe)cancelAnimationFrame(e);oe=[],document.querySelectorAll(".slots-fly-coin").forEach(e=>e.remove())}function Oe(){return a.phase==="game_over"?"./art/c31-collector-threat.jpg":a.phase==="meddle"||a.dealsUntilDue<=1?"./art/collector-reach.jpg":L?"./art/collector-tap.jpg":"./art/collector-rest.jpg"}function Ne(){return T||I?h.dueWarning(a.dealsUntilDue):a.phase==="game_over"?h.cantPayLine:a.phase==="meddle"&&a.pendingMeddle?ie[a.pendingMeddle.curseId].announce:a.lastOutcomeLine?a.lastOutcomeLine:L?h.pickTitle:h.dueWarning(a.dealsUntilDue)}function Re(e,o){const t=document.querySelector("[data-coin-target]");if(!e||!t||$e()){o();return}const n=e.getBoundingClientRect(),s=t.getBoundingClientRect(),i=n.left+n.width/2-8,d=n.top+n.height/2-8,r=s.left+s.width/2-8,c=s.top+s.height/2-8,w=(i+r)/2+(i<r?-34:34),C=Math.min(d,c)-42,g=document.createElement("div");g.className="slots-fly-coin",g.style.left=`${i}px`,g.style.top=`${d}px`,document.body.appendChild(g);const E=320,M=performance.now(),x=m=>{const p=Math.min(1,(m-M)/E),y=1-p,D=y*y*i+2*y*p*w+p*p*r,B=y*y*d+2*y*p*C+p*p*c;g.style.left=`${D}px`,g.style.top=`${B}px`,g.style.transform=`scale(${1-.3*p})`,p<1?oe.push(requestAnimationFrame(x)):(g.remove(),o())};oe.push(requestAnimationFrame(x))}function Ue(){const e=document.querySelector("[data-link-svg]"),o=document.querySelector("[data-grid]");if(!e||!o)return;const t=o.getBoundingClientRect();e.setAttribute("viewBox",`0 0 ${t.width} ${t.height}`),e.innerHTML="";for(const n of te){const s=o.querySelector(`[data-cell-index="${n.fromCell}"]`),i=o.querySelector(`[data-cell-index="${n.toCell}"]`);if(!s||!i)continue;const d=s.getBoundingClientRect(),r=i.getBoundingClientRect(),c=d.left+d.width/2-t.left,w=d.top+d.height/2-t.top,C=r.left+r.width/2-t.left,g=r.top+r.height/2-t.top,E=(c+C)/2,M=(w+g)/2-14,x=document.createElementNS("http://www.w3.org/2000/svg","path");x.setAttribute("d",`M ${c} ${w} Q ${E} ${M} ${C} ${g}`),x.setAttribute("class",`slots-link-path ${n.kind==="boost"?"is-boost":n.kind==="double"?"is-double":""}`),e.appendChild(x)}}function we(){R!==null&&window.clearTimeout(R),!(a.phase!=="pick"||L)&&(R=window.setTimeout(()=>{R=null,a.phase==="pick"&&!T&&!I&&!L&&(L=!0,S())},Be))}function se(){if(de(),I=!1,T=!1,te=[],a.lastDeal)for(const e of a.lastDeal.events)(e.payout>0||e.consumed||e.vanished||e.frozen)&&G.set(e.cellIndex,e);U=a.coins,j=!0,a.phase==="meddle"&&N.meddle(),a.phase==="game_over"&&N.dark(),S(),a.phase==="pick"&&we()}function _e(e){if(T||I){se();return}if(a.phase==="pick"&&re(a),a.phase!=="deal")return;O=null,F=!1,L=!1,j=!1,de(),G.clear(),te=[],ne=[];const o=a.coins,t=Le(a,e);U=o,I=!0,T=!0,N.dealFlip(),S();const n=t.events.filter(c=>c.payout>0),s=$e()?40:Ae,i=window.setTimeout(()=>{var c;I=!1,(c=document.querySelector(".slots-ticket"))==null||c.classList.remove("is-flipping")},s);K.push(i),n.forEach((c,w)=>{const C=window.setTimeout(()=>{var E;ne.push(performance.now()),G.set(c.cellIndex,c),te=c.links,N.pop(w);const g=document.querySelector(`[data-cell-index="${c.cellIndex}"]`);g&&(g.classList.remove("is-popping"),g.offsetWidth,g.classList.add("is-popping"),We(c)),document.querySelectorAll(".is-source-glow").forEach(M=>M.classList.remove("is-source-glow"));for(const M of c.links)(E=document.querySelector(`[data-cell-index="${M.fromCell}"]`))==null||E.classList.add("is-source-glow");Ue(),Re(g,()=>{U+=c.payout,N.coinClink(),qe()})},s+w*me);K.push(C)});const d=s+Math.max(1,n.length)*me+240,r=window.setTimeout(()=>{se()},d);K.push(r)}function qe(){const e=document.querySelector("[data-coin-value]");e&&(e.textContent=`$${U}`)}function We(e){var s;const o=document.querySelector(`[data-cell-index="${e.cellIndex}"]`);if(!o)return;(s=o.querySelector(".slots-pop"))==null||s.remove();const t=document.createElement("div");t.className=e.payout>0?"slots-pop":"slots-pop is-zero";const n=e.tag?` ${e.tag}`:"";t.textContent=e.payout>0?`+$${e.payout}${n}`:e.tag||"$0",o.appendChild(t),(e.consumed||e.vanished)&&o.classList.add("is-consumed")}function He(e){var o;e.innerHTML=`
    <div class="slots-frame">
      <div class="slots-title-screen">
        <img class="slots-title-bg" src="./art/collector-rest.jpg" alt="The Collector behind the dark booth" />
        <div class="slots-title-vignette"></div>
        <div class="slots-title-card">
          <h1 class="slots-title-h1">${h.title}</h1>
          <p class="slots-title-sub">${h.subtitle}</p>
          <button type="button" class="slots-brass-btn" data-action="start">${h.startBtn}</button>
        </div>
      </div>
    </div>
  `,(o=e.querySelector("[data-action='start']"))==null||o.addEventListener("click",()=>{N.pick(),ve="play",a=ae(ke()),U=a.coins,O=null,F=!1,L=!1,j=!1,G.clear(),S()})}function Ge(e){var c,w,C,g,E,M,x;const o=a.dealNumber===0&&!T&&!I,t=O!==null?a.grid[O]:null,n=t?P[t.symbolId]:null,s=a.dealsUntilDue<=1,i=Array.from({length:$},(m,p)=>{const y=a.grid[p],D=O===p;if(!y)return`<div class="slots-cell is-empty" data-cell-index="${p}"></div>`;const B=P[y.symbolId],k=G.get(p),Q=(k==null?void 0:k.consumed)||(k==null?void 0:k.vanished),X=(k==null?void 0:k.frozen)||y.frozenDeals>0,Z=k?`<div class="slots-pop ${k.payout>0?"":"is-zero"}">${k.payout>0?`+$${k.payout}${k.tag?` ${k.tag}`:""}`:k.tag||"$0"}</div>`:"";return`
      <button
        type="button"
        class="slots-cell ${D?"is-selected":""} ${Q?"is-consumed":""} ${X?"is-frozen":""}"
        data-cell-index="${p}"
        data-symbol-id="${y.symbolId}"
        aria-label="${B.name}: ${B.tooltip}"
      >
        <img class="slots-symbol-img" src="${B.art}" alt="${B.name}" />
        ${Z}
      </button>
    `}).join("");let d="";if(!T&&!I&&a.phase==="pick"&&L)d=`
      <div class="slots-pick-drawer" data-pick-drawer>
        ${a.offers.map((p,y)=>{const D=P[p];return`
          <button type="button" class="slots-pick-card" data-pick-index="${y}" data-offer-id="${p}">
            <img class="slots-pick-icon" src="${D.art}" alt="${D.name}" />
            <div class="slots-pick-text">
              <span class="slots-pick-name">${D.name}</span>
              <span class="slots-pick-desc">${D.tooltip}</span>
            </div>
          </button>
        `}).join("")}
        <button type="button" class="slots-tab-btn" data-action="skip">${h.skipBtn}</button>
      </div>
    `;else{let m="";if(F)m=`<div class="slots-status-slip" data-tooltip>${h.meddle.tokenPlural}: ${h.meddle.tokenTooltip}</div>`;else if(n)m=`<div class="slots-status-slip" data-tooltip><strong>${n.name}:</strong> ${n.tooltip}</div>`;else if(o)m=`
        <div class="slots-status-slip" data-intro>
          <p>${h.introLines[0]}</p>
          <p>${h.introLines[1]}</p>
          <p>${h.introLines[2]}</p>
        </div>
      `;else if(j&&a.lastDeal){const D=a.lastDeal.houseCutTaken>0?` (House Cut -$${a.lastDeal.houseCutTaken})`:a.lastDeal.bonusCutGained>0?` (Backfire +$${a.lastDeal.bonusCutGained})`:"";m=`<div class="slots-status-slip" data-deal-total><span class="slots-deal-total">+$${a.lastDeal.totalPayout} this deal</span>${D}</div>`}const p=!T&&!I&&a.phase==="pick",y=a.phase==="meddle"||a.phase==="game_over";d=`
      ${m}
      <div class="slots-action-row">
        ${p?'<button type="button" class="slots-tab-btn" data-action="open-pick">PICK ONE</button>':""}
        <button
          type="button"
          class="slots-brass-btn"
          data-action="deal"
          ${y?"disabled":""}
        >${h.dealBtn}</button>
      </div>
    `}let r="";if(!T&&!I&&a.phase==="meddle"&&a.pendingMeddle){const m=a.pendingMeddle,p=ie[m.curseId],y=m.targetSymbolId?P[m.targetSymbolId]:null,D=a.coins>=m.bribeCost,B=a.markedCards>=1;r=`
      <div class="slots-overlay" data-overlay="meddle">
        <div class="slots-ledger-card">
          <h2 class="slots-ledger-title">${h.paidLine}</h2>
          <p class="slots-ledger-line">Paid $${m.paidAmount}. Next due: $${a.currentDue}.</p>
          ${m.earnedMarkedCard?`<p class="slots-ledger-line"><strong>${h.meddle.tokenEarned}</strong></p>`:""}
          <p class="slots-ledger-curse">${p.name}: ${p.effect}</p>
          ${y?`<div class="slots-ledger-target">
                  <img src="${y.art}" alt="${y.name}" />
                  <span>Target: ${y.name}</span>
                </div>`:""}
          <div class="slots-meddle-btns">
            <button type="button" class="slots-tab-btn" data-meddle="bribe" ${D?"":"disabled"}>
              ${h.meddle.bribeBtn}<br/>${h.meddle.bribePrice(m.bribeCost)}
            </button>
            <button type="button" class="slots-tab-btn" data-meddle="cheat" ${B?"":"disabled"}>
              ${h.meddle.cheatBtn}<br/>1 ${h.meddle.tokenSingular}
            </button>
            <button type="button" class="slots-tab-btn" data-meddle="take">
              ${h.meddle.takeBtn}
            </button>
          </div>
        </div>
      </div>
    `}else!T&&!I&&a.phase==="game_over"&&(r=`
      <div class="slots-overlay" data-overlay="gameover">
        <div class="slots-ledger-card">
          <h2 class="slots-ledger-title">${h.cantPayLine}</h2>
          <p class="slots-ledger-line">Needed $${a.currentDue}. You had $${a.coins}.</p>
          <p class="slots-ledger-line">Collections paid: ${a.collectionsPaid} · Deals: ${a.dealNumber}</p>
          <button type="button" class="slots-brass-btn" data-action="restart">${h.playAgainBtn}</button>
        </div>
      </div>
    `);e.innerHTML=`
    <div class="slots-frame">
      <header class="slots-booth" data-booth>
        <img class="slots-collector-img" src="${Oe()}" alt="The Collector" data-collector-img />
        <div class="slots-booth-vignette"></div>
        <img class="slots-prop-candle" src="./art/duel/candle-lit.webp" alt="" aria-hidden="true" />
        <img class="slots-prop-pile" src="./art/duel/ticket-pile.webp" alt="" aria-hidden="true" />
        <button type="button" class="slots-mute-btn" data-action="mute" aria-label="Toggle sound">${Y?"MUTED":"SFX"}</button>
        <p class="slots-caption" data-caption>${Ne()}</p>
      </header>

      <section class="slots-readouts" aria-label="Booth readouts">
        <div class="slots-readout-slip" data-readout="coins" data-coin-target>
          <div class="slots-slip-col">
            <span class="slots-slip-label">COINS</span>
            <span class="slots-slip-val">
              <img class="slots-coin-mini" src="./art/quarter.png" alt="" aria-hidden="true" />
              <span data-coin-value>$${U}</span>
            </span>
          </div>
          <button
            type="button"
            class="slots-marked-btn"
            data-action="token-tip"
            aria-label="${h.meddle.tokenPlural}: ${a.markedCards}"
            title="${h.meddle.tokenTooltip}"
          >★ ${a.markedCards}</button>
        </div>

        <div class="slots-readout-slip" data-readout="due-receipt">
          <div class="slots-slip-col">
            <span class="slots-slip-label">DUE</span>
            <span class="slots-slip-val is-due">$${a.currentDue}</span>
          </div>
          <div class="slots-slip-col is-right">
            <span class="slots-slip-label">${h.dealsLeftLabel}</span>
            <span class="slots-slip-val ${s?"is-urgent":""}">${a.dealsUntilDue}</span>
          </div>
        </div>
      </section>

      <main class="slots-ticket-wrap" data-ticket-wrap>
        <div class="slots-ticket ${I?"is-flipping":""}" data-ticket>
          <div class="slots-grid" data-grid>
            ${i}
            <svg class="slots-link-svg" data-link-svg aria-hidden="true"></svg>
          </div>
        </div>
      </main>

      <footer class="slots-lower" data-lower>
        ${d}
      </footer>

      ${r}
    </div>
  `,(c=e.querySelector("[data-action='mute']"))==null||c.addEventListener("click",()=>{Y=!Y,S()}),(w=e.querySelector("[data-action='token-tip']"))==null||w.addEventListener("click",()=>{F=!F,O=null,S()}),(C=e.querySelector("[data-action='deal']"))==null||C.addEventListener("click",()=>_e()),(g=e.querySelector("[data-action='open-pick']"))==null||g.addEventListener("click",()=>{R!==null&&(window.clearTimeout(R),R=null),L=!0,N.pick(),S()}),(E=e.querySelector("[data-ticket]"))==null||E.addEventListener("click",m=>{(T||I)&&(m.stopPropagation(),se())}),e.querySelectorAll("[data-cell-index][data-symbol-id]").forEach(m=>{m.addEventListener("click",()=>{if(T||I){se();return}const p=Number(m.dataset.cellIndex);O=O===p?null:p,F=!1,S()})}),e.querySelectorAll("[data-pick-index]").forEach(m=>{m.addEventListener("click",()=>{const p=Number(m.dataset.pickIndex);xe(a,p),N.pick(),L=!1,j=!1,G.clear(),O=null,S()})}),(M=e.querySelector("[data-action='skip']"))==null||M.addEventListener("click",()=>{re(a),N.pick(),L=!1,j=!1,G.clear(),O=null,S()}),e.querySelectorAll("[data-meddle]").forEach(m=>{m.addEventListener("click",()=>{const p=m.dataset.meddle;Me(a,p),U=a.coins,N.pick(),S(),we()})}),(x=e.querySelector("[data-action='restart']"))==null||x.addEventListener("click",()=>{de(),I=!1,T=!1,L=!1,j=!1,a=ae(Date.now()>>>0),U=a.coins,O=null,F=!1,G.clear(),N.pick(),S()})}function S(){const e=document.getElementById("app");e&&(ve==="title"?He(e):Ge(e))}window.__SLOTS_DEBUG__={getState:()=>a,isMuted:()=>Y,getPopTimestamps:()=>[...ne],resolveFixedGrid:(e,o=42)=>{const t=ae(o>>>0),n=new Array($).fill(null);for(let s=0;s<Math.min($,e.length);s++){const i=e[s];i&&(n[s]={uid:s+1,symbolId:i,dealsSurvived:i==="dead_watch"?3:0,totalEarned:0,frozenDeals:0})}return ye(n,t)},setCoinsAndDeals:(e,o,t)=>{a.coins=e,a.dealsUntilDue=o,t!==void 0&&(a.markedCards=t),U=e,a.phase==="pick"&&(re(a),L=!1),S()},dealWithCurse:e=>_e(e),forceRender:()=>S()};S();
