var oh=Object.defineProperty;var lh=(i,e,t)=>e in i?oh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var te=(i,e,t)=>lh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Rn={copper_penny:{id:"copper_penny",name:"Copper Penny",glyph:"¢",price:30,tokenPrice:1,shortDesc:"Every 3rd safe tile adds +$8×Scale & multiplies raw pot ×1.5.",accent:"#e38b4f"},magnetic_quarter:{id:"magnetic_quarter",name:"Magnetic Quarter",glyph:"🧲",price:35,tokenPrice:1,shortDesc:"Foil adjacent to hidden Voids shimmers with copper warmth.",accent:"#ff9b42"},razor_blade:{id:"razor_blade",name:"Razor Blade",glyph:"⚔",price:45,tokenPrice:1,shortDesc:"Auto-scratches 1 horiz neighbor (1× Void safe) & triggers it TWICE!",accent:"#b8d4e3"},blacklight_bulb:{id:"blacklight_bulb",name:"Blacklight Bulb",glyph:"✦",price:40,tokenPrice:1,shortDesc:"UV glow on the ticket edge shows hidden Void count per row.",accent:"#c37cff"},loaded_die:{id:"loaded_die",name:"Loaded Die",glyph:"⚄",price:55,tokenPrice:1,shortDesc:"First Void each Night defuses into a ×2 Mult (triggers Stamp!).",accent:"#ff6b6b"},corner_hustler:{id:"corner_hustler",name:"Corner Hustler",glyph:"⊞",price:50,tokenPrice:1,shortDesc:"All 4 corners revealed safely → ×3 whole ticket pot.",accent:"#3ee88a"},row_sweeper:{id:"row_sweeper",name:"Row Sweeper",glyph:"≡",price:60,tokenPrice:1,shortDesc:"Full 4-tile row/col re-triggers Cash, Symbols (Neon 7s!) & all Mults.",accent:"#4fd1ff"},neon_7s:{id:"neon_7s",name:"Neon 7s Sign",glyph:"7",price:40,tokenPrice:1,shortDesc:"+2 guaranteed 7s/ticket; each 7 (and retrigger!) adds permanent +0.5×.",accent:"#ff5ca8"},counterfeit_stamp:{id:"counterfeit_stamp",name:"Counterfeiter's Stamp",glyph:"❖",price:55,tokenPrice:1,shortDesc:"Mults clone onto 1 adjacent safe tile; stacks multiplicatively & chains!",accent:"#f7be38"},ice_veins:{id:"ice_veins",name:"Ice in Your Veins",glyph:"❄",price:50,tokenPrice:1,shortDesc:"Cash out with ≤4 unscratched tiles left → ×2.5 payout.",accent:"#72f0ff"},pawned_ring:{id:"pawned_ring",name:"Pawned Ring",glyph:"◯",price:40,tokenPrice:1,shortDesc:"On Void Bust: salvage 30% pot & +1 Curse (+40% cash, +0.5× Greed, +1 Void).",accent:"#e8c468"},rigged_scanner:{id:"rigged_scanner",name:"Rigged Barcode Scanner",glyph:"║║",price:70,tokenPrice:2,shortDesc:"50% DOUBLE-SCAN ×2 on Cash Out (100% if Corner Hustler or Ice triggered!).",accent:"#ff3b5c"},blood_ink:{id:"blood_ink",name:"Blood Ink",glyph:"†",price:55,tokenPrice:1,shortDesc:"Each active Curse adds +1 guaranteed ×2 Mult tile to every ticket.",accent:"#d93848"},greasy_ledger:{id:"greasy_ledger",name:"Greasy Ledger",glyph:"§",price:45,tokenPrice:1,shortDesc:"Every $50 in Register adds +0.25× Greed Multiplier (cap +5.0×).",accent:"#6ef289"},spare_fuse:{id:"spare_fuse",name:"Spare Fuse",glyph:"⚡",price:50,tokenPrice:1,shortDesc:"Early clock-out grants +1 extra Token & guarantees Jackpot on Night's Ticket 1.",accent:"#ffe066"}},Ic=Object.keys(Rn);function Mo(i){const e=Rn[i].price;return Math.max(15,Math.round(e*.5/5)*5)}const Ar={uv_pen:{id:"uv_pen",name:"UV Pen",glyph:"🔦",price:15,tokenPrice:1,shortDesc:"Mid-ticket: peek 1 tile without busting (stamps SAFE or VOID).",accent:"#c37cff",timing:"active"},white_out:{id:"white_out",name:"White-Out",glyph:"⌫",price:20,tokenPrice:1,shortDesc:"Mid-ticket: neutralize 1 Void safely, or reveal safe tile +$10×Scale.",accent:"#f0e6d2",timing:"active"},lucky_sticker:{id:"lucky_sticker",name:"Lucky Sticker",glyph:"★",price:20,tokenPrice:1,shortDesc:"Mid-ticket: stamp guaranteed ×3 bonus onto 1 unscratched tile.",accent:"#ffd84d",timing:"active"},rigged_roll:{id:"rigged_roll",name:"Rigged Roll",glyph:"⚄",price:25,tokenPrice:1,shortDesc:"Next ticket: all Synergy Symbols match for easy ×2.0 Triple Match.",accent:"#72f0ff",timing:"pre_ticket"}},yo=["uv_pen","white_out","lucky_sticker","rigged_roll"];function Sa(i){return i==="uv_pen"||i==="white_out"||i==="lucky_sticker"}const ch="VOID TICKET",uh=[{name:"EXIT 44 JACKPOT",flavor:"Smells faintly of diesel and wet cardboard, and the silver foil peels back warm against your coin.",themeColor:"#1d2b24",accentColor:"#3ee88a",foilStyle:"silver"},{name:"TRUCKER'S DOUBLE",flavor:"The fine print on the back lists odds for a highway that closed in 1998.",themeColor:"#2b2116",accentColor:"#f7be38",foilStyle:"gold"},{name:"COLD COFFEE 7s",flavor:"Stained at the corners before you even tear the seal, leaving gray ink under your fingernails.",themeColor:"#26182b",accentColor:"#ff5ca8",foilStyle:"holo"},{name:"RED EYE MULTIPLIER",flavor:"Every winning box ticks once inside the lottery scanner like a busted turn signal.",themeColor:"#1b2230",accentColor:"#4fd1ff",foilStyle:"silver"},{name:"GRAVEYARD TRIPLE",flavor:"Printed on thick, damp cardstock that curls toward your palm as you scratch the last row.",themeColor:"#2c1919",accentColor:"#ff6b4a",foilStyle:"gold"},{name:"INTERSTATE BLACKOUT",flavor:"The matte black coating flakes into fine soot that never quite wipes off the laminate counter.",themeColor:"#141416",accentColor:"#c9d2d8",foilStyle:"silver"},{name:"PAYPHONE CASH",flavor:"The barcode on the reverse side scans loud enough to make the booth intercom crackle.",themeColor:"#1c2a2a",accentColor:"#7cffc4",foilStyle:"holo"},{name:"OVERPASS MILLIONS",flavor:"A misprinted serial number runs across the prize box, and the clerk signature line is already filled in with your initials.",themeColor:"#241c14",accentColor:"#ffd27a",foilStyle:"gold"}],ki=["Door locked at three sharp, kid. Glass is inch-thick, so save your knuckles.","Check the tray. First roll is on the house, and the receipt tells you what you owe by the bell.","Scratch clean, watch for Voids, and keep your change for the backroom shelf.","Clear the balance before six and I buzz you out. Miss it, and you keep the stool."],hh={deadlineStart:["Fresh roll in the tray, new number on the tape. Clock does not care how tired your thumb is.","Terminal just bumped your tab, kid. Get scratching before the ink dries.","Another hour gone and the interstate is still empty. Feed the drawer.","Tighter quota this round, same dull coin. Let us see if your luck holds past four."],bigCashOut:["Well look at that, actual paper under the dust. Do not spend it all on bad habits.","Nice pull, kid. Keep scratching like that and you might see daylight after all.","Terminal choked on that payout. Somebody printed a sloppy batch tonight.","Heavy stack for a three AM booth. Slide it in before the foil cools off."],closeCall:["One ticket left on the core, and the tray is still light. Make this scratch count.","Paper core is showing, kid. Either this last card pays the slip or the lock stays red.","Down to the stub and the buzzer is warming up. Steady hand now.","Last square on the roll. Funny how loud the fluorescent tube gets right here."],voidBust:["Black box under the silver. That wipes the board clean, kid.","Hit a Void. Sweep the foil off the counter and start praying to the next roll.","Wrong square, wrong night. Funny how quick a good streak turns into lint.","Void ate your payout whole. Told you those off-book rolls bite back."],backroomShop:["Backroom shelf is open for sixty seconds. Buy what helps you survive the next slip.","Take a look behind the register. Cheap junk in daylight, priceless at four in the morning.","Spend a little now or bleed a lot later. Everything on that rack is final sale.","Left a few tools by the mop sink. Pick fast, the terminal is already printing."]},Dc={pay_the_route:{id:"pay_the_route",title:"PAY THE ROUTE",lines:["Receipt says zero. First clerk in six months to clear the drawer before sunrise.","Take your coat, step past the pump island, and do not look back at the glass.","Lock is buzzing open now. Go on, pull the handle.","Funny thing about this interstate, though. Every exit off it loops right back to forty-four.","Get some sleep, kid. Your next shift starts at three."]},take_the_keys:{id:"take_the_keys",title:"TAKE THE KEYS",lines:["Terminal just threw an overflow error. You cleaned out the whole route, kid.","Never thought I would see the ledger tip the other way. Hear that clunk in the tray?","Leave the cash. Take the brass ring and the gray gloves.","Step outside before the delivery van rolls up. The booth needs a fresh kid behind the glass tonight.","Your turn to work the intercom. Do not go easy on them."]},dawn_never_comes:{id:"dawn_never_comes",title:"DAWN NEVER COMES",lines:["Six on the dot, and the tray is still short. Shame, I liked your rhythm.","Rain just quit outside, and the tube overhead is settling into its hum.","Leave your coin on the laminate and sit back down on the stool. You are not going anywhere.","Headlights just pulled off the ramp. Some tired kid checking the door handle.","Slide him a fresh roll, clerk. Tell him the lock trips at three."]}},dh=3,fh=5;function bo(i){return'ROUTE MAN: "'+i+'"'}function ph(i,e,t){const n=Array.from({length:i},(s,r)=>r);for(let s=n.length-1;s>0;s--){const r=Math.floor(e()*(s+1));[n[s],n[r]]=[n[r],n[s]]}if(t!==void 0&&n.length>1&&n[0]===t){const s=1+Math.floor(e()*(n.length-1));[n[0],n[s]]=[n[s],n[0]]}return n}function mh(i,e,t,n){const s=hh[i];let r=e[i];(!r||r.length===0)&&(r=ph(s.length,n,t[i]),e[i]=r);const a=r.shift();return t[i]=a,bo(s[a])}function Rr(i){return i<=1?{name:"OPENING SHIFT",shortRule:"Baseline shift • Clear Quota in 3 tickets",ticketsPerNight:3}:i===2?{name:"RAIN ON THE GLASS",shortRule:"1st tile safe • 3 base Voids (5 Cursed)",ticketsPerNight:3}:i===3?{name:"POWER FLICKER",shortRule:"Partial Safe drops lose 10% • Full-quota drop 0% skim",ticketsPerNight:3}:i===4?{name:"RIGGED BATCH",shortRule:"+1 Void (cap 6) • Safe tiles after #4 add +0.4× Greed",ticketsPerNight:3}:i===5?{name:"THE 5:59 BELL",shortRule:"2 tickets only • Cash Outs ×1.5 + Free Reroll",ticketsPerNight:2}:{name:"ENDLESS ROUTE",shortRule:"×5 Quota scaling • Push your combo engine",ticketsPerNight:3}}const Jn=[75,240,750,2800,14e3],hl=[1,1,1.05,1.15,1.3,1.5,1.85,2.4,3.3,4.8,7.2,11,17,26,40,60,90],wn={seven:{label:"7",glyph:"7",color:"#ff5ca8"},eye:{label:"EYE",glyph:"◉",color:"#72f0ff"},match:{label:"MATCH",glyph:"▲",color:"#ff9b42"},snake:{label:"SNAKE",glyph:"§",color:"#6ef289"}},Ma={exit_44:{id:"exit_44",themeIndex:0,label:"STANDARD",ruleTag:"Balanced Cash, Symbols & Mults",tier:"lower",baseMult:1,voidDelta:0,minSafeToCashOut:0},cold_coffee_7s:{id:"cold_coffee_7s",themeIndex:2,label:"SYMBOL-HEAVY",ruleTag:"6 Symbols (60% 7s) • Great for Neon 7s",tier:"lower",baseMult:1,voidDelta:0,minSafeToCashOut:0,symbolHeavy:!0},red_eye_mult:{id:"red_eye_mult",themeIndex:3,label:"MULT-HEAVY",ruleTag:"+2 Extra Mults • -20% Base Cash",tier:"lower",baseMult:.8,voidDelta:0,minSafeToCashOut:0,extraMults:2},truckers_double:{id:"truckers_double",themeIndex:1,label:"LOCKED CASH-OUT",ruleTag:"1.8× Cash • Cash Out locked until 4 safe tiles",tier:"lower",baseMult:1.8,voidDelta:0,minSafeToCashOut:4},graveyard_triple:{id:"graveyard_triple",themeIndex:4,label:"SAFE CORNERS",ruleTag:"4 Corners Safe • +1 Center Void • 1.25× Cash",tier:"higher",baseMult:1.25,voidDelta:1,minSafeToCashOut:0,safeCorners:!0},interstate_blackout:{id:"interstate_blackout",themeIndex:5,label:"CURSED ROLL",ruleTag:"2.5× Cash • Guaranteed Jackpot • ×5 Mult",tier:"higher",baseMult:2.5,voidDelta:2,minSafeToCashOut:0,guaranteedJackpot:!0,unlocksX5:!0}},dl=["exit_44","cold_coffee_7s","red_eye_mult","truckers_double"],fl=["graveyard_triple","interstate_blackout"],pl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function us(i){return i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)}function gh(i){const e=Eo(i^1367130551);let t="";for(let n=0;n<6;n++)t+=pl[Math.floor(e()*pl.length)];return t}function _h(i){const e=us(i);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return(t||1337)>>>0}function Eo(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vs(i,e="brass_quarter"){return i<=1?e==="bent_slug"?100:Jn[0]:i<=Jn.length?Jn[i-1]:Math.round(Jn[Jn.length-1]*Math.pow(5,i-Jn.length))}function Nc(i){return i<=1?2:i<=3?3:4}function Uc(i){const e=Math.max(0,Math.min(hl.length-1,i));return hl[e]}function Ce(i){const e=Math.max(0,Math.floor(i));return e>=1e6?"$"+e.toExponential(2):"$"+e.toLocaleString("en-US")}function xt(i,e){return i.relics.includes(e)}function Bi(i,e){const t=vs(i)/Jn[0],n=Math.pow(t,.44),s=1+e*.4;return n*s}function ya(i,e,t,n,s,r={}){var z;const a=r.ticketType??"exit_44",o=Ma[a],l=uh[r.themeIndex??o.themeIndex],c=r.baseMult??o.baseMult,u=Bi(i,t)*c,f=Nc(i),h=i===4?1:0,p=r.voids??f+o.voidDelta+h,_=Math.min(6,Math.max(0,p+t)),M=[],d=[];for(let V=0;V<_;V++)d.push({kind:"void",value:0,label:"VOID"});const m=!!(o.unlocksX5||r.guaranteedJackpot||o.guaranteedJackpot),S=i<=1&&!m,T=i===2&&!m,E=S?.12:T?.2:.42;if((!!(r.guaranteedJackpot||o.guaranteedJackpot)||n()<E)&&d.length<16){const Y=Math.max(S?16:T?28:45,Math.round((S?20:T?35:55)*u));d.push({kind:"jackpot",value:Y,label:Ce(Y)})}let b=Math.min(3,Math.max(2,16-d.length-8));(S||T)&&(b=1),o.extraMults&&(b+=o.extraMults);for(let V=0;V<b&&d.length<12;V++){let B=2;if(!S){const Y=n();i>=3||o.unlocksX5||m?B=Y<.62?2:Y<.9?3:5:B=2}d.push({kind:"mult",value:B,label:`×${B}`})}const g=["seven","eye","match","snake"],y=o.symbolHeavy?"seven":g[Math.floor(n()*g.length)],L=o.symbolHeavy?6:4,C=Math.min(L,Math.max(0,16-d.length-2)),U=V=>{const B=S||T?5+n()*3:8+n()*6;return Math.max(4,Math.round(B*(V==="seven"?1.25:1)*u))};for(let V=0;V<C&&d.length<16;V++){let B;o.symbolHeavy?B=n()<.6?"seven":g[Math.floor(n()*g.length)]:B=V<2?y:g[Math.floor(n()*g.length)],d.push({kind:"symbol",value:U(B),symbol:B,label:wn[B].label})}const k=i<=1?[3,4,5,7,9]:i===2?[2,3,5,6,8]:[5,7,10,14,19];for(;d.length<16;){const V=k[Math.floor(n()*k.length)],B=Math.max(2,Math.round(V*u));d.push({kind:"cash",value:B,label:Ce(B)})}const I=r.relics??[],W=r.consumables??[],O=V=>{V.kind="symbol",V.symbol="seven",V.value=U("seven"),V.label=wn.seven.label};if(I.includes("neon_7s")){let V=0;for(const B of d){if(V>=2)break;(B.kind==="cash"||B.kind==="symbol"&&B.symbol!=="seven")&&(O(B),V++)}}if(I.includes("blood_ink")&&t>0){let V=0;for(const B of d){if(V>=t)break;B.kind==="cash"&&(B.kind="mult",B.value=2,B.label="×2",V++)}}if(W.includes("rigged_roll")){const V=d.filter(Y=>Y.kind==="symbol"),B=((z=V[0])==null?void 0:z.symbol)??y;for(const Y of V)Y.symbol=B,Y.label=wn[B].label,B==="seven"&&(Y.value=U("seven"));for(;d.filter(Y=>Y.kind==="symbol").length<4;){const Y=d.find(fe=>fe.kind==="cash");if(!Y)break;Y.kind="symbol",Y.symbol=B,Y.value=U(B),Y.label=wn[B].label}}for(let V=d.length-1;V>0;V--){const B=Math.floor(n()*(V+1));[d[V],d[B]]=[d[B],d[V]]}if(o.safeCorners){const V=[0,3,12,15],B=[];for(let Y=0;Y<16;Y++)!V.includes(Y)&&d[Y].kind!=="void"&&B.push(Y);for(const Y of V)if(d[Y].kind==="void"&&B.length>0){const fe=B.pop();[d[Y],d[fe]]=[d[fe],d[Y]]}}for(let V=0;V<16;V++){const B=d[V];M.push({index:V,row:Math.floor(V/4),col:V%4,kind:B.kind,value:B.value,symbol:B.symbol,label:B.label,scratched:!1,scratchPct:0})}const q=String(1e5+Math.floor(n()*899999));return{id:s,ticketType:a,ruleTag:o.ruleTag,minSafeToCashOut:o.minSafeToCashOut,name:l.name,flavor:l.flavor,serial:`VT-${i}0${e}-${q}`,themeColor:l.themeColor,accentColor:l.accentColor,foilStyle:l.foilStyle,tiles:M,voidCount:_,safeRevealed:0,rawPot:0,greedMult:1,bonusGreed:0,night4ExtraGreed:0,livePot:0,busted:!1,cashedOut:!1,razorImmunityUsed:!1,cornerTriggered:!1,iceTriggered:!1,sweptLines:[],symbolCounts:{seven:0,eye:0,match:0,snake:0},symbolBonusTriggered:{seven:!1,eye:!1,match:!1,snake:!1}}}function hs(i,e,t){const n=Ic.filter(r=>!i.includes(r));for(let r=n.length-1;r>0;r--){const a=Math.floor(t()*(r+1));[n[r],n[a]]=[n[a],n[r]]}const s=e<=1?1:Math.pow(vs(e)/Jn[0],.52);return n.slice(0,3).map(r=>{const a=Rn[r];return{relicId:r,price:Math.max(a.price,Math.round(a.price*s/5)*5),tokenPrice:a.tokenPrice,sold:!1}})}function Oc(i,e="brass_quarter"){let t,n;typeof i=="string"&&us(i).length>0?(n=us(i),t=_h(n)):(t=typeof i=="number"?i>>>0:(Date.now()^Math.floor(Math.random()*4294967295))>>>0,n=gh(t));const s=Eo(t),r=e==="route_mans_dime"?["pawned_ring"]:[],a=e==="route_mans_dime"?1:0,o=e==="bent_slug"?1:0,l=e==="bent_slug"?6:5,c=Rr(1),u=ya(1,1,a,s,1,{ticketType:"exit_44",relics:r});return{night:1,ticketIndex:1,ticketsPerNight:c.ticketsPerNight,quota:vs(1,e),safeDropped:0,register:0,tokens:o,curse:a,relics:r,maxRelics:l,startingCoin:e,activeTools:["uv_pen"],armedTool:null,spareFuseJackpotNext:!1,freeRerollAvailable:!1,neon7BonusMult:0,loadedDieUsedThisNight:!1,ticket:u,phase:"scratching",shop:hs(r,1,s),shopRerolled:!1,lastTicketPayout:0,lastTicketBusted:!1,lastDoubleScanned:!1,lastCashOutBreakdown:null,lastComboChain:[],lastNightSummary:null,biggestPayout:0,totalTicketsScratched:0,intercomLine:"",barkBags:{},lastBarkIndex:{},ending:null,endingsSeen:[],seed:t+1337>>>0,seedCode:n,pendingConsumables:[],shopConsumables:yo.map(f=>({id:f,sold:!1})),pendingChoices:null,ticketBaseMult:1}}function zi(i){return i.seed=i.seed+2654435769>>>0,Eo(i.seed)}function an(i,e){const t=zi(i);return i.intercomLine=mh(e,i.barkBags,i.lastBarkIndex,t),i.intercomLine}function vh(i,e){const t=i.tiles[e];if(!t||t.scratched)return!1;const n=[[-1,0],[1,0],[0,-1],[0,1]];for(const[s,r]of n){const a=t.row+s,o=t.col+r;if(a>=0&&a<4&&o>=0&&o<4){const l=i.tiles[a*4+o];if(!l.scratched&&l.kind==="void")return!0}}return!1}function xh(i){const e=[0,0,0,0];for(const t of i.tiles)!t.scratched&&t.kind==="void"&&e[t.row]++;return e}function Fc(i){let e=0;for(const t of i.tiles)t.scratched||e++;return e}function Sh(i){return xt(i,"greasy_ledger")?Math.min(5,Math.floor(i.register/50)*.25):0}function Qn(i){const e=i.ticket,t=Uc(e.safeRevealed),n=i.curse*.5,s=Sh(i);e.greedMult=Number((t+n+e.bonusGreed+e.night4ExtraGreed+s).toFixed(2)),e.livePot=Math.round(e.rawPot*e.greedMult)}function ba(i,e){const t=[[-1,0],[1,0],[0,-1],[0,1]],n=[];for(const[s,r]of t){const a=e.row+s,o=e.col+r;if(a>=0&&a<4&&o>=0&&o<4){const l=i.tiles[a*4+o];l.scratched||n.push(l)}}return n}function kc(i,e,t,n,s,r=0){if(r>=2||!xt(i,"counterfeit_stamp"))return;const a=i.ticket,o=ba(a,e).filter(f=>f.kind!=="void");if(o.length===0)return;const l=o[Math.floor(n()*o.length)],c=l.kind==="mult"||l.clonedMult!==void 0&&l.clonedMult>1;l.clonedMult=Math.min(6,(l.clonedMult??1)*t);const u=l.kind==="mult"?l.value*(l.clonedMult??1):l.clonedMult;s.push({type:"stamp_clone",tileIndex:l.index,relicId:"counterfeit_stamp",text:c?`STAMP STACK ×${u}!`:`STAMPED ×${t}→`,color:"#f7be38"}),c&&kc(i,l,t,n,s,r+1)}function ml(i,e,t,n,s=!1){const r=i.ticket;let a=0,o=0;if(e.kind==="cash")a=e.value,r.rawPot+=a,n.push({type:"cash",tileIndex:e.index,text:s?`RE-CASH +${Ce(a)}`:`+${Ce(a)}`,amount:a,color:"#3ee88a"});else if(e.kind==="jackpot")a=e.value,r.rawPot+=a,n.push({type:"jackpot",tileIndex:e.index,text:s?`RE-JACKPOT +${Ce(a)}!`:`JACKPOT +${Ce(a)}!`,amount:a,color:"#ffd84d"});else if(e.kind==="symbol"&&e.symbol){const l=e.symbol;let c=e.value;if(l==="seven"&&xt(i,"neon_7s")&&(i.neon7BonusMult+=.5,c=Math.round(c*(1+i.neon7BonusMult)),n.push({type:"relic_trigger",tileIndex:e.index,relicId:"neon_7s",text:`NEON 7s (${(1+i.neon7BonusMult).toFixed(1)}×)`,amount:c,color:"#ff5ca8"})),a=c,r.rawPot+=c,s||r.symbolCounts[l]++,n.push({type:"symbol",tileIndex:e.index,text:`${wn[l].label} +${Ce(c)}`,amount:c,color:wn[l].color}),l==="eye"){const u=ba(r,e).filter(h=>!h.peeked),f=u.length>0?u:ba(r,e);if(f.length>0){const h=f[Math.floor(t()*f.length)];h.peeked=h.kind==="void"?"void":"safe",n.push({type:"symbol_effect",tileIndex:h.index,text:h.peeked==="void"?"EYE PEEK: VOID!":"EYE PEEK: SAFE",color:h.peeked==="void"?"#ff3b5c":"#72f0ff"})}}else if(l==="match")r.bonusGreed=Number((r.bonusGreed+.35).toFixed(2)),n.push({type:"symbol_effect",tileIndex:e.index,text:"MATCH +0.35× GREED",color:"#ff9b42"});else if(l==="snake"){const u=Math.max(1,Math.round(c*.5));i.register+=u,n.push({type:"symbol_effect",tileIndex:e.index,text:`SNAKE SKIM +${Ce(u)} REG`,amount:u,color:"#6ef289"})}!s&&r.symbolCounts[l]>=3&&!r.symbolBonusTriggered[l]&&(r.symbolBonusTriggered[l]=!0,r.rawPot=Math.round(r.rawPot*2),n.push({type:"symbol_match",tileIndex:e.index,text:`TRIPLE ${wn[l].label} ×2.0!`,color:wn[l].color}))}else e.kind==="mult"&&(o=e.value,r.rawPot===0&&(r.rawPot=Math.max(6,Math.round(8*Bi(i.night,i.curse)))),r.rawPot=Math.round(r.rawPot*e.value),n.push({type:"mult",tileIndex:e.index,text:s?`RE-MULT ×${e.value}!`:`×${e.value} POT!`,color:"#ffd84d"}));return e.clonedMult&&e.clonedMult>1&&(r.rawPot===0&&(r.rawPot=Math.max(6,Math.round(8*Bi(i.night,i.curse)))),r.rawPot=Math.round(r.rawPot*e.clonedMult),o=o>0?o*e.clonedMult:e.clonedMult,n.push({type:"relic_trigger",tileIndex:e.index,relicId:"counterfeit_stamp",text:`STAMPED ×${e.clonedMult}!`,color:"#f7be38"})),{cashAdded:a,triggeredMult:o}}function Bc(i,e){return i.phase!=="scratching"||i.ticket.busted||i.ticket.cashedOut?(i.armedTool=null,!1):e===null||i.armedTool===e?(i.armedTool=null,!0):i.activeTools.includes(e)?(i.armedTool=e,!0):!1}function Mh(i,e){const t=[],n=i.armedTool;if(!n||i.phase!=="scratching")return t;const s=i.ticket;if(s.busted||s.cashedOut)return t;const r=s.tiles[e];if(!r||r.scratched)return t;const a=i.activeTools.indexOf(n);if(a===-1)return i.armedTool=null,t;if(i.activeTools.splice(a,1),i.armedTool=null,n==="uv_pen")return r.peeked=r.kind==="void"?"void":"safe",t.push({type:"tool_use",tileIndex:e,text:r.peeked==="void"?"UV PEN: VOID!":"UV PEN: SAFE",color:r.peeked==="void"?"#ff3b5c":"#3ee88a"}),t;if(n==="lucky_sticker")return r.clonedMult=(r.clonedMult??1)*3,t.push({type:"tool_use",tileIndex:e,text:`LUCKY STICKER ×${r.clonedMult}!`,color:"#ffd84d"}),t;if(n==="white_out"){if(r.kind==="void")return r.scratched=!0,r.scratchPct=1,r.defused=!0,r.wiped=!0,r.label="WIPED",t.push({type:"tool_use",tileIndex:e,text:"WHITE-OUT: VOID WIPED!",subtext:"Safe clear",color:"#f0e6d2"}),an(i,"closeCall"),Qn(i),t;{const o=Math.max(6,Math.round(10*Bi(i.night,i.curse))),l=To(i,e);return s.rawPot+=o,Qn(i),t.push({type:"tool_use",tileIndex:e,text:`WHITE-OUT +${Ce(o)}`,amount:o,color:"#f0e6d2"}),t.push(...l),t}}return t}function To(i,e,t){const n=[];if(i.phase!=="scratching")return n;const s=i.ticket;if(s.busted||s.cashedOut)return n;const r=s.tiles[e];if(!r||r.scratched)return n;const a=zi(i);if(i.night===2&&s.safeRevealed===0&&!(t!=null&&t.fromRazor)&&r.kind==="void"){const c=s.tiles.filter(u=>!u.scratched&&u.kind!=="void"&&u.index!==e);if(c.length>0){const u=c[Math.floor(a()*c.length)],f=r.kind,h=r.value,p=r.symbol,_=r.label;r.kind=u.kind,r.value=u.value,r.symbol=u.symbol,r.label=u.label,u.kind=f,u.value=h,u.symbol=p,u.label=_}}if(r.scratched=!0,r.scratchPct=1,r.kind==="void"){if(t!=null&&t.fromRazor&&xt(i,"razor_blade")&&!s.razorImmunityUsed)return s.razorImmunityUsed=!0,r.defused=!0,r.razorSafe=!0,r.label="SAFE",n.push({type:"void_defused",tileIndex:e,relicId:"razor_blade",text:"RAZOR SAFE!",subtext:"Void bypassed",color:"#b8d4e3"}),an(i,"closeCall"),Qn(i),n;if(xt(i,"loaded_die")&&!i.loadedDieUsedThisNight)return i.loadedDieUsedThisNight=!0,r.defused=!0,r.kind="mult",r.value=2,r.label="×2",s.safeRevealed++,i.night===4&&s.safeRevealed>4&&(s.night4ExtraGreed=Number((s.night4ExtraGreed+.4).toFixed(2))),s.rawPot===0&&(s.rawPot=Math.max(8,Math.round(10*Bi(i.night,i.curse)))),s.rawPot=Math.round(s.rawPot*2),n.push({type:"void_defused",tileIndex:e,relicId:"loaded_die",text:"LOADED DIE ×2!",subtext:"Void defused",color:"#ff6b6b"}),an(i,"closeCall"),Qn(i),_l(i,r,2,(t==null?void 0:t.fromRazor)??!1,a,n),Qn(i),t!=null&&t.fromRazor||gl(i,n),n;s.busted=!0,i.armedTool=null;const c=s.livePot;let u=0;return xt(i,"pawned_ring")&&(u=Math.round(c*.3),i.register+=u,i.curse+=1,n.push({type:"relic_trigger",tileIndex:e,relicId:"pawned_ring",text:`PAWNED RING +${Ce(u)}`,subtext:`Salvaged 30% • Curse ${i.curse}`,amount:u,color:"#e8c468"})),s.rawPot=0,s.livePot=0,i.lastTicketPayout=u,i.lastTicketBusted=!0,i.lastDoubleScanned=!1,i.lastCashOutBreakdown=null,i.totalTicketsScratched++,i.phase="counter",i.shop=hs(i.relics,i.night,a),i.shopConsumables=yo.map(f=>({id:f,sold:!1})),i.shopRerolled=!1,an(i,"voidBust"),n.push({type:"void_bust",tileIndex:e,text:"VOID BUST!",subtext:u>0?`Salvaged ${Ce(u)}`:"Lost Live Pot",amount:u,color:"#ff3b5c"}),n}s.safeRevealed++,i.night===4&&s.safeRevealed>4&&(s.night4ExtraGreed=Number((s.night4ExtraGreed+.4).toFixed(2)));let l=ml(i,r,a,n,!1).triggeredMult;if(t!=null&&t.fromRazor&&xt(i,"razor_blade")){n.push({type:"relic_trigger",tileIndex:e,relicId:"razor_blade",text:"RAZOR DOUBLE-HIT!",color:"#b8d4e3"});const c=ml(i,r,a,n,!0);c.triggeredMult>0&&(l=Math.max(l,c.triggeredMult))}return Qn(i),_l(i,r,l,(t==null?void 0:t.fromRazor)??!1,a,n),Qn(i),t!=null&&t.fromRazor||gl(i,n),n}function gl(i,e){const t=e.filter(n=>n.type==="relic_trigger"||n.type==="stamp_clone"||n.type==="symbol_match"||n.type==="symbol_effect"||n.type==="razor_auto"||n.type==="void_defused");if(t.length>=2){const n=t.map(s=>s.text);i.lastComboChain=n,e.push({type:"combo_chain",text:`COMBO CHAIN ×${t.length}!`,subtext:n.slice(0,4).join(" → "),color:"#ffd84d"})}else i.lastComboChain=[]}function _l(i,e,t,n,s,r){const a=i.ticket;if(xt(i,"copper_penny")&&a.safeRevealed%3===0){const o=Math.max(4,Math.round(8*Bi(i.night,i.curse))),l=a.rawPot;a.rawPot=Math.round((a.rawPot+o)*1.5),r.push({type:"relic_trigger",tileIndex:e.index,relicId:"copper_penny",text:`COPPER PENNY +${Ce(o)} ×1.5`,amount:a.rawPot-l,color:"#e38b4f"})}if(t>1&&xt(i,"counterfeit_stamp")&&kc(i,e,t,s,r,0),xt(i,"corner_hustler")&&!a.cornerTriggered&&[0,3,12,15].every(c=>a.tiles[c].scratched&&(a.tiles[c].kind!=="void"||a.tiles[c].defused))&&(a.cornerTriggered=!0,a.rawPot=Math.round(a.rawPot*3),r.push({type:"relic_trigger",tileIndex:e.index,relicId:"corner_hustler",text:"CORNER HUSTLER ×3!",color:"#3ee88a"})),xt(i,"row_sweeper")){const o=`r${e.row}`,l=`c${e.col}`,c=[{key:o,indices:[0,1,2,3].map(u=>e.row*4+u),label:`ROW ${e.row+1}`},{key:l,indices:[0,1,2,3].map(u=>u*4+e.col),label:`COL ${e.col+1}`}];for(const u of c){if(a.sweptLines.includes(u.key))continue;if(u.indices.every(h=>a.tiles[h].scratched&&(a.tiles[h].kind!=="void"||a.tiles[h].defused))){a.sweptLines.push(u.key);let h=0,p=1;for(const _ of u.indices){const M=a.tiles[_];if(!(M.wiped||M.razorSafe)){if(M.kind==="cash"||M.kind==="jackpot")h+=M.value;else if(M.kind==="symbol"&&M.symbol){let d=M.value;M.symbol==="seven"&&xt(i,"neon_7s")&&(i.neon7BonusMult+=.5,d=Math.round(d*(1+i.neon7BonusMult))),h+=d}else M.kind==="mult"&&(p*=M.value);M.clonedMult&&M.clonedMult>1&&(p*=M.clonedMult)}}h>0&&(a.rawPot+=h),p>1&&(a.rawPot=Math.round(a.rawPot*Math.min(8,p))),r.push({type:"relic_trigger",tileIndex:e.index,relicId:"row_sweeper",text:`ROW SWEEPER (${u.label})!`,subtext:h>0&&p>1?`+${Ce(h)} & ×${p}`:p>1?`×${p} re-triggered`:`+${Ce(h)} re-triggered`,amount:h,color:"#4fd1ff"})}}}if(!n&&xt(i,"razor_blade")){const o=[];if(e.col>0){const l=a.tiles[e.row*4+(e.col-1)];l.scratched||o.push(l)}if(e.col<3){const l=a.tiles[e.row*4+(e.col+1)];l.scratched||o.push(l)}if(o.length>0){const l=o[Math.floor(s()*o.length)];r.push({type:"razor_auto",tileIndex:l.index,relicId:"razor_blade",text:"RAZOR SLICE!",color:"#b8d4e3"});const c=To(i,l.index,{fromRazor:!0});r.push(...c)}}}function wo(i){if(i.phase!=="scratching")return!1;const e=i.ticket;return!(e.busted||e.cashedOut||e.safeRevealed===0||e.minSafeToCashOut>0&&e.safeRevealed<e.minSafeToCashOut)}function yh(i){const e=[];if(!wo(i))return e;const t=i.ticket,n=zi(i);Qn(i);let s=t.livePot;const r=Fc(t);let a=1,o=1,l=1;xt(i,"ice_veins")&&r<=4&&(a=2.5,t.iceTriggered=!0,s=Math.round(s*a),e.push({type:"relic_trigger",relicId:"ice_veins",text:"ICE IN YOUR VEINS ×2.5!",amount:s,color:"#72f0ff"})),i.night===5&&(o=1.5,s=Math.round(s*o),e.push({type:"relic_trigger",text:"5:59 BELL ×1.5!",amount:s,color:"#ffe066"}));let c=!1;if(xt(i,"rigged_scanner")){const _=t.cornerTriggered||t.iceTriggered;(_||n()<.5)&&(c=!0,l=2,s=Math.round(s*2),e.push({type:"double_scan",relicId:"rigged_scanner",text:_?"COMBO DOUBLE-SCAN ×2!":"DOUBLE-SCAN ×2!",subtext:_?"100% Combo Guarantee":"Barcode triggered twice",amount:s,color:"#ff3b5c"}))}const u=[`POT ${Ce(t.rawPot)}`,`GREED ${t.greedMult.toFixed(2)}×`];a>1&&u.push(`ICE ${a}×`),o>1&&u.push(`BELL ${o}×`),l>1&&u.push("DOUBLE-SCAN 2×");const f={rawPot:t.rawPot,greedMult:t.greedMult,iceMult:a,night5Mult:o,doubleScanMult:l,finalPayout:s,text:`${u.join(" × ")} = ${Ce(s)}`};t.cashedOut=!0,i.armedTool=null,i.register+=s,i.lastTicketPayout=s,i.lastTicketBusted=!1,i.lastDoubleScanned=c,i.lastCashOutBreakdown=f,i.biggestPayout=Math.max(i.biggestPayout,s),i.totalTicketsScratched++,i.phase="counter",i.shop=hs(i.relics,i.night,n),i.shopConsumables=yo.map(_=>({id:_,sold:!1})),i.shopRerolled=!1;const h=i.ticketIndex>=i.ticketsPerNight,p=h&&i.safeDropped+s>=i.quota;return h&&(i.safeDropped<i.quota||p)?an(i,"closeCall"):c||s>=i.quota*.5||t.greedMult>=2.2?an(i,"bigCashOut"):an(i,"backroomShop"),e.push({type:"cash_out",text:`CASHED OUT ${Ce(s)}`,subtext:f.text,amount:s,color:"#3ee88a"}),e}function zc(i,e){const t=Math.max(0,Math.min(i.register,Math.floor(e)));if(t<=0)return{toDrop:0,credited:0,skimmed:0};const n=Math.max(0,i.quota-i.safeDropped);if(i.night===3&&n>0&&t<n){const s=Math.floor(t*.9);return{toDrop:t,credited:s,skimmed:t-s}}return{toDrop:t,credited:t,skimmed:0}}function Ea(i,e){const{toDrop:t,credited:n}=zc(i,e);return t<=0?0:(i.register-=t,i.safeDropped+=n,n)}function lr(i,e,t=!1){if(i.phase!=="counter")return{ok:!1,reason:"Not at counter"};const n=i.shop[e];if(!n||n.sold)return{ok:!1,reason:"Sold out"};if(i.relics.includes(n.relicId))return{ok:!1,reason:"Already owned"};if(i.relics.length>=i.maxRelics)return{ok:!1,reason:`Belt full (${i.relics.length}/${i.maxRelics}) — sell a relic first`};if(t){if(i.tokens<n.tokenPrice)return{ok:!1,reason:"Not enough tokens"};i.tokens-=n.tokenPrice}else{if(i.register<n.price)return{ok:!1,reason:"Not enough cash"};i.register-=n.price}return n.sold=!0,i.relics.push(n.relicId),an(i,"backroomShop"),{ok:!0,relicId:n.relicId}}function Gc(i,e){if(i.phase!=="counter")return{ok:!1,refund:0,reason:"Not at counter"};const t=i.relics.indexOf(e);if(t===-1)return{ok:!1,refund:0,reason:"Not owned"};const n=Mo(e);return i.relics.splice(t,1),i.register+=n,{ok:!0,refund:n}}function bh(i){if(i.phase!=="counter")return!1;if(i.freeRerollAvailable){i.freeRerollAvailable=!1;const n=zi(i);return i.shop=hs(i.relics,i.night,n),!0}if(i.shopRerolled)return!1;const e=Hc(i.night);if(i.register<e)return!1;i.register-=e,i.shopRerolled=!0;const t=zi(i);return i.shop=hs(i.relics,i.night,t),!0}function Hc(i){return Math.max(10,Math.round(vs(i)*.12))}function Eh(i,e=!1){const t=[];if(i.phase!=="counter")return t;const n=zi(i),s=i.ticketIndex>=i.ticketsPerNight,r=i.safeDropped>=i.quota;if(!s&&!(e&&r))return i.ticketIndex++,vl(i,n),i.lastNightSummary=null,i.ticketIndex>=i.ticketsPerNight&&i.safeDropped<i.quota&&an(i,"closeCall"),t;if(!r)return i.phase="gameover",i.ending="dawn_never_comes",i.endingsSeen.includes("dawn_never_comes")||i.endingsSeen.push("dawn_never_comes"),an(i,"voidBust"),t.push({type:"game_over",text:"LOCK BUZZED",subtext:`Short by ${Ce(i.quota-i.safeDropped)}`,color:"#ff3b5c"}),t;const a=Math.max(0,i.ticketsPerNight-i.ticketIndex),o=Math.round(i.register*.15);i.register+=o;let l=a;a>0&&xt(i,"spare_fuse")&&(l+=1,i.spareFuseJackpotNext=!0,t.push({type:"relic_trigger",relicId:"spare_fuse",text:"SPARE FUSE +1 TOKEN & JACKPOT NEXT!",color:"#ffe066"})),i.tokens+=l;const c=i.night;i.lastNightSummary={nightCleared:c,interestEarned:o,tokensEarned:l,sparedTickets:a},i.night++;const u=Rr(i.night);return i.ticketsPerNight=u.ticketsPerNight,i.ticketIndex=1,i.quota=vs(i.night,i.startingCoin),i.safeDropped=0,i.loadedDieUsedThisNight=!1,i.freeRerollAvailable=i.night===5,i.activeTools.length<2&&i.activeTools.push("uv_pen"),vl(i,n),an(i,"deadlineStart"),c===dh&&!i.endingsSeen.includes("pay_the_route")?(i.ending="pay_the_route",i.endingsSeen.push("pay_the_route"),i.phase="ending"):c>=fh&&!i.endingsSeen.includes("take_the_keys")&&(i.ending="take_the_keys",i.endingsSeen.push("take_the_keys"),i.phase="ending"),t.push({type:"dawn_clear",text:`NIGHT ${c} CLEARED!`,subtext:`+${Ce(o)} Dawn Interest${l>0?` • +${l} Token${l>1?"s":""}`:""}`,amount:o,color:"#3ee88a"}),t}function Th(i){i.phase==="ending"&&(i.phase=i.pendingChoices&&i.pendingChoices.length===2?"choose":"scratching")}function vl(i,e){const t=i.ticket.id+1,n=[...i.pendingConsumables],s=dl[Math.floor(e()*dl.length)],r=fl[Math.floor(e()*fl.length)],a=Ma[s],o=Ma[r],l=Nc(i.night),c=i.night===4?1:0,u=Math.min(6,l+a.voidDelta+c),f=Math.min(6,l+o.voidDelta+c),h=i.spareFuseJackpotNext&&i.ticketIndex===1,p=ya(i.night,i.ticketIndex,i.curse,e,t,{ticketType:s,voids:u,baseMult:a.baseMult,guaranteedJackpot:h||a.guaranteedJackpot,relics:i.relics,consumables:n}),_=ya(i.night,i.ticketIndex,i.curse,e,t,{ticketType:r,voids:f,baseMult:o.baseMult,guaranteedJackpot:h||o.guaranteedJackpot,relics:i.relics,consumables:n});i.pendingChoices=[{roll:"safe",ticketType:s,ruleTag:a.ruleTag,label:a.label,voids:p.voidCount,baseMult:a.baseMult,guaranteedJackpot:!!(h||a.guaranteedJackpot),ticket:p},{roll:"cursed",ticketType:r,ruleTag:o.ruleTag,label:o.label,voids:_.voidCount,baseMult:o.baseMult,guaranteedJackpot:!!(h||o.guaranteedJackpot),ticket:_}],i.phase="choose"}function wh(i,e){if(i.phase!=="choose"||!i.pendingChoices)return!1;const t=i.pendingChoices[e];return t?(i.ticket=t.ticket,i.ticketBaseMult=t.baseMult,i.pendingChoices=null,i.pendingConsumables=[],i.ticketIndex===1&&(i.spareFuseJackpotNext=!1),i.phase="scratching",!0):!1}function xl(i,e,t=!1){if(i.phase!=="counter")return{ok:!1,reason:"Not at counter"};const n=i.shopConsumables.find(r=>r.id===e);if(!n||n.sold)return{ok:!1,reason:"Sold out"};if(Sa(e)&&i.activeTools.length>=2)return{ok:!1,reason:"Counter Tray full (2/2 tools)"};const s=Ar[e];if(t){if(i.tokens<s.tokenPrice)return{ok:!1,reason:"Not enough tokens"};i.tokens-=s.tokenPrice}else{if(i.register<s.price)return{ok:!1,reason:"Not enough cash"};i.register-=s.price}return n.sold=!0,Sa(e)?i.activeTools.push(e):i.pendingConsumables.includes(e)||i.pendingConsumables.push(e),{ok:!0}}function Vc(i){const e=i.ending==="take_the_keys"?"TAKE THE KEYS (CLEARED NIGHT 5)":i.ending==="pay_the_route"?"PAY THE ROUTE (CLEARED NIGHT 3)":"DAWN NEVER COMES (LOCK BUZZED)",t=i.relics.length>0?i.relics.map(s=>`${Rn[s].glyph} ${Rn[s].name}`).join(", "):"None";return["================================","   EXIT 44 GAS & LOTTO — 3:00 AM","          VOID TICKET","================================",`OUTCOME : ${e}`,`NIGHT   : ${i.night} (Tickets: ${i.totalTicketsScratched})`,`BEST TKT: ${Ce(i.biggestPayout)}`,`REGISTER: ${Ce(i.register)} | CURSE: ${i.curse}`,`RELICS  : ${t}`,`SEED    : ${i.seedCode}`,"================================","Challenge this seed in VOID TICKET!"].join(`
`)}const Wc="void_ticket_meta_v1",js={brass_quarter:{id:"brass_quarter",name:"Brass Quarter",glyph:"◉",shortDesc:"Standard start · 1 free peek each night · 5 Relic slots",unlockRule:"Always unlocked",isUnlocked:()=>!0},bent_slug:{id:"bent_slug",name:"Bent Slug",glyph:"⬡",shortDesc:"+1 Token • 6 Relic slots • $100 Night 1 Quota",unlockRule:"Unlock: Clear Night 1",isUnlocked:i=>i.bestNight>=1},route_mans_dime:{id:"route_mans_dime",name:"Route Man's Dime",glyph:"†",shortDesc:"Start with a bust-salvage ring · 1 Curse (+40% cash, +0.5× Greed)",unlockRule:"Unlock: Clear Night 3 or $500+ Cash Out",isUnlocked:i=>i.bestNight>=3||i.biggestPayout>=500}},Xc=["brass_quarter","bent_slug","route_mans_dime"];function Fr(){return{runsPlayed:0,bestNight:0,biggestPayout:0,endingsSeen:[]}}function cr(i){try{const e=i??(typeof localStorage<"u"?localStorage:null);if(!e)return Fr();const t=e.getItem(Wc);if(!t)return Fr();const n=JSON.parse(t);return{runsPlayed:Math.max(0,Number(n.runsPlayed)||0),bestNight:Math.max(0,Number(n.bestNight)||0),biggestPayout:Math.max(0,Number(n.biggestPayout)||0),endingsSeen:Array.isArray(n.endingsSeen)?n.endingsSeen:[]}}catch{return Fr()}}function Ah(i,e){try{const t=e??(typeof localStorage<"u"?localStorage:null);if(!t)return;t.setItem(Wc,JSON.stringify(i))}catch{}}function ur(i,e){const t=cr(e);return i.startedRun&&(t.runsPlayed+=1),i.nightCleared&&i.nightCleared>t.bestNight&&(t.bestNight=i.nightCleared),i.payout&&i.payout>t.biggestPayout&&(t.biggestPayout=Math.floor(i.payout)),i.ending&&!t.endingsSeen.includes(i.ending)&&t.endingsSeen.push(i.ending),Ah(t,e),t}const hr="void_ticket_active_run_v1";function Rh(i){return JSON.stringify(i)}function Ch(i){if(!i)return null;try{const e=JSON.parse(i);return!e||!e.ticket||!Array.isArray(e.ticket.tiles)||e.ticket.tiles.length!==16||e.phase==="gameover"?null:e}catch{return null}}function qc(i,e){try{const t=e??(typeof localStorage<"u"?localStorage:null);if(!t)return;if(i.phase==="gameover"){t.removeItem(hr);return}t.setItem(hr,Rh(i))}catch{}}function $c(i){try{const e=i??(typeof localStorage<"u"?localStorage:null);return e?Ch(e.getItem(hr)):null}catch{return null}}function Ph(i){try{const e=i??(typeof localStorage<"u"?localStorage:null);e==null||e.removeItem(hr)}catch{}}function Lh(i){return $c(i)!==null}class Ih{constructor(){te(this,"ctx",null);te(this,"muted",!1);te(this,"noiseBuffer",null);te(this,"scrapeSource",null);te(this,"scrapeFilter",null);te(this,"scrapeGain",null);te(this,"lastScrapeTime",0);te(this,"humOsc",null);te(this,"humGain",null);te(this,"ambientGain",null);te(this,"ambientDucked",!1)}isMuted(){return this.muted}setMuted(e){this.muted=e,e&&(this.stopScrape(),this.setTension(0))}toggleMute(){return this.setMuted(!this.muted),this.muted}duckAmbient(e){if(this.ambientDucked=e,!this.ctx||!this.ambientGain)return;const t=this.ctx.currentTime,n=.035;this.ambientGain.gain.setTargetAtTime(e?n*.562:n,t,.2)}startAmbientBed(){if(!this.ctx||this.ambientGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=700;const n=this.ctx.createGain();n.gain.value=this.ambientDucked?.035*.562:.035,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.ambientGain=n}unlock(){if(!this.muted){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startAmbientBed()}}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let s=0;s<e;s++){const r=Math.random()*2-1;n[s]=r*(.7+.3*Math.sin(s*.45))}this.noiseBuffer=t}updateScrape(e){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime;if(this.lastScrapeTime=t,!this.scrapeSource){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2800,t),o.Q.setValueAtTime(2.6,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),a.connect(o),o.connect(l),l.connect(this.ctx.destination),a.start(t),this.scrapeSource=a,this.scrapeFilter=o,this.scrapeGain=l}const n=Math.min(1,Math.max(.08,e/900)),s=1900+n*2800,r=.04+n*.11;this.scrapeFilter.frequency.setTargetAtTime(s,t,.025),this.scrapeGain.gain.setTargetAtTime(r,t,.02)}tickScrapeDecay(){if(!this.ctx||!this.scrapeGain)return;const e=this.ctx.currentTime;e-this.lastScrapeTime>.06&&this.scrapeGain.gain.setTargetAtTime(1e-4,e,.03)}stopScrape(){this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.02)}setTension(e){if(this.muted||!this.ctx)return;const t=Math.max(0,Math.min(1,e)),n=this.ctx.currentTime;if(t<=.02){this.humGain&&this.humGain.gain.setTargetAtTime(1e-4,n,.12);return}if(!this.humOsc){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(58,n);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,n),s.connect(r),r.connect(this.ctx.destination),s.start(n),this.humOsc=s,this.humGain=r}this.humOsc.frequency.setTargetAtTime(55+t*22,n,.2),this.humGain.gain.setTargetAtTime(t*.045,n,.15)}playReveal(e,t){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(360,n),s.frequency.exponentialRampToValueAtTime(110,n+.055),r.gain.setValueAtTime(.12,n),r.gain.exponentialRampToValueAtTime(.001,n+.06),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.065);const a=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],o=a[Math.min(a.length-1,Math.max(0,e-1))];(t==="jackpot"?[o,o*1.25,o*1.5,o*2]:t==="mult"?[o*1.25,o*1.5]:[o]).forEach((c,u)=>{const f=n+.02+u*.055,h=this.ctx.createOscillator(),p=this.ctx.createGain();h.type=t==="mult"||t==="jackpot"?"triangle":"sine",h.frequency.setValueAtTime(c,f),p.gain.setValueAtTime(.11,f),p.gain.exponentialRampToValueAtTime(.001,f+.22),h.connect(p),p.connect(this.ctx.destination),h.start(f),h.stop(f+.24)})}playCashRoll(e,t=!1){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle";const a=(t?520:420)*Math.pow(1.12,Math.max(0,e));s.frequency.setValueAtTime(a,n),r.gain.setValueAtTime(.07,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.1)}playCashOut(e=!1){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,n=s=>{const r=t+s,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(190,r),a.frequency.exponentialRampToValueAtTime(70,r+.06),o.gain.setValueAtTime(.11,r),o.gain.exponentialRampToValueAtTime(.001,r+.065),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.07),[1760,2637,3520].forEach((l,c)=>{const u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(l,r+.045),f.gain.setValueAtTime(.1/(c+1),r+.045),f.gain.exponentialRampToValueAtTime(8e-4,r+.55),u.connect(f),f.connect(this.ctx.destination),u.start(r+.045),u.stop(r+.58)})};n(0),e&&([.14,.24].forEach(s=>{const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(2400,t+s),a.gain.setValueAtTime(.07,t+s),a.gain.exponentialRampToValueAtTime(.001,t+s+.07),r.connect(a),a.connect(this.ctx.destination),r.start(t+s),r.stop(t+s+.075)}),n(.32))}playVoidBust(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1100,e),n.Q.setValueAtTime(.9,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.45);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(120,e),r.frequency.exponentialRampToValueAtTime(42,e+.48),a.gain.setValueAtTime(.16,e),a.gain.exponentialRampToValueAtTime(.001,e+.5),r.connect(a),a.connect(this.ctx.destination),r.start(e),r.stop(e+.52)}playDeadbolt(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(90,e),t.frequency.exponentialRampToValueAtTime(32,e+.22),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.28,e+.012),n.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.3);const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(420,e+.16),s.frequency.exponentialRampToValueAtTime(140,e+.28),r.gain.setValueAtTime(1e-4,e+.16),r.gain.exponentialRampToValueAtTime(.09,e+.17),r.gain.exponentialRampToValueAtTime(.001,e+.3),s.connect(r),r.connect(this.ctx.destination),s.start(e+.16),s.stop(e+.32)}playRadioSquelch(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=1.4;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.12,e+.02),s.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(n),n.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.24)}playSafeClunk(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(44,e+.14),n.gain.setValueAtTime(.24,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17);const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(620,e+.08),s.frequency.exponentialRampToValueAtTime(260,e+.12),r.gain.setValueAtTime(.08,e+.08),r.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(r),r.connect(this.ctx.destination),s.start(e+.08),s.stop(e+.14)}playComboChime(e){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),r=520*Math.pow(1.16,Math.min(8,Math.max(0,e)));n.type="triangle",n.frequency.setValueAtTime(r,t),n.frequency.exponentialRampToValueAtTime(r*1.25,t+.11),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.14,t+.015),s.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.2)}playRelicSpark(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;[987.77,1318.51,1567.98].forEach((t,n)=>{const s=e+n*.045,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,s),a.gain.setValueAtTime(.09,s),a.gain.exponentialRampToValueAtTime(.001,s+.18),r.connect(a),a.connect(this.ctx.destination),r.start(s),r.stop(s+.2)})}}class Dh{constructor(){te(this,"manifest",null);te(this,"current",null);te(this,"voiceOn",!0);te(this,"unlocked",!1);te(this,"onSpeaking",null);te(this,"duck",null);te(this,"onEnded",null)}setSpeakingHandler(e){this.onSpeaking=e}setDuckHandler(e){this.duck=e}isVoiceOn(){return this.voiceOn}toggleVoice(){return this.voiceOn=!this.voiceOn,this.voiceOn||this.stop(),this.voiceOn}unlock(){this.unlocked=!0}isUnlocked(){return this.unlocked}setEndedHandler(e){this.onEnded=e}async load(){try{const e=await fetch("./audio/routeman/manifest.json");if(!e.ok)return;this.manifest=await e.json()}catch{this.manifest=null}}clipForText(e){if(!this.manifest)return null;const t=e.replace(/^ROUTE MAN:\s*/i,"").replace(/^"|"$/g,"").trim();return this.manifest.byText[t]??null}endingClip(e){var t;return((t=this.manifest)==null?void 0:t.endings[e])??null}stop(){var e,t;this.current&&(this.current.pause(),this.current.src="",this.current=null),(e=this.onSpeaking)==null||e.call(this,!1),(t=this.duck)==null||t.call(this,!1)}play(e,t=!1){var a,o;if(!e||!this.voiceOn||!this.unlocked||this.current&&!this.current.paused&&!t)return;t&&this.stop();const n=new Audio(e);n.preload="auto",this.current=n;const s=()=>{var l,c;this.current===n&&(this.current=null,(l=this.onSpeaking)==null||l.call(this,!1),(c=this.duck)==null||c.call(this,!1))};n.addEventListener("ended",()=>{var c;const l=this.current===n;s(),l&&((c=this.onEnded)==null||c.call(this))}),n.addEventListener("error",s),(a=this.onSpeaking)==null||a.call(this,!0),(o=this.duck)==null||o.call(this,!0);const r=n.play();r&&typeof r.catch=="function"&&r.catch(()=>s())}}const Nh=4e4;function Uh(){return{lastRoutineAt:-1/0,routineKeys:[],firstBustVoiced:!1}}function Oh(i,e,t){return i.routineKeys.includes(t)||e-i.lastRoutineAt<Nh?!1:(i.routineKeys.push(t),i.lastRoutineAt=e,!0)}const $t=12,Fh=.38;class kh{constructor(e,t,n,s,r){te(this,"canvas");te(this,"ctx");te(this,"foilCanvas");te(this,"foilCtx");te(this,"baseCanvas");te(this,"baseCtx");te(this,"audio");te(this,"getState");te(this,"onTileRevealed");te(this,"onToolTap");te(this,"cssWidth",340);te(this,"cssHeight",392);te(this,"dpr",1);te(this,"tileRects",[]);te(this,"coverageGrids",[]);te(this,"coverageCounts",[]);te(this,"isPointerDown",!1);te(this,"lastX",0);te(this,"lastY",0);te(this,"lastMoveTs",0);te(this,"activePointerId",null);te(this,"cursorX",-100);te(this,"cursorY",-100);te(this,"particles",[]);te(this,"popups",[]);te(this,"slashes",[]);te(this,"laserProgress",-1);te(this,"staticFlash",0);te(this,"shakeTime",0);te(this,"rafId",0);te(this,"lastFrameTs",0);te(this,"currentTicketId",-1);this.canvas=e,this.ctx=e.getContext("2d"),this.foilCanvas=document.createElement("canvas"),this.foilCtx=this.foilCanvas.getContext("2d"),this.baseCanvas=document.createElement("canvas"),this.baseCtx=this.baseCanvas.getContext("2d"),this.audio=t,this.getState=n,this.onTileRevealed=s,this.onToolTap=r,this.initCoverage(),this.bindEvents(),this.resize(340,392),this.startLoop()}initCoverage(){this.coverageGrids=Array.from({length:16},()=>new Uint8Array($t*$t)),this.coverageCounts=new Array(16).fill(0)}resize(e,t){this.cssWidth=Math.max(260,Math.floor(e)),this.cssHeight=Math.max(300,Math.floor(t)),this.dpr=Math.min(2,window.devicePixelRatio||1);for(const n of[this.canvas,this.foilCanvas,this.baseCanvas])n.width=Math.floor(this.cssWidth*this.dpr),n.height=Math.floor(this.cssHeight*this.dpr);this.canvas.style.width=`${this.cssWidth}px`,this.canvas.style.height=`${this.cssHeight}px`,this.computeTileRects(),this.syncTicket(!0)}computeTileRects(){const e=Math.round(this.cssHeight*.235),t=Math.round(this.cssWidth*.085),n=Math.round(this.cssWidth*.045),s=Math.round(this.cssHeight*.045),r=Math.max(6,Math.round(this.cssWidth*.022)),a=this.cssWidth-t-n,o=this.cssHeight-e-s,l=(a-r*3)/4,c=(o-r*3)/4;this.tileRects=[];const u=this.dpr||1,f=Math.max(1,Math.round(l*u)),h=Math.max(1,Math.round(c*u)),p=Math.round(r*u),_=Math.round(t*u),M=Math.round(e*u);for(let d=0;d<16;d++){const m=Math.floor(d/4),S=d%4;this.tileRects.push({x:(_+S*(f+p))/u,y:(M+m*(h+p))/u,w:f/u,h:h/u})}}syncTicket(e=!1){const t=this.getState(),n=t.ticket;if(n.id!==this.currentTicketId&&(this.currentTicketId=n.id,this.initCoverage(),this.particles=[],this.slashes=[],this.staticFlash=0,this.laserProgress=-1,e=!0),e){this.renderBaseTicket(t),this.renderFoilLayer(n);for(const r of n.tiles)r.scratched&&this.clearTileFoilMask(r.index)}else this.renderBaseTicket(t)}redrawBase(){this.renderBaseTicket(this.getState())}triggerDoubleScanLaser(){this.laserProgress=0}hitTileIndex(e,t){for(let n=0;n<16;n++){const s=this.tileRects[n];if(s&&e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return n}return-1}triggerComboJuice(e){const t=e.filter(n=>n.type==="relic_trigger"||n.type==="stamp_clone"||n.type==="symbol_match"||n.type==="symbol_effect"||n.type==="double_scan"||n.type==="combo_chain");t.length<2||(this.shakeTime=Math.max(this.shakeTime,Math.min(.42,.12+t.length*.06)),t.forEach((n,s)=>{window.setTimeout(()=>{this.audio.playComboChime(s),n.type==="combo_chain"&&(this.shakeTime=Math.max(this.shakeTime,.25),this.spawnPopupForEvent(n))},s*105)}))}triggerVoidBustFx(){this.staticFlash=1,this.shakeTime=.42}autoClearTileWithFx(e,t){const n=this.tileRects[e];if(n&&(this.clearTileFoilMask(e),this.spawnFoilBurst(n.x+n.w/2,n.y+n.h/2,18),t!==void 0&&this.tileRects[t])){const s=this.tileRects[t];this.slashes.push({x1:s.x+s.w/2,y1:s.y+s.h/2,x2:n.x+n.w/2,y2:n.y+n.h/2,life:.35,maxLife:.35})}}spawnPopupForEvent(e){let t=this.cssWidth/2,n=this.cssHeight*.42;if(e.tileIndex!==void 0&&this.tileRects[e.tileIndex]){const r=this.tileRects[e.tileIndex];t=r.x+r.w/2,n=r.y+r.h*.35}t=Math.max(66,Math.min(this.cssWidth-66,t)),n=Math.max(58,Math.min(this.cssHeight-36,n));const s=e.type==="jackpot"||e.type==="void_bust"||e.type==="double_scan"||e.type==="relic_trigger"||e.type==="symbol_match"||e.type==="combo_chain"||e.type==="tool_use";this.popups.push({x:t,y:n,vy:s?-38:-28,text:e.text,subtext:e.subtext,color:e.color||"#3ee88a",life:s?1.35:.95,maxLife:s?1.35:.95,scale:s?1.15:1})}renderBaseTicket(e){const t=e.ticket,n=this.baseCtx,s=this.cssWidth,r=this.cssHeight;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0);const a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,t.themeColor),a.addColorStop(.5,"#15191c"),a.addColorStop(1,"#0f1215"),n.fillStyle=a,this.roundRect(n,2,2,s-4,r-4,12),n.fill(),n.fillStyle="rgba(255,255,255,0.025)";for(let d=0;d<160;d++){const m=d*73%(s-16)+8,S=d*137%(r-16)+8;n.fillRect(m,S,1.5,1.5)}n.fillStyle="rgba(92, 62, 24, 0.22)",n.fillRect(2,2,s-4,5),n.fillRect(2,r-8,s-4,6),n.fillRect(2,2,5,r-4),n.fillRect(s-7,2,5,r-4),n.fillStyle="rgba(48, 32, 14, 0.35)",n.beginPath(),n.moveTo(s-22,3),n.lineTo(s-3,3),n.lineTo(s-3,20),n.closePath(),n.fill(),n.fillStyle="rgba(70, 48, 20, 0.28)";for(let d=0;d<28;d++){const m=d%4,S=m===0?4+d*17%(s-10):m===1?4+d*13%(s-10):m===2?3:s-6,T=m===0?3:m===1?r-6:8+d*19%(r-16);n.fillRect(S,T,2,1)}n.strokeStyle=t.accentColor,n.globalAlpha=.72,n.lineWidth=2,this.roundRect(n,6,6,s-12,r-12,9),n.stroke(),n.globalAlpha=1;const o=Math.round(r*.235);n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(10,10,s-20,o-14),n.fillStyle=t.accentColor,n.font=`900 ${Math.round(s*.056)}px Impact, "Arial Narrow", system-ui, sans-serif`,n.textAlign="left",n.textBaseline="middle",n.fillText(t.name,16,28),n.fillStyle="#ffe6b0",n.textAlign="left",n.textBaseline="middle";const l=s-16-Math.max(150,Math.round(s*.32));let u={"EXIT 44 JACKPOT":"Diesel. Wet cardboard.","TRUCKER'S DOUBLE":"Closed highway odds.","COLD COFFEE 7s":"Stained corners.","RED EYE MULTIPLIER":"Ticks like a bad signal.","GRAVEYARD TRIPLE":"Damp cardstock curls.","INTERSTATE BLACKOUT":"Black soot on the foil.","PAYPHONE CASH":"Barcode crackles loud.","OVERPASS MILLIONS":"Foil under the overpass."}[t.name]||(t.flavor||"").split(/[,.]/)[0],f=Math.max(13,Math.round(s*.032));for(n.font=`700 ${f}px "Courier New", monospace`;n.measureText(u).width>l&&f>10;)f-=1,n.font=`700 ${f}px "Courier New", monospace`;if(n.fillText(u,16,58),n.textAlign="right",n.fillStyle="#ff5e78",n.font=`900 ${Math.round(s*.031*1.25)}px "Courier New", monospace`,n.fillStyle="#ff2d4e",n.fillText(`⚠ ${t.voidCount} VOIDS`,s-16,10+(o-14)*.42),(e.ticketBaseMult??1)>1){n.save(),n.translate(18,o-8),n.rotate(-.18),n.strokeStyle="#ff2a3c",n.lineWidth=2.4,n.fillStyle="rgba(120, 8, 16, 0.72)";const d=Math.max(62,Math.round(s*.2)),m=Math.max(16,Math.round(o*.28));n.fillRect(0,-m,d,m),n.strokeRect(0,-m,d,m),n.fillStyle="#ffd0d4",n.font=`900 ${Math.max(12,Math.round(s*.038))}px Impact, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("CURSED",d/2,-m/2+1),n.restore()}n.fillStyle="rgba(255,255,255,0.45)";const h=s-76,p=10+(o-14)*.52;for(let d=0;d<18;d++){const m=d%3===0?2:1;n.fillRect(h+d*3.3,p,m,7)}const _=xt(e,"blacklight_bulb"),M=_?xh(t):null;for(let d=0;d<4;d++){const m=this.tileRects[d*4];if(!m)continue;const S=m.x*.52,T=m.y+m.h/2;_&&M?(n.save(),n.fillStyle="rgba(168, 107, 255, 0.22)",n.beginPath(),n.arc(S,T,10,0,Math.PI*2),n.fill(),n.strokeStyle="#b882ff",n.lineWidth=1.3,n.stroke(),n.fillStyle="#e3c9ff",n.font='900 12px "Courier New", monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(String(M[d]),S,T+.5),n.restore()):(n.fillStyle="rgba(255,255,255,0.16)",n.font='700 10px "Courier New", monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(String(d+1),S,T))}for(let d=0;d<16;d++)this.drawTileUnderneath(n,t.tiles[d],this.tileRects[d]);n.restore()}drawTileUnderneath(e,t,n){if(e.save(),!t.scratched){e.fillStyle="#cfc8b8",this.roundRect(e,n.x,n.y,n.w,n.h,7),e.fill(),e.fillStyle="rgba(90, 82, 70, 0.10)";for(let a=0;a<18;a++){const o=n.x+4+a*17%Math.max(6,n.w-8),l=n.y+4+a*29%Math.max(6,n.h-8);e.fillRect(o,l,2,1)}e.strokeStyle="rgba(120, 112, 98, 0.45)",e.lineWidth=1.4,e.setLineDash([4,3]),this.roundRect(e,n.x+3,n.y+3,n.w-6,n.h-6,5),e.stroke(),e.setLineDash([]),e.restore();return}e.fillStyle=t.kind==="void"&&!t.defused?"#14090c":"#f0ead8",t.kind==="jackpot"&&(e.fillStyle="#2b2109"),t.kind==="mult"&&(e.fillStyle="#1b1d26"),t.kind==="symbol"&&(e.fillStyle="#3a4a62"),this.roundRect(e,n.x,n.y,n.w,n.h,7),e.fill(),e.strokeStyle=t.kind==="void"&&!t.defused?"#ff3b5c":t.kind==="jackpot"?"#ffd84d":t.kind==="mult"?"#f7be38":t.kind==="symbol"?wn[t.symbol].color:"#2d6a4f",e.lineWidth=1.6,e.setLineDash([4,3]),this.roundRect(e,n.x+3,n.y+3,n.w-6,n.h-6,5),e.stroke(),e.setLineDash([]);const s=n.x+n.w/2,r=n.y+n.h/2;if(e.textAlign="center",e.textBaseline="middle",t.kind==="void"&&!t.defused){for(let a=0;a<38;a++){const o=n.x+5+(a*29+t.index*11)%Math.max(8,n.w-10),l=n.y+5+(a*17+t.index*7)%Math.max(8,n.h-10);e.fillStyle=a%3===0?"rgba(255,59,92,0.55)":"rgba(255,255,255,0.35)",e.fillRect(o,l,3,2)}e.fillStyle="#ff3b5c",e.font=`900 ${Math.round(n.w*.27)}px Impact, sans-serif`,e.fillText("VOID",s,r-3),e.fillStyle="#ff99aa",e.font=`700 ${Math.round(n.w*.14)}px "Courier New", monospace`,e.fillText("BUST",s,r+n.h*.24)}else if(t.wiped)e.fillStyle="#e8e2d0",e.font=`900 ${Math.round(n.w*.23)}px Impact, sans-serif`,e.fillText("WIPED",s,r-2),e.fillStyle="#6e685c",e.font=`700 ${Math.round(n.w*.12)}px "Courier New", monospace`,e.fillText("WHITE-OUT",s,r+n.h*.24);else if(t.razorSafe)e.fillStyle="#b8d4e3",e.font=`900 ${Math.round(n.w*.23)}px Impact, sans-serif`,e.fillText("SAFE",s,r-2),e.font=`700 ${Math.round(n.w*.13)}px "Courier New", monospace`,e.fillText("RAZOR",s,r+n.h*.24);else if(t.kind==="cash")e.fillStyle="#165c3a",e.font=`900 ${Math.round(n.w*.28)}px Impact, "Arial Narrow", sans-serif`,e.fillText(Ce(t.value),s,r-2),e.fillStyle="#3a6e54",e.font=`700 ${Math.round(n.w*.13)}px "Courier New", monospace`,e.fillText("CASH",s,r+n.h*.26);else if(t.kind==="mult")e.fillStyle="#ffd84d",e.font=`900 ${Math.round(n.w*.36)}px Impact, sans-serif`,e.fillText(`×${t.value}`,s,r-3),e.fillStyle="#ffe58a",e.font=`900 ${Math.round(n.w*.13*1.25)}px "Courier New", monospace`,e.fillText(t.defused?"LOADED":"MULT",s,r+n.h*.28);else if(t.kind==="jackpot")e.fillStyle="#ffd84d",e.font=`900 ${Math.round(n.w*.16)}px "Courier New", monospace`,e.fillText("★ JACKPOT ★",s,r-n.h*.23),e.fillStyle="#fff4b8",e.font=`900 ${Math.round(n.w*.27)}px Impact, sans-serif`,e.fillText(Ce(t.value),s,r+n.h*.12);else if(t.kind==="symbol"&&t.symbol){const a=wn[t.symbol];e.fillStyle="#f7fbff",e.font=`900 ${Math.round(n.w*.42)}px "Courier New", monospace`,e.fillText(a.glyph,s,r-n.h*.14),e.fillStyle=a.color,e.font=`900 ${Math.round(n.w*.22)}px "Courier New", monospace`,e.fillText(Ce(t.value),s,r+n.h*.28)}t.clonedMult&&t.clonedMult>1&&(e.fillStyle="#f7be38",e.font=`900 ${Math.round(n.w*.16)}px "Courier New", monospace`,e.textAlign="right",e.fillText(`×${t.clonedMult}`,n.x+n.w-6,n.y+12)),e.restore()}renderFoilLayer(e){const t=this.foilCtx,n=this.cssWidth,s=this.cssHeight;t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,n,s);for(let r=0;r<16;r++){const a=this.tileRects[r];if(!a)continue;t.save(),this.roundRect(t,a.x,a.y,a.w,a.h,7),t.clip();const o=t.createLinearGradient(a.x,a.y,a.x+a.w,a.y+a.h);e.foilStyle==="gold"?(o.addColorStop(0,"#b99344"),o.addColorStop(.28,"#f0d37c"),o.addColorStop(.5,"#a87e2d"),o.addColorStop(.76,"#f7e099"),o.addColorStop(1,"#8d6822")):e.foilStyle==="holo"?(o.addColorStop(0,"#9ba8b8"),o.addColorStop(.25,"#d8f0f8"),o.addColorStop(.5,"#c5b6de"),o.addColorStop(.75,"#e6f5d5"),o.addColorStop(1,"#8d9aa8")):(o.addColorStop(0,"#9aa3ad"),o.addColorStop(.28,"#e3eaef"),o.addColorStop(.52,"#8c96a1"),o.addColorStop(.78,"#dce3e9"),o.addColorStop(1,"#7b848e")),t.fillStyle=o,t.fillRect(a.x,a.y,a.w,a.h),t.strokeStyle="rgba(255,255,255,0.18)",t.lineWidth=1;for(let c=-a.h;c<a.w+a.h;c+=7)t.beginPath(),t.moveTo(a.x+c,a.y),t.lineTo(a.x+c-a.h*.55,a.y+a.h),t.stroke();t.strokeStyle="rgba(0,0,0,0.09)";for(let c=-a.h;c<a.w+a.h;c+=9)t.beginPath(),t.moveTo(a.x+c,a.y),t.lineTo(a.x+c+a.h*.55,a.y+a.h),t.stroke();t.textAlign="center",t.textBaseline="middle",t.font=`900 ${Math.round(a.w*.38)}px Impact, sans-serif`;const l=r%2===0?"$":"?";t.fillStyle="rgba(255,255,255,0.34)",t.fillText(l,a.x+a.w/2+1,a.y+a.h/2+1),t.fillStyle="rgba(28,34,40,0.32)",t.fillText(l,a.x+a.w/2-.5,a.y+a.h/2-.5),t.strokeStyle="rgba(255,255,255,0.45)",t.lineWidth=1.5,this.roundRect(t,a.x+1,a.y+1,a.w-2,a.h-2,6),t.stroke(),t.strokeStyle="rgba(0,0,0,0.32)",t.lineWidth=1,this.roundRect(t,a.x+2.5,a.y+2.5,a.w-5,a.h-5,5),t.stroke(),t.restore()}t.restore()}clearTileFoilMask(e){const t=this.tileRects[e];if(!t)return;const n=this.foilCtx;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.globalCompositeOperation="destination-out",n.fillStyle="#000",n.fillRect(t.x-1,t.y-1,t.w+2,t.h+2),n.restore(),this.coverageGrids[e].fill(1),this.coverageCounts[e]=$t*$t}scratchSegment(e,t,n,s,r){var _;const a=this.getState();if(a.phase!=="scratching"||a.ticket.busted||a.ticket.cashedOut)return;const o=n-e,l=s-t,c=Math.hypot(o,l),u=Math.max(1,Math.ceil(c/4)),f=Math.max(13,Math.round(this.cssWidth*.044)),h=this.foilCtx;h.save(),h.setTransform(this.dpr,0,0,this.dpr,0,0),h.globalCompositeOperation="destination-out";let p=!1;for(let M=0;M<=u;M++){const d=M/u,m=e+o*d,S=t+l*d;h.beginPath(),h.arc(m,S,f,0,Math.PI*2),h.fill();for(let T=0;T<3;T++){const E=(M*2.1+T*2.09)%(Math.PI*2),A=m+Math.cos(E)*f*.65,b=S+Math.sin(E)*f*.65;h.beginPath(),h.arc(A,b,f*.36,0,Math.PI*2),h.fill()}for(let T=0;T<16;T++){const E=a.ticket.tiles[T];if(E.scratched)continue;const A=this.tileRects[T];if(m+f<A.x||m-f>A.x+A.w||S+f<A.y||S-f>A.y+A.h)continue;const b=this.coverageGrids[T],g=Math.max(0,Math.floor((m-f-A.x)/A.w*$t)),y=Math.min($t-1,Math.floor((m+f-A.x)/A.w*$t)),L=Math.max(0,Math.floor((S-f-A.y)/A.h*$t)),C=Math.min($t-1,Math.floor((S+f-A.y)/A.h*$t));let U=0;for(let k=L;k<=C;k++)for(let I=g;I<=y;I++){const W=A.x+(I+.5)/$t*A.w,O=A.y+(k+.5)/$t*A.h;if(Math.hypot(W-m,O-S)<=f*1.05){const q=k*$t+I;b[q]===0&&(b[q]=1,this.coverageCounts[T]++,U++)}}if(U>0&&(p=!0,E.scratchPct=this.coverageCounts[T]/($t*$t),E.scratchPct>=Fh)){this.clearTileFoilMask(T),this.spawnFoilBurst(A.x+A.w/2,A.y+A.h/2,20);try{(_=navigator.vibrate)==null||_.call(navigator,8)}catch{}const k=this.onTileRevealed(T);for(const I of k)I.type!=="combo_chain"&&this.spawnPopupForEvent(I),I.type==="razor_auto"&&I.tileIndex!==void 0&&this.autoClearTileWithFx(I.tileIndex,T),I.type==="void_bust"&&this.triggerVoidBustFx();this.triggerComboJuice(k),this.redrawBase()}}}if(h.restore(),p){this.audio.updateScrape(r);const M=Math.min(6,Math.max(2,Math.round(c/7)));for(let d=0;d<M;d++)this.spawnShaving(n+(Math.random()-.5)*14,s+(Math.random()-.5)*14)}}spawnShaving(e,t){const n=this.getState().ticket,s=n.foilStyle==="gold"?["#f8e192","#d9af4e","#fff4c7"]:n.foilStyle==="holo"?["#e2f5ff","#d4c3ef","#ffffff"]:["#edf3f7","#b8c3cd","#ffffff"];this.particles.push({x:e,y:t,vx:(Math.random()-.5)*95,vy:-25-Math.random()*65,size:2.5+Math.random()*3.5,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*14,life:.45+Math.random()*.35,maxLife:.8,color:s[Math.floor(Math.random()*s.length)]})}spawnFoilBurst(e,t,n){for(let s=0;s<n;s++){const r=Math.PI*2*s/n+(Math.random()-.5)*.4,a=60+Math.random()*140,o=this.getState().ticket,l=o.foilStyle==="gold"?"#f7dd88":o.foilStyle==="holo"?"#d9efff":"#e7eef4";this.particles.push({x:e+(Math.random()-.5)*26,y:t+(Math.random()-.5)*26,vx:Math.cos(r)*a,vy:Math.sin(r)*a-45,size:3+Math.random()*4.5,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*16,life:.5+Math.random()*.35,maxLife:.85,color:l})}}getCanvasPoint(e){const t=this.canvas.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*this.cssWidth,y:(e.clientY-t.top)/t.height*this.cssHeight}}bindEvents(){this.canvas.addEventListener("pointerdown",t=>{if(this.activePointerId!==null)return;this.audio.unlock(),this.activePointerId=t.pointerId;try{this.canvas.setPointerCapture(t.pointerId)}catch{}const n=this.getCanvasPoint(t);this.isPointerDown=!0,this.lastX=n.x,this.lastY=n.y,this.cursorX=n.x,this.cursorY=n.y,this.lastMoveTs=performance.now(),this.scratchSegment(n.x,n.y,n.x+.5,n.y+.5,220)}),this.canvas.addEventListener("pointermove",t=>{const n=this.getCanvasPoint(t);if(this.cursorX=n.x,this.cursorY=n.y,!this.isPointerDown||t.pointerId!==this.activePointerId)return;const s=performance.now(),r=Math.max(.008,(s-this.lastMoveTs)/1e3),o=Math.hypot(n.x-this.lastX,n.y-this.lastY)/r;this.scratchSegment(this.lastX,this.lastY,n.x,n.y,o),this.lastX=n.x,this.lastY=n.y,this.lastMoveTs=s});const e=t=>{t.pointerId===this.activePointerId&&(this.isPointerDown=!1,this.activePointerId=null,this.audio.stopScrape())};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),this.canvas.addEventListener("pointerleave",()=>{this.cursorX=-100,this.cursorY=-100})}startLoop(){const e=t=>{const n=Math.min(.05,this.lastFrameTs?(t-this.lastFrameTs)/1e3:.016);this.lastFrameTs=t,this.update(n),this.render(t/1e3),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}update(e){this.audio.tickScrapeDecay();for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.life-=e,n.life<=0){this.particles.splice(t,1);continue}n.vy+=420*e,n.vx*=.98,n.x+=n.vx*e,n.y+=n.vy*e,n.rot+=n.vrot*e}for(let t=this.popups.length-1;t>=0;t--){const n=this.popups[t];if(n.life-=e,n.life<=0){this.popups.splice(t,1);continue}n.y+=n.vy*e,n.vy*=.95}for(let t=this.slashes.length-1;t>=0;t--)this.slashes[t].life-=e,this.slashes[t].life<=0&&this.slashes.splice(t,1);this.laserProgress>=0&&(this.laserProgress+=e*2.2,this.laserProgress>1.2&&(this.laserProgress=-1)),this.staticFlash>0&&(this.staticFlash=Math.max(0,this.staticFlash-e*2.1)),this.shakeTime>0&&(this.shakeTime=Math.max(0,this.shakeTime-e))}render(e){const t=this.ctx,n=this.getState(),s=n.ticket;if(t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.cssWidth,this.cssHeight),this.shakeTime>0){const a=this.shakeTime*16;t.translate((Math.random()-.5)*a,(Math.random()-.5)*a)}t.drawImage(this.baseCanvas,0,0,this.cssWidth,this.cssHeight),t.drawImage(this.foilCanvas,0,0,this.cssWidth,this.cssHeight);const r=xt(n,"magnetic_quarter");for(let a=0;a<16;a++){const o=s.tiles[a];if(o.scratched)continue;const l=this.tileRects[a];if(l){if(r&&vh(s,a)){const c=.16+.14*Math.sin(e*4.5+a);t.save(),t.fillStyle=`rgba(235, 138, 62, ${c.toFixed(3)})`,this.roundRect(t,l.x,l.y,l.w,l.h,7),t.fill(),t.strokeStyle=`rgba(255, 174, 92, ${(c*2.1).toFixed(3)})`,t.lineWidth=1.6,t.stroke(),t.restore()}if(o.peeked){const c=o.peeked==="void";t.save(),t.fillStyle=c?"rgba(255, 59, 92, 0.24)":"rgba(62, 232, 138, 0.22)",this.roundRect(t,l.x+2,l.y+2,l.w-4,l.h-4,6),t.fill(),t.strokeStyle=c?"#ff3b5c":"#3ee88a",t.lineWidth=2.2,t.stroke(),t.fillStyle="rgba(10, 12, 14, 0.82)",this.roundRect(t,l.x+5,l.y+l.h/2-11,l.w-10,22,4),t.fill(),t.fillStyle=c?"#ff5c77":"#4ff59b",t.font=`900 ${Math.max(11,Math.round(l.w*.22))}px "Courier New", monospace`,t.textAlign="center",t.textBaseline="middle",t.fillText(c?"VOID":"SAFE",l.x+l.w/2,l.y+l.h/2+1),t.restore()}o.clonedMult&&o.clonedMult>1&&(t.save(),t.fillStyle="rgba(247, 190, 56, 0.92)",t.font='900 12px "Courier New", monospace',t.textAlign="right",t.fillText(`❖×${o.clonedMult}`,l.x+l.w-5,l.y+13),t.restore())}}for(const a of this.slashes){const o=Math.max(0,a.life/a.maxLife);t.save(),t.strokeStyle=`rgba(220, 245, 255, ${o})`,t.lineWidth=3.5,t.beginPath(),t.moveTo(a.x1,a.y1),t.lineTo(a.x2,a.y2),t.stroke(),t.restore()}for(const a of this.particles){const o=Math.max(0,Math.min(1,a.life/.35));t.save(),t.translate(a.x,a.y),t.rotate(a.rot),t.globalAlpha=o,t.fillStyle=a.color,t.fillRect(-a.size/2,-a.size*.3,a.size,a.size*.6),t.restore()}if(this.laserProgress>=0&&this.laserProgress<=1.1){const a=this.laserProgress*this.cssHeight;t.save();const o=t.createLinearGradient(0,a-16,0,a+16);o.addColorStop(0,"rgba(255, 40, 80, 0)"),o.addColorStop(.5,"rgba(255, 40, 80, 0.85)"),o.addColorStop(1,"rgba(255, 40, 80, 0)"),t.fillStyle=o,t.fillRect(0,a-16,this.cssWidth,32),t.fillStyle="#ffccd5",t.fillRect(0,a-1.5,this.cssWidth,3),t.restore()}if(this.staticFlash>0){t.save(),t.fillStyle=`rgba(255, 40, 75, ${(this.staticFlash*.28).toFixed(3)})`,t.fillRect(0,0,this.cssWidth,this.cssHeight);for(let a=0;a<24;a++){const o=Math.random()*this.cssHeight;t.fillStyle=a%2===0?"rgba(255,255,255,0.45)":"rgba(255,59,92,0.5)",t.fillRect(0,o,this.cssWidth,2+Math.random()*3)}t.restore()}for(const a of this.popups){const o=Math.max(0,Math.min(1,a.life/.35));t.save(),t.globalAlpha=o,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${Math.round(16*a.scale)}px Impact, "Arial Narrow", sans-serif`,t.lineWidth=4,t.strokeStyle="#080a0c";const l=t.measureText(a.text).width/2+12,c=Math.max(l,Math.min(this.cssWidth-l,a.x));t.strokeText(a.text,c,a.y),t.fillStyle=a.color,t.fillText(a.text,c,a.y),a.subtext&&(t.font='700 10px "Courier New", monospace',t.strokeText(a.subtext,c,a.y+15),t.fillStyle="#e6eef2",t.fillText(a.subtext,c,a.y+15)),t.restore()}this.isPointerDown&&this.cursorX>0&&n.phase==="scratching"&&(t.save(),t.strokeStyle="rgba(255, 224, 130, 0.85)",t.lineWidth=2,t.beginPath(),t.arc(this.cursorX,this.cursorY,13,0,Math.PI*2),t.stroke(),t.restore()),t.restore()}roundRect(e,t,n,s,r,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+s-a,n),e.quadraticCurveTo(t+s,n,t+s,n+a),e.lineTo(t+s,n+r-a),e.quadraticCurveTo(t+s,n+r,t+s-a,n+r),e.lineTo(t+a,n+r),e.quadraticCurveTo(t,n+r,t,n+r-a),e.lineTo(t,n+a),e.quadraticCurveTo(t,n,t+a,n),e.closePath()}getTileCenterClientCoords(e){const t=this.tileRects[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return{x:n.left+(t.x+t.w/2)/this.cssWidth*n.width,y:n.top+(t.y+t.h/2)/this.cssHeight*n.height}}getTextureCanvas(){return this.canvas}sampleTileUnderlay(e){const t=this.tileRects[e];if(!t)return[];const n=Math.floor((t.x+t.w*.25)*this.dpr),s=Math.floor((t.y+t.h*.25)*this.dpr),r=Math.max(1,Math.floor(t.w*.5*this.dpr)),a=Math.max(1,Math.floor(t.h*.5*this.dpr));return Array.from(this.baseCtx.getImageData(n,s,r,a).data)}getCanvasSize(){return{w:this.cssWidth,h:this.cssHeight}}getTileCanvasPoint(e){const t=this.tileRects[e];return t?{x:t.x+t.w/2,y:t.y+t.h/2}:null}scratchAtCanvas(e,t,n){this.audio.unlock(),this.cursorX=e,this.cursorY=t;const s=this.getState();if(s.armedTool){if(n&&this.onToolTap){const l=this.hitTileIndex(e,t);if(l>=0&&!s.ticket.tiles[l].scratched){const c=this.onToolTap(l);for(const u of c){if(u.type!=="combo_chain"&&this.spawnPopupForEvent(u),u.type==="tool_use"&&s.ticket.tiles[l].scratched){this.clearTileFoilMask(l);const f=this.tileRects[l];f&&this.spawnFoilBurst(f.x+f.w/2,f.y+f.h/2,16)}u.type==="razor_auto"&&u.tileIndex!==void 0&&this.autoClearTileWithFx(u.tileIndex,l),u.type==="void_bust"&&this.triggerVoidBustFx()}this.triggerComboJuice(c),this.redrawBase()}}return}if(n||!this.isPointerDown){this.isPointerDown=!0,this.lastX=e,this.lastY=t,this.lastMoveTs=performance.now(),this.scratchSegment(e,t,e+.5,t+.5,220);return}const r=performance.now(),a=Math.max(.008,(r-this.lastMoveTs)/1e3),o=Math.hypot(e-this.lastX,t-this.lastY);this.scratchSegment(this.lastX,this.lastY,e,t,o/a),this.lastX=e,this.lastY=t,this.lastMoveTs=r}endExternalScratch(){this.isPointerDown=!1,this.activePointerId=null,this.audio.stopScrape()}destroy(){cancelAnimationFrame(this.rafId)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ao="188",Bh=0,Sl=1,zh=2,Gh=0,er=1,Hh=2,rs=3,_i=0,Jt=1,gn=2,Ui=0,os=1,Ml=2,yl=3,bl=4,Vh=5,Ni=100,Wh=101,Xh=102,qh=103,$h=104,Yh=200,Kh=201,Jh=202,Zh=203,Yc=204,Kc=205,Qh=206,jh=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,ad=214,Ta=0,wa=1,Aa=2,ds=3,Ra=4,Ca=5,Pa=6,La=7,Jc=0,od=1,ld=2,zn=0,Zc=1,Qc=2,jc=3,eu=4,tu=5,nu=6,iu=7,su=300,ii=301,vi=302,tr=303,nr=304,fs=1e3,kn=1001,Ia=1002,dt=1003,kr=1004,El=1005,Bt=1006,cd=1007,Gi=1008,tn=1009,ru=1010,au=1011,ps=1012,Ro=1013,Cn=1014,_n=1015,Pn=1016,Co=1017,Po=1018,Hi=1020,ou=35902,lu=35899,cu=1021,uu=1022,An=1023,Vn=1026,Fn=1027,hu=1028,Lo=1029,xi=1030,Io=1031,Do=1033,ir=33776,sr=33777,rr=33778,ar=33779,Da=35840,Na=35841,Ua=35842,Oa=35843,Fa=36196,ka=37492,Ba=37496,za=37488,Ga=37489,dr=37490,Ha=37491,Va=37808,Wa=37809,Xa=37810,qa=37811,$a=37812,Ya=37813,Ka=37814,Ja=37815,Za=37816,Qa=37817,ja=37818,eo=37819,to=37820,no=37821,io=36492,so=36494,ro=36495,ao=36283,oo=36284,fr=36285,lo=36286,ud=3200,co=0,hd=1,jn="",kt="srgb",pr="srgb-linear",mr="linear",st="srgb",Br=7680,dd=519,fd=512,pd=513,md=514,du=515,gd=516,_d=517,fu=518,pu=519,vd=35044,Tl="300 es",vn=2e3,ms=2001;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=gr("canvas");return i.style.display="block",i}const wl={};function Al(...i){const e="THREE."+i.shift();console.log(e,...i)}function mu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){const e=i.join(" ");e in wl||(wl[e]=!0,Fe(...i))}function Md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const yd={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[ds]:Ca,[wa]:wa,[Pa]:Aa,[La]:La,[Ca]:ds};class Si{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,_r=180/Math.PI;function xs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function Gr(i,e,t){return(1-t)*i+t*e}function uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function No(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Jo=class Jo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jo.prototype.isVector2=!0;let Ae=Jo;class qi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==h||c!==p||u!==_){let d=l*h+c*p+u*_+f*M;d<0&&(h=-h,p=-p,_=-_,M=-M,d=-d);let m=1-o;if(d<.9995){const S=Math.acos(d),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,l=l*m+h*o,c=c*m+p*o,u=u*m+_*o,f=f*m+M*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+_*o,f=f*m+M*o;const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*p-c*h,e[t+1]=l*_+u*h+c*f-o*p,e[t+2]=c*_+u*p+o*h-l*f,e[t+3]=u*_-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"YXZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"ZXY":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"ZYX":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"YZX":this._x=h*u*f+c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f-h*p*_;break;case"XZY":this._x=h*u*f-c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f+h*p*_;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zo=class Zo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hr.copy(this).projectOnVector(e),this.sub(Hr)}reflect(e){return this.sub(Hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zo.prototype.isVector3=!0;let D=Zo;const Hr=new D,Rl=new qi,Qo=class Qo{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],_=n[8],M=s[0],d=s[3],m=s[6],S=s[1],T=s[4],E=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*M+o*S+l*A,r[3]=a*d+o*T+l*b,r[6]=a*m+o*E+l*g,r[1]=c*M+u*S+f*A,r[4]=c*d+u*T+f*b,r[7]=c*m+u*E+f*g,r[2]=h*M+p*S+_*A,r[5]=h*d+p*T+_*b,r[8]=h*m+p*E+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=t*f+n*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vr.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vr.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qo.prototype.isMatrix3=!0;let ze=Qo;const Vr=new ze,Cl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}const je=wd();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class Ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yi===void 0&&(yi=gr("canvas")),yi.width=e.width,yi.height=e.height;const s=yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rd=0;class Uo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wr(s[a].image)):r.push(Wr(s[a]))}else r=Wr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ad.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Cd=0;const Xr=new D;class zt extends Si{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=kn,s=kn,r=Bt,a=Gi,o=An,l=tn,c=zt.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xs(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xr).x}get height(){return this.source.getSize(Xr).y}get depth(){return this.source.getSize(Xr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=su;zt.DEFAULT_ANISOTROPY=1;const jo=class jo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],_=l[9],M=l[2],d=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,E=(p+1)/2,A=(m+1)/2,b=(u+h)/4,g=(f+M)/4,y=(_+d)/4;return T>E&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=g/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((d-_)*(d-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(d-_)/S,this.y=(f-M)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jo.prototype.isVector4=!0;let vt=jo;class Pd extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Pd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gu extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ld extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wr=class wr{constructor(e,t,n,s,r,a,o,l,c,u,f,h,p,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,p,_,M,d)}set(e,t,n,s,r,a,o,l,c,u,f,h,p,_,M,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=_,m[11]=M,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/bi.setFromMatrixColumn(e,0).length(),r=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h+M*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=_*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+_,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Dd)}lookAt(e,t,n){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),qn.crossVectors(n,Qt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),qn.crossVectors(n,Qt)),qn.normalize(),bs.crossVectors(Qt,qn),s[0]=qn.x,s[4]=bs.x,s[8]=Qt.x,s[1]=qn.y,s[5]=bs.y,s[9]=Qt.y,s[2]=qn.z,s[6]=bs.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],_=n[2],M=n[6],d=n[10],m=n[14],S=n[3],T=n[7],E=n[11],A=n[15],b=s[0],g=s[4],y=s[8],L=s[12],C=s[1],U=s[5],k=s[9],I=s[13],W=s[2],O=s[6],q=s[10],z=s[14],V=s[3],B=s[7],Y=s[11],fe=s[15];return r[0]=a*b+o*C+l*W+c*V,r[4]=a*g+o*U+l*O+c*B,r[8]=a*y+o*k+l*q+c*Y,r[12]=a*L+o*I+l*z+c*fe,r[1]=u*b+f*C+h*W+p*V,r[5]=u*g+f*U+h*O+p*B,r[9]=u*y+f*k+h*q+p*Y,r[13]=u*L+f*I+h*z+p*fe,r[2]=_*b+M*C+d*W+m*V,r[6]=_*g+M*U+d*O+m*B,r[10]=_*y+M*k+d*q+m*Y,r[14]=_*L+M*I+d*z+m*fe,r[3]=S*b+T*C+E*W+A*V,r[7]=S*g+T*U+E*O+A*B,r[11]=S*y+T*k+E*q+A*Y,r[15]=S*L+T*I+E*z+A*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],_=e[3],M=e[7],d=e[11],m=e[15],S=l*p-c*h,T=o*p-c*f,E=o*h-l*f,A=a*p-c*u,b=a*h-l*u,g=a*f-o*u;return t*(M*S-d*T+m*E)-n*(_*S-d*A+m*b)+s*(_*T-M*A+m*g)-r*(_*E-M*b+d*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],_=e[12],M=e[13],d=e[14],m=e[15],S=t*o-n*a,T=t*l-s*a,E=t*c-r*a,A=n*l-s*o,b=n*c-r*o,g=s*c-r*l,y=u*M-f*_,L=u*d-h*_,C=u*m-p*_,U=f*d-h*M,k=f*m-p*M,I=h*m-p*d,W=S*I-T*k+E*U+A*C-b*L+g*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/W;return e[0]=(o*I-l*k+c*U)*O,e[1]=(s*k-n*I-r*U)*O,e[2]=(M*g-d*b+m*A)*O,e[3]=(h*b-f*g-p*A)*O,e[4]=(l*C-a*I-c*L)*O,e[5]=(t*I-s*C+r*L)*O,e[6]=(d*E-_*g-m*T)*O,e[7]=(u*g-h*E+p*T)*O,e[8]=(a*k-o*C+c*y)*O,e[9]=(n*C-t*k-r*y)*O,e[10]=(_*b-M*E+m*S)*O,e[11]=(f*E-u*b-p*S)*O,e[12]=(o*L-a*U-l*y)*O,e[13]=(t*U-n*L+s*y)*O,e[14]=(M*T-_*A-d*S)*O,e[15]=(u*A-f*T+h*S)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,_=r*f,M=a*u,d=a*f,m=o*f,S=l*c,T=l*u,E=l*f,A=n.x,b=n.y,g=n.z;return s[0]=(1-(M+m))*A,s[1]=(p+E)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(p-E)*b,s[5]=(1-(h+m))*b,s[6]=(d+S)*b,s[7]=0,s[8]=(_+T)*g,s[9]=(d-S)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bi.set(s[0],s[1],s[2]).length();const o=bi.set(s[4],s[5],s[6]).length(),l=bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),un.copy(this);const c=1/a,u=1/o,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===vn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ms)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===vn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ms)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wr.prototype.isMatrix4=!0;let ft=wr;const bi=new D,un=new ft,Id=new D(0,0,0),Dd=new D(1,1,1),qn=new D,bs=new D,Qt=new D,Ll=new ft,Il=new qi;class si{constructor(e=0,t=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Il.setFromEuler(this),this.setFromQuaternion(Il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nd=0;const Dl=new D,Ei=new qi,Ln=new ft,Es=new D,Qi=new D,Ud=new D,Od=new qi,Nl=new D(1,0,0),Ul=new D(0,1,0),Ol=new D(0,0,1),Fl={type:"added"},Fd={type:"removed"},Ti={type:"childadded",child:null},qr={type:"childremoved",child:null};let $r=!0,Yr=!0;class Zt extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new D,t=new si,n=new qi,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=$r,this.matrixWorldAutoUpdate=Yr,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Qi,Es,this.up):Ln.lookAt(Es,Qi,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),qr.child=e,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$r}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$r=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yr=e}}Zt.DEFAULT_UP=new D(0,1,0);class ti extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kd={type:"move"};class Kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const d=t.getJointPose(M,n),m=this._getHandJoint(c,M);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Jr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=bd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jr(a,r,e+1/3),this.g=Jr(a,r,e),this.b=Jr(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return je.workingToColorSpace(Ot.copy(this),e),Math.round(Ke(Ot.r*255,0,255))*65536+Math.round(Ke(Ot.g*255,0,255))*256+Math.round(Ke(Ot.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=kt){je.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,s=Ot.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(ci),hn.s===0&&(hn.h=ci.h),ci.s===0&&(ci.h=hn.h);const n=Gr(hn.h,ci.h,t),s=Gr(hn.s,ci.s,t),r=Gr(hn.l,ci.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ze;Ze.NAMES=_u;class Fo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new Fo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kl extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new D,In=new D,Zr=new D,Dn=new D,wi=new D,Ai=new D,Bl=new D,Qr=new D,jr=new D,ea=new D,ta=new vt,na=new vt,ia=new vt;class ei{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),dn.subVectors(e,t),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){dn.subVectors(s,t),In.subVectors(n,t),Zr.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(In),l=dn.dot(Zr),c=In.dot(In),u=In.dot(Zr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ta,r.x),a.addScaledVector(na,r.y),a.addScaledVector(ia,r.z),a}static isFrontFacing(e,t,n,s){return dn.subVectors(n,t),In.subVectors(e,t),dn.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;wi.subVectors(s,n),Ai.subVectors(r,n),Qr.subVectors(e,n);const l=wi.dot(Qr),c=Ai.dot(Qr);if(l<=0&&c<=0)return t.copy(n);jr.subVectors(e,s);const u=wi.dot(jr),f=Ai.dot(jr);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(wi,a);ea.subVectors(e,r);const p=wi.dot(ea),_=Ai.dot(ea);if(_>=0&&p<=_)return t.copy(r);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ai,o);const d=u*_-p*f;if(d<=0&&f-u>=0&&p-_>=0)return Bl.subVectors(r,s),o=(f-u)/(f-u+(p-_)),t.copy(s).addScaledVector(Bl,o);const m=1/(d+M+h);return a=M*m,o=h*m,t.copy(n).addScaledVector(wi,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ss{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ji),ws.subVectors(this.max,ji),Ri.subVectors(e.a,ji),Ci.subVectors(e.b,ji),Pi.subVectors(e.c,ji),!sa(Bd,Ri,Ci,Pi,ws)))return!1;$n.subVectors(Ci,Ri),Yn.subVectors(Pi,Ci),ui.subVectors(Ri,Pi);let t=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return sa(t,Ri,Ci,Pi,ws)?(As.crossVectors($n,Yn),t=[As.x,As.y,As.z],sa(t,Ri,Ci,Pi,ws)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Nn=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Ts=new Ss,Ri=new D,Ci=new D,Pi=new D,$n=new D,Yn=new D,ui=new D,ji=new D,ws=new D,As=new D,hi=new D,Bd=[1,0,0,0,1,0,0,0,1];function sa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Tt=new D,Rs=new Ae;let zd=0;class Hn extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?No(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.array)}}class vu extends Hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xu extends Hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Gd=new Ss,es=new D,ra=new D;class Cr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);const t=es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(ra)),this.expandByPoint(es.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hd=0;const rn=new ft,aa=new Zt,Li=new D,jt=new Ss,ts=new Ss,yn=new D,Cs=new D,Ps=new D;class Gt extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?xu:vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Cs.addVectors(this.boundingBox.min,jt.min),Ps.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Cs),this.boundingBox.expandByPoint(Ps)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Cs.addVectors(jt.min,ts.min),Ps.addVectors(jt.max,ts.max),jt.expandByPoint(Cs),jt.expandByPoint(Ps)):(jt.expandByPoint(ts.min),jt.expandByPoint(ts.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),yn.add(Li)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const u=new D,f=new D,h=new D,p=new Ae,_=new Ae,M=new Ae,d=new D,m=new D;function S(L,C,U){c[L]=c[C]=c[U]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,U),p.fromBufferAttribute(r,L),_.fromBufferAttribute(r,C),M.fromBufferAttribute(r,U),f.sub(u),h.sub(u),_.sub(p),M.sub(p);const k=1/(_.x*M.y-M.x*_.y);isFinite(k)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(h,-_.y).multiplyScalar(k),m.copy(h).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(k),o[L].add(d),o[C].add(d),o[U].add(d),l[L].add(m),l[C].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,C=T.length;L<C;++L){const U=T[L],k=U.start,I=U.count;for(let W=k,O=Math.min(e.count,k+I);W<O;W+=3)S(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const E=new D,A=new D,b=new D,g=new D;function y(L){b.fromBufferAttribute(s,L),g.copy(b);const C=o[L];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),A.crossVectors(g,C);const k=A.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,k)}for(let L=0,C=n.count;L<C;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),M=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let M=0,d=l.length;M<d;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let m=0;m<u;m++)h[_++]=c[p++]}return new Hn(h,u,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oa=new D,Vd=new D,Wd=new ze;class Zn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=oa.subVectors(n,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(oa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Wd.getNormalMatrix(e),s=this.coplanarPoint(oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xd=0;class $i extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=os,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Kc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Un=new D,la=new D,Ls=new D,Is=new D;class ko{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){la.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(la);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ls),o=Is.dot(this.direction),l=-Is.dot(Ls),c=Is.lengthSq(),u=Math.abs(1-a*a);let f,h,p,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const M=1/u;f*=M,h*=M,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(la).addScaledVector(Ls,h),p}intersectSphere(e,t){if(e.radius<0)return null;Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,_=t.x-a.x,M=t.y-a.y,d=t.z-a.z,m=n.x-a.x,S=n.y-a.y,T=n.z-a.z,E=Math.abs(l),A=Math.abs(c),b=Math.abs(u);let g,y,L,C,U,k,I,W,O,q,z,V;if(E>=A&&E>=b?(L=l,k=f,O=_,V=m,l>=0?(g=c,y=u,C=h,U=p,I=M,W=d,q=S,z=T):(g=u,y=c,C=p,U=h,I=d,W=M,q=T,z=S)):A>=b?(L=c,k=h,O=M,V=S,c>=0?(g=u,y=l,C=p,U=f,I=d,W=_,q=T,z=m):(g=l,y=u,C=f,U=p,I=_,W=d,q=m,z=T)):(L=u,k=p,O=d,V=T,u>=0?(g=l,y=c,C=f,U=h,I=_,W=M,q=m,z=S):(g=c,y=l,C=h,U=f,I=M,W=_,q=S,z=m)),L===0)return null;const B=g/L,Y=y/L,fe=1/L,ye=C-B*k,Ve=U-Y*k,Q=I-B*O,me=W-Y*O,be=q-B*V,Ie=z-Y*V,ge=be*me-Ie*Q,Be=ye*Ie-Ve*be,St=Q*Ve-me*ye;if(s){if(ge<0||Be<0||St<0)return null}else if((ge<0||Be<0||St<0)&&(ge>0||Be>0||St>0))return null;const Ne=ge+Be+St;if(Ne===0)return null;const tt=fe*(ge*k+Be*O+St*V);return(Ne>0?tt<0:tt>0)?null:this.at(tt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class On extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zl=new ft,di=new ko,Ds=new Cr,Gl=new D,Ns=new D,Us=new D,Os=new D,Hl=new D,Vl=new D,Wl=new D,Fs=new Ae,ks=new Ae,Bs=new Ae,ca=new vt,zs=new vt,Xl=new D,Gs=new D;class ae extends Zt{constructor(e=new Gt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){zs.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(ca.fromBufferAttribute(a[c],t),o?zs.addScaledVector(ca,f):zs.addScaledVector(ca.sub(n),f))}n.add(zs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(Ds.containsPoint(di.origin)===!1&&(di.intersectSphere(Ds,Gl)===null||di.origin.distanceToSquared(Gl)>(e.far-e.near)**2))&&(zl.copy(r).invert(),di.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const d=h[_],m=a[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let E=S,A=T;E<A;E+=3){const b=o.getX(E),g=o.getX(E+1),y=o.getX(E+2);s=Hs(this,m,e,n,c,u,f,b,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let d=_,m=M;d<m;d+=3){const S=o.getX(d),T=o.getX(d+1),E=o.getX(d+2);s=Hs(this,a,e,n,c,u,f,S,T,E),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const d=h[_],m=a[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let E=S,A=T;E<A;E+=3){const b=E,g=E+1,y=E+2;s=Hs(this,m,e,n,c,u,f,b,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let d=_,m=M;d<m;d+=3){const S=d,T=d+1,E=d+2;s=Hs(this,a,e,n,c,u,f,S,T,E),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function qd(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gs);return c<t.near||c>t.far?null:{distance:c,point:Gs.clone(),object:i}}function Hs(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ns),i.getVertexAttribute("position",l,Us),i.getVertexAttribute("position",c,Os);const u=qd(i,e,t,n,Ns,Us,Os,Xl);if(u){const f=new D;ei.getBarycoord(Xl,Ns,Us,Os,f),s&&(i.getVertexAttribute("uv",o,Fs),i.getVertexAttribute("uv",l,ks),i.getVertexAttribute("uv",c,Bs),u.uv=new Ae().addScaledVector(Fs,f.x).addScaledVector(ks,f.y).addScaledVector(Bs,f.z)),r&&(i.getVertexAttribute("uv1",o,Fs),i.getVertexAttribute("uv1",l,ks),i.getVertexAttribute("uv1",c,Bs),u.uv1=new Ae().addScaledVector(Fs,f.x).addScaledVector(ks,f.y).addScaledVector(Bs,f.z)),a&&(i.getVertexAttribute("normal",o,Hl),i.getVertexAttribute("normal",l,Vl),i.getVertexAttribute("normal",c,Wl),u.normal=new D().addScaledVector(Hl,f.x).addScaledVector(Vl,f.y).addScaledVector(Wl,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};ei.getNormal(Ns,Us,Os,h.normal),u.face=h,u.barycoord=f}return u}class $d extends zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dt,u=dt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fi=new Cr,Yd=new Ae(.5,.5),Vs=new D;class gs{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],_=r[8],M=r[9],d=r[10],m=r[11],S=r[12],T=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,m-_,A-S).normalize(),s[1].setComponents(c+a,p+u,m+_,A+S).normalize(),s[2].setComponents(c+o,p+f,m+M,A+T).normalize(),s[3].setComponents(c-o,p-f,m-M,A-T).normalize(),n)s[4].setComponents(l,h,d,E).normalize(),s[5].setComponents(c-l,p-h,m-d,A-E).normalize();else if(s[4].setComponents(c-l,p-h,m-d,A-E).normalize(),t===vn)s[5].setComponents(c+l,p+h,m+d,A+E).normalize();else if(t===ms)s[5].setComponents(l,h,d,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=Yd.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Vs.x=s.normal.x>0?e.max.x:e.min.x,Vs.y=s.normal.y>0?e.max.y:e.min.y,Vs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ql=new ft;class Bo{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ql.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(ql,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Bo().copy(this)}}class Su extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vr=new D,xr=new D,$l=new ft,ns=new ko,Ws=new Cr,ua=new D,Yl=new D;class Kd extends Zt{constructor(e=new Gt,t=new Su){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vr.fromBufferAttribute(t,s-1),xr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vr.distanceTo(xr);e.setAttribute("lineDistance",new at(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),Ws.radius+=r,e.ray.intersectsSphere(Ws)===!1)return;$l.copy(s).invert(),ns.copy(e.ray).applyMatrix4($l);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=c){const m=u.getX(M),S=u.getX(M+1),T=Xs(this,e,ns,l,m,S,M);T&&t.push(T)}if(this.isLineLoop){const M=u.getX(_-1),d=u.getX(p),m=Xs(this,e,ns,l,M,d,_-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=c){const m=Xs(this,e,ns,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Xs(this,e,ns,l,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xs(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(vr.fromBufferAttribute(o,s),xr.fromBufferAttribute(o,r),t.distanceSqToSegment(vr,xr,ua,Yl)>n)return;ua.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ua);if(!(c<e.near||c>e.far))return{distance:c,point:Yl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Kl=new D,Jl=new D;class Jd extends Kd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kl.fromBufferAttribute(t,s),Jl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kl.distanceTo(Jl);e.setAttribute("lineDistance",new at(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mu extends zt{constructor(e=[],t=ii,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zo extends zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends zt{constructor(e,t,n=Cn,s,r,a,o=dt,l=dt,c,u=Vn,f=1){if(u!==Vn&&u!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yu extends Vi{constructor(e,t=Cn,n=ii,s,r,a=dt,o=dt,l,c=Vn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bu extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xe extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function _(M,d,m,S,T,E,A,b,g,y,L){const C=E/g,U=A/y,k=E/2,I=A/2,W=b/2,O=g+1,q=y+1;let z=0,V=0;const B=new D;for(let Y=0;Y<q;Y++){const fe=Y*U-I;for(let ye=0;ye<O;ye++){const Ve=ye*C-k;B[M]=Ve*S,B[d]=fe*T,B[m]=W,c.push(B.x,B.y,B.z),B[M]=0,B[d]=0,B[m]=b>0?1:-1,u.push(B.x,B.y,B.z),f.push(ye/g),f.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let fe=0;fe<g;fe++){const ye=h+fe+O*Y,Ve=h+fe+O*(Y+1),Q=h+(fe+1)+O*(Y+1),me=h+(fe+1)+O*Y;l.push(ye,Ve,me),l.push(Ve,Q,me),V+=6}o.addGroup(p,V,L),p+=V,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Go extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lt extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],p=[];let _=0;const M=[],d=n/2;let m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(p,2));function S(){const E=new D,A=new D;let b=0;const g=(t-e)/n;for(let y=0;y<=r;y++){const L=[],C=y/r,U=C*(t-e)+e;for(let k=0;k<=s;k++){const I=k/s,W=I*l+o,O=Math.sin(W),q=Math.cos(W);A.x=U*O,A.y=-C*n+d,A.z=U*q,f.push(A.x,A.y,A.z),E.set(O,g,q).normalize(),h.push(E.x,E.y,E.z),p.push(I,1-C),L.push(_++)}M.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){const C=M[L][y],U=M[L+1][y],k=M[L+1][y+1],I=M[L][y+1];(e>0||L!==0)&&(u.push(C,U,I),b+=3),(t>0||L!==r-1)&&(u.push(U,k,I),b+=3)}c.addGroup(m,b,0),m+=b}function T(E){const A=_,b=new Ae,g=new D;let y=0;const L=E===!0?e:t,C=E===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,d*C,0),h.push(0,C,0),p.push(.5,.5),_++;const U=_;for(let k=0;k<=s;k++){const W=k/s*l+o,O=Math.cos(W),q=Math.sin(W);g.x=L*q,g.y=d*C,g.z=L*O,f.push(g.x,g.y,g.z),h.push(0,C,0),b.x=O*.5+.5,b.y=q*.5*C+.5,p.push(b.x,b.y),_++}for(let k=0;k<s;k++){const I=A+k,W=U+k;E===!0?u.push(W,W+1,I):u.push(W+1,W,I),y+=3}c.addGroup(m,y,E===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ho extends Lt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ho(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vo extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const T=new D,E=new D,A=new D;for(let b=0;b<t.length;b+=3)p(t[b+0],T),p(t[b+1],E),p(t[b+2],A),l(T,E,A,S)}function l(S,T,E,A){const b=A+1,g=[];for(let y=0;y<=b;y++){g[y]=[];const L=S.clone().lerp(E,y/b),C=T.clone().lerp(E,y/b),U=b-y;for(let k=0;k<=U;k++)k===0&&y===b?g[y][k]=L:g[y][k]=L.clone().lerp(C,k/U)}for(let y=0;y<b;y++)for(let L=0;L<2*(b-y)-1;L++){const C=Math.floor(L/2);L%2===0?(h(g[y][C+1]),h(g[y+1][C]),h(g[y][C])):(h(g[y][C+1]),h(g[y+1][C+1]),h(g[y+1][C]))}}function c(S){const T=new D;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(S),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function u(){const S=new D;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];const E=d(S)/2/Math.PI+.5,A=m(S)/Math.PI+.5;a.push(E,1-A)}_(),f()}function f(){for(let S=0;S<a.length;S+=6){const T=a[S+0],E=a[S+2],A=a[S+4],b=Math.max(T,E,A),g=Math.min(T,E,A);b>.9&&g<.1&&(T<.2&&(a[S+0]+=1),E<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function p(S,T){const E=S*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function _(){const S=new D,T=new D,E=new D,A=new D,b=new Ae,g=new Ae,y=new Ae;for(let L=0,C=0;L<r.length;L+=9,C+=6){S.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),b.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),y.set(a[C+4],a[C+5]),A.copy(S).add(T).add(E).divideScalar(3);const U=d(A);M(b,C+0,S,U),M(g,C+2,T,U),M(y,C+4,E,U)}}function M(S,T,E,A){A<0&&S.x===1&&(a[T]=S.x-1),E.x===0&&E.z===0&&(a[T]=A/2/Math.PI+.5)}function d(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.vertices,e.indices,e.radius,e.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new ft;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Eu extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zd extends Eu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,s(a,o,h,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Zl=new D,Ql=new D,ha=new Wo,da=new Wo,fa=new Wo;class ho extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ql.subVectors(s[0],s[1]).add(s[0]),c=Ql);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),_<1e-4&&(_=M),d<1e-4&&(d=M),ha.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,M,d),da.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,M,d),fa.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,M,d)}else this.curveType==="catmullrom"&&(ha.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),da.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),fa.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(ha.calc(l),da.calc(l),fa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Qd(i,e){const t=1-i;return t*t*e}function jd(i,e){return 2*(1-i)*i*e}function ef(i,e){return i*i*e}function ls(i,e,t,n){return Qd(i,e)+jd(i,t)+ef(i,n)}function tf(i,e){const t=1-i;return t*t*t*e}function nf(i,e){const t=1-i;return 3*t*t*i*e}function sf(i,e){return 3*(1-i)*i*i*e}function rf(i,e){return i*i*i*e}function cs(i,e,t,n,s){return tf(i,e)+nf(i,t)+sf(i,n)+rf(i,s)}class af extends Wn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(e,s.x,r.x,a.x,o.x),cs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class of extends Wn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(e,s.x,r.x,a.x,o.x),cs(e,s.y,r.y,a.y,o.y),cs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lf extends Wn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cf extends Wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uf extends Wn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ls(e,s.x,r.x,a.x),ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends Wn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ls(e,s.x,r.x,a.x),ls(e,s.y,r.y,a.y),ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hf extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(jl(o,l.x,c.x,u.x,f.x),jl(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}}var df=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:ho,CubicBezierCurve:af,CubicBezierCurve3:of,EllipseCurve:Eu,LineCurve:lf,LineCurve3:cf,QuadraticBezierCurve:uf,QuadraticBezierCurve3:Tu,SplineCurve:hf});class Sr extends Vo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sr(e.radius,e.detail)}}class Kt extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,p=[],_=[],M=[],d=[];for(let m=0;m<u;m++){const S=m*h-a;for(let T=0;T<c;T++){const E=T*f-r;_.push(E,-S,0),M.push(0,0,1),d.push(T/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const T=S+c*m,E=S+c*(m+1),A=S+1+c*(m+1),b=S+1+c*m;p.push(T,E,b),p.push(E,A,b)}this.setIndex(p),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class mn extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new D,h=new D,p=[],_=[],M=[],d=[];for(let m=0;m<=n;m++){const S=[],T=m/n,E=a+T*o,A=e*Math.cos(E),b=Math.sqrt(e*e-A*A);let g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){const L=y/t,C=s+L*r;f.x=-b*Math.cos(C),f.y=A,f.z=b*Math.sin(C),_.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),d.push(L+g,1-T),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const T=u[m][S+1],E=u[m][S],A=u[m+1][S],b=u[m+1][S+1];(m!==0||a>0)&&p.push(T,E,b),(m!==n-1||l<Math.PI)&&p.push(E,A,b)}this.setIndex(p),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new D,p=new D,_=new D;for(let M=0;M<=n;M++){const d=a+M/n*o;for(let m=0;m<=s;m++){const S=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(S),p.y=(e+t*Math.cos(d))*Math.sin(S),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),_.subVectors(p,h).normalize(),u.push(_.x,_.y,_.z),f.push(m/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let d=1;d<=s;d++){const m=(s+1)*M+d-1,S=(s+1)*(M-1)+d-1,T=(s+1)*(M-1)+d,E=(s+1)*M+d;l.push(m,S,E),l.push(S,T,E)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Mr extends Gt{constructor(e=new Tu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new Ae;let u=new D;const f=[],h=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(p,2));function M(){for(let T=0;T<t;T++)d(T);d(r===!1?t:0),S(),m()}function d(T){u=e.getPointAt(T/t,u);const E=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){const g=b/s*Math.PI*2,y=Math.sin(g),L=-Math.cos(g);l.x=L*E.x+y*A.x,l.y=L*E.y+y*A.y,l.z=L*E.z+y*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let E=1;E<=s;E++){const A=(s+1)*(T-1)+(E-1),b=(s+1)*T+(E-1),g=(s+1)*T+E,y=(s+1)*(T-1)+E;_.push(A,b,y),_.push(b,g,y)}}function S(){for(let T=0;T<=t;T++)for(let E=0;E<=s;E++)c.x=T/t,c.y=E/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Mr(new df[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Wi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ec(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ec(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=Wi(i[t]);for(const s in n)e[s]=n[s]}return e}function ec(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ff(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const pf={clone:Wi,merge:Yt};var mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class _f extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ft extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vf extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xf extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xo extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sf extends Xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const pa=new ft,tc=new D,nc=new D;class Au{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qs=new D,$s=new qi,bn=new D;class Ru extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qs,$s,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,$s,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qs,$s,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,$s,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Kn=new D,ic=new Ae,sc=new Ae;class en extends Ru{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,ic,sc),t.subVectors(sc,ic)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Mf extends Au{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rc extends Xo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class yf extends Au{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}}class pn extends Xo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cu extends Ru{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ii=-90,Di=1;class qo extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(Ii,Di,e,t);s.layers=this.layers,this.add(s);const r=new en(Ii,Di,e,t);r.layers=this.layers,this.add(r);const a=new en(Ii,Di,e,t);a.layers=this.layers,this.add(a);const o=new en(Ii,Di,e,t);o.layers=this.layers,this.add(o);const l=new en(Ii,Di,e,t);l.layers=this.layers,this.add(l);const c=new en(Ii,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class bf extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ac=new ft;class Ef{constructor(e,t,n=0,s=1/0){this.ray=new ko(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(e,t=!0,n=[]){return fo(e,this,n,t),n.sort(oc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fo(e[s],this,n,t);return n.sort(oc),n}}function oc(i,e){return i.distance-e.distance}function fo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)fo(r[a],e,t,!0)}}class Tf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function lc(i,e,t,n){const s=wf(n);switch(t){case cu:return i*e;case hu:return i*e/s.components*s.byteLength;case Lo:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Do:return i*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Ua:return Math.max(i,8)*Math.max(e,8)/2;case Fa:case ka:case za:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case dr:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case io:case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fr:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wf(i){switch(i){case tn:case ru:return{byteLength:1,components:1};case ps:case au:case Pn:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Cn:case Ro:case _n:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Af(i){const e=new WeakMap;function t(l,c){const u=l.array,f=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let _=1;_<h.length;_++){const M=h[p],d=h[_];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++p,h[p]=d)}h.length=p+1;for(let _=0,M=h.length;_<M;_++){const d=h[_];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ym=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Um=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ym=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:If,alphatest_pars_fragment:Df,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Of,batching_vertex:Ff,begin_vertex:kf,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:Gf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:$f,color_pars_fragment:Yf,color_pars_vertex:Kf,color_vertex:Jf,common:Zf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:jf,displacementmap_vertex:ep,emissivemap_fragment:tp,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:xp,envmap_vertex:cp,fog_vertex:up,fog_pars_vertex:hp,fog_fragment:dp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:Sp,lights_toon_pars_fragment:Mp,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:wp,lights_fragment_maps:Ap,lights_fragment_end:Rp,lightprobes_pars_fragment:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Op,map_particle_pars_fragment:Fp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:zp,morphcolor_vertex:Gp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:$p,normal_pars_vertex:Yp,normal_vertex:Kp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:em,opaque_fragment:tm,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:am,roughnessmap_fragment:om,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:um,shadowmap_vertex:hm,shadowmask_pars_fragment:dm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:Sm,transmission_fragment:Mm,transmission_pars_fragment:ym,uv_pars_fragment:bm,uv_pars_vertex:Em,uv_vertex:Tm,worldpos_vertex:wm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Im,depth_vert:Dm,depth_frag:Nm,distance_vert:Um,distance_frag:Om,equirect_vert:Fm,equirect_frag:km,linedashed_vert:Bm,linedashed_frag:zm,meshbasic_vert:Gm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:$m,meshnormal_frag:Ym,meshphong_vert:Km,meshphong_frag:Jm,meshphysical_vert:Zm,meshphysical_frag:Qm,meshtoon_vert:jm,meshtoon_frag:e0,points_vert:t0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:a0};class $o extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xe(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ui});r.uniforms.tEquirect.value=t;const a=new ae(s,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Bt),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Lu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qo(1,10,null),this._boxMesh=new ae(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ii||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yr(i,e,t){return new $o(i,{minFilter:Gi,generateMipmaps:e,type:Pn,colorSpace:pr,depthBuffer:t})}function Yi(i,e,t){return new ri({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Jt,blending:Ui,depthTest:!1,depthWrite:!1})}function cc(i){return Yi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uc(i){return Yi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const o0=256,hc=256,l0=512;class c0{constructor(e){this._cubeMapGenerator=new Lu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(uo(6/r),16),o0),o=Math.min(2*a,hc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yr(a,!1,!1),n.texture.minFilter=Bt);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=u0());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ii||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(uo(s),hc),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function u0(){return Yi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const xe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Tn={basic:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Yt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Yt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Yt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Yt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Yt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Yt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Yt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Yt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Yt([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Yt([xe.lights,xe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Tn.physical={uniforms:Yt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ys={r:0,b:0,g:0},h0=new ft,Iu=new ze;Iu.set(-1,0,0,0,1,0,0,0,1);function d0(i,e,t,n,s,r){const a=new Ze(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,_=null;function M(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const g=b.mapping;(g===ii||g===vi||g===tr||g===nr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(A):b=e.get(b)}return b}function d(A){const b=A.background;let g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));const y=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==y){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new c0(i)),g.renderTarget=_.fromTexture(b,y,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(A){let b=!1;const g=M(A);g===null?T(a,o):g&&g.isColor&&(T(g,1),b=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,b){const g=M(b);g&&g.isCubeTexture?(c===void 0&&(c=new ae(new Xe(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Wi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iu),c.material.toneMapped=je.getTransfer(g.colorSpace)!==st,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ae(new Kt(2,2),new ri({name:"BackgroundMaterial",uniforms:Wi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=je.getTransfer(g.colorSpace)!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(Ys,wu(i)),t.buffers.color.setClear(Ys.r,Ys.g,Ys.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:S,dispose:E}}function f0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(U,k,I,W,O){let q=!1;const z=f(U,W,I,k);r!==z&&(r=z,c(r.object)),q=p(U,W,I,O),q&&_(U,W,I,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(U,k,I,W),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function f(U,k,I,W){const O=W.wireframe===!0;let q=n[k.id];q===void 0&&(q={},n[k.id]=q);const z=U.isInstancedMesh===!0?U.id:0;let V=q[z];V===void 0&&(V={},q[z]=V);let B=V[I.id];B===void 0&&(B={},V[I.id]=B);let Y=B[O];return Y===void 0&&(Y=h(l()),B[O]=Y),Y}function h(U){const k=[],I=[],W=[];for(let O=0;O<t;O++)k[O]=0,I[O]=0,W[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:W,object:U,attributes:{},index:null}}function p(U,k,I,W){const O=r.attributes,q=k.attributes;let z=0;const V=I.getAttributes();for(const B in V)if(V[B].location>=0){const fe=O[B];let ye=q[B];if(ye===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(ye=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(ye=U.instanceColor)),fe===void 0||fe.attribute!==ye||ye&&fe.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==W}function _(U,k,I,W){const O={},q=k.attributes;let z=0;const V=I.getAttributes();for(const B in V)if(V[B].location>=0){let fe=q[B];fe===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));const ye={};ye.attribute=fe,fe&&fe.data&&(ye.data=fe.data),O[B]=ye,z++}r.attributes=O,r.attributesNum=z,r.index=W}function M(){const U=r.newAttributes;for(let k=0,I=U.length;k<I;k++)U[k]=0}function d(U){m(U,0)}function m(U,k){const I=r.newAttributes,W=r.enabledAttributes,O=r.attributeDivisors;I[U]=1,W[U]===0&&(i.enableVertexAttribArray(U),W[U]=1),O[U]!==k&&(i.vertexAttribDivisor(U,k),O[U]=k)}function S(){const U=r.newAttributes,k=r.enabledAttributes;for(let I=0,W=k.length;I<W;I++)k[I]!==U[I]&&(i.disableVertexAttribArray(I),k[I]=0)}function T(U,k,I,W,O,q,z){z===!0?i.vertexAttribIPointer(U,k,I,O,q):i.vertexAttribPointer(U,k,I,W,O,q)}function E(U,k,I,W){M();const O=W.attributes,q=I.getAttributes(),z=k.defaultAttributeValues;for(const V in q){const B=q[V];if(B.location>=0){let Y=O[V];if(Y===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){const fe=Y.normalized,ye=Y.itemSize,Ve=e.get(Y);if(Ve===void 0)continue;const Q=Ve.buffer,me=Ve.type,be=Ve.bytesPerElement,Ie=me===i.INT||me===i.UNSIGNED_INT||Y.gpuType===Ro;if(Y.isInterleavedBufferAttribute){const ge=Y.data,Be=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,St=Y.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ne=0;Ne<B.locationSize;Ne++)m(B.location+Ne,ge.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ne=0;Ne<B.locationSize;Ne++)d(B.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ne=0;Ne<B.locationSize;Ne++)T(B.location+Ne,ye/B.locationSize,me,fe,Be*be,(St+ye/B.locationSize*Ne)*be,Ie)}else{if(Y.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge,Y.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ge=0;ge<B.locationSize;ge++)d(B.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ge=0;ge<B.locationSize;ge++)T(B.location+ge,ye/B.locationSize,me,fe,ye*be,ye/B.locationSize*ge*be,Ie)}}else if(z!==void 0){const fe=z[V];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(B.location,fe);break;case 3:i.vertexAttrib3fv(B.location,fe);break;case 4:i.vertexAttrib4fv(B.location,fe);break;default:i.vertexAttrib1fv(B.location,fe)}}}}S()}function A(){L();for(const U in n){const k=n[U];for(const I in k){const W=k[I];for(const O in W){const q=W[O];for(const z in q)u(q[z].object),delete q[z];delete W[O]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const k=n[U.id];for(const I in k){const W=k[I];for(const O in W){const q=W[O];for(const z in q)u(q[z].object),delete q[z];delete W[O]}}delete n[U.id]}function g(U){for(const k in n){const I=n[k];for(const W in I){const O=I[W];if(O[U.id]===void 0)continue;const q=O[U.id];for(const z in q)u(q[z].object),delete q[z];delete O[U.id]}}}function y(U){for(const k in n){const I=n[k],W=U.isInstancedMesh===!0?U.id:0,O=I[W];if(O!==void 0){for(const q in O){const z=O[q];for(const V in z)u(z[V].object),delete z[V];delete O[q]}delete I[W],Object.keys(I).length===0&&delete n[k]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:S}}function p0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==tn&&g!==_n&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:A,samples:b}}function g0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Zn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{const S=r?0:n,T=S*4;let E=m.clippingState||null;l.value=E,E=u(_,h,T,p);for(let A=0;A!==T;++A)E[A]=t[A];m.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,_){const M=f!==null?f.length:0;let d=null;if(M!==0){if(d=l.value,_!==!0||d===null){const m=p+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(d===null||d.length<m)&&(d=new Float32Array(m));for(let T=0,E=p;T!==M;++T,E+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(d,E),d[E+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}const dc=256,_0=3,v0=20,Du=256,Nu=16,x0=3,S0=new D,M0=new Ze;class br{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=S0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(M0));const d=new qo(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dc,uo(e))}_fromTexture(e,t){e.mapping===ii||e.mapping===vi?this._setSize(e.image.length===0?dc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yr(e,!1,!1),n=Math.log2(e)-_0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y0(),this._integrationMaterial=b0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){const o=br.lodToRoughness(a,n);if(a>n-x0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function y0(){return Yi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b0(){return Yi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E0(){return Yi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function T0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===tr||p===nr)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const M=new $o(_.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,_=p===tr||p===nr,M=p===ii||p===vi;if(_||M){let d=t.get(h);const m=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new br(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{const S=h.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new br(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,p){return p===tr?h.mapping=ii:p===nr&&(h.mapping=vi),h}function l(h){let p=0;const _=6;for(let M=0;M<_;M++)h[M]!==void 0&&p++;return p===_}function c(h){const p=h.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function w0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function A0(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const d in M)e.update(M[d],i.ARRAY_BUFFER)}function f(_){const M=_.index,d=_.attributes.position;let m=0;if(d===void 0)return;const S=M!==null?M.count:d.count-1,T=d.count>=65535?xu:vu,E=new T(Math.ceil(S/3)*6,1),A=E.array;if(M!==null){const g=M.array;m=M.version;for(let y=0,L=0;y<S;y+=3){const C=g[y+0],U=g[y+1],k=g[y+2];A[L++]=C,A[L++]=U,A[L++]=U,A[L++]=k,A[L++]=k,A[L++]=C}}else{m=d.version;for(let g=0,y=0;g<S;g+=3){const L=g+0,C=g+1,U=g+2;A[y++]=L,A[y++]=C,A[y++]=C,A[y++]=U,A[y++]=U,A[y++]=L}}E.version=m;const b=r.get(_);b&&e.remove(b),r.set(_,E)}function h(_){const M=r.get(_);if(M){const d=_.index;d!==null&&M.version<d.version&&f(_)}else f(_);return r.get(_)}function p(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function R0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let M=0;for(let d=0;d<p;d++)M+=h[d];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function C0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P0(i,e,t){const n=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var p=C;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;_===!0&&(E=1),M===!0&&(E=2),d===!0&&(E=3);let A=o.attributes.position.count*E,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const g=new Float32Array(A*b*4*f),y=new gu(g,A,b,f);y.type=_n,y.needsUpdate=!0;const L=E*4;for(let U=0;U<f;U++){const k=m[U],I=S[U],W=T[U],O=A*b*4*U;for(let q=0;q<k.count;q++){const z=q*L;_===!0&&(s.fromBufferAttribute(k,q),g[O+z+0]=s.x,g[O+z+1]=s.y,g[O+z+2]=s.z,g[O+z+3]=0),M===!0&&(s.fromBufferAttribute(I,q),g[O+z+4]=s.x,g[O+z+5]=s.y,g[O+z+6]=s.z,g[O+z+7]=0),d===!0&&(s.fromBufferAttribute(W,q),g[O+z+8]=s.x,g[O+z+9]=s.y,g[O+z+10]=s.z,g[O+z+11]=W.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new Ae(A,b)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function L0(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const I0={[Zc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){const a=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Gt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));const f=new _f({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ae(u,f),p=new Cu(-1,1,1,-1,0,1);let _=null,M=null,d=!1,m,S=null,T=[],E=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let y=0;y<T.length;y++){const L=T[y];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;const g=a.width,y=a.height;T.length>0&&o===null&&(o=new Sn(g,y,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(g,y,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&T.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Vi(g,y),r===!0&&(c.format=Fn,c.type=Hi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<T.length;C++){const U=T[C];U.setSize&&U.setSize(g,y),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,g){if(d||b.toneMapping===zn&&T.length===0)return!1;if(S=g,g!==null){const y=g.width,L=g.height;(a.width!==y||a.height!==L)&&this.setSize(y,L)}return E===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=zn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,d=!0;const g=performance.now(),y=(g-A)/1e3;A=g;let L=a,C=o;for(let U=0;U<T.length;U++){const k=T[U];k.enabled!==!1&&(k.render(b,C,L,y),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,f.defines={},je.getTransfer(_)===st&&(f.defines.SRGB_TRANSFER="");const U=I0[M];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(S),b.render(h,p),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Uu=new zt,Ou=new Vi(1,1),Fu=new yu(1),ku=new gu,Bu=new Ld,zu=new Mu,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function Ki(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pr(i,e){let t=pc[e];t===void 0&&(t=new Int32Array(e),pc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function k0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;_c.set(n),i.uniformMatrix2fv(this.addr,!1,_c),Ct(t,n)}}function B0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;gc.set(n),i.uniformMatrix3fv(this.addr,!1,gc),Ct(t,n)}}function z0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),Ct(t,n)}}function G0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function X0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function Y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Lr(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lr(Ou):r=Uu,t.setTexture2D(e||r,s)}function J0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bu,s)}function Z0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lr(Fu):r=zu,t.setTextureCube(e||r,s)}function Q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ku,s)}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return O0;case 35666:return F0;case 35674:return k0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return G0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return $0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return Q0}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){const t=Ki(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){const t=Ki(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){const t=Ki(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){const t=Ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){const t=Ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){const t=Ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function ug(i,e){i.uniform4iv(this.addr,e)}function hg(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lr(Ou):a=Uu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bu,r[a])}function _g(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lr(Fu):a=zu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vg(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ku,r[a])}function xg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}class Sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j0(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xg(t.type)}}class yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function vc(i,e){i.seq.push(e),i.map[e.id]=e}function bg(i,e,t){const n=i.name,s=n.length;for(ma.lastIndex=0;;){const r=ma.exec(n),a=ma.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vc(t,c===void 0?new Sg(o,i,e):new Mg(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yg(o),vc(t,f)),t=f}}}class or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);bg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function xc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Eg=37297;let Tg=0;function wg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Sc=new ze;function Ag(i){je._getMatrix(Sc,je.workingColorSpace,i);const e=`mat3( ${Sc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(e),o)}else return r}function Rg(i,e){const t=Ag(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cg={[Zc]:"Linear",[Qc]:"Reinhard",[jc]:"Cineon",[eu]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[tu]:"Custom"};function Pg(i,e){const t=Cg[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ks=new D;function Lg(){je.getLuminanceCoefficients(Ks);const i=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ng(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function as(i){return i!==""}function yc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(Ug,Og)}function Og(i,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return po(t)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(i){return i.replace(Fg,kg)}function kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Bg={[er]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function zg(i){return Bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gg={[vi]:"ENVMAP_MODE_REFRACTION"};function Hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vg={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function Wg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Xg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hg(t),f=Wg(t),h=Ig(t),p=Dg(r),_=s.createProgram();let M,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(as).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(as).join(`
`),d.length>0&&(d+=`
`)):(M=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),d=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?qe.tonemapping_pars_fragment:"",t.toneMapping!==zn?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Rg("linearToOutputTexel",t.outputColorSpace),Lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=po(a),a=yc(a,t),a=bc(a,t),o=po(o),o=yc(o,t),o=bc(o,t),a=Ec(a),o=Ec(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=m+M+a,T=m+d+o,E=xc(s,s.VERTEX_SHADER,S),A=xc(s,s.FRAGMENT_SHADER,T);s.attachShader(_,E),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(A)||"",W=U.trim(),O=k.trim(),q=I.trim();let z=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,A);else{const B=Mc(s,E,"vertex"),Y=Mc(s,A,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+B+`
`+Y)}else W!==""?Fe("WebGLProgram: Program Info Log:",W):(O===""||q==="")&&(V=!1);V&&(C.diagnostics={runnable:z,programLog:W,vertexShader:{log:O,prefix:M},fragmentShader:{log:q,prefix:d}})}s.deleteShader(E),s.deleteShader(A),g=new or(s,_),y=Ng(s,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Eg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let qg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Yg(e),t.set(e,n)),n}}class Yg{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}}function Kg(i){return i===xi||i===dr||i===fr}function Jg(i,e,t,n,s,r){const a=new Oo,o=new $g,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,L,C,U,k){const I=C.fog,W=U.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||O,q),V=h[g.type];let B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Fe("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=Y!==void 0?Y.length:0;let ye=0;W.morphAttributes.position!==void 0&&(ye=1),W.morphAttributes.normal!==void 0&&(ye=2),W.morphAttributes.color!==void 0&&(ye=3);let Ve,Q,me,be;if(V){const ve=Tn[V];Ve=ve.vertexShader,Q=ve.fragmentShader}else{Ve=g.vertexShader,Q=g.fragmentShader;const ve=o.getVertexShaderStage(g),We=o.getFragmentShaderStage(g);o.update(g,ve,We),me=ve.id,be=We.id}const Ie=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,Ne=!!g.map,tt=!!g.matcap,ot=!!z,$e=ot&&z.isPMREMTexture===!0,wt=!!g.aoMap,pt=!!g.lightMap,Ht=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,Vt=!!g.displacementMap,Mt=!!g.emissiveMap,It=!!g.metalnessMap,Wt=!!g.roughnessMap,Xt=g.anisotropy>0,F=g.clearcoat>0,yt=g.diffuseRoughness>0,ct=g.dispersion>0,oe=g.retroreflectivity>0,ee=g.iridescence>0,Ue=g.sheen>0,Se=g.transmission>0,Re=Xt&&!!g.anisotropyMap,w=F&&!!g.clearcoatMap,v=F&&!!g.clearcoatNormalMap,G=F&&!!g.clearcoatRoughnessMap,ne=yt&&!!g.diffuseRoughnessMap,j=ee&&!!g.iridescenceMap,le=ee&&!!g.iridescenceThicknessMap,ue=Ue&&!!g.sheenColorMap,J=Ue&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ce=!!g.specularColorMap,Ee=!!g.specularIntensityMap,P=Se&&!!g.transmissionMap,K=Se&&!!g.thicknessMap,ie=!!g.gradientMap,re=!!g.alphaMap,pe=g.alphaTest>0,_e=!!g.alphaHash,Oe=!!g.extensions;let se=zn;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(se=i.toneMapping);const Ge=$e?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Le={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:Ve,fragmentShader:Q,defines:g.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ne,matcap:tt,envMap:ot,envMapMode:ot&&z.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ge.length-1:null,envMapSize:$e?Ge[0].width:null,aoMap:wt,lightMap:pt,bumpMap:Ht,normalMap:lt,displacementMap:Vt,emissiveMap:Mt,normalMapObjectSpace:lt&&g.normalMapType===hd,normalMapTangentSpace:lt&&g.normalMapType===co,packedNormalMap:lt&&g.normalMapType===co&&Kg(g.normalMap.format),metalnessMap:It,roughnessMap:Wt,anisotropy:Xt,anisotropyMap:Re,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:yt,diffuseRoughnessMap:ne,dispersion:ct,retroreflection:oe,iridescence:ee,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Ue,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ce,specularIntensityMap:Ee,transmission:Se,transmissionMap:P,thicknessMap:K,gradientMap:ie,opaque:g.transparent===!1&&g.blending===os&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:_e,combine:g.combine,mapUv:Ne&&p(g.map.channel),aoMapUv:wt&&p(g.aoMap.channel),lightMapUv:pt&&p(g.lightMap.channel),bumpMapUv:Ht&&p(g.bumpMap.channel),normalMapUv:lt&&p(g.normalMap.channel),displacementMapUv:Vt&&p(g.displacementMap.channel),emissiveMapUv:Mt&&p(g.emissiveMap.channel),metalnessMapUv:It&&p(g.metalnessMap.channel),roughnessMapUv:Wt&&p(g.roughnessMap.channel),anisotropyMapUv:Re&&p(g.anisotropyMap.channel),clearcoatMapUv:w&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:Z&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:Ee&&p(g.specularIntensityMap.channel),transmissionMapUv:P&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:re&&p(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(lt||Xt),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Ne||re),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&g.map.isVideoTexture===!0&&je.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&je.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===Jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function M(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)y.push(L),y.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(d(y,g),m(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const y=h[g.type];let L;if(y){const C=Tn[y];L=pf.clone(C.uniforms)}else L=g.uniforms;return L}function T(g,y){let L=u.get(y);return L!==void 0?++L.usedTimes:(L=new Xg(i,y,g,s),c.push(L),u.set(y,L)),L}function E(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:b}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,M,d,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:d,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=_,S.materialVariant=a(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=d,S.group=m),e++,S}function l(h,p,_,M,d,m,S){S.reversedDepth===!0&&(d=-d);const T=o(h,p,_,M,d,m);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(h,p,_,M,d,m){const S=o(h,p,_,M,d,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||Qg),n.length>1&&n.sort(p||wc),s.length>1&&s.sort(p||wc)}function f(){for(let h=e,p=i.length;h<p;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ac,i.set(n,[a])):s>=r.length?(a=new Ac,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function t_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let n_=0;function i_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s_(i){const e=new e_,t=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ft,a=new ft;function o(c){let u=0,f=0,h=0,p=0,_=0,M=0,d=0,m=0,S=0,T=0,E=0,A=0,b=0,g=0,y=0,L=0;c.sort(i_);for(let U=0,k=c.length;U<k;U++){const I=c[U],W=I.color,O=I.intensity,q=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=W.r*O,f+=W.g*O,h+=W.b*O;else if(I.isSunLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,Y=t.get(I);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=Y,n.sunShadowMap[_]=z;const fe=B.getViewportCount();for(let ye=0;ye<fe;ye++)n.sunShadowMatrix[M+ye]=B.getMatrix(ye),n.sunShadowCascade[M+ye]=B._cascadeData[ye];M+=fe,_++}n.sun[p]=V,p++}else if(I.isDirectionalLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,Y=t.get(I);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=I.shadow.matrix,A++}n.directional[d]=V,d++}else if(I.isSpotLight){const V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(W).multiplyScalar(O),V.distance=q,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[S]=V;const B=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,B.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[S]=B.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=z,g++}S++}else if(I.isRectAreaLight){const V=e.get(I);V.color.copy(W).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=V,T++}else if(I.isPointLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const B=I.shadow,Y=t.get(I);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=V,m++}else if(I.isHemisphereLight){const V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[E]=V,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=d,n.spot.length=S,n.rectArea.length=T,n.point.length=m,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=y,n.version=n_++)}function l(c,u){let f=0,h=0,p=0,_=0,M=0,d=0;const m=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){const E=c[S];if(E.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),f++}else if(E.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(E.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(E.isRectAreaLight){const A=n.rectArea[M];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){const A=n.hemi[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function Rc(i){const e=new s_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Rc(i),e.set(s,[o])):r>=a.length?(o=new Rc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],c_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Cc=new ft,is=new D,ga=new D;function u_(i,e,t){let n=new gs;const s=new Ae,r=new Ae,a=new vt,o=new vf,l=new xf,c={},u=t.maxTextureSize,f={[_i]:Jt,[Jt]:_i,[gn]:gn},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Gt;_.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ae(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let m=this.type;this.render=function(b,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Hh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const L=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ui),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const I=m!==this.type;I&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(O=>O.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,O=b.length;W<O;W++){const q=b[W],z=q.shadow;if(z===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));const B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===rs){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Sn(s.x,s.y,{format:xi,type:Pn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Vi(s.x,s.y,_n),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Vn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=dt,z.map.depthTexture.magFilter=dt}else q.isPointLight?(z.map=new $o(s.x),z.map.depthTexture=new yu(s.x,Cn)):(z.map=new Sn(s.x,s.y),z.map.depthTexture=new Vi(s.x,s.y,Cn)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Vn,this.type===er?(z.map.depthTexture.compareFunction=B?fu:du,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=dt,z.map.depthTexture.magFilter=dt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,y);const fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let ye=0;ye<Y;ye++){const Ve=z.getCamera(ye);if(q.isPointLight){const Q=z.camera,me=z.matrix,be=q.distance||Q.far;be!==Q.far&&(Q.far=be,Q.updateProjectionMatrix()),is.setFromMatrixPosition(q.matrixWorld),Q.position.copy(is),ga.copy(Q.position),ga.add(l_[ye]),Q.up.copy(c_[ye]),Q.lookAt(ga),Q.updateMatrixWorld(),me.makeTranslation(-is.x,-is.y,-is.z),Cc.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Cc,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(z.map),i.clear());const Q=z.getViewport(ye);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(a)}n=z.getFrustum(ye),E(g,y,Ve,q,fe,this.type)}z.isPointLightShadow!==!0&&this.type===rs&&S(z,y),z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(L,C,U)};function S(b,g){const y=e.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:xi,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,y,h,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,y,p,M,null)}function T(b,g,y,L){let C=null;const U=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const k=C.uuid,I=g.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let O=W[I];O===void 0&&(O=C.clone(),W[I]=O,g.addEventListener("dispose",A)),C=O}if(C.visible=g.visible,C.wireframe=g.wireframe,L===rs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=i.properties.get(C);k.light=y}return C}function E(b,g,y,L,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===rs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const W=e.update(b),O=b.material;if(Array.isArray(O)){const q=W.groups;for(let z=0,V=q.length;z<V;z++){const B=q[z],Y=O[B.materialIndex];if(Y&&Y.visible){const fe=T(b,Y,L,U);b.onBeforeShadow(i,b,g,y,W,fe,B),i.renderBufferDirect(y,null,W,fe,b,B),b.onAfterShadow(i,b,g,y,W,fe,B)}}}else if(O.visible){const q=T(b,O,L,U);b.onBeforeShadow(i,b,g,y,W,q,null),i.renderBufferDirect(y,null,W,q,b,null),b.onAfterShadow(i,b,g,y,W,q,null)}}const I=b.children;for(let W=0,O=I.length;W<O;W++)E(I[W],g,y,L,C,U)}function A(b){b.target.removeEventListener("dispose",A);for(const y in c){const L=c[y],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function h_(i,e){function t(){let P=!1;const K=new vt;let ie=null;const re=new vt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!P&&(i.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){P=pe},setClear:function(pe,_e,Oe,se,Ge){Ge===!0&&(pe*=se,_e*=se,Oe*=se),K.set(pe,_e,Oe,se),re.equals(K)===!1&&(i.clearColor(pe,_e,Oe,se),re.copy(K))},reset:function(){P=!1,ie=null,re.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,ie=null,re=null,pe=null;return{setReversed:function(_e){if(K!==_e){const Oe=e.get("EXT_clip_control");_e?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=_e;const se=pe;pe=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(_e){_e?ge(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!P&&(i.depthMask(_e),ie=_e)},setFunc:function(_e){if(K&&(_e=yd[_e]),re!==_e){switch(_e){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=_e}},setLocked:function(_e){P=_e},setClear:function(_e){pe!==_e&&(pe=_e,K&&(_e=1-_e),i.clearDepth(_e))},reset:function(){P=!1,ie=null,re=null,pe=null,K=!1}}}function s(){let P=!1,K=null,ie=null,re=null,pe=null,_e=null,Oe=null,se=null,Ge=null;return{setTest:function(Le){P||(Le?ge(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Le){K!==Le&&!P&&(i.stencilMask(Le),K=Le)},setFunc:function(Le,ve,We){(ie!==Le||re!==ve||pe!==We)&&(i.stencilFunc(Le,ve,We),ie=Le,re=ve,pe=We)},setOp:function(Le,ve,We){(_e!==Le||Oe!==ve||se!==We)&&(i.stencilOp(Le,ve,We),_e=Le,Oe=ve,se=We)},setLocked:function(Le){P=Le},setClear:function(Le){Ge!==Le&&(i.clearStencil(Le),Ge=Le)},reset:function(){P=!1,K=null,ie=null,re=null,pe=null,_e=null,Oe=null,se=null,Ge=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,_=[],M=null,d=!1,m=null,S=null,T=null,E=null,A=null,b=null,g=null,y=new Ze(0,0,0),L=0,C=!1,U=null,k=null,I=null,W=null,O=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=V>=2);let Y=null,fe={};const ye=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Q=new vt().fromArray(ye),me=new vt().fromArray(Ve);function be(P,K,ie,re){const pe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(P,_e),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ie;Oe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(K+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return _e}const Ie={};Ie[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ds),lt(!1),Vt(Sl),ge(i.CULL_FACE),pt(Ui);function ge(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Be(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function St(P,K){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[P]===K?!1:(i.bindFramebuffer(P,K),h[P]=K,!0)}function Ne(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,K){let ie=_,re=!1;if(P){ie=p.get(K),ie===void 0&&(ie=[],p.set(K,ie));const pe=P.textures;if(ie.length!==pe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Oe=pe.length;_e<Oe;_e++)ie[_e]=i.COLOR_ATTACHMENT0+_e;ie.length=pe.length,re=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,re=!0);re&&i.drawBuffers(ie)}function ot(P){return M!==P?(i.useProgram(P),M=P,!0):!1}const $e={[Ni]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};$e[qh]=i.MIN,$e[$h]=i.MAX;const wt={[Yh]:i.ZERO,[Kh]:i.ONE,[Jh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(P,K,ie,re,pe,_e,Oe,se,Ge,Le){if(P===Ui){d===!0&&(Be(i.BLEND),d=!1);return}if(d===!1&&(ge(i.BLEND),d=!0),P!==Vh){if(P!==m||Le!==C){if((S!==Ni||A!==Ni)&&(i.blendEquation(i.FUNC_ADD),S=Ni,A=Ni),Le)switch(P){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}T=null,E=null,b=null,g=null,y.set(0,0,0),L=0,m=P,C=Le}return}pe=pe||K,_e=_e||ie,Oe=Oe||re,(K!==S||pe!==A)&&(i.blendEquationSeparate($e[K],$e[pe]),S=K,A=pe),(ie!==T||re!==E||_e!==b||Oe!==g)&&(i.blendFuncSeparate(wt[ie],wt[re],wt[_e],wt[Oe]),T=ie,E=re,b=_e,g=Oe),(se.equals(y)===!1||Ge!==L)&&(i.blendColor(se.r,se.g,se.b,Ge),y.copy(se),L=Ge),m=P,C=!1}function Ht(P,K){P.side===gn?Be(i.CULL_FACE):ge(i.CULL_FACE);let ie=P.side===Jt;K&&(ie=!ie),lt(ie),P.blending===os&&P.transparent===!1?pt(Ui):pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),It(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Vt(P){P!==Bh?(ge(i.CULL_FACE),P!==k&&(P===Sl?i.cullFace(i.BACK):P===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),k=P}function Mt(P){P!==I&&(z&&i.lineWidth(P),I=P)}function It(P,K,ie){P?(ge(i.POLYGON_OFFSET_FILL),(W!==K||O!==ie)&&(W=K,O=ie,a.getReversed()&&(K=-K,ie=-ie),i.polygonOffset(K,ie))):Be(i.POLYGON_OFFSET_FILL)}function Wt(P){P?ge(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Xt(P){P===void 0&&(P=i.TEXTURE0+q-1),Y!==P&&(i.activeTexture(P),Y=P)}function F(P,K,ie){ie===void 0&&(Y===null?ie=i.TEXTURE0+q-1:ie=Y);let re=fe[ie];re===void 0&&(re={type:void 0,texture:void 0},fe[ie]=re),(re.type!==P||re.texture!==K)&&(Y!==ie&&(i.activeTexture(ie),Y=ie),i.bindTexture(P,K||Ie[P]),re.type=P,re.texture=K)}function yt(){const P=fe[Y];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function ee(){try{i.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ne(){try{i.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function le(P,K){f[P]!==K&&(i.pixelStorei(P,K),f[P]=K)}function ue(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function J(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function Z(P,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let re=ie.get(P);re===void 0&&(re=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,re,re),ie.set(P,re))}function ce(P,K,ie){const pe=c.get(K).get(P);l[pe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,fe={},h={},l={},p=new WeakMap,_=[],M=null,d=!1,m=null,S=null,T=null,E=null,A=null,b=null,g=null,y=new Ze(0,0,0),L=0,C=!1,U=null,k=null,I=null,W=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Be,bindFramebuffer:St,getBoundFramebuffer:Ne,drawBuffers:tt,useProgram:ot,setBlending:pt,setMaterial:Ht,setFlipSided:lt,setCullFace:Vt,setLineWidth:Mt,setPolygonOffset:It,setScissorTest:Wt,activeTexture:Xt,bindTexture:F,unbindTexture:yt,compressedTexImage2D:ct,compressedTexImage3D:oe,texImage2D:G,texImage3D:ne,pixelStorei:le,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ce,texStorage2D:w,texStorage3D:v,texSubImage2D:ee,texSubImage3D:Ue,compressedTexSubImage2D:Se,compressedTexSubImage3D:Re,scissor:ue,viewport:J,reset:Ee}}function d_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,f=new Set;let h;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(w=>_.delete(w));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return d?new OffscreenCanvas(w,v):gr("canvas")}function S(w,v,G){let ne=1;const j=Re(w);if((j.width>G||j.height>G)&&(ne=G/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const le=Math.floor(ne*j.width),ue=Math.floor(ne*j.height);h===void 0&&(h=m(le,ue));const J=v?m(le,ue):h;return J.width=le,J.height=ue,J.getContext("2d").drawImage(w,0,0,le,ue),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+ue+")."),J}else return"data"in w&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function T(w){return w.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,v,G,ne,j,le=!1){if(w!==null){if(i[w]!==void 0)return i[w];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),G===i.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),v===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),G===i.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),G===i.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){const Z=le?mr:je.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Z===st?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),G===i.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(w,v){let G;return w?v===null||v===Cn||v===Hi?G=i.DEPTH24_STENCIL8:v===_n?G=i.DEPTH32F_STENCIL8:v===ps&&(G=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===Hi?G=i.DEPTH_COMPONENT24:v===_n?G=i.DEPTH_COMPONENT32F:v===ps&&(G=i.DEPTH_COMPONENT16),G}function y(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==dt&&w.minFilter!==Bt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){const v=new WeakRef(w);n.get(w).__ref=v,_.add(v),M.register(w,v,v)}function C(w){const v=n.get(w).__ref;v!==void 0&&(_.delete(v),M.unregister(v))}function U(w){I(w.target)}function k(w){W(w.target)}function I(w){w.removeEventListener("dispose",U),C(w),q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function W(w){w.removeEventListener("dispose",k),C(w),V(w)}function O(){for(const w of _){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?W(v):I(v))}_.clear(),f.clear()}function q(w){const v=n.get(w);if(v.__webglInit===void 0)return;const G=w.source,ne=p.get(G);if(ne){const j=ne[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(w),Object.keys(ne).length===0&&p.delete(G)}n.remove(w)}function z(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const G=w.source,ne=p.get(G);delete ne[v.__cacheKey],a.memory.textures--}function V(w){const v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const G=w.depthTexture;if(G&&G.renderTarget===w&&I(G),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let le=0;le<v.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[j][le]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ne=w.textures;for(let j=0,le=ne.length;j<le;j++){const ue=n.get(ne[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(w)}let B=0;function Y(){B=0}function fe(){return B}function ye(w){B=w}function Ve(){const w=B;return w>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,w}function Q(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function me(w,v){const G=n.get(w);if(w.isVideoTexture&&Ue(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){const ne=w.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(G,w,v);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function be(w,v){const G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){pt(G,w,v);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Ie(w,v){const G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){pt(G,w,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function ge(w,v){const G=n.get(w);if(w.version>0&&G.__version!==w.version){Ht(G,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}const Be={[fs]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},St={[dt]:i.NEAREST,[kr]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[cd]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ne={[fd]:i.NEVER,[pu]:i.ALWAYS,[pd]:i.LESS,[du]:i.LEQUAL,[md]:i.EQUAL,[fu]:i.GEQUAL,[gd]:i.GREATER,[_d]:i.NOTEQUAL};function tt(w,v){let G=v.magFilter,ne=v.minFilter;if(v.type===_n&&v.format!==Vn&&v.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((G!==dt||ne!==dt&&ne!==kr)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=dt,ne=ne!==dt&&ne!==Bt&&v.mipmaps.length>0?kr:dt),i.texParameteri(w,i.TEXTURE_WRAP_S,Be[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Be[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Be[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,St[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,St[ne]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dt||v.minFilter!==El&&v.minFilter!==Gi||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ot(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",U),L(v));const ne=v.source;let j=p.get(ne);j===void 0&&(j={},p.set(ne,j));const le=Q(v);if(le!==w.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[le].usedTimes++;const ue=j[w.__cacheKey];ue!==void 0&&(j[w.__cacheKey].usedTimes--,ue.usedTimes===0&&z(v)),w.__cacheKey=le,w.__webglTexture=j[le].texture}return G}function $e(w,v,G){return Math.floor(Math.floor(w/G)/v)}function wt(w,v,G,ne){const le=w.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ne,v.data);else{le.sort((Ee,P)=>Ee.start-P.start);let ue=0;for(let Ee=1;Ee<le.length;Ee++){const P=le[ue],K=le[Ee],ie=P.start+P.count,re=$e(K.start,v.width,4),pe=$e(P.start,v.width,4);K.start<=ie+1&&re===pe&&$e(K.start+K.count-1,v.width,4)===re?P.count=Math.max(P.count,K.start+K.count-P.start):(++ue,le[ue]=K)}le.length=ue+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ee=0,P=le.length;Ee<P;Ee++){const K=le[Ee],ie=Math.floor(K.start/4),re=Math.ceil(K.count/4),pe=ie%v.width,_e=Math.floor(ie/v.width),Oe=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,pe,_e,Oe,se,G,ne,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function pt(w,v,G){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);const j=ot(w,v),le=v.source;t.bindTexture(ne,w.__webglTexture,i.TEXTURE0+G);const ue=n.get(le);if(le.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const se=je.getPrimaries(je.workingColorSpace),Ge=v.colorSpace===jn?null:je.getPrimaries(v.colorSpace),Le=v.colorSpace===jn||se===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,s.maxTextureSize);Z=Se(v,Z);const ce=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type);let P=b(v.internalFormat,ce,Ee,v.normalized,v.colorSpace,v.isVideoTexture);tt(ne,v);let K;const ie=v.mipmaps,re=v.isVideoTexture!==!0,pe=ue.__version===void 0||j===!0,_e=le.dataReady,Oe=y(v,Z);if(v.isDepthTexture)P=g(v.format===Fn,v.type),pe&&(re?t.texStorage2D(i.TEXTURE_2D,1,P,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,ce,Ee,null));else if(v.isDataTexture)if(ie.length>0){re&&pe&&t.texStorage2D(i.TEXTURE_2D,Oe,P,ie[0].width,ie[0].height);for(let se=0,Ge=ie.length;se<Ge;se++)K=ie[se],re?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,ce,Ee,K.data):t.texImage2D(i.TEXTURE_2D,se,P,K.width,K.height,0,ce,Ee,K.data);v.generateMipmaps=!1}else re?(pe&&t.texStorage2D(i.TEXTURE_2D,Oe,P,Z.width,Z.height),_e&&wt(v,Z,ce,Ee)):t.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,ce,Ee,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,P,ie[0].width,ie[0].height,Z.depth);for(let se=0,Ge=ie.length;se<Ge;se++)if(K=ie[se],v.format!==An)if(ce!==null)if(re){if(_e)if(v.layerUpdates.size>0){const Le=lc(K.width,K.height,v.format,v.type);for(const ve of v.layerUpdates){const We=K.data.subarray(ve*Le/K.data.BYTES_PER_ELEMENT,(ve+1)*Le/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,K.width,K.height,1,ce,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,ce,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,P,K.width,K.height,Z.depth,0,K.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,ce,Ee,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,P,K.width,K.height,Z.depth,0,ce,Ee,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(i.TEXTURE_2D,Oe,P,ie[0].width,ie[0].height);for(let se=0,Ge=ie.length;se<Ge;se++)K=ie[se],v.format!==An?ce!==null?re?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(i.TEXTURE_2D,se,P,K.width,K.height,0,K.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,ce,Ee,K.data):t.texImage2D(i.TEXTURE_2D,se,P,K.width,K.height,0,ce,Ee,K.data)}else if(v.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,P,Z.width,Z.height,Z.depth),_e)if(v.layerUpdates.size>0){const se=lc(Z.width,Z.height,v.format,v.type);for(const Ge of v.layerUpdates){const Le=Z.data.subarray(Ge*se/Z.data.BYTES_PER_ELEMENT,(Ge+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Z.width,Z.height,1,ce,Ee,Le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ee,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,ce,Ee,Z.data);else if(v.isData3DTexture)re?(pe&&t.texStorage3D(i.TEXTURE_3D,Oe,P,Z.width,Z.height,Z.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ee,Z.data)):t.texImage3D(i.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,ce,Ee,Z.data);else if(v.isFramebufferTexture){if(pe)if(re)t.texStorage2D(i.TEXTURE_2D,Oe,P,Z.width,Z.height);else{let se=Z.width,Ge=Z.height;for(let Le=0;Le<Oe;Le++)t.texImage2D(i.TEXTURE_2D,Le,P,se,Ge,0,ce,Ee,null),se>>=1,Ge>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==se){se.appendChild(Z),f.add(v),se.onpaint=We=>{const Et=We.changedElements;for(const ln of f)Et.includes(ln.image)&&(ln.needsUpdate=!0)},se.requestPaint();return}let Ge;try{Ge=se.getElementImageDefaultSize(Z)}catch(We){if(We.name!=="InvalidStateError")throw We;se.requestPaint();return}const Le=Math.ceil(Ge.width),ve=Math.ceil(Ge.height);if(Le===0||ve===0)return;(pe||w.__width!==Le||w.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Le,w.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Le,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&pe){const se=Re(ie[0]);t.texStorage2D(i.TEXTURE_2D,Oe,P,se.width,se.height)}for(let se=0,Ge=ie.length;se<Ge;se++)K=ie[se],re?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Ee,K):t.texImage2D(i.TEXTURE_2D,se,P,ce,Ee,K);v.generateMipmaps=!1}else if(re){if(pe){const se=Re(Z);t.texStorage2D(i.TEXTURE_2D,Oe,P,se.width,se.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ee,Z)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,Ee,Z);T(v)&&v.mipmapsAutoUpdate===!0&&E(ne),ue.__version=le.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ht(w,v,G){if(v.image.length!==6)return;const ne=ot(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);const le=n.get(j);if(j.version!==le.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);const ue=je.getPrimaries(je.workingColorSpace),J=v.colorSpace===jn?null:je.getPrimaries(v.colorSpace),Z=v.colorSpace===jn||ue===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++)!ce&&!Ee?P[ve]=S(v.image[ve],!0,s.maxCubemapSize):P[ve]=Ee?v.image[ve].image:v.image[ve],P[ve]=Se(v,P[ve]);const K=P[0],ie=r.convert(v.format,v.colorSpace),re=r.convert(v.type);let pe=b(v.internalFormat,ie,re,v.normalized,v.colorSpace);const _e=v.isVideoTexture!==!0,Oe=le.__version===void 0||ne===!0,se=j.dataReady;let Ge=y(v,K);tt(i.TEXTURE_CUBE_MAP,v);let Le;if(v.isDepthTexture){if(pe=g(v.format===Fn,v.type),Oe)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,K.width,K.height,0,ie,re,null)}else if(ce){_e&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,pe,K.width,K.height);for(let ve=0;ve<6;ve++){Le=P[ve].mipmaps;for(let We=0;We<Le.length;We++){const Et=Le[We];v.format!==An?ie!==null?_e?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Et.width,Et.height,ie,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,pe,Et.width,Et.height,0,Et.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Et.width,Et.height,ie,re,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,pe,Et.width,Et.height,0,ie,re,Et.data)}}}else{if(Le=v.mipmaps,_e&&Oe){Le.length>0&&Ge++;const ve=Re(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,pe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ee){_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,ie,re,P[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,P[ve].width,P[ve].height,0,ie,re,P[ve].data);for(let We=0;We<Le.length;We++){const ln=Le[We].image[ve].image;_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,ln.width,ln.height,ie,re,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,pe,ln.width,ln.height,0,ie,re,ln.data)}}else{_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,re,P[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,ie,re,P[ve]);for(let We=0;We<Le.length;We++){const Et=Le[We];_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,ie,re,Et.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,pe,ie,re,Et.image[ve])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),le.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function lt(w,v,G,ne,j,le){const ue=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Z=b(G.internalFormat,ue,J,G.normalized,G.colorSpace),ce=n.get(v),Ee=n.get(G);if(Ee.__renderTarget=v,!ce.__hasExternalTextures){const P=Math.max(1,v.width>>le),K=Math.max(1,v.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Z,P,K,v.depth,0,ue,J,null):t.texImage2D(j,le,Z,P,K,0,ue,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,Ee.__webglTexture,0,oe(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,Ee.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(w,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const ne=v.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,le=g(v.stencilBuffer,j),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(v),le,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(v),le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{const ne=v.textures;for(let j=0;j<ne.length;j++){const le=ne[j],ue=r.convert(le.format,le.colorSpace),J=r.convert(le.type),Z=b(le.internalFormat,ue,J,le.normalized,le.colorSpace);ee(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(v),Z,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(w,v,G){const ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(v.depthTexture);j.__renderTarget=v;const le=ne?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),ne?ge(v.depthTexture,0):me(v.depthTexture,0);const ue=j.__webglTexture,J=oe(v),Z=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=v.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Vn)ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,ue,0);else if(v.depthTexture.format===Fn)ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(w){const v=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const ne=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=ne}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Mt(v.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?Mt(v.__webglFramebuffer[0],w,0):Mt(v.__webglFramebuffer,w,0);else if(G){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),Vt(v.__webglDepthbuffer[ne],w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Vt(v.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(w,v,G){const ne=n.get(w);v!==void 0&&lt(ne.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&It(w)}function Xt(w){const v=w.texture,G=n.get(w),ne=n.get(v);w.addEventListener("dispose",k),L(w);const j=w.textures,le=w.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[J][Z]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ue)for(let J=0,Z=j.length;J<Z;J++){const ce=n.get(j[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ee(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){const Z=j[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const ce=r.convert(Z.format,Z.colorSpace),Ee=r.convert(Z.type),P=b(Z.internalFormat,ce,Ee,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),K=oe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),tt(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)lt(G.__webglFramebuffer[J][Z],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else lt(G.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,Z=j.length;J<Z;J++){const ce=j[J],Ee=n.get(ce);let P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Ee.__webglTexture),tt(P,ce),lt(G.__webglFramebuffer,w,ce,i.COLOR_ATTACHMENT0+J,P,0),T(ce)&&E(P)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),tt(J,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)lt(G.__webglFramebuffer[Z],w,v,i.COLOR_ATTACHMENT0,J,Z);else lt(G.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);T(v)?E(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&It(w)}function F(w){const v=w.textures;for(let G=0,ne=v.length;G<ne;G++){const j=v[G];if(T(j)&&j.mipmapsAutoUpdate===!0){const le=A(w),ue=n.get(j).__webglTexture;t.bindTexture(le,ue),E(le),t.unbindTexture()}}}const yt=[];function ct(w){if(w.samples>0){if(ee(w)===!1){const v=w.textures,G=w.width,ne=w.height;let j=i.COLOR_BUFFER_BIT;const le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),J=v.length>1;if(J)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const Ee=n.get(v[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,G,ne,0,0,G,ne,j,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+ce),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&yt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const Ee=n.get(v[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function oe(w){return Math.min(s.maxSamples,w.samples)}function ee(w){const v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ue(w){const v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Se(w,v){const G=w.colorSpace,ne=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==pr&&G!==jn&&(je.getTransfer(G)===st?(ne!==An||j!==tn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),v}function Re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=Y,this.getTextureUnits=fe,this.setTextureUnits=ye,this.setTexture2D=me,this.setTexture2DArray=be,this.setTexture3D=Ie,this.setTextureCube=ge,this.rebindTextures=Wt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ee,this.dispose=O}function f_(i,e){function t(n,s=jn){let r;const a=je.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===au)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===An)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Na||n===Ua||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===ka||n===Ba||n===za||n===Ga||n===dr||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===ka)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===za)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ka||n===Ja||n===Za||n===Qa||n===ja||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===no)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===io||n===so||n===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===io)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===oo||n===fr||n===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class __ extends Si{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",d=new g_,m={},S=t.getContextAttributes();let T=null,E=null;const A=[],b=[],g=new Ae;let y=null,L=null;const C=new en;C.viewport=new vt;const U=new en;U.viewport=new vt;const k=[C,U],I=new bf;let W=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let me=A[Q];return me===void 0&&(me=new Kr,A[Q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Q){let me=A[Q];return me===void 0&&(me=new Kr,A[Q]=me),me.getGripSpace()},this.getHand=function(Q){let me=A[Q];return me===void 0&&(me=new Kr,A[Q]=me),me.getHandSpace()};function q(Q){const me=b.indexOf(Q.inputSource);if(me===-1)return;const be=A[me];be!==void 0&&(be.update(Q.inputSource,Q.frame,c||a),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let Q=0;Q<A.length;Q++){const me=b[Q];me!==null&&(b[Q]=null,A[Q].disconnect(me))}W=null,O=null,d.reset();for(const Q in m)delete m[Q];if(e.setRenderTarget(T),p=null,h=null,f=null,s=null,E=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,ge=null;S.depth&&(ge=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Fn:Vn,Ie=S.stencil?Hi:Cn);const Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Sn(h.textureWidth,h.textureHeight,{format:An,type:tn,depthTexture:new Vi(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Sn(p.framebufferWidth,p.framebufferHeight,{format:An,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(Q){for(let me=0;me<Q.removed.length;me++){const be=Q.removed[me],Ie=b.indexOf(be);Ie>=0&&(b[Ie]=null,A[Ie].disconnect(be))}for(let me=0;me<Q.added.length;me++){const be=Q.added[me];let Ie=b.indexOf(be);if(Ie===-1){for(let Be=0;Be<A.length;Be++)if(Be>=b.length){b.push(be),Ie=Be;break}else if(b[Be]===null){b[Be]=be,Ie=Be;break}if(Ie===-1)break}const ge=A[Ie];ge&&ge.connect(be)}}function B(Q,me){me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let me=Q.near,be=Q.far;d.texture!==null&&(d.depthNear>0&&(me=d.depthNear),d.depthFar>0&&(be=d.depthFar)),I.near=U.near=C.near=me,I.far=U.far=C.far=be,(W!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,O=I.far),I.layers.mask=Q.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;const Ie=Q.parent,ge=I.cameras;B(I,Ie);for(let Be=0;Be<ge.length;Be++)B(ge[Be],Ie);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),Y(Q,I,Ie)};function Y(Q,me,be){be===null?Q.matrix.copy(me.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=_r*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let fe=null;function ye(Q,me){if(u=me.getViewerPose(c||a),_=me,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Ie=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let Ne=0;Ne<be.length;Ne++){const tt=be[Ne];let ot=null;if(p!==null)ot=p.getViewport(tt);else{const wt=f.getViewSubImage(h,tt);ot=wt.viewport,Ne===0&&(e.setRenderTargetTextures(E,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(E))}let $e=k[Ne];$e===void 0&&($e=new en,$e.layers.enable(Ne),$e.viewport=new vt,k[Ne]=$e),$e.matrix.fromArray(tt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(tt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ot.x,ot.y,ot.width,ot.height),Ne===0&&(I.matrix.copy($e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push($e)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const Ne=f.getDepthInformation(be[0]);Ne&&Ne.isValid&&Ne.texture&&d.init(Ne,s.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<be.length;Ne++){const tt=be[Ne].camera;if(tt){let ot=m[tt];ot||(ot=new bu,m[tt]=ot);const $e=f.getCameraImage(tt);ot.sourceTexture=$e}}}}for(let be=0;be<A.length;be++){const Ie=b[be],ge=A[be];Ie!==null&&ge!==void 0&&ge.update(Ie,me,c||a)}fe&&fe(Q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}const Ve=new Pu;Ve.setAnimationLoop(ye),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}}const v_=new ft,Gu=new ze;Gu.set(-1,0,0,0,1,0,0,0,1);function x_(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,wu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,S,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),h(d,m),m.isMeshPhysicalMaterial&&p(d,m,E)):m.isMeshMatcapMaterial?(r(d,m),_(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),M(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,S,T):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Jt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Jt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const S=e.get(m),T=S.envMap,E=S.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Gu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,S,T){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*S,d.scale.value=T*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function h(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,S){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function M(d,m){const S=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={};function a(S,T){const E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function o(S,T){let E=s[S.id];E===void 0&&(_(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",d));const A=T.program;n.updateUBOMapping(S,A);const b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){const T=i.createBuffer(),E=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){const T=s[S.id],E=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,g=E.length;b<g;b++){const y=E[b];if(Array.isArray(y))for(let L=0,C=y.length;L<C;L++)u(y[L],b,L,A);else u(y,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,E,A){if(h(S,T,E,A)===!0){const b=S.__offset,g=S.value;if(Array.isArray(g)){let y=0;for(let L=0;L<g.length;L++){const C=g[L],U=M(C,!0);f(C,S.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function f(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function h(S,T,E,A){const b=S.value,g=T+"_"+E;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);const y=A[g];let L=!1;for(let C=0;C<b.length;C++)p(b[C],y,C)===!0&&(L=!0);return L}return p(b,A,g)}function p(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{const A=T[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){const T=S.uniforms;let E=0;const A=16;for(let g=0,y=T.length;g<y;g++){const L=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,U=L.length;C<U;C++){const k=L[C],I=Array.isArray(k.value)?k.value:[k.value],W=Array.isArray(T[g])||Array.isArray(k.value);let O=E;for(let z=0,V=I.length;z<V;z++){const B=I[z],Y=M(B,W),fe=E%A,ye=fe%Y.boundary,Ve=fe+ye;E+=ye,Ve!==0&&A-Ve<Y.storage&&(E+=A-Ve),z===0&&(O=E),E+=Y.storage}const q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((E-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}const b=E%A;return b>0&&(E+=A-b),S.__size=E,S.__cache={},this}function M(S,T){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function d(S){const T=S.target;T.removeEventListener("dispose",d),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function y_(){return En===null&&(En=new $d(M_,16,16,xi,Pn),En.name="DFG_LUT",En.minFilter=Bt,En.magFilter=Bt,En.wrapS=kn,En.wrapT=kn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class b_{constructor(e={}){const{canvas:t=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=tn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=p,d=new Set([Do,Io,Lo]),m=new Set([tn,Cn,ps,Hi,Co,Po]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const g=[],y=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,k=null,I=null,W=null,O=null;this._outputColorSpace=kt;let q=0,z=0,V=null,B=-1,Y=null;const fe=new vt,ye=new vt;let Ve=null;const Q=new Ze(0);let me=0,be=t.width,Ie=t.height,ge=1,Be=null,St=null;const Ne=new vt(0,0,be,Ie),tt=new vt(0,0,be,Ie);let ot=!1;const $e=new gs,wt=new Bo;let pt=!1,Ht=!1;const lt=new ft,Vt=new D,Mt=new vt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Xt(){return V===null?ge:1}let F=n;function yt(x,N){return t.getContext(x,N)}let ct,oe,ee,Ue,Se,Re,w,v,G,ne,j,le,ue,J,Z,ce,Ee,P,K,ie,re,pe,_e;try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ao}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){const N="webgl2";if(F=yt(N,x),F===null)throw yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(x){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),nt("WebGLRenderer: "+x.message),x}function Oe(){ct=new w0(F),ct.init(),re=new f_(F,ct),oe=new m0(F,ct,e,re),ee=new h_(F,ct),oe.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),I=F.createFramebuffer(),W=F.createFramebuffer(),O=F.createFramebuffer(),Ue=new C0(F),Se=new Zg,Re=new d_(F,ct,ee,Se,oe,re,Ue),w=new T0(C),v=new Af(F),pe=new f0(F,v),G=new A0(F,v,Ue,pe),ne=new L0(F,G,v,pe,Ue),P=new P0(F,oe,Re),Z=new g0(Se),j=new Jg(C,w,ct,oe,pe,Z),le=new x_(C,Se),ue=new jg,J=new r_(ct),Ee=new d0(C,w,ee,ne,_,l),ce=new u_(C,ne,oe),_e=new S_(F,Ue,oe,ee),K=new p0(F,ct,Ue),ie=new R0(F,ct,Ue),Ue.programs=j.programs,C.capabilities=oe,C.extensions=ct,C.properties=Se,C.renderLists=ue,C.shadowMap=ce,C.state=ee,C.info=Ue}M!==tn&&(L=new D0(M,t.width,t.height,o,s,r));const se=new __(C,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const x=ct.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=ct.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(x){x===void 0||x===ge||(ge=x,this.setSize(be,Ie,!1))},this.getSize=function(x){return x.set(be,Ie)},this.setSize=function(x,N,$=!0){if(se.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=x,Ie=N,t.width=Math.floor(x*ge),t.height=Math.floor(N*ge),$===!0&&(t.style.width=x+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(be*ge,Ie*ge).floor()},this.setDrawingBufferSize=function(x,N,$){be=x,Ie=N,ge=$,t.width=Math.floor(x*$),t.height=Math.floor(N*$),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(M===tn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(fe)},this.getViewport=function(x){return x.copy(Ne)},this.setViewport=function(x,N,$,H){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,N,$,H),ee.viewport(fe.copy(Ne).multiplyScalar(Xt()).round())},this.getScissor=function(x){return x.copy(tt)},this.setScissor=function(x,N,$,H){x.isVector4?tt.set(x.x,x.y,x.z,x.w):tt.set(x,N,$,H),ee.scissor(ye.copy(tt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(x){ee.setScissorTest(ot=x)},this.setOpaqueSort=function(x){Be=x},this.setTransparentSort=function(x){St=x},this.getClearColor=function(x){return x.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,$=!0){let H=0;if(x){let X=!1;if(V!==null){const he=V.texture.format;X=d.has(he)}if(X){const he=V.texture.type,Te=m.has(he),de=Ee.getClearColor(),Me=Ee.getClearAlpha(),De=de.r,ke=de.g,Qe=de.b;Te?(S[0]=De,S[1]=ke,S[2]=Qe,S[3]=Me,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=De,T[1]=ke,T[2]=Qe,T[3]=Me,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),L!==null&&L.dispose(),Ee.dispose(),ue.dispose(),J.dispose(),Re.dispose(),Se.dispose(),w.dispose(),ne.dispose(),G.dispose(),pe.dispose(),_e.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",tl),se.removeEventListener("sessionend",nl),ai.stop()};function Ge(x){x.preventDefault(),Al("WebGLRenderer: Context Lost."),U=!0}function Le(){Al("WebGLRenderer: Context Restored."),U=!1;const x=Ue.autoReset,N=ce.enabled,$=ce.autoUpdate,H=ce.needsUpdate,X=ce.type;Oe(),Ue.autoReset=x,ce.enabled=N,ce.autoUpdate=$,ce.needsUpdate=H,ce.type=X}function ve(x){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function We(x){const N=x.target;N.removeEventListener("dispose",We),Et(N)}function Et(x){ln(x),Se.remove(x)}function ln(x){const N=Se.get(x).programs;N!==void 0&&(N.forEach(function($){j.releaseProgram($)}),(x.isShaderMaterial||x.isNodeMaterial)&&j.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,$,H,X,he){N===null&&(N=It);const Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,de=sh(x,N,$,H,X);ee.setMaterial(H,Te);let Me=$.index,De=1;if(H.wireframe===!0){if(Me=G.getWireframeAttribute($),Me===void 0)return;De=2}const ke=$.drawRange,Qe=$.attributes.position;let Pe=ke.start*De,Ye=(ke.start+ke.count)*De;he!==null&&(Pe=Math.max(Pe,he.start*De),Ye=Math.min(Ye,(he.start+he.count)*De)),Me!==null?(Pe=Math.max(Pe,0),Ye=Math.min(Ye,Me.count)):Qe!=null&&(Pe=Math.max(Pe,0),Ye=Math.min(Ye,Qe.count));const bt=Ye-Pe;if(bt<0||bt===1/0)return;pe.setup(X,H,de,$,Me);let ht,ut=K;if(Me!==null&&(ht=v.get(Me),ut=ie,ut.setIndex(ht)),X.isMesh)H.wireframe===!0?(ee.setLineWidth(H.wireframeLinewidth*Xt()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(X.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),ee.setLineWidth(Dt*Xt()),X.isLineSegments?ut.setMode(F.LINES):X.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else X.isPoints?ut.setMode(F.POINTS):X.isSprite&&ut.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Dt=X._multiDrawStarts,we=X._multiDrawCounts,qt=X._multiDrawCount,it=Me?v.get(Me).bytesPerElement:1,oi=Se.get(H).currentProgram.getUniforms();for(let Nt=0;Nt<qt;Nt++)oi.setValue(F,"_gl_DrawID",Nt),ut.render(Dt[Nt]/it,we[Nt])}else if(X.isInstancedMesh)ut.renderInstances(Pe,bt,X.count);else if($.isInstancedBufferGeometry){const Dt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,we=Math.min($.instanceCount,Dt);ut.renderInstances(Pe,bt,we)}else ut.render(Pe,bt)};function el(x,N,$,H){k!==null&&x.isNodeMaterial&&k.setObject(H,x),pt===!0&&Z.setState(x,$,!1),x.transparent===!0&&x.side===gn&&x.forceSinglePass===!1?(x.side=Jt,x.needsUpdate=!0,Zi(x,N,H),x.side=_i,x.needsUpdate=!0,Zi(x,N,H),x.side=gn):Zi(x,N,H)}this.compile=function(x,N,$=null){$===null&&($=x),k!==null&&k.renderStart(x,N,$),b=J.get($),b.init(N),y.push(b),$.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),x!==$&&x.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Ht=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,Ht),pt===!0&&Z.setGlobalState(this.clippingPlanes,N),k!==null&&ce.render(b.state.shadowsArray,$,N);const H=new Set;return x.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const he=X.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){const de=he[Te];el(de,$,N,X),H.add(de)}else el(he,$,N,X),H.add(he)}),b=y.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(x,N,$=null){const H=this.compile(x,N,$);return new Promise(X=>{function he(){if(H.forEach(function(Te){const Me=Se.get(Te).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Te)}),H.size===0){X(x);return}setTimeout(he,10)}ct.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ur=null;function nh(x){Ur&&Ur(x)}function tl(){ai.stop()}function nl(){ai.start()}const ai=new Pu;ai.setAnimationLoop(nh),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(x){Ur=x,se.setAnimationLoop(x),x===null?ai.stop():ai.start()},se.addEventListener("sessionstart",tl),se.addEventListener("sessionend",nl),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(x,N);const $=se.enabled===!0&&se.isPresenting===!0,H=L!==null&&(V===null||$)&&L.begin(C,V);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),x.isScene===!0&&x.onBeforeRender(C,x,N,V),b=J.get(x,y.length),b.init(N),b.state.textureUnits=Re.getTextureUnits(),y.push(b),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?wt.setFromArrayCamera(N):$e.setFromProjectionMatrix(lt,vn,N.reversedDepth),Ht=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,Ht),A=ue.get(x,g.length),A.init(),g.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Te=C.xr.getDepthSensingMesh();Te!==null&&Or(Te,N,-1/0,C.sortObjects)}Or(x,N,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Be,St),Wt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Wt&&Ee.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Z.beginShadows();const X=b.state.shadowsArray;if(ce.render(X,x,N),pt===!0&&Z.endShadows(),(H&&L.hasRenderPass())===!1){const Te=A.opaque,de=A.transmissive;if(b.setupLights(),N.isArrayCamera){const Me=N.cameras;if(de.length>0)for(let De=0,ke=Me.length;De<ke;De++){const Qe=Me[De];sl(Te,de,x,Qe)}Wt&&Ee.render(x);for(let De=0,ke=Me.length;De<ke;De++){const Qe=Me[De];il(A,x,Qe,Qe.viewport)}}else de.length>0&&sl(Te,de,x,N),Wt&&Ee.render(x),il(A,x,N)}V!==null&&z===0&&(Re.updateMultisampleRenderTarget(V),Re.updateRenderTargetMipmap(V)),H&&L.end(C),x.isScene===!0&&x.onAfterRender(C,x,N),pe.resetDefaultState(),B=-1,Y=null,y.pop(),y.length>0?(b=y[y.length-1],Re.setTextureUnits(b.state.textureUnits),pt===!0&&Z.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,k!==null&&k.renderEnd()};function Or(x,N,$,H){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)$=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){const Te=N.isArrayCamera?wt:$e;if(!x.frustumCulled||x.intersectsFrustum(Te)){H&&Mt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(lt);const de=ne.update(x),Me=x.material;Me.visible&&A.push(x,de,Me,$,Mt.z,null,N)}}else if(x.isMesh||x.isLine||x.isPoints){const Te=N.isArrayCamera?wt:$e;if(!x.frustumCulled||x.intersectsFrustum(Te)){const de=ne.update(x),Me=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Mt.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Mt.copy(de.boundingSphere.center)),Mt.applyMatrix4(x.matrixWorld).applyMatrix4(lt)),Array.isArray(Me)){const De=de.groups;for(let ke=0,Qe=De.length;ke<Qe;ke++){const Pe=De[ke],Ye=Me[Pe.materialIndex];Ye&&Ye.visible&&A.push(x,de,Ye,$,Mt.z,Pe,N)}}else Me.visible&&A.push(x,de,Me,$,Mt.z,null,N)}}}const he=x.children;for(let Te=0,de=he.length;Te<de;Te++)Or(he[Te],N,$,H)}function il(x,N,$,H){const{opaque:X,transmissive:he,transparent:Te}=x;b.setupLightsView($),pt===!0&&Z.setGlobalState(C.clippingPlanes,$),H&&ee.viewport(fe.copy(H)),X.length>0&&Ms(X,N,$),he.length>0&&Ms(he,N,$),Te.length>0&&Ms(Te,N,$),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function sl(x,N,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){const Pe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Sn(1,1,{generateMipmaps:!0,type:Pe?Pn:tn,minFilter:Gi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const he=b.state.transmissionRenderTarget[H.id],Te=H.viewport||fe;he.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);const de=C.getRenderTarget(),Me=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(he),C.getClearColor(Q),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),Wt&&Ee.render($);const ke=C.toneMapping;C.toneMapping=zn;const Qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),pt===!0&&Z.setGlobalState(C.clippingPlanes,H),Ms(x,$,H),Re.updateMultisampleRenderTarget(he),Re.updateRenderTargetMipmap(he),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ye=0,bt=N.length;Ye<bt;Ye++){const ht=N[Ye],{object:ut,geometry:Dt,material:we,group:qt}=ht;if(we.side===gn&&ut.layers.test(H.layers)){const it=we.side;we.side=Jt,we.needsUpdate=!0,rl(ut,$,H,Dt,we,qt),we.side=it,we.needsUpdate=!0,Pe=!0}}Pe===!0&&(Re.updateMultisampleRenderTarget(he),Re.updateRenderTargetMipmap(he))}C.setRenderTarget(de,Me,De),C.setClearColor(Q,me),Qe!==void 0&&(H.viewport=Qe),C.toneMapping=ke}function Ms(x,N,$){const H=N.isScene===!0?N.overrideMaterial:null;for(let X=0,he=x.length;X<he;X++){const Te=x[X],{object:de,geometry:Me,group:De}=Te;let ke=Te.material;ke.allowOverride===!0&&H!==null&&(ke=H),de.layers.test($.layers)&&rl(de,N,$,Me,ke,De)}}function rl(x,N,$,H,X,he){k!==null&&X.isNodeMaterial&&k.setObject(x,X),x.onBeforeRender(C,N,$,H,X,he),x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),X.onBeforeRender(C,N,$,H,x,he),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=Jt,X.needsUpdate=!0,C.renderBufferDirect($,N,H,X,x,he),X.side=_i,X.needsUpdate=!0,C.renderBufferDirect($,N,H,X,x,he),X.side=gn):C.renderBufferDirect($,N,H,X,x,he),x.onAfterRender(C,N,$,H,X,he)}function al(x){let N=0;for(const $ of x)$.texture!==null&&N++;return N}function Zi(x,N,$){N.isScene!==!0&&(N=It);const H=Se.get(x),X=b.state.lights,he=b.state.shadowsArray,Te=X.state.version,de=j.getParameters(x,X.state,he,N,$,b.state.lightProbeGridArray),Me=j.getProgramCacheKey(de);let De=H.programs;H.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const ke=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;H.envMap=w.get(x.envMap||H.environment,ke),H.envMapRotation=H.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",We),De=new Map,H.programs=De,H.programVariants=new Map);let Qe=De.get(Me);if(Qe!==void 0){if(H.currentProgram===Qe&&H.lightsStateVersion===Te)return ll(x,de),Qe}else de.uniforms=j.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,$,de),x.onBeforeCompile(de,C),Qe=j.acquireProgram(de,Me),De.set(Me,Qe),H.uniforms=de.uniforms;const Pe=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pe.clippingPlanes=Z.uniform),ll(x,de),H.needsLights=ah(x),H.lightsStateVersion=Te,H.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=al(b.state.lightProbeGridArray),H.currentProgram=Qe,H.uniformsList=null,Qe}function ih(x,N,$,H,X){const he=Se.get(x),Te=he.currentProgram.id+","+H+","+X;let de=he.programVariants.get(Te);return de===void 0?(de=Zi(x,N,$),he.programVariants.set(Te,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=H,he.toneMapping=X),de}function ol(x){if(x.uniformsList===null){const N=x.currentProgram.getUniforms();x.uniformsList=or.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function ll(x,N){const $=Se.get(x);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function sh(x,N,$,H,X){N.isScene!==!0&&(N=It),Re.resetTextureUnits();const he=N.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,de=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:je.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=w.get(H.envMap||Te,Me),ke=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!$.morphAttributes.position,Ye=!!$.morphAttributes.normal,bt=!!$.morphAttributes.color;let ht=zn;H.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ht=C.toneMapping);const ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=ut!==void 0?ut.length:0,we=Se.get(H),qt=b.state.lights;if(pt===!0&&(Ht===!0||x!==Y)){const mt=x===Y&&H.id===B;Z.setState(H,x,mt)}let it=!1,oi=!1;H.version===we.__version?we.needsLights&&we.lightsStateVersion!==qt.state.version||X.isBatchedMesh&&we.batching===!1||!X.isBatchedMesh&&we.batching===!0||X.isBatchedMesh&&we.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&we.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&we.instancing===!1||!X.isInstancedMesh&&we.instancing===!0||X.isSkinnedMesh&&we.skinning===!1||!X.isSkinnedMesh&&we.skinning===!0||X.isInstancedMesh&&we.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&we.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&we.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&we.instancingMorph===!1&&X.morphTexture!==null||we.envMap!==De||H.fog===!0&&we.fog!==he||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==Qe||we.morphTargets!==Pe||we.morphNormals!==Ye||we.morphColors!==bt||we.morphTargetsCount!==Dt||we.numLightProbeGrids!==al(b.state.lightProbeGridArray)?it=!0:(we.outputColorSpace!==de||we.toneMapping!==ht)&&(oi=!0):(it=!0,we.__version=H.version);let Nt=we.currentProgram;(it===!0||oi===!0)&&(Nt=oi===!0?ih(H,N,X,de,ht):Zi(H,N,X),k&&H.isNodeMaterial&&k.onUpdateProgram(H,Nt,we));let ys=!1,Xn=!1,li=!1;const et=Nt.getUniforms(),Pt=we.uniforms;if(ee.useProgram(Nt.program)&&(ys=!0,Xn=!0,li=!0),H.id!==B&&(B=H.id,Xn=!0),ys||Y!==x){ee.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",x.projectionMatrix),et.setValue(F,"viewMatrix",x.matrixWorldInverse);const At=et.map.cameraPosition;At!==void 0&&At.setValue(F,Vt.setFromMatrixPosition(x.matrixWorld)),oe.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&et.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),Y!==x&&(Y=x,Xn=!0,li=!0)}if(we.needsLights&&(qt.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",qt.state.sunShadowMap,Re),qt.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",qt.state.directionalShadowMap,Re),qt.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",qt.state.spotShadowMap,Re),qt.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",qt.state.pointShadowMap,Re)),X.isSkinnedMesh){et.setOptional(F,X,"bindMatrix"),et.setOptional(F,X,"bindMatrixInverse");const mt=X.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),et.setValue(F,"boneTexture",mt.boneTexture,Re))}X.isBatchedMesh&&(et.setOptional(F,X,"batchingTexture"),et.setValue(F,"batchingTexture",X._matricesTexture,Re),et.setOptional(F,X,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",X._indirectTexture,Re),et.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",X._colorsTexture,Re));const cn=$.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&P.update(X,$,Nt),(Xn||we.receiveShadow!==X.receiveShadow)&&(we.receiveShadow=X.receiveShadow,et.setValue(F,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Pt.envMapIntensity.value=N.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=y_()),Xn){if(et.setValue(F,"toneMappingExposure",C.toneMappingExposure),we.needsLights&&rh(Pt,li),he&&H.fog===!0&&le.refreshFogUniforms(Pt,he),le.refreshMaterialUniforms(Pt,H,ge,Ie,b.state.transmissionRenderTarget[x.id]),we.needsLights&&we.numLightProbeGrids>0){const mt=E;let At=0;for(const Mn of b.state.lightProbeGridArray)Mn.texture!==null&&(mt.textures[At]=Mn.texture,mt.min[At]=Mn.boundingBox.min,mt.max[At]=Mn.boundingBox.max,mt.resolution[At]=Mn.resolution,mt.intensity[At]=Mn.intensity,At++);for(const Mn in mt)mt[Mn].length=At;Pt.probesSH.value=mt.textures,Pt.probesMin.value=mt.min,Pt.probesMax.value=mt.max,Pt.probesResolution.value=mt.resolution,Pt.probesIntensity.value=mt.intensity}or.upload(F,ol(we),Pt,Re)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(or.upload(F,ol(we),Pt,Re),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&et.setValue(F,"center",X.center),et.setValue(F,"modelViewMatrix",X.modelViewMatrix),et.setValue(F,"normalMatrix",X.normalMatrix),et.setValue(F,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){const mt=H.uniformsGroups;for(let At=0,Mn=mt.length;At<Mn;At++){const ul=mt[At];_e.update(ul,Nt),_e.bind(ul,Nt)}}return Nt}function rh(x,N){x.ambientLightColor.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function ah(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(x,N,$){const H=Se.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Se.get(x.texture).__webglTexture=N,Se.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){const $=Se.get(x);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,$=0){V=x,q=N,z=$;let H=null,X=!1,he=!1;if(x){const de=Se.get(x);if(de.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(x.viewport),ye.copy(x.scissor),Ve=x.scissorTest,ee.viewport(fe),ee.scissor(ye),ee.setScissorTest(Ve),B=-1;return}else if(de.__webglFramebuffer===void 0)Re.setupRenderTarget(x);else if(de.__hasExternalTextures)Re.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const ke=x.depthTexture;if(de.__boundDepthTexture!==ke){if(ke!==null&&Se.has(ke)&&(x.width!==ke.image.width||x.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(x)}}const Me=x.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(he=!0);const De=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[N])?H=De[N][$]:H=De[N],X=!0):x.samples>0&&Re.useMultisampledRTT(x)===!1?H=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[$]:H=De,fe.copy(x.viewport),ye.copy(x.scissor),Ve=x.scissorTest}else fe.copy(Ne).multiplyScalar(ge).round(),ye.copy(tt).multiplyScalar(ge).round(),Ve=ot;if($!==0&&(H=I),ee.bindFramebuffer(F.FRAMEBUFFER,H)&&ee.drawBuffers(x,H),ee.viewport(fe),ee.scissor(ye),ee.setScissorTest(Ve),X){const de=Se.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,$)}else if(he){const de=N;for(let Me=0;Me<x.textures.length;Me++){const De=Se.get(x.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,De.__webglTexture,$,de)}}else if(x!==null&&$!==0){const de=Se.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,$)}B=-1};function cl(x){const N=Se.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=oe.textureFormatReadable(x.format),N.__typeReadable=oe.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,$,H,X,he,Te,de=0){if(!(x&&x.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){const De=ee.getBoundFramebuffer(F.READ_FRAMEBUFFER);ee.bindFramebuffer(F.READ_FRAMEBUFFER,Me);try{const ke=x.textures[de],Qe=ke.format,Pe=ke.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Ye=cl(ke);if(Ye.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-H&&$>=0&&$<=x.height-X&&F.readPixels(N,$,H,X,re.convert(Qe),re.convert(Pe),he)}finally{ee.bindFramebuffer(F.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,N,$,H,X,he,Te,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=x.width-H&&$>=0&&$<=x.height-X){const De=ee.getBoundFramebuffer(F.READ_FRAMEBUFFER);ee.bindFramebuffer(F.READ_FRAMEBUFFER,Me);const ke=x.textures[de],Qe=ke.format,Pe=ke.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Ye=cl(ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,bt),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(N,$,H,X,re.convert(Qe),re.convert(Pe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(F.READ_FRAMEBUFFER,De);const ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Md(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,bt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(bt),F.deleteSync(ht),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,$=0){const H=Math.pow(2,-$),X=Math.floor(x.image.width*H),he=Math.floor(x.image.height*H),Te=N!==null?N.x:0,de=N!==null?N.y:0;Re.setTexture2D(x,0),ee.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Te,de,X,he),ee.unbindTexture()},this.copyTextureToTexture=function(x,N,$=null,H=null,X=0,he=0){let Te,de,Me,De,ke,Qe,Pe,Ye,bt;const ht=x.isCompressedTexture?x.mipmaps[he]:x.image;if($!==null)Te=$.max.x-$.min.x,de=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,ke=$.min.y,Qe=$.isBox3?$.min.z:0;else{const et=Math.pow(2,-X);Te=Math.floor(x.width*et),de=Math.floor(x.height*et),x.isDataArrayTexture?Me=ht.depth:x.isData3DTexture?Me=Math.floor(ht.depth*et):Me=1,De=0,ke=0,Qe=0}H!==null?(Pe=H.x,Ye=H.y,bt=H.z):(Pe=0,Ye=0,bt=0);const ut=re.convert(N.format),Dt=re.convert(N.type);let we;N.isData3DTexture?(Re.setTexture3D(N,0),we=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Re.setTexture2DArray(N,0),we=F.TEXTURE_2D_ARRAY):(Re.setTexture2D(N,0),we=F.TEXTURE_2D),ee.activeTexture(F.TEXTURE0),ee.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ee.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ee.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const qt=ee.getParameter(F.UNPACK_ROW_LENGTH),it=ee.getParameter(F.UNPACK_IMAGE_HEIGHT),oi=ee.getParameter(F.UNPACK_SKIP_PIXELS),Nt=ee.getParameter(F.UNPACK_SKIP_ROWS),ys=ee.getParameter(F.UNPACK_SKIP_IMAGES);ee.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),ee.pixelStorei(F.UNPACK_SKIP_PIXELS,De),ee.pixelStorei(F.UNPACK_SKIP_ROWS,ke),ee.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);const Xn=x.isDataArrayTexture||x.isData3DTexture,li=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){const et=Se.get(x),Pt=Se.get(N),cn=Se.get(et.__renderTarget),mt=Se.get(Pt.__renderTarget);ee.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let At=0;At<Me;At++)Xn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,X,Qe+At),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,he,bt+At)),F.blitFramebuffer(De,ke,De+Te,ke+de,Pe,Ye,Pe+Te,Ye+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||x.isRenderTargetTexture||Se.has(x)){const et=Se.get(x),Pt=Se.get(N);ee.bindFramebuffer(F.READ_FRAMEBUFFER,W),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let cn=0;cn<Me;cn++)Xn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,X,Qe+cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,X),li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,he,bt+cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,he),X!==0?F.blitFramebuffer(De,ke,De+Te,ke+de,Pe,Ye,Pe+Te,Ye+de,F.COLOR_BUFFER_BIT,F.NEAREST):li?F.copyTexSubImage3D(we,he,Pe,Ye,bt+cn,De,ke,Te,de):F.copyTexSubImage2D(we,he,Pe,Ye,De,ke,Te,de);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else li?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(we,he,Pe,Ye,bt,Te,de,Me,ut,Dt,ht.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(we,he,Pe,Ye,bt,ht.width,ht.height,Me,ut,ht.data):F.texSubImage3D(we,he,Pe,Ye,bt,Te,de,Me,ut,Dt,ht):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Pe,Ye,Te,de,ut,Dt,ht.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Pe,Ye,ht.width,ht.height,ut,ht.data):F.texSubImage2D(F.TEXTURE_2D,he,Pe,Ye,Te,de,ut,Dt,ht);ee.pixelStorei(F.UNPACK_ROW_LENGTH,qt),ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),ee.pixelStorei(F.UNPACK_SKIP_PIXELS,oi),ee.pixelStorei(F.UNPACK_SKIP_ROWS,Nt),ee.pixelStorei(F.UNPACK_SKIP_IMAGES,ys),he===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(we),ee.unbindTexture()},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&Re.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Re.setTextureCube(x,0):x.isData3DTexture?Re.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Re.setTexture2DArray(x,0):Re.setTexture2D(x,0),ee.unbindTexture()},this.resetState=function(){q=0,z=0,V=null,ee.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const ss={ticket:{pos:new D(.18,2.28,1.18),look:new D(0,.98,.18)},booth:{pos:new D(-.15,1.78,3.55),look:new D(-.18,1.18,-1.15)},safe:{pos:new D(-1.15,1.62,1.85),look:new D(-1.55,1.36,.15)},shelf:{pos:new D(1.72,1.58,2.15),look:new D(1.72,1.78,-.32)}};function E_(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");let n=17;const s=()=>(n=(n*16807+i.length*13)%2147483647,n%1e3/1e3),r={laminate:"#8a6840",metal:"#6d7578",rust:"#5c6568",wood:"#4a301e",glass:"#9bb8b0",asphalt:"#1a1e22",wall:"#3a3a32",ceiling:"#6a6758",pump:"#8a342c",tray:"#9aa3a8"};if(t.fillStyle=r[i],t.fillRect(0,0,128,128),i==="wood"){for(let o=0;o<128;o+=3)t.fillStyle=o%6===0?"rgba(20,10,6,0.35)":"rgba(90,55,28,0.28)",t.fillRect(0,o,128,1+o%2);t.strokeStyle="rgba(18,8,4,0.55)";for(let o=0;o<8;o++)t.beginPath(),t.moveTo(s()*128,s()*128),t.lineTo(s()*128,s()*128),t.stroke();t.fillStyle="rgba(210,190,140,0.28)",t.fillRect(18,40,22,8),t.fillRect(78,86,16,6)}if(i==="ceiling"){t.strokeStyle="rgba(30,28,22,0.7)",t.lineWidth=2;for(let o=0;o<=128;o+=32)t.beginPath(),t.moveTo(o,0),t.lineTo(o,128),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(128,o),t.stroke();for(let o=0;o<7;o++)t.fillStyle="rgba(90, 70, 28, 0.35)",t.beginPath(),t.ellipse(s()*128,s()*128,10+s()*16,6+s()*10,s(),0,Math.PI*2),t.fill()}if(i==="laminate"){t.fillStyle="rgba(40, 24, 10, 0.28)",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.fillRect(120,0,8,128);for(let o=0;o<7;o++){const l=14+s()*100,c=14+s()*100;t.strokeStyle="rgba(32, 16, 6, 0.9)",t.lineWidth=3,t.beginPath(),t.arc(l,c,8+s()*10,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(70, 38, 12, 0.55)",t.beginPath(),t.arc(l,c,5+s()*6,0,Math.PI*2),t.stroke()}for(let o=0;o<6;o++)t.fillStyle="rgba(18, 10, 6, 0.75)",t.beginPath(),t.arc(s()*128,s()*128,1.5+s()*2,0,Math.PI*2),t.fill()}if(i==="rust"||i==="metal"||i==="tray"||i==="pump"){for(let o=0;o<10;o++)t.fillStyle="rgba(150, 62, 24, 0.72)",t.fillRect(s()*120,s()*20,3,18+s()*40),t.fillRect(s()*120,90+s()*20,4,20);t.fillStyle="rgba(20, 16, 12, 0.35)",t.fillRect(0,0,128,6),t.fillRect(0,122,128,6)}if(i==="glass"){t.clearRect(0,0,128,128);const o=t.createRadialGradient(64,64,20,64,64,90);o.addColorStop(0,"rgba(180, 200, 190, 0.02)"),o.addColorStop(.7,"rgba(40, 36, 24, 0.18)"),o.addColorStop(1,"rgba(22, 24, 12, 0.85)"),t.fillStyle=o,t.fillRect(0,0,128,128),t.fillStyle="rgba(50, 58, 30, 0.35)",t.fillRect(0,0,18,128),t.fillRect(110,0,18,128),t.fillRect(0,0,128,14),t.fillRect(0,114,128,14)}if(i==="asphalt")for(let o=0;o<12;o++)t.fillStyle="rgba(8, 6, 4, 0.55)",t.beginPath(),t.ellipse(s()*128,s()*128,6+s()*14,3+s()*8,s()*2,0,Math.PI*2),t.fill();if(i==="wall"){for(let o=0;o<18;o++)t.fillStyle=s()>.5?"rgba(20,16,12,0.28)":"rgba(80,70,50,0.18)",t.fillRect(s()*128,s()*128,4+s()*16,2+s()*8);t.fillStyle="rgba(70, 58, 30, 0.3)",t.fillRect(10,0,16,50)}for(let o=0;o<40;o++)t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(Math.floor(s()*128),Math.floor(s()*128),1,1);if(i!=="glass"){t.strokeStyle="rgba(230,220,190,0.18)";for(let o=0;o<14;o++){t.beginPath();const l=s()*128,c=s()*128;t.moveTo(l,c),t.lineTo(l+8+s()*18,c+(s()-.5)*6),t.stroke()}}const a=new zo(e);return a.colorSpace=kt,a.magFilter=dt,a.minFilter=dt,a.generateMipmaps=!1,a.wrapS=fs,a.wrapT=fs,a.needsUpdate=!0,a}function Js(i){const e=new zo(i);return e.colorSpace=kt,e.minFilter=Bt,e.magFilter=Bt,e.generateMipmaps=!1,e}function T_(){const i=document.createElement("canvas");return i.width=256,i.height=96,i}function w_(){const i=new Gt,e=new Float32Array([-.05,0,-.02,.05,0,-.02,.04,.018,.02,-.05,0,-.02,.04,.018,.02,-.045,.022,.025,-.045,.022,.025,.04,.018,.02,0,.04,.045]);return i.setAttribute("position",new Hn(e,3)),i.computeVertexNormals(),i}class A_{constructor(e,t){te(this,"renderer");te(this,"canvas");te(this,"scene",new kl);te(this,"camera");te(this,"hooks");te(this,"station","ticket");te(this,"cinematic",!1);te(this,"pendantForced",!1);te(this,"inputLocked",!1);te(this,"punch",0);te(this,"camPos",ss.ticket.pos.clone());te(this,"camLook",ss.ticket.look.clone());te(this,"targetPos",ss.ticket.pos.clone());te(this,"targetLook",ss.ticket.look.clone());te(this,"ticketMesh");te(this,"ticketTex");te(this,"coin");te(this,"coinVisible",!1);te(this,"coinHold",0);te(this,"fluoro");te(this,"fluoroTube");te(this,"uvLight");te(this,"uvBulbMesh");te(this,"neonSign");te(this,"neonLight");te(this,"laser");te(this,"laserT",-1);te(this,"rain");te(this,"rainPos");te(this,"headL");te(this,"headR");te(this,"headMesh");te(this,"intercomLamp");te(this,"intercomGroup");te(this,"speakPulse",0);te(this,"intercomSpeaking",!1);te(this,"safeLedCanvas",T_());te(this,"safeLedTex");te(this,"priceStickers",[]);te(this,"shelfProps",new Map);te(this,"shavings",[]);te(this,"shavingGeo",w_());te(this,"raycaster",new Ef);te(this,"pointer",new Ae);te(this,"draggingTicket",!1);te(this,"activePointer",null);te(this,"downX",0);te(this,"downY",0);te(this,"moved",!1);te(this,"clock",new Tf);te(this,"rt");te(this,"postScene",new kl);te(this,"postCam",new Cu(-1,1,1,-1,0,1));te(this,"postMat");te(this,"lowScale",.82);te(this,"grime",{});this.hooks=t,this.renderer=new b_({antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gh,this.renderer.outputColorSpace=kt,this.canvas=this.renderer.domElement,this.canvas.id="booth-gl",this.canvas.style.touchAction="none",this.canvas.style.display="block",this.canvas.style.width="100%",this.canvas.style.height="100%",e.appendChild(this.canvas),this.camera=new en(48,1,.05,40),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.ticketTex=Js(t.ticketCanvas),this.safeLedTex=Js(this.safeLedCanvas),this.rt=new Sn(320,480,{minFilter:dt,magFilter:dt,depthBuffer:!0}),this.postMat=new ri({uniforms:{tDiffuse:{value:this.rt.texture},uRes:{value:new Ae(320,480)},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform vec2 uRes;
        uniform float uTime;
        float bayer(vec2 p){
          int x = int(mod(p.x, 4.0));
          int y = int(mod(p.y, 4.0));
          int i = x + y * 4;
          float m[16];
          m[0]=0.0; m[1]=8.0; m[2]=2.0; m[3]=10.0;
          m[4]=12.0; m[5]=4.0; m[6]=14.0; m[7]=6.0;
          m[8]=3.0; m[9]=11.0; m[10]=1.0; m[11]=9.0;
          m[12]=15.0; m[13]=7.0; m[14]=13.0; m[15]=5.0;
          float v = 0.0;
          for (int k = 0; k < 16; k++) { if (k == i) v = m[k]; }
          return v / 16.0;
        }
        void main(){
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          float d = bayer(vUv * uRes) - 0.5;
          col += d * 0.055;
          float scan = sin(vUv.y * uRes.y * 3.14159) * 0.045;
          col -= scan;
          vec2 vc = vUv * 2.0 - 1.0;
          float vig = smoothstep(1.35, 0.35, dot(vc, vc));
          col *= mix(0.48, 1.0, vig);
          float grain = fract(sin(dot(vUv * uRes + vec2(uTime * 37.0, uTime * 19.0), vec2(12.9898, 78.233))) * 43758.5453);
          col += (grain - 0.5) * 0.07;
          gl_FragColor = vec4(col, 1.0);
        }
      `,depthTest:!1,depthWrite:!1});const n=new ae(new Kt(2,2),this.postMat);this.postScene.add(n),this.buildWorld(),this.bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}punchCamera(){this.punch=1}getStation(){return this.station}setInputLocked(e){this.inputLocked=e}setTitleCamera(e){this.cinematic=e,e?this.applyTitleCamera():this.setStation(this.station)}setPendantForced(e){if(this.pendantForced=e,e){this.uvBulbMesh.visible=!0;const t=this.scene.getObjectByName("uvcord");t&&(t.visible=!0);const n=this.scene.getObjectByName("uvpendant");n&&(n.visible=!0)}}applyTitleCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(.05,2.12,4.45),this.targetLook.set(-.05,1.22,-1.05)):(this.targetPos.set(-.42,1.82,3.85),this.targetLook.set(-.02,1.16,-1.25))}setStation(e){this.cinematic=!1,this.station=e;const t=this.canvas.clientHeight>this.canvas.clientWidth*1.15,n=ss[e];this.targetPos.copy(n.pos),this.targetLook.copy(n.look),t&&e==="ticket"&&(this.targetPos.set(0,2.92,1.28),this.targetLook.set(0,.98,.24)),t&&e==="booth"&&(this.targetPos.set(0,2.05,4.2),this.targetLook.set(0,1.25,-1)),t&&e==="safe"&&(this.targetPos.set(-1.2,1.85,2.45),this.targetLook.set(-1.55,1.38,.1)),t&&e==="shelf"&&(this.targetPos.set(1.72,1.62,2.35),this.targetLook.set(1.72,1.42,-.32))}pulseIntercom(){this.speakPulse=1}setIntercomSpeaking(e){this.intercomSpeaking=e,e&&(this.speakPulse=1)}sweepLaser(){this.laserT=0}burstShavings(e){const t=this.coin.position;for(let n=0;n<e;n++)this.spawnShaving(t.x,t.y+.02,t.z)}grimeMap(e){return this.grime[e]||(this.grime[e]=E_(e)),this.grime[e]}mat(e,t){return new Ft({color:e,map:t==null?void 0:t.map,roughness:(t==null?void 0:t.rough)??.82,metalness:(t==null?void 0:t.metal)??.08,emissive:(t==null?void 0:t.emissive)??0,emissiveIntensity:(t==null?void 0:t.emissiveIntensity)??1})}box(e,t,n,s,r,a,o,l=!0){const c=new ae(new Xe(e,t,n),s);return c.position.set(r,a,o),c.castShadow=l,c.receiveShadow=l,c}buildWorld(){this.scene.background=new Ze(461068),this.scene.fog=new Fo(461068,6,16);const e=new Sf(9347224,2759702,.72);this.scene.add(e),this.fluoro=new pn(13172696,26,11,1.35),this.fluoro.position.set(0,2.55,.2),this.fluoro.castShadow=!0,this.fluoro.shadow.mapSize.set(512,512),this.scene.add(this.fluoro);const t=new pn(16731558,6,7,1.8);t.position.set(-1.4,2.4,-.4),this.scene.add(t),this.uvLight=new pn(10771711,0,3.2,1.4),this.uvLight.position.set(.15,1.7,.35),this.scene.add(this.uvLight),this.uvBulbMesh=new ae(new mn(.07,8,6),new Ft({color:14203135,emissive:10114559,emissiveIntensity:2.2})),this.uvBulbMesh.position.set(.42,1.55,-.15),this.uvBulbMesh.visible=!1,this.scene.add(this.uvBulbMesh);const n=new ti;n.name="uvpendant";const s=new ae(new Ho(.13,.09,8,1,!0),this.mat(1711134,{metal:.75,rough:.35}));s.position.set(.42,1.64,-.15),n.add(s);const r=new ae(new Lt(.028,.034,.045,8),this.mat(2764338,{metal:.8,rough:.3}));r.position.set(.42,1.69,-.15),n.add(r),n.visible=!1,this.scene.add(n);const a=this.box(.012,.62,.012,this.mat(2236962),.42,2.08,-.15,!1);a.name="uvcord",this.uvCordMesh=a,a.visible=!1,this.scene.add(a),this.neonLight=new pn(16727434,0,4,1.6),this.neonLight.position.set(1.15,2.2,-1.1),this.scene.add(this.neonLight);const o=new pn(16761994,7,2.6,1.3);o.position.set(2.15,1.9,.15),this.scene.add(o);const l=new pn(10117887,3.2,2.2,1.4);l.position.set(1.25,1.7,.05),this.scene.add(l);const c=new pn(16765600,8,3.2,1.5);c.position.set(1.7,2.15,.35),this.scene.add(c);const u=new pn(16746598,5,2.8,1.5);u.position.set(-1.55,2.05,.7),this.scene.add(u);const f=this.mat(6971988,{rough:.95,map:this.grimeMap("wall")}),h=this.box(8,.08,8,this.mat(1315344,{rough:.9}),0,-.04,.4);this.scene.add(h),this.scene.add(this.box(.12,3.2,6,f,-3.1,1.6,0,!1)),this.scene.add(this.box(.12,3.2,6,f,3.1,1.6,0,!1)),this.scene.add(this.box(8,.1,6,this.mat(9077868,{rough:.9,map:this.grimeMap("ceiling")}),0,3.05,0,!1));const p=this.mat(2763822,{metal:.7,rough:.45});this.scene.add(this.box(.05,.05,4.6,p,-1.8,2.92,.1,!1)),this.scene.add(this.box(.05,.05,4.6,p,1.9,2.92,-.2,!1)),this.scene.add(this.box(3.8,.035,.035,p,.1,2.9,1.3,!1));const _=this.box(.018,.55,.018,this.mat(1709072),-1.8,2.62,.8,!1);_.rotation.z=.18,this.scene.add(_);const M=this.box(7.2,.02,2.4,this.mat(790034),0,.02,-3.3,!1);this.scene.add(M);const d=this.box(.06,2.2,.06,this.mat(2764852,{metal:.6}),-2.2,1.1,-3.4,!1);this.scene.add(d);const m=new ae(new mn(.12,8,6),new Ft({color:16767392,emissive:16763e3,emissiveIntensity:2.2}));m.position.set(-2.2,2.25,-3.4),this.scene.add(m);const S=new pn(16763e3,4,6,2);S.position.copy(m.position),this.scene.add(S);const T=this.box(6.4,.015,.06,this.mat(13153386,{emissive:6969890,emissiveIntensity:.6}),0,.04,-3.5,!1);this.scene.add(T);for(const oe of[-1.3,-.7]){const ee=this.box(.28,.7,.22,this.mat(3809824,{rough:.7}),oe,.4,-3.15,!1);this.scene.add(ee);const Ue=this.box(.3,.08,.24,this.mat(9056304,{emissive:4198416,emissiveIntensity:.4}),oe,.78,-3.15,!1);this.scene.add(Ue)}const E=new ae(new mn(.08,6,5),new On({color:16769192}));E.position.set(1.8,1.35,-3.6),this.scene.add(E);const A=new ae(new Kt(16,6),new On({color:461586}));A.position.set(0,2.2,-6.4),this.scene.add(A);const b=new ae(new Kt(14,8),new Ft({color:2763816,roughness:.55,metalness:.35,map:this.grimeMap("asphalt")}));b.rotation.x=-Math.PI/2,b.position.set(0,.01,-4.4),b.receiveShadow=!0,this.scene.add(b);for(const[oe,ee,Ue,Se]of[[-1.6,-3.2,.08,16757082],[-.9,-3.6,.05,16765066],[.6,-3.4,.07,10147839],[1.5,-3.8,.06,16747082],[-2.3,-4.1,.05,16763e3]]){const Re=new ae(new Kt(Ue,1.8),new On({color:Se,transparent:!0,opacity:.38}));Re.rotation.x=-Math.PI/2,Re.position.set(oe,.03,ee),this.scene.add(Re)}const g=this.box(3.6,.1,1.1,this.mat(2761760,{rough:.6}),.2,2.35,-3.6,!1);this.scene.add(g);const y=new ae(new Xe(3.4,.05,.9),new Ft({color:16773572,emissive:16765562,emissiveIntensity:2.6}));y.position.set(.2,2.26,-3.6),this.scene.add(y);const L=new pn(16767392,10,7,1.4);L.position.set(.2,2.05,-3.3),this.scene.add(L),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),-1.3,1.05,-4.3,!1)),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),1.6,1.05,-4.3,!1));const C=this.box(1.9,.1,.8,this.mat(4866100,{rough:.55,emissive:3811860,emissiveIntensity:.35}),-.85,.55,-2.85,!1);this.scene.add(C);for(const oe of[-1.72,.02])this.scene.add(this.box(.07,.42,.07,this.mat(14729280,{rough:.5}),oe,.78,-2.55,!1)),this.scene.add(this.box(.075,.06,.075,this.mat(1315860),oe,.9,-2.55,!1));const U=document.createElement("canvas");U.width=128,U.height=64,U.getContext("2d");const k=(oe,ee)=>{const Ue=document.createElement("canvas");Ue.width=128,Ue.height=64;const Se=Ue.getContext("2d");Se.fillStyle="#04140c",Se.fillRect(0,0,128,64),Se.fillStyle=ee,Se.font="900 36px Courier New, monospace",Se.textAlign="center",Se.textBaseline="middle",Se.fillText(oe,64,34);const Re=new zo(Ue);return Re.colorSpace=kt,Re};for(const[oe,ee,Ue]of[[-1.35,"3.49","#7dff9a"],[-.5,"3.89","#ffc45a"]]){const Se=this.box(.36,.92,.28,this.mat(9058864,{rough:.7,emissive:3805196,emissiveIntensity:.18,map:this.grimeMap("pump")}),oe,1.08,-2.85,!1);this.scene.add(Se),this.scene.add(this.box(.38,.16,.3,this.mat(15130834,{rough:.45}),oe,1.42,-2.85,!1)),this.scene.add(this.box(.4,.05,.32,this.mat(12107972,{metal:.75,rough:.28}),oe,1.54,-2.85,!1));const Re=this.box(.42,.1,.32,this.mat(15914122,{emissive:16761946,emissiveIntensity:1.6}),oe,1.64,-2.85,!1);this.scene.add(Re);const w=new ae(new Kt(.24,.12),new Ft({map:k(ee,Ue),emissive:16777215,emissiveIntensity:.85,emissiveMap:k(ee,Ue)}));w.position.set(oe,1.28,-2.7),this.scene.add(w);const v=new ho([new D(oe+.2,1.38,-2.78),new D(oe+.32,1.22,-2.72),new D(oe+.3,.95,-2.7),new D(oe+.22,.82,-2.72)]),G=new ae(new Mr(v,12,.018,5,!1),this.mat(1184274,{rough:.7}));this.scene.add(G);const ne=this.box(.05,.12,.04,this.mat(12963540,{metal:.85,rough:.25}),oe+.22,.78,-2.7,!1);ne.rotation.z=.4,this.scene.add(ne),this.scene.add(this.box(.06,.08,.05,this.mat(2763306,{metal:.4}),oe+.2,.86,-2.72,!1))}this.scene.add(this.box(.08,1.7,.08,this.mat(9080980,{metal:.7,rough:.35}),-1.55,1.45,-3.15,!1)),this.scene.add(this.box(.08,1.7,.08,this.mat(9080980,{metal:.7,rough:.35}),-.15,1.45,-3.15,!1));for(const[oe,ee,Ue,Se]of[[-1.2,-2.45,.7,.38],[-.35,-2.35,.55,.3],[.4,-2.7,.8,.34]]){const Re=new ae(new Go(1,12),new Ft({color:1713200,roughness:.08,metalness:.85,emissive:3811858,emissiveIntensity:.35}));Re.rotation.x=-Math.PI/2,Re.scale.set(Ue,Se,1),Re.position.set(oe,.025,ee),this.scene.add(Re)}const I=new pn(16757850,6,4.5,1.5);I.position.set(-.85,1.7,-2.6),this.scene.add(I);const W=new ae(new Kt(5.4,2.35),new Ft({color:9418928,transparent:!0,opacity:.16,roughness:.15,metalness:.05,side:gn}));W.position.set(0,1.55,-1.55),W.name="glass",this.scene.add(W);const O=new ae(new Kt(5.4,2.35),new On({map:this.grimeMap("glass"),transparent:!0,depthWrite:!1,opacity:1}));O.position.set(0,1.55,-1.53),this.scene.add(O);const q=this.mat(2896696,{metal:.55,rough:.45});this.scene.add(this.box(5.6,.08,.08,q,0,2.72,-1.55,!1)),this.scene.add(this.box(5.6,.08,.08,q,0,.4,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,q,-2.75,1.55,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,q,2.75,1.55,-1.55,!1));const z=90;this.rainPos=new Float32Array(z*6);for(let oe=0;oe<z;oe++){const ee=(Math.random()-.5)*5.1,Ue=Math.random()*2.2+.45,Se=-1.52;this.rainPos[oe*6]=ee,this.rainPos[oe*6+1]=Ue,this.rainPos[oe*6+2]=Se,this.rainPos[oe*6+3]=ee+.015,this.rainPos[oe*6+4]=Ue-.16-Math.random()*.12,this.rainPos[oe*6+5]=Se}const V=new Gt;V.setAttribute("position",new Hn(this.rainPos,3)),this.rain=new Jd(V,new Su({color:9077872,transparent:!0,opacity:.55})),this.scene.add(this.rain),this.headL=new rc(16773576,0,12,.38,.45,1.2),this.headR=new rc(16773576,0,12,.38,.45,1.2),this.headL.position.set(-4,.7,-3.2),this.headR.position.set(-4,.7,-2.9),this.headL.target.position.set(0,1.1,-1.4),this.headR.target.position.set(.2,1,-1.4),this.scene.add(this.headL,this.headR,this.headL.target,this.headR.target),this.headMesh=new ae(new Xe(.7,.28,1.3),new Ft({color:1711136,emissive:3352600,emissiveIntensity:.2})),this.headMesh.position.set(-5,.45,-3.1),this.scene.add(this.headMesh);const B=this.mat(6968376,{rough:.78,metal:.04,map:this.grimeMap("laminate")}),Y=this.box(4.6,.9,2.15,B,0,.45,.15);Y.name="counter",this.scene.add(Y);const fe=this.box(4.7,.05,2.25,this.mat(8020544,{rough:.62,map:this.grimeMap("laminate")}),0,.92,.15);this.scene.add(fe);for(let oe=0;oe<14;oe++){const ee=this.box(.35+oe%4*.12,.004,.012,this.mat(2761756),-1.6+oe*.27%3.2,.948,-.5+oe%5*.28,!1);ee.rotation.y=0,this.scene.add(ee)}const ye=this.mat(11055284,{metal:.7,rough:.48,map:this.grimeMap("tray")}),Ve=this.box(1.55,.04,1.72,ye,0,.965,.22);Ve.name="tray",this.scene.add(Ve),this.scene.add(this.box(1.62,.06,.05,ye,0,.99,-.64)),this.scene.add(this.box(1.62,.06,.05,ye,0,.99,1.08)),this.scene.add(this.box(.05,.06,1.72,ye,-.8,.99,.22)),this.scene.add(this.box(.05,.06,1.72,ye,.8,.99,.22));const Q=new Kt(1.28,1.48),me=new Ft({map:this.ticketTex,roughness:.55,metalness:.18});this.ticketMesh=new ae(Q,me),this.ticketMesh.rotation.x=-Math.PI/2,this.ticketMesh.position.set(0,.995,.22),this.ticketMesh.name="ticket",this.scene.add(this.ticketMesh),this.coin=new ti;const be=new ae(new Lt(.115,.115,.028,18),new Ft({color:14135642,metalness:.85,roughness:.28,emissive:3811848,emissiveIntensity:.25})),Ie=new ae(new pi(.108,.012,6,18),new Ft({color:15783050,metalness:.9,roughness:.22}));Ie.rotation.x=Math.PI/2,this.coin.add(be,Ie),this.coin.visible=!1,this.coin.position.set(.2,1.03,.3),this.scene.add(this.coin),this.fluoroTube=new ae(new Lt(.035,.035,1.8,8),new Ft({color:15131296,emissive:13030506,emissiveIntensity:2.2})),this.fluoroTube.rotation.z=Math.PI/2,this.fluoroTube.position.set(0,2.78,.15),this.scene.add(this.fluoroTube),this.scene.add(this.box(1.95,.04,.12,this.mat(2764850,{metal:.4}),0,2.86,.15,!1)),this.intercomGroup=new ti;const ge=this.mat(11569736,{metal:.7,rough:.5,emissive:3811856,emissiveIntensity:.3,map:this.grimeMap("rust")}),Be=this.box(.34,.26,.16,ge,0,.02,0,!1);this.intercomGroup.add(Be);for(let oe=0;oe<5;oe++)this.intercomGroup.add(this.box(.22,.014,.02,this.mat(2760980,{metal:.45}),-.02,-.06+oe*.032,.085,!1));this.intercomLamp=new ae(new mn(.032,8,6),new Ft({color:16761178,emissive:16757050,emissiveIntensity:1.4})),this.intercomLamp.position.set(.1,.08,.09),this.intercomGroup.add(this.intercomLamp);const St=this.box(.07,.028,.03,this.mat(16757050,{emissive:16751138,emissiveIntensity:1.8}),.1,-.07,.09,!1);this.intercomGroup.add(St);const Ne=new ae(new Lt(.012,.012,.16,6),this.mat(2764338,{metal:.7,rough:.35}));Ne.position.set(-.12,.16,.02),Ne.rotation.z=.45,this.intercomGroup.add(Ne);const tt=new ae(new mn(.028,7,5),this.mat(1842720,{metal:.4,rough:.5}));tt.position.set(-.18,.24,.02),this.intercomGroup.add(tt);const ot=[];for(let oe=0;oe<=28;oe++){const ee=oe/28*Math.PI*6;ot.push(new D(.16+Math.cos(ee)*.035,-.12-oe*.006,.04+Math.sin(ee)*.035))}const $e=new ae(new Mr(new ho(ot),40,.008,5,!1),this.mat(1316376,{rough:.6}));this.intercomGroup.add($e),this.intercomGroup.position.set(-1.22,1.12,.62),this.intercomGroup.rotation.y=.55,this.intercomGroup.scale.setScalar(1.15),this.intercomGroup.name="intercom",this.intercomGroup.traverse(oe=>{oe.name="intercom"}),this.scene.add(this.intercomGroup);const wt=this.mat(6976118,{metal:.62,rough:.55,map:this.grimeMap("rust")}),pt=this.box(.85,.78,.7,wt,-1.55,1.37,.05);pt.name="safe",this.scene.add(pt);const Ht=this.box(.72,.64,.04,this.mat(7634048,{metal:.6,rough:.52,map:this.grimeMap("rust")}),-1.55,1.37,.41);Ht.name="safe",this.scene.add(Ht);const lt=this.box(.34,.035,.05,this.mat(658446),-1.55,1.57,.44,!1);lt.name="safe",this.scene.add(lt);const Vt=new ae(new Kt(.7,.27),new On({map:this.safeLedTex}));Vt.position.set(-1.55,1.3,.438),Vt.name="safe",this.scene.add(Vt);for(const[oe,ee]of[[-1.86,1.63],[-1.24,1.63],[-1.86,1.11],[-1.24,1.11]]){const Ue=new ae(new Lt(.025,.025,.03,6),this.mat(9080982,{metal:.8}));Ue.rotation.x=Math.PI/2,Ue.position.set(oe,ee,.44),Ue.name="safe",this.scene.add(Ue)}const Mt=this.mat(6964784,{rough:.88,map:this.grimeMap("wood")}),It=this.box(1.15,1.15,.08,Mt,1.72,1.55,-.55);It.name="shelf",this.scene.add(It);const Wt=this.box(.05,1.2,.46,Mt,1.14,1.55,-.32);Wt.name="shelf",this.scene.add(Wt);const Xt=this.box(.05,1.2,.46,Mt,2.3,1.55,-.32);Xt.name="shelf",this.scene.add(Xt);for(let oe=0;oe<3;oe++){const ee=this.box(1.15,.04,.42,Mt,1.72,1.05+oe*.38,-.32);ee.name="shelf",this.scene.add(ee)}Ic.forEach((oe,ee)=>{const Ue=this.makeRelicProp(oe),Se=ee%4,Re=Math.floor(ee/4);Ue.position.set(1.33+Se*.26,1.09+Re*.38,-.26),Ue.visible=!1,Ue.name="shelf",Ue.traverse(w=>{w.name="shelf",w.userData.relicId=oe}),this.shelfProps.set(oe,Ue),this.scene.add(Ue)}),this.priceStickers=[];for(let oe=0;oe<3;oe++){const ee=document.createElement("canvas");ee.width=128,ee.height=64;const Ue=Js(ee),Se=new ae(new Kt(.16,.07),new On({map:Ue,transparent:!0}));Se.visible=!1,Se.name="shelf",this.scene.add(Se),this.priceStickers.push({mesh:Se,canvas:ee,tex:Ue})}const F=document.createElement("canvas");F.width=256,F.height=128;const yt=F.getContext("2d");yt.fillStyle="#12080e",yt.fillRect(0,0,256,128),yt.font="900 78px Impact, sans-serif",yt.textAlign="center",yt.textBaseline="middle",yt.fillStyle="#ff4f9a",yt.shadowColor="#ff4f9a",yt.shadowBlur=18,yt.fillText("7s",128,68);const ct=Js(F);this.neonSign=new ae(new Kt(.62,.31),new Ft({map:ct,emissive:16723834,emissiveIntensity:.15,emissiveMap:ct,roughness:.4})),this.neonSign.position.set(1.72,2.02,-.48),this.neonSign.visible=!1,this.scene.add(this.neonSign),this.laser=new ae(new Xe(1.35,.012,.02),new On({color:16720452,transparent:!0,opacity:.9})),this.laser.visible=!1,this.laser.position.set(0,1.02,.22),this.scene.add(this.laser),this.paintSafeLed(this.hooks.getState())}makeRelicProp(e){const t=new ti,n=(r,a)=>new Ft({color:r,metalness:(a==null?void 0:a.metal)??.15,roughness:(a==null?void 0:a.rough)??.6,emissive:(a==null?void 0:a.emissive)??0,emissiveIntensity:(a==null?void 0:a.ei)??1,transparent:(a==null?void 0:a.opacity)!==void 0,opacity:(a==null?void 0:a.opacity)??1}),s=(r,a=0,o=0,l=0)=>(r.position.set(a,o+.03,l),t.add(r),r);if(e==="rigged_scanner"){t.scale.setScalar(1.18);const r=s(new ae(new Xe(.045,.11,.04),n(1711134,{rough:.7})),-.01,.05,.01);r.rotation.x=.35,s(new ae(new Xe(.018,.03,.02),n(12859954)),.012,.07,.03),s(new ae(new Xe(.07,.045,.11),n(1316376,{metal:.35,rough:.45})),0,.115,-.01);const a=s(new ae(new Xe(.078,.05,.04),n(789775,{metal:.3})),0,.12,-.07);a.rotation.x=-.2,s(new ae(new Xe(.07,.016,.018),n(16720452,{emissive:16715816,ei:4.2})),0,.118,.062)}else if(e==="blacklight_bulb")s(new ae(new Lt(.008,.008,.08,5),n(1710618)),0,.16,0),s(new ae(new Lt(.028,.032,.045,8),n(12103840,{metal:.85,rough:.28})),0,.105,0),s(new ae(new Lt(.03,.03,.012,8),n(9077880,{metal:.8,rough:.3})),0,.078,0),s(new ae(new mn(.048,8,6),n(4857984,{emissive:8011263,ei:1.6,rough:.35})),0,.03,0).scale.set(1,1.25,1),s(new ae(new mn(.012,6,4),n(14731519,{emissive:13213951,ei:3})),0,.03,0);else if(e==="magnetic_quarter"){const r=s(new ae(new pi(.045,.014,6,10,Math.PI),n(9313832,{metal:.35,rough:.45})),0,.03,0);r.rotation.z=Math.PI,s(new ae(new Xe(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),-.045,.02,0),s(new ae(new Xe(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),.045,.02,0);const a=s(new ae(new Lt(.042,.042,.01,14),n(14015972,{metal:.9,rough:.22})),0,.07,.01);a.rotation.x=Math.PI/2-.45;const o=s(new ae(new pi(.04,.005,5,14),n(15922936,{metal:.95,rough:.18})),0,.07,.012);o.rotation.x=-.45}else if(e==="neon_7s"){s(new ae(new Xe(.15,.1,.025),n(1709080,{metal:.45,rough:.4})),0,.07,0),s(new ae(new Xe(.13,.08,.01),n(2756632,{emissive:3803156,ei:.4})),0,.07,.016);const r=n(16732042,{emissive:16723834,ei:2.6,rough:.3});s(new ae(new Xe(.055,.01,.012),r),-.012,.1,.026);const a=s(new ae(new Xe(.01,.055,.012),r),.012,.072,.026);a.rotation.z=-.35,s(new ae(new Xe(.028,.008,.01),r),.038,.055,.026),s(new ae(new Xe(.04,.03,.03),n(2763310,{metal:.5})),0,.012,.01)}else if(e==="copper_penny")for(let r=0;r<4;r++){const a=s(new ae(new Lt(.04,.042,.012,12),n(r%2?11889210:9260584,{metal:.75,rough:.38})),0,.012+r*.014,0);a.rotation.y=r*.3;const o=s(new ae(new pi(.04,.004,4,12),n(13666898,{metal:.8,rough:.3})),0,.018+r*.014,0);o.rotation.x=Math.PI/2}else if(e==="razor_blade"){const r=s(new ae(new Xe(.16,.01,.07),n(16054524,{metal:1,rough:.06,emissive:12044500,ei:.85})),0,.028,0);r.rotation.y=.2,r.rotation.z=.44;const a=s(new ae(new Xe(.155,.004,.008),n(16777215,{metal:1,rough:.04,emissive:16777215,ei:1.4})),0,.034,.03);a.rotation.y=.2,a.rotation.z=.44,s(new ae(new Xe(.018,.008,.012),n(1711650)),0,.022,0),s(new ae(new Xe(.012,.008,.01),n(1711650)),-.032,.022,0),s(new ae(new Xe(.012,.008,.01),n(1711650)),.032,.022,0),s(new ae(new Xe(.13,.003,.006),n(16777215,{metal:.9,rough:.1})),0,.024,.026)}else if(e==="loaded_die"){s(new ae(new Xe(.075,.075,.075),n(16052194,{rough:.45})),0,.045,0);const r=n(1709072,{rough:.5}),a=(o,l,c)=>s(new ae(new mn(.007,5,4),r),o,l,c);a(-.02,.062,.039),a(.02,.062,.039),a(0,.045,.039),a(-.02,.028,.039),a(.02,.028,.039),a(-.016,.084,-.014),a(.016,.084,.014),a(.039,.06,-.016),a(.039,.045,0),a(.039,.03,.016)}else if(e==="corner_hustler"){for(let r=0;r<3;r++){const a=s(new ae(new Xe(.12,.006,.055),n(r===1?4164178:3108416,{rough:.7})),0,.012+r*.008,r*.004);a.rotation.y=(r-1)*.08}s(new ae(new Xe(.028,.04,.07),n(13936714,{metal:.85,rough:.28})),0,.028,0),s(new ae(new Xe(.05,.012,.03),n(15786672,{rough:.6})),.02,.036,0)}else if(e==="row_sweeper"){const r=s(new ae(new Xe(.035,.03,.09),n(2761760,{rough:.75})),0,.03,.03);r.rotation.x=-.25,s(new ae(new Xe(.13,.012,.028),n(12964054,{metal:.85,rough:.22})),0,.02,-.03),s(new ae(new Xe(.13,.01,.012),n(1842206,{rough:.8})),0,.012,-.046)}else if(e==="counterfeit_stamp")s(new ae(new Lt(.016,.022,.07,8),n(7029286,{rough:.55})),0,.09,0),s(new ae(new mn(.024,7,5),n(8014378,{rough:.5})),0,.13,0),s(new ae(new Lt(.03,.03,.016,8),n(13214282,{metal:.85,rough:.28})),0,.05,0),s(new ae(new Xe(.07,.022,.05),n(9052208,{rough:.7})),0,.028,0),s(new ae(new Xe(.062,.01,.042),n(12855352,{emissive:5902360,ei:.4})),0,.012,0);else if(e==="ice_veins"){const r=s(new ae(new Lt(.042,.034,.07,8),n(15921386,{rough:.85})),0,.04,0);r.castShadow=!0,s(new ae(new Lt(.044,.044,.01,8),n(14999766,{rough:.8})),0,.076,0);const a=n(12577023,{rough:.15,metal:.05,emissive:4890840,ei:.35,opacity:.82});s(new ae(new Xe(.028,.03,.028),a),-.012,.09,.004).rotation.set(.4,.5,.2),s(new ae(new Xe(.024,.034,.024),a),.014,.095,-.006).rotation.set(-.3,.2,.5);const c=s(new ae(new Sr(.018,0),a),0,.108,.01);c.rotation.y=.6}else if(e==="pawned_ring"){const r=s(new ae(new pi(.038,.009,6,14),n(14727242,{metal:.9,rough:.22})),0,.05,0);r.rotation.x=Math.PI/2-.5,s(new ae(new Sr(.022,0),n(6950944,{metal:.35,rough:.2,emissive:4851732,ei:.6})),0,.085,.012).scale.set(1,.8,1),s(new ae(new Lt(.016,.02,.012,6),n(13938506,{metal:.85,rough:.25})),0,.07,.008)}else s(new ae(new Xe(.08,.06,.06),n(8947848)),0,.04,0);return t}paintSafeLed(e){const t=this.safeLedCanvas.getContext("2d");t.fillStyle="#140406",t.fillRect(0,0,256,96),t.fillStyle="#ff3b4a",t.font="700 18px Courier New, monospace",t.textAlign="center",t.fillText("DROP SAFE",128,26),t.font="900 36px Courier New, monospace";const n=Math.floor(e.safeDropped)+"/"+Math.floor(e.quota);t.fillText(n.length>12?Math.floor(e.safeDropped).toExponential(1):n,128,68),this.safeLedTex.needsUpdate=!0}syncState(e){this.paintSafeLed(e);const t=new Set(e.relics);for(const[c,u]of this.shelfProps)u.visible=t.has(c)||e.shop.some(f=>f.relicId===c&&!f.sold),u.scale.setScalar(t.has(c)?1.62:1.45);const n=e.shop.filter(c=>!c.sold).slice(0,3);for(let c=0;c<this.priceStickers.length;c++){const u=this.priceStickers[c],f=n[c],h=f?this.shelfProps.get(f.relicId):void 0;if(!f||!h||!h.visible){u.mesh.visible=!1;continue}const p=u.canvas.getContext("2d");p.clearRect(0,0,128,64),p.fillStyle="#e6d3a4",p.fillRect(4,6,120,52),p.fillStyle="rgba(90, 60, 24, 0.22)",p.fillRect(8,10,18,6),p.fillRect(96,42,20,8),p.fillStyle="rgba(40, 28, 12, 0.18)";for(let _=0;_<10;_++)p.fillRect(10+_*10,14+_%3*8,2,2);p.strokeStyle="#8a7040",p.lineWidth=3,p.strokeRect(4,6,120,52),p.fillStyle="#2a1c10",p.font="900 32px Courier New, monospace",p.textAlign="center",p.textBaseline="middle",p.fillText("$"+Math.round(f.price),64,34),u.tex.needsUpdate=!0,u.mesh.position.set(h.position.x,h.position.y-.015,h.position.z+.16),u.mesh.rotation.z=(c-1)*.12,u.mesh.visible=!0}const s=t.has("blacklight_bulb")||this.pendantForced;this.uvLight.intensity=s?7.5:0,this.uvBulbMesh.visible=s;const r=this.scene.getObjectByName("uvcord");r&&(r.visible=s);const a=this.scene.getObjectByName("uvpendant");a&&(a.visible=s);const o=t.has("neon_7s"),l=this.neonSign.material;l.emissiveIntensity=o?2.4:.12,this.neonLight.intensity=o?5:0,this.ticketTex.needsUpdate=!0}bindPointer(){const e=this.canvas;e.addEventListener("pointerdown",n=>{if(this.inputLocked||this.activePointer!==null)return;this.activePointer=n.pointerId,this.downX=n.clientX,this.downY=n.clientY,this.moved=!1;try{e.setPointerCapture(n.pointerId)}catch{}const s=this.hit(n);(s==null?void 0:s.kind)==="ticket"&&this.hooks.getState().phase==="scratching"&&(this.draggingTicket=!0,this.placeCoin(s.point),this.hooks.onTicketPointer("down",s.cx,s.cy),this.spawnShaving(s.point.x,s.point.y+.02,s.point.z))}),e.addEventListener("pointermove",n=>{if(n.pointerId!==this.activePointer||(Math.hypot(n.clientX-this.downX,n.clientY-this.downY)>6&&(this.moved=!0),!this.draggingTicket))return;const s=this.hit(n,!0);s&&(this.placeCoin(s.point),this.hooks.onTicketPointer("move",s.cx,s.cy),this.spawnShaving(s.point.x,s.point.y+.02,s.point.z),this.spawnShaving(s.point.x,s.point.y+.03,s.point.z))});const t=n=>{if(n.pointerId===this.activePointer){if(this.draggingTicket)this.hooks.onTicketPointer("up",0,0),this.draggingTicket=!1,this.coinHold=1.4;else if(!this.moved){const s=this.hit(n);(s==null?void 0:s.kind)==="safe"?this.onStationPropSafe():(s==null?void 0:s.kind)==="shelf"?this.station==="shelf"&&s.relicId&&this.hooks.onShelfInspect?this.hooks.onShelfInspect(s.relicId):this.hooks.onStationProp("shelf"):(s==null?void 0:s.kind)==="intercom"?this.hooks.onStationProp("booth"):(s==null?void 0:s.kind)==="ticket"&&this.hooks.onStationProp("ticket")}this.activePointer=null}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}onStationPropSafe(){this.hooks.onStationProp("safe")}placeCoin(e){this.coin.position.set(e.x,e.y+.045,e.z),this.coin.rotation.x=-.55,this.coin.rotation.z+=.15,this.coin.visible=!0,this.coinVisible=!0}hit(e,t=!1){const n=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-n.left)/n.width*2-1,this.pointer.y=-((e.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects(this.scene.children,!0);let r=null;for(const a of s){const o=a.object.name;if(o==="ticket"&&a.uv){const l=this.hooks.ticketSize();return{kind:"ticket",point:a.point.clone(),cx:a.uv.x*l.w,cy:(1-a.uv.y)*l.h}}if(!t&&(o==="safe"||o==="shelf"||o==="intercom")){let l=a.object.userData.relicId,c=a.object.parent;for(;!l&&c;)l=c.userData.relicId,c=c.parent;if(o==="shelf"&&!l){r??(r={kind:o,point:a.point.clone(),cx:0,cy:0});continue}return{kind:o,point:a.point.clone(),cx:0,cy:0,relicId:l}}}return r}projectTicketPoint(e,t){const n=this.hooks.ticketSize(),s=e/n.w,r=1-t/n.h,a=new D((s-.5)*1.28,(r-.5)*1.48,0),l=this.ticketMesh.localToWorld(a).project(this.camera),c=this.canvas.getBoundingClientRect();return{x:c.left+(l.x*.5+.5)*c.width,y:c.top+(-l.y*.5+.5)*c.height}}spawnShaving(e,t,n){if(this.shavings.length>140)return;const s=Math.random()<.35,r=new ae(this.shavingGeo,new On({color:s?16769162:15923195,side:gn})),a=1.7+Math.random()*.8;r.scale.setScalar(a),r.position.set(e,t,n),r.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(r),this.shavings.push({mesh:r,vx:(Math.random()-.5)*.7,vy:.12+Math.random()*.18,vz:(Math.random()-.5)*.55,life:1.4+Math.random()*.6,spin:(Math.random()-.5)*8})}resize(){const e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;const n=t>e*1.15;this.camera.fov=n?72:46,this.camera.updateProjectionMatrix();const s=Math.max(160,Math.round(e*this.lowScale)),r=Math.max(160,Math.round(t*this.lowScale));this.rt.setSize(s,r),this.postMat.uniforms.uRes.value.set(s,r),this.cinematic?this.applyTitleCamera():this.setStation(this.station)}frame(){const e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.camPos.lerp(this.targetPos,1-Math.pow(.001,e)),this.camLook.lerp(this.targetLook,1-Math.pow(.001,e)),this.camera.position.copy(this.camPos),this.cinematic&&(this.camera.position.x+=Math.sin(t*.22)*.07,this.camera.position.y+=Math.sin(t*.31)*.03),this.punch>0&&(this.punch=Math.max(0,this.punch-e*2.2),this.camera.position.z-=Math.sin(this.punch*Math.PI)*.08,this.camera.position.y+=Math.sin(this.punch*Math.PI*2)*.015),this.camera.lookAt(this.camLook);const n=.78+.22*Math.sin(t*17)*Math.sin(t*3.1),s=Math.sin(t*.7)>.96?.35:1;this.fluoro.intensity=16*n*s;const r=this.fluoroTube.material;r.emissiveIntensity=1.6+n*1.4*s,Math.sin(t*11)>.2?r.emissive.setHex(14081144):r.emissive.setHex(12108890);for(let h=0;h<this.rainPos.length;h+=6)this.rainPos[h+1]-=e*(.55+h%5*.08),this.rainPos[h+4]-=e*(.55+h%5*.08),this.rainPos[h+1]<.4&&(this.rainPos[h+1]=2.6,this.rainPos[h+4]=2.6-.18);this.rain.geometry.getAttribute("position").needsUpdate=!0;const a=t%11/11,o=a>.62&&a<.92,l=o?(a-.62)/.3:0,c=-5+l*10;this.headMesh.position.x=c,this.headL.position.x=c,this.headR.position.x=c;const u=o?Math.sin(l*Math.PI)*28:0;this.headL.intensity=u,this.headR.intensity=u*.85,this.intercomSpeaking?this.speakPulse=1:this.speakPulse>0&&(this.speakPulse=Math.max(0,this.speakPulse-e*.7));const f=this.intercomLamp.material;f.emissiveIntensity=.45+this.speakPulse*3.2,this.intercomGroup.position.x=-1.22+(this.speakPulse>0?Math.sin(t*40)*.006*this.speakPulse:0),this.neonLight.intensity>0&&(this.neonLight.intensity=4.2+Math.sin(t*28)*.8),this.laserT>=0&&(this.laserT+=e*1.6,this.laser.visible=!0,this.laser.position.z=-.45+this.laserT*1.4,this.laserT>1.15&&(this.laserT=-1,this.laser.visible=!1)),!this.draggingTicket&&this.coinHold>0&&(this.coinHold-=e,this.coinHold<=0&&(this.coin.visible=!1,this.coinVisible=!1));for(let h=this.shavings.length-1;h>=0;h--){const p=this.shavings[h];p.life-=e,p.vy-=1.8*e,p.mesh.position.x+=p.vx*e,p.mesh.position.y+=p.vy*e,p.mesh.position.z+=p.vz*e,p.mesh.rotation.x+=p.spin*e,p.mesh.rotation.z+=p.spin*.6*e,p.mesh.position.y<.95&&(p.mesh.position.y=.95,p.vy*=-.25,p.vx*=.6),p.life<=0&&(this.scene.remove(p.mesh),this.shavings.splice(h,1))}this.ticketTex.needsUpdate=!0,this.postMat.uniforms.uTime.value=t,this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}}let ni="brass_quarter",mo="",R=Oc(void 0,ni);const He=new Ih,_t=new Dh,_a=Uh();let Ji=!0;try{Ji=localStorage.getItem("void-ticket-opening-voiced")!=="1"}catch{}let gt,Je,Zs=null,va=null,mi=0,sn=!1,nn=null,_s="";const R_=document.getElementById("app");let on="title",Xi=0,Fi=null,gi=!1;try{gi=localStorage.getItem("void-ticket-skip-intro")==="1"}catch{}let Mi=!1;try{Mi=localStorage.getItem("void-ticket-tutorial-done")==="1"}catch{}const Hu=[{station:"booth",title:"3:00 AM LOCK-IN",body:"The deadbolt slams shut behind you. Route Man crackles over the intercom: five nights on the graveyard shift, and the door stays locked until you clear quota."},{station:"ticket",title:"SCRATCH & VOIDS",body:"Scratch the metallic foil squares for cash and multipliers. Hit a red VOID skull and the whole ticket burns to $0. Keep the UV Pen handy—tap it to peek under a foil tile for SAFE or VOID before you risk a scratch."},{station:"safe",title:"CASH OUT & SAFE QUOTA",body:"Cash out before you bust, then drop your earnings into the bolted left Drop Safe to hit the Night Quota before your tickets run out."},{station:"shelf",title:"BACKROOM SHELF",body:"Spend leftover cash on cursed relics and backroom tools to build multiplicative combos and survive all 5 nights."}];function Vu(i){document.body.classList.toggle("pregame",i),Je==null||Je.setInputLocked(i)}function go(){const i=document.getElementById("skip-intro-toggle");i&&(i.textContent=gi?"SKIP INTRO: ON":"SKIP INTRO: OFF",i.setAttribute("aria-pressed",gi?"true":"false"))}function _o(){const i=document.getElementById("coin-selector"),e=document.getElementById("title-meta");if(!i)return;const t=cr();js[ni].isUnlocked(t)||(ni="brass_quarter"),i.innerHTML=Xc.map(n=>{const s=js[n],r=s.isUnlocked(t);return`<button type="button" class="coin-pill ${ni===n?"active":""} ${r?"":"locked"}" data-coin="${n}" ${r?"":"disabled"} title="${r?s.shortDesc:s.unlockRule}">
      <span class="coin-glyph">${s.glyph}</span>
      <span class="coin-meta">
        <strong>${s.name}</strong>
        <small>${r?s.shortDesc:s.unlockRule}</small>
      </span>
    </button>`}).join(""),i.querySelectorAll("[data-coin]").forEach(n=>{n.addEventListener("click",s=>{s.stopPropagation();const r=n.dataset.coin;js[r].isUnlocked(cr())&&(ni=r,_o())})}),e&&(e.textContent=t.runsPlayed>0?`RUNS ${t.runsPlayed} • BEST NIGHT ${t.bestNight} • TOP TKT ${Ce(t.biggestPayout)} • ENDINGS ${t.endingsSeen.length}/3`:"SELECT STARTING COIN • OPTIONAL SEED CODE")}function vo(){if(on!=="intro"||Xi!==0)return;const i=_t.clipForText(ki[0]??"");_t.play(i,!0)}function Wu(i){Xi=i;const e=Hu[i];Je.setTitleCamera(!1),Je.setPendantForced(!0),xn(e.station);const t=document.getElementById("intro-screen");t.hidden=!1,document.getElementById("intro-step").textContent=i+1+" / 4",document.getElementById("intro-title").textContent=e.title,document.getElementById("intro-body").textContent=e.body,i===0&&(He.playDeadbolt(),window.setTimeout(()=>He.playRadioSquelch(),280),vo()),Fi&&window.clearTimeout(Fi),Fi=window.setTimeout(()=>xo(),4500)}function xo(){if(on==="intro"){if(Xi<Hu.length-1){Wu(Xi+1);return}Ir()}}function Xu(){const i=us(mo);R=Oc(i.length>0?i:void 0,ni),ur({startedRun:!0}),Tr=!1,_s=""}function Ir(){on="play",Fi&&window.clearTimeout(Fi),Fi=null;const i=document.getElementById("title-screen"),e=document.getElementById("intro-screen");i&&(i.hidden=!0),e&&(e.hidden=!0),Je.setPendantForced(!1),Je.setTitleCamera(!1),Vu(!1),sn=!0,nn&&window.clearTimeout(nn),xn("ticket"),gt.syncTicket(!0),So(),rt(!1)}function C_(){const i=cr();return Xc.filter(e=>js[e].isUnlocked(i)).length}function qu(){const i=document.getElementById("continue-btn"),e=document.getElementById("continue-note");if(!i)return;const t=Lh();i.disabled=!t,i.classList.toggle("disabled",!t),e&&(e.hidden=t)}function Qs(){const i=document.getElementById("settings-sfx"),e=document.getElementById("settings-voice");i&&(i.textContent=He.isMuted()?"SFX: OFF":"SFX: ON"),e&&(e.textContent=_t.isVoiceOn()?"VOICE: ON":"VOICE: OFF");const t=document.getElementById("mute-btn"),n=document.getElementById("voice-btn");t&&(t.textContent=He.isMuted()?"SFX OFF":"SFX ON"),n&&(n.textContent=_t.isVoiceOn()?"VOICE ON":"VOICE OFF"),go()}function Pc(){if(Xu(),qc(R),document.getElementById("title-screen").hidden=!0,document.getElementById("coins-modal").hidden=!0,document.getElementById("settings-modal").hidden=!0,gi){Ir();return}on="intro",Wu(0)}function P_(){const i=$c();if(!i){qu();return}R=i,ni=i.startingCoin??"brass_quarter",Tr=!0,_s=i.intercomLine||"",sn=!0,Ir()}function L_(){on="title",sn=!0,Vu(!0),Je.setPendantForced(!0),Je.setTitleCamera(!0),go(),qu(),Qs(),_o();const i=document.getElementById("seed-input");i==null||i.addEventListener("input",()=>{mo=us(i.value),i.value=mo});const e=document.getElementById("coins-modal"),t=document.getElementById("settings-modal"),n=r=>{r.stopPropagation(),e.hidden=!0};document.getElementById("coins-modal-close").addEventListener("click",n),e.addEventListener("click",r=>{r.target===e&&n(r)});const s=r=>{r.stopPropagation(),t.hidden=!0};document.getElementById("settings-close").addEventListener("click",s),t.addEventListener("click",r=>{r.target===t&&s(r)}),document.getElementById("settings-btn").addEventListener("click",r=>{r.stopPropagation(),Qs(),t.hidden=!1}),document.getElementById("settings-sfx").addEventListener("click",r=>{r.stopPropagation(),He.toggleMute(),Qs()}),document.getElementById("settings-voice").addEventListener("click",r=>{r.stopPropagation(),_t.toggleVoice(),Qs()}),document.getElementById("skip-intro-toggle").addEventListener("click",r=>{r.stopPropagation(),gi=!gi;try{localStorage.setItem("void-ticket-skip-intro",gi?"1":"0")}catch{}go()}),document.getElementById("start-game-btn").addEventListener("click",r=>{if(r.stopPropagation(),He.unlock(),_t.unlock(),C_()>1){_o(),e.hidden=!1;return}ni="brass_quarter",Pc()}),document.getElementById("coin-start-btn").addEventListener("click",r=>{r.stopPropagation(),He.unlock(),_t.unlock(),Pc()}),document.getElementById("continue-btn").addEventListener("click",r=>{r.stopPropagation(),He.unlock(),_t.unlock(),P_()}),document.getElementById("intro-skip").addEventListener("click",r=>{r.stopPropagation(),Ir()}),document.getElementById("intro-screen").addEventListener("click",()=>xo()),window.addEventListener("keydown",r=>{on==="intro"&&(r.key===" "||r.key==="Enter")&&(r.preventDefault(),xo())})}function I_(){return!Mi&&R.night===1&&R.ticketIndex===1}function D_(){return R.night===1&&R.ticketIndex===1&&!Mi}function N_(){return R.night>=2||R.relics.length>0||R.ticketIndex>1||R.phase==="counter"||R.phase==="choose"}function U_(){Mi=!0;try{localStorage.setItem("void-ticket-tutorial-done","1")}catch{}}function O_(i){return i==="seven"?{glyph:"7",badge:"SEVEN"}:i==="eye"?{glyph:"◉",badge:"PEEK"}:i==="match"?{glyph:"▲",badge:"+GREED"}:i==="snake"?{glyph:"§",badge:"SAFE $"}:{glyph:"?",badge:"SYMBOL"}}function F_(i){if(i.wiped)return'<span class="face-main">WIPED</span><span class="face-pill">$0</span>';if(i.kind==="void"&&!i.defused)return'<span class="face-icon" aria-hidden="true">☠</span><span class="face-main void">VOID!</span>';if(i.kind==="mult")return`<span class="face-main mult">×${i.value}</span><span class="face-pill mult">MULT</span>`;if(i.kind==="jackpot")return`<span class="face-main jack">${Ce(i.value)}</span><span class="face-pill jack">JACKPOT</span>`;if(i.kind==="symbol"){const e=O_(i.symbol);return`<span class="face-icon">${e.glyph}</span><span class="face-sub">+${Ce(i.value)}</span><span class="face-pill">${e.badge}</span>`}return`<span class="face-main cash">+${Ce(i.value)}</span>`}function $u(){if(Mi)return null;if(R.phase==="counter"&&R.night===1){const e=R.safeDropped>0?R.safeDropped:R.lastTicketPayout;return R.safeDropped>=R.quota||R.ticketIndex>=R.ticketsPerNight&&R.safeDropped>=R.quota||R.safeDropped>=R.quota?"NIGHT 1 CLEARED! Spend your leftover cash on Relics here — combine them for massive combos.":`${Ce(e)} banked! Reach ${Ce(R.quota)} in 3 tickets to survive the night.`}if(R.phase!=="scratching")return null;if(R.night===1&&R.ticketIndex===2)return"NEW TOOL: Tap UV Pen, then tap a square to peek SAFE or VOID before scratching!";if(!I_())return null;const i=R.ticket.safeRevealed;return i<=0?"STEP 1: Tap any silver square to scratch for cash. (Watch out — 2 hidden squares are VOID!)":i===1?"NICE! Each safe square boosts your payout. Scratch more to push your luck, or tap CASH OUT below to bank it safely.":"STEP 2: Tap CASH OUT whenever you want to lock your pot into the $75 Goal before hitting a VOID."}function k_(i){for(let e=0;e<8;e++){const t=document.createElement("i");t.className="foil-bit",t.style.setProperty("--dx",`${(Math.random()-.5)*70}px`),t.style.setProperty("--dy",`${-10-Math.random()*46}px`),i.appendChild(t),window.setTimeout(()=>t.remove(),520)}}function Lc(i,e){const t=R.ticket.tiles[i];if(!(!t||t.scratched||R.phase!=="scratching")){if(R.armedTool){Ko(i),gt.redrawBase();return}He.playReveal(Math.max(1,R.ticket.safeRevealed+1),"cash"),k_(e),Qu(i)}}function Yu(){const i=document.getElementById("ticket-overlay"),e=document.getElementById("ticket-grid");if(!i||!e)return;const t=(Je==null?void 0:Je.getStation())??"ticket",n=on==="play"&&R.phase==="scratching"&&t==="ticket";i.hidden=!n;const s=document.getElementById("guide-banner"),r=document.getElementById("guide-text"),a=$u();if(s&&r){const u=n&&!!a;s.hidden=!u,a&&(r.textContent=a);const f=document.getElementById("guide-skip");f&&(f.hidden=Mi)}if(!n)return;const o=document.getElementById("ticket-card-name"),l=document.getElementById("ticket-card-voids");o&&(o.textContent=R.ticket.name),l&&(l.textContent=`⚠ ${R.ticket.voidCount} VOIDS`);const c=R.ticket.tiles.map(u=>{const f=u.scratched;let h="",p="scratch-cell";return f?(p+=" revealed",u.wiped?p+=" wiped":u.kind==="void"&&!u.defused?p+=" void":u.kind==="mult"?p+=" mult":u.kind==="jackpot"?p+=" jackpot":u.kind==="symbol"?p+=" symbol":p+=" cash",h=F_(u)):(p+=" foil",h='<span class="foil-q">?</span>',u.peeked==="safe"&&(h+='<span class="peek-badge safe">SAFE</span>'),u.peeked==="void"&&(h+='<span class="peek-badge void">VOID</span>')),`<button type="button" class="${p}" data-cell="${u.index}" aria-label="${f?"Revealed square":"Silver scratch square"}">${h}</button>`}).join("");e.innerHTML=c,e.querySelectorAll(".scratch-cell").forEach(u=>{const f=Number(u.dataset.cell);let h=0,p=0,_=!1;u.addEventListener("pointerdown",M=>{h=M.clientX,p=M.clientY,_=!1,u.setPointerCapture(M.pointerId)}),u.addEventListener("pointermove",M=>{if(_||M.buttons===0&&M.pointerType==="mouse")return;Math.hypot(M.clientX-h,M.clientY-p)>14&&(_=!0,Lc(f,u))}),u.addEventListener("pointerup",()=>{_||(_=!0,Lc(f,u))})})}function B_(){const i=on==="play"&&R.phase==="scratching",e=document.getElementById("intercom");e&&e.classList.toggle("scratch-hidden",i);const t=document.querySelector(".led-box.register-box");t&&(t.hidden=i);const n=document.getElementById("shift-rule-bar");n&&(n.hidden=i);const s=document.getElementById("hud-seed");s&&(s.hidden=i);const r=document.getElementById("relics-strip");r&&(r.hidden=R.relics.length===0);const a=document.getElementById("station-bar");a&&(a.hidden=on==="play"&&!N_());const o=document.getElementById("led-night"),l=document.getElementById("led-ticket");o&&l&&i&&(o.textContent=`${R.ticketIndex} of ${R.ticketsPerNight}`,l.textContent=`NIGHT ${R.night}`);const c=document.getElementById("led-safe");c&&(c.textContent=`${Ce(R.safeDropped)} / ${Ce(R.quota)}`);const u=document.getElementById("live-pot"),f=document.getElementById("greed-badge");u&&f&&i?(u.textContent=`${Ce(R.ticket.livePot)} (${f.textContent})`,f.hidden=!0):f&&(f.hidden=!1);const h=document.getElementById("counter-guide");if(h){const p=R.phase==="counter"?$u():null,_=R.phase==="counter"&&!!p&&(!Mi||R.night===1);h.hidden=!_,p&&(h.textContent=p)}}function z_(){var n,s,r;document.title=ch,R_.innerHTML=`
    <div id="gl-host" class="gl-host"></div>
    <canvas id="ticket-canvas" class="ticket-source" aria-hidden="true"></canvas>
    <div class="dawn-toast" id="dawn-toast"></div>

    <div class="hud-top">
      <div class="brand-row">
        <div class="brand-wrap"><div class="brand" id="game-brand">VOID TICKET</div><span class="seed-pill" id="hud-seed"></span></div>
        <div class="toggle-row"><button class="mute-btn" id="rules-btn" type="button" aria-label="Rules">?</button><button class="mute-btn" id="mute-btn" type="button">SFX ON</button><button class="mute-btn" id="voice-btn" type="button">VOICE ON</button></div>
      </div>
      <button class="intercom" id="intercom" type="button">
        <span class="intercom-grille" aria-hidden="true"></span>
        <span class="intercom-text" id="intercom-text"></span>
      </button>
      <div class="led-grid">
        <div class="led-box">
          <span class="led-label">TICKET</span>
          <span class="led-val cyan" id="led-night">NIGHT 1</span>
          <span class="led-sub" id="led-ticket">TKT 1/3</span>
        </div>
        <div class="led-box">
          <span class="led-label">GOAL</span>
          <span class="led-val amber" id="led-safe">$0/$75</span>
          <div class="quota-bar"><div class="quota-fill" id="quota-fill" style="width:0%"></div></div>
        </div>
        <div class="led-box register-box">
          <span class="led-label">REGISTER</span>
          <span class="led-val green" id="led-register">$0</span>
          <span class="led-sub" id="led-potline">POT $0</span>
        </div>
        <div class="led-box">
          <span class="led-label">POT</span>
          <span class="led-val pink" id="greed-badge">×1.00</span>
          <span class="led-sub" id="live-pot">$0</span>
        </div>
      </div>
      <div class="shift-rule-bar" id="shift-rule-bar"></div>
      <div class="relics-strip" id="relics-strip"></div>
    </div>

    <div class="station-bar" id="station-bar">
      <button type="button" data-station="ticket" class="station-btn active">TICKET</button>
      <button type="button" data-station="booth" class="station-btn">BOOTH</button>
      <button type="button" data-station="safe" class="station-btn">SAFE</button>
      <button type="button" data-station="shelf" class="station-btn">SHELF</button>
    </div>

    <div class="hud-bottom">
      <div class="tool-tray" id="tool-tray"></div>
      <div class="pot-mini">
        <span id="scratch-hint">DRAG THE COIN ACROSS THE FOIL</span>
        <span id="greed-next"></span>
      </div>
      <button class="cashout-btn" id="cashout-btn" type="button" disabled>CASH OUT ($0)</button>
      <div class="context-actions" id="safe-actions" hidden>
        <button class="cashout-btn" id="drop-quick" type="button">DROP $0</button>
        <button class="cashout-btn alt" id="drop-quota" type="button">DROP TO QUOTA</button>
        <button class="cashout-btn alt" id="back-ticket-safe" type="button">BACK TO TICKET</button>
      </div>
      <div class="context-actions" id="shelf-actions" hidden>
        <span class="shelf-status" id="shelf-status">BACKROOM SHELF</span>
        <button class="cashout-btn alt" id="back-ticket-shelf" type="button">BACK TO TICKET</button>
      </div>
    </div>
    <div class="inspect-card" id="inspect-card" hidden></div>

    <div class="ticket-overlay" id="ticket-overlay" hidden>
      <div class="guide-banner" id="guide-banner" hidden>
        <span id="guide-text"></span>
        <button type="button" id="guide-skip">Skip</button>
      </div>
      <div class="ticket-card" id="ticket-card">
        <div class="ticket-card-head">
          <strong id="ticket-card-name">EXIT 44 JACKPOT</strong>
          <span class="void-pill" id="ticket-card-voids">⚠ 2 VOIDS</span>
        </div>
        <div class="ticket-grid" id="ticket-grid"></div>
      </div>
    </div>
    <div class="rules-modal" id="rules-modal" hidden>
      <div class="rules-card" role="dialog" aria-modal="true" aria-labelledby="rules-title">
        <div class="coins-modal-head">
          <strong id="rules-title">HOW TO PLAY</strong>
          <button type="button" class="coins-modal-close" id="rules-close">CLOSE</button>
        </div>
        <p>Scratch silver squares for cash. Each safe square raises your payout.</p>
        <p>A red VOID burns the ticket to $0. Cash out before that happens.</p>
        <p>Cash Out puts the pot in your Register. Deposit it into the Drop Safe to fill the Goal.</p>
        <p>Reach the Goal before your tickets run out to survive the night.</p>
        <p>From Ticket 2, the UV Pen can peek one square: green SAFE or red VOID, without scratching it.</p>
      </div>
    </div>

    <div class="title-screen" id="title-screen">
      <div class="title-lockup">
        <h1>VOID TICKET</h1>
        <p>3:00 AM · GRAVEYARD SHIFT</p>
      </div>
      <div class="title-actions">
        <button class="clock-in-btn" id="start-game-btn" type="button">START GAME</button>
        <button class="menu-btn" id="continue-btn" type="button" disabled>CONTINUE<span class="menu-note" id="continue-note">NO SAVE</span></button>
        <button class="menu-btn" id="settings-btn" type="button">SETTINGS</button>
      </div>
      <div class="coins-modal" id="coins-modal" hidden>
        <div class="title-setup" role="dialog" aria-modal="true" aria-labelledby="coins-modal-title">
          <div class="coins-modal-head">
            <strong id="coins-modal-title">STARTING COIN</strong>
            <button type="button" class="coins-modal-close" id="coins-modal-close">BACK</button>
          </div>
          <div class="title-meta" id="title-meta"></div>
          <div class="coin-selector" id="coin-selector"></div>
          <button class="clock-in-btn" id="coin-start-btn" type="button">START GAME</button>
        </div>
      </div>
      <div class="coins-modal" id="settings-modal" hidden>
        <div class="title-setup settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <div class="coins-modal-head">
            <strong id="settings-title">SETTINGS</strong>
            <button type="button" class="coins-modal-close" id="settings-close">CLOSE</button>
          </div>
          <button class="menu-btn" id="settings-sfx" type="button">SFX: ON</button>
          <button class="menu-btn" id="settings-voice" type="button">VOICE: ON</button>
          <button class="menu-btn" id="skip-intro-toggle" type="button" aria-pressed="false">SKIP INTRO: OFF</button>
          <div class="seed-row">
            <label for="seed-input">SEED CODE</label>
            <input id="seed-input" class="seed-input" type="text" maxlength="8" placeholder="AUTO (6-CHAR)" autocomplete="off" spellcheck="false" />
          </div>
        </div>
      </div>
    </div>
    <div class="intro-screen" id="intro-screen" hidden>
      <button class="intro-skip" id="intro-skip" type="button">SKIP</button>
      <div class="intro-card" id="intro-card">
        <div class="intro-step" id="intro-step">1 / 4</div>
        <h2 id="intro-title"></h2>
        <p id="intro-body"></p>
        <div class="intro-continue">TAP / CLICK TO CONTINUE</div>
      </div>
    </div>

    <div class="overlay" id="counter-overlay"><div class="counter-guide" id="counter-guide" hidden></div><div class="drawer" id="counter-drawer"></div></div>
    <div class="overlay" id="choice-overlay"><div class="drawer" id="choice-drawer"></div></div>
    <div class="overlay" id="gameover-overlay"><div class="drawer" id="gameover-drawer"></div></div>
    <div class="overlay" id="ending-overlay"><div class="drawer" id="ending-drawer"></div></div>
  `;const i=document.getElementById("ticket-canvas");gt=new kh(i,He,()=>R,Qu,Ko),gt.resize(512,592);const e=document.getElementById("gl-host");Je=new A_(e,{getState:()=>R,ticketCanvas:gt.getTextureCanvas(),ticketSize:()=>gt.getCanvasSize(),onTicketPointer:(a,o,l)=>{if(a==="up"){gt.endExternalScratch();return}gt.scratchAtCanvas(o,l,a==="down")},onStationProp:a=>xn(a),onShelfInspect:a=>G_(a)}),document.getElementById("mute-btn").addEventListener("click",()=>{const a=He.toggleMute();document.getElementById("mute-btn").textContent=a?"SFX OFF":"SFX ON"}),document.getElementById("voice-btn").addEventListener("click",()=>{const a=_t.toggleVoice();document.getElementById("voice-btn").textContent=a?"VOICE ON":"VOICE OFF",sn||Yo()}),_t.setSpeakingHandler(a=>Je==null?void 0:Je.setIntercomSpeaking(a)),_t.setDuckHandler(a=>He.duckAmbient(a)),_t.setEndedHandler(()=>{!sn&&Ji&&_t.isVoiceOn()&&Er(!1)}),_t.load().then(()=>{on==="intro"&&Xi===0&&vo()});const t=()=>{He.unlock(),_t.unlock(),on==="intro"&&Xi===0&&vo()};window.addEventListener("pointerdown",t,{once:!0}),document.getElementById("cashout-btn").addEventListener("click",X_),document.getElementById("back-ticket-safe").addEventListener("click",()=>xn("ticket")),document.getElementById("back-ticket-shelf").addEventListener("click",()=>xn("ticket")),document.getElementById("drop-quick").addEventListener("click",()=>{Ea(R,R.register)>0&&(He.playSafeClunk(),rt(!1))}),document.getElementById("drop-quota").addEventListener("click",()=>{const a=Math.max(0,R.quota-R.safeDropped);Ea(R,a)>0&&(He.playSafeClunk(),rt(!1))}),document.getElementById("intercom").addEventListener("click",()=>Er(!0)),document.querySelectorAll("[data-station]").forEach(a=>{a.addEventListener("click",()=>xn(a.dataset.station))}),(n=document.getElementById("guide-skip"))==null||n.addEventListener("click",()=>{U_(),rt()}),(s=document.getElementById("rules-btn"))==null||s.addEventListener("click",()=>{const a=document.getElementById("rules-modal");a&&(a.hidden=!1)}),(r=document.getElementById("rules-close"))==null||r.addEventListener("click",()=>{const a=document.getElementById("rules-modal");a&&(a.hidden=!0)}),L_(),rt()}let xa=!1;function xn(i){if(Je.setStation(i),document.querySelectorAll("[data-station]").forEach(e=>{e.classList.toggle("active",e.dataset.station===i)}),Ju(),Yu(),i!=="shelf"){const e=document.getElementById("inspect-card");e&&(e.hidden=!0)}}function G_(i){var u,f,h,p;const e=document.getElementById("inspect-card");if(!e)return;const t=Rn[i],n=R.relics.includes(i),s=R.shop.find(_=>_.relicId===i),r=R.shop.findIndex(_=>_.relicId===i),a=R.relics.length>=R.maxRelics,o=!n&&!a&&s&&!s.sold&&R.phase==="counter"&&R.register>=s.price,l=!n&&!a&&s&&!s.sold&&R.phase==="counter"&&R.tokens>=s.tokenPrice,c=Mo(i);e.innerHTML=`
    <div class="inspect-head">
      <span class="inspect-glyph" style="color:${t.accent};border-color:${t.accent}">${t.glyph}</span>
      <div>
        <strong>${t.name}</strong>
        <p>${t.shortDesc}</p>
      </div>
      <button type="button" class="inspect-close" id="inspect-close">×</button>
    </div>
    <div class="inspect-actions">
      ${n?R.phase==="counter"?`<button type="button" class="buy-btn" id="inspect-sell">SELL (+${Ce(c)})</button>`:`<span class="inspect-note">OWNED (${R.relics.length}/${R.maxRelics})</span>`:s&&!s.sold?R.phase==="counter"?a?`<span class="inspect-note">BELT FULL (${R.relics.length}/${R.maxRelics}) — SELL A RELIC FIRST</span>`:`<button type="button" class="buy-btn" id="inspect-cash" ${o?"":"disabled"}>${Ce(s.price)}</button>
                   <button type="button" class="buy-btn token" id="inspect-tok" ${l?"":"disabled"}>${s.tokenPrice} TKN</button>`:`<span class="inspect-note">PRICE ${Ce(s.price)} • CASH OUT TO BUY</span>`:'<span class="inspect-note">BACKROOM STOCK</span>'}
    </div>
  `,e.hidden=!1,(u=e.querySelector("#inspect-close"))==null||u.addEventListener("click",()=>{e.hidden=!0}),(f=e.querySelector("#inspect-cash"))==null||f.addEventListener("click",()=>{r>=0&&lr(R,r,!1).ok&&(He.playRelicSpark(),e.hidden=!0,rt(!1))}),(h=e.querySelector("#inspect-tok"))==null||h.addEventListener("click",()=>{r>=0&&lr(R,r,!0).ok&&(He.playRelicSpark(),e.hidden=!0,rt(!1))}),(p=e.querySelector("#inspect-sell"))==null||p.addEventListener("click",()=>{Gc(R,i).ok&&(He.playSafeClunk(),e.hidden=!0,rt(!1))})}const Ku={uv_pen:{glyph:"🔦",idle:"UV Pen · Peek 1 tile",armed:"UV Pen (TAP TILE)",prompt:"ARMED: UV PEN — TAP ANY FOIL TILE TO PEEK SAFE OR VOID"},white_out:{glyph:"🩹",idle:"White-Out · Wipe 1 VOID",armed:"White-Out (TAP TILE)",prompt:"ARMED: WHITE-OUT — TAP A TILE TO NEUTRALIZE VOID"},lucky_sticker:{glyph:"⭐",idle:"Lucky Sticker · ×3 tile",armed:"Lucky Sticker (TAP TILE)",prompt:"ARMED: LUCKY STICKER — TAP A FOIL TILE TO STAMP ×3"}};function H_(){const i=document.getElementById("tool-tray");if(!i)return;const e=(Je==null?void 0:Je.getStation())??"ticket",t=R.phase==="scratching"&&(e==="ticket"||e==="booth")&&!D_();if(i.hidden=!t,!!t){if(R.activeTools.length===0){i.innerHTML='<span class="tool-empty">TOOLS 0/2 • BUY AT BACKROOM COUNTER</span>';return}i.innerHTML=R.activeTools.map((n,s)=>{const r=Ar[n],a=R.armedTool===n&&R.activeTools.indexOf(n)===s,o=Ku[n];return`<button type="button" class="tool-btn ${a?"armed":""}" data-tool="${n}" style="--tool-accent:${r.accent}" title="${r.name}: ${r.shortDesc}" aria-label="${r.name}: ${r.shortDesc}">
        <span class="tool-glyph">${o.glyph}</span>
        <span>${a?o.armed:o.idle}</span>
      </button>`}).join(""),i.querySelectorAll("[data-tool]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.tool;Bc(R,s),He.playSafeClunk(),rt()})})}}function Ju(){const i=(Je==null?void 0:Je.getStation())??"ticket",e=document.getElementById("cashout-btn"),t=document.getElementById("safe-actions"),n=document.getElementById("shelf-actions"),s=document.querySelector(".pot-mini");if(!e||!t||!n)return;const r=i==="safe",a=i==="shelf";e.hidden=r||a,t.hidden=!r,n.hidden=!a,s&&(s.hidden=r||a),H_();const o=document.getElementById("drop-quick");if(o){const c=zc(R,R.register);o.textContent=c.skimmed>0?`DROP ${Ce(R.register)} (-10% SKIM)`:`DROP ${Ce(R.register)}`}const l=document.getElementById("shelf-status");if(l){const c=R.pendingConsumables.map(u=>Ar[u].name).join(", ");l.textContent=c?`NEXT TICKET: ${c}`:`SHELF • RELICS ${R.relics.length}/${R.maxRelics}`}}function V_(){if(mi=0,sn=!1,Ji)try{localStorage.setItem("void-ticket-opening-voiced","1")}catch{}Zu(),Yo()}function W_(i){if(!Ji)return;const e=_t.clipForText(ki[i]??"");_t.play(e,!0)}function Zu(){const i=bo(ki[mi]);document.getElementById("intercom-text").textContent=i,_s=i,Je==null||Je.pulseIntercom(),W_(mi)}function Yo(){if(nn&&window.clearTimeout(nn),nn=null,!sn){if(Ji&&_t.isVoiceOn()){if(!_t.isUnlocked())return;nn=window.setTimeout(()=>Er(!1),6800);return}nn=window.setTimeout(()=>Er(!1),4200)}}function Er(i){if(!sn){if(i&&!Ji){sn=!0,nn&&window.clearTimeout(nn),_t.stop(),So();return}if(mi<ki.length-1){mi++,Zu(),Yo();return}(i||mi>=ki.length-1)&&(sn=!0,nn&&window.clearTimeout(nn),So())}}let Tr=!1;function So(){Tr||R.night!==1||R.ticketIndex!==1||R.phase!=="scratching"||R.intercomLine||(Tr=!0,an(R,"deadlineStart"),rt(!1))}function Dr(){sn||(sn=!0,nn&&window.clearTimeout(nn))}function Ko(i){const e=Mh(R,i);Dr(),He.playRelicSpark();const t=e.find(n=>n.type==="combo_chain");return t&&Nr(`${t.text} ${t.subtext||""}`),rt(),e}function Qu(i){const e=To(R,i);Dr();let t=!1,n="cash";for(const s of e)s.type==="void_bust"&&(t=!0),s.type==="mult"&&(n="mult"),s.type==="jackpot"&&(n="jackpot"),s.type==="symbol"&&(n="symbol"),s.type==="combo_chain"&&(Nr(`${s.text} ${s.subtext||""}`),Je.punchCamera());if(Je.burstShavings(10),t)He.stopScrape(),He.setTension(0),He.playVoidBust(),gt.triggerVoidBustFx(),rt(!0),Zs&&window.clearTimeout(Zs),Zs=window.setTimeout(()=>{Zs=null,rt(!1)},650);else{He.playReveal(R.ticket.safeRevealed,n),e.some(r=>r.relicId)&&He.playRelicSpark();const s=R.ticket.greedMult>=2.2?Math.min(1,(R.ticket.greedMult-1.6)/6):0;He.setTension(s),rt()}return e}function X_(){if(!wo(R)||xa)return;He.stopScrape(),He.setTension(0),Dr();const i=R.register,e=yh(R),t=e.some(c=>c.type==="double_scan");He.playCashOut(t),(t||xt(R,"rigged_scanner"))&&(gt.triggerDoubleScanLaser(),Je.sweepLaser());for(const c of e)gt.spawnPopupForEvent(c);gt.triggerComboJuice(e);const n=R.lastTicketPayout;ur({payout:n}),R.lastCashOutBreakdown&&Nr(R.lastCashOutBreakdown.text),(t||n>=R.quota||R.ticket.greedMult>=2.8||n>=1e6)&&Je.punchCamera(),xa=!0;const r=performance.now(),a=8;let o=-1;const l=()=>{const c=Math.min(1,(performance.now()-r)/700),u=Math.round(i+(R.register-i)*c),f=document.getElementById("led-register");f&&(f.textContent=Ce(u));const h=Math.floor(c*a);h!==o&&(o=h,He.playCashRoll(h,t)),c<1?window.setTimeout(l,40):(xa=!1,rt(!1))};rt(!0),l()}function Nr(i){const e=document.getElementById("dawn-toast");e&&(e.textContent=i,e.classList.add("show"),va&&window.clearTimeout(va),va=window.setTimeout(()=>e.classList.remove("show"),3400))}function q_(i){const e=_t.clipForText(i),t=R.phase==="ending"||R.phase==="gameover",n=R.lastTicketBusted&&!_a.firstBustVoiced,s=!R.lastTicketBusted&&(R.ticket.greedMult>=5||R.lastTicketPayout>=1e3),r=R.night===1&&R.ticketIndex===1&&R.phase==="scratching"&&!R.lastTicketBusted,a=R.lastNightSummary!=null&&(R.lastNightSummary.nightCleared===1||R.lastNightSummary.nightCleared===3||R.lastNightSummary.nightCleared>=5),o=t||n||s||r||a;if(t&&R.ending){_t.play(_t.endingClip(R.ending)??e,!0);return}if(o){n&&(_a.firstBustVoiced=!0),_t.play(e,!0);return}const l=R.night+":"+R.ticketIndex+":"+R.ticket.id;Oh(_a,performance.now(),l)&&_t.play(e,!1)}function $_(){if(on==="play"){if(R.phase==="gameover"){Ph();return}qc(R)}}function rt(i=!1){$_();const e=R.ticket,t=document.getElementById("intercom-text");!sn&&!R.intercomLine?t.textContent=bo(ki[mi]):R.intercomLine&&(Dr(),R.intercomLine!==_s&&(_s=R.intercomLine,Je.pulseIntercom(),q_(R.intercomLine)),t.textContent=R.intercomLine);const n=document.getElementById("hud-seed");n&&(n.textContent=`#${R.seedCode}`),document.getElementById("led-night").textContent=`NIGHT ${R.night}`,document.getElementById("led-ticket").textContent=`TKT ${R.ticketIndex}/${R.ticketsPerNight}`,document.getElementById("led-safe").textContent=`${Ce(R.safeDropped)}/${Ce(R.quota)}`;const s=Math.min(100,Math.round(R.safeDropped/Math.max(1,R.quota)*100));document.getElementById("quota-fill").style.width=`${s}%`,document.getElementById("led-register").textContent=Ce(R.register),document.getElementById("led-potline").textContent=`TOK ${R.tokens}${R.curse?" • CURSE "+R.curse:""}`,document.getElementById("live-pot").textContent=Ce(e.livePot);const r=document.getElementById("greed-badge");r.textContent=`×${e.greedMult.toFixed(e.greedMult>=10?1:2)}`;const a=Rr(R.night),o=document.getElementById("shift-rule-bar");o&&(o.innerHTML=`<strong>${a.name}</strong><span>${a.shortRule}</span>`);const l=Fc(e),c=document.getElementById("scratch-hint");R.armedTool?c.textContent=Ku[R.armedTool].prompt:e.safeRevealed===0?c.textContent=`${e.ruleTag}`:c.textContent=`${l} TILES LEFT • ${e.voidCount} VOIDS`;const u=Uc(e.safeRevealed+1),f=document.getElementById("greed-next");f.textContent=`NEXT ×${u.toFixed(u>=10?1:2)}`,f.hidden=!!R.armedTool;const h=document.getElementById("cashout-btn"),p=xt(R,"ice_veins")&&l<=4&&e.safeRevealed>0,_=wo(R),M=R.phase==="scratching"&&e.minSafeToCashOut>0&&e.safeRevealed<e.minSafeToCashOut;h.disabled=!_,h.classList.toggle("ice-primed",p&&_),h.textContent=M?`CASH OUT LOCKED (${e.safeRevealed}/${e.minSafeToCashOut} SAFE)`:p?`CASH OUT (${Ce(e.livePot)} → ×2.5 ICE!)`:`CASH OUT (${Ce(e.livePot)})`,Y_(),Ju(),B_(),Yu(),gt.syncTicket(!1),Je.syncState(R);const d=document.getElementById("counter-overlay"),m=document.getElementById("gameover-overlay"),S=document.getElementById("ending-overlay"),T=document.getElementById("choice-overlay");R.phase==="choose"?(Z_(),T.classList.add("open"),d.classList.remove("open"),m.classList.remove("open"),S.classList.remove("open")):R.phase==="counter"&&!i?(T.classList.remove("open"),Q_(),d.classList.add("open"),m.classList.remove("open"),S.classList.remove("open"),Je.getStation()==="ticket"&&xn("booth")):R.phase==="gameover"?(T.classList.remove("open"),J_(),m.classList.add("open"),d.classList.remove("open"),S.classList.remove("open")):R.phase==="ending"?(T.classList.remove("open"),K_(),S.classList.add("open"),d.classList.remove("open"),m.classList.remove("open")):(d.classList.remove("open"),m.classList.remove("open"),S.classList.remove("open"),T.classList.remove("open"))}function Y_(){const i=document.getElementById("relics-strip"),e=`<span class="relic-cap">RELICS ${R.relics.length}/${R.maxRelics}</span>`;if(R.relics.length===0){i.innerHTML=`${e}<div class="relic-empty">NONE</div>`;return}i.innerHTML=e+R.relics.map(t=>{const n=Rn[t];return`<button type="button" class="relic-chip compact" data-relic="${t}" style="border-color:${n.accent};color:${n.accent}" title="${n.name}: ${n.shortDesc}" aria-label="${n.name}: ${n.shortDesc}">${n.glyph}</button>`}).join("")+'<div class="relic-tooltip" id="relic-tooltip" hidden></div>',i.querySelectorAll(".relic-chip").forEach(t=>{const n=()=>{const s=t.dataset.relic,r=Rn[s],a=document.getElementById("relic-tooltip");a&&(a.hidden=!1,a.textContent=`${r.name}: ${r.shortDesc}`)};t.addEventListener("click",n),t.addEventListener("mouseenter",n)})}function ju(){return`
    <div class="run-receipt">
      <pre class="receipt-paper">${Vc(R)}</pre>
      <button class="secondary-cta copy-receipt-btn" id="btn-copy-receipt" type="button">COPY RECEIPT &amp; SEED (#${R.seedCode})</button>
    </div>
  `}function eh(i){const e=i.querySelector("#btn-copy-receipt");e&&e.addEventListener("click",()=>{var n;const t=Vc(R);try{(n=navigator.clipboard)==null||n.writeText(t)}catch{}e.textContent=`COPIED! SEED #${R.seedCode}`,window.setTimeout(()=>{e.textContent=`COPY RECEIPT & SEED (#${R.seedCode})`},1800)})}function K_(){const i=document.getElementById("ending-drawer"),e=R.ending??"pay_the_route",t=Dc[e],n=e==="pay_the_route"?"PUSH FOR NIGHT 5 (TAKE THE KEYS)":"CONTINUE INTO ENDLESS ROUTE (NIGHT 6+)";i.innerHTML=`
    <div class="result-banner">
      <h2>${t.title}</h2>
      <p>ROUTE MAN — closing intercom</p>
    </div>
    <div class="ending-lines">
      ${t.lines.map(s=>`<p>"${s}"</p>`).join("")}
    </div>
    ${ju()}
    <button class="primary-cta" id="btn-continue-shift" type="button">${n}</button>
    <button class="secondary-cta" id="btn-ending-restart" type="button">NEW SHIFT</button>
  `,eh(i),i.querySelector("#btn-continue-shift").addEventListener("click",()=>{Th(R),xn("ticket"),gt.syncTicket(!0),rt(!1)}),i.querySelector("#btn-ending-restart").addEventListener("click",th)}function th(){Xu(),xn("ticket"),gt.syncTicket(!0),He.playSafeClunk(),V_(),rt(!1)}function J_(){const i=document.getElementById("gameover-drawer"),e=Dc.dawn_never_comes;i.innerHTML=`
    <div class="result-banner bust">
      <h2>${e.title}</h2>
      <p>LOCK BUZZED — Night ${R.night} short (${Ce(R.safeDropped)} / ${Ce(R.quota)})</p>
    </div>
    <div class="ending-lines">
      ${e.lines.map(t=>`<p>"${t}"</p>`).join("")}
    </div>
    ${ju()}
    <button class="primary-cta" id="btn-new-shift" type="button">NEW SHIFT</button>
  `,eh(i),i.querySelector("#btn-new-shift").addEventListener("click",th)}function Z_(){const i=document.getElementById("choice-drawer"),e=R.pendingChoices??[],t=Rr(R.night);i.innerHTML=`
    <div class="result-banner">
      <h2>PICK 1 OF 2 — NIGHT ${R.night}</h2>
      <p>${t.name}: ${t.shortRule}</p>
    </div>
    <div class="choice-grid">
      ${e.map((n,s)=>`
        <button class="choice-card ${n.roll}" data-choice="${s}" type="button">
          <span class="choice-roll">${n.label}</span>
          <strong>${n.ticket.name}</strong>
          <span class="choice-rule-tag">${n.ruleTag}</span>
          <em>${n.voids} VOIDS • ${n.baseMult.toFixed(2).replace(/\.00$/,".0")}× CASH${n.guaranteedJackpot?" • GUARANTEED JACKPOT":""}</em>
        </button>
      `).join("")}
    </div>
  `,i.querySelectorAll("[data-choice]").forEach(n=>{n.addEventListener("click",()=>{const s=Number(n.dataset.choice);wh(R,s)&&(xn("ticket"),gt.syncTicket(!0),He.playSafeClunk(),rt(!1))})})}function Q_(){var b,g,y,L,C,U,k,I,W;const i=document.getElementById("counter-drawer"),e=Math.max(0,R.quota-R.safeDropped),t=e===0,n=R.ticketIndex>=R.ticketsPerNight,s=Math.max(0,R.ticketsPerNight-R.ticketIndex),r=Hc(R.night),a=R.relics.length>=R.maxRelics,o=R.lastTicketBusted?"result-banner bust":"result-banner",l=R.lastTicketBusted?"VOID BUST!":R.lastDoubleScanned?`DOUBLE-SCAN ${Ce(R.lastTicketPayout)}!`:`CASHED OUT ${Ce(R.lastTicketPayout)}`,c=R.lastTicketBusted?R.lastTicketPayout>0?`Pawned Ring salvaged ${Ce(R.lastTicketPayout)} (+1 Curse)`:"Static ate the ticket pot. $0 banked.":R.lastCashOutBreakdown?R.lastCashOutBreakdown.text:`Banked to Register • Ticket ${R.ticketIndex} of ${R.ticketsPerNight} complete`,u=R.night===3&&!t?'<div class="skim-note">POWER FLICKER: Partial drops lose 10% skim • Exact/Full drop pays 0% skim!</div>':"",f=R.relics.length>0?`<div class="owned-belt">
          <div class="section-head"><span>YOUR RELIC BELT (${R.relics.length}/${R.maxRelics})</span><span>SELL FOR 50%</span></div>
          <div class="owned-belt-row">
            ${R.relics.map(O=>{const q=Rn[O],z=Mo(O);return`<button type="button" class="sell-chip" data-sell-relic="${O}" style="border-color:${q.accent}" title="Sell ${q.name} for +${Ce(z)}">
                <span style="color:${q.accent}">${q.glyph}</span> ${q.name} <em>SELL +${Ce(z)}</em>
              </button>`}).join("")}
          </div>
        </div>`:"",h=R.night===1&&R.register>0?`<button class="deposit-cta" id="deposit-safe-cta" type="button">DEPOSIT ${Ce(R.register)} INTO SAFE</button>`:"",p=R.shop.length===0?'<div class="shop-desc">Backroom shelf cleared!</div>':R.shop.map((O,q)=>{const z=Rn[O.relicId],V=!O.sold&&!a&&R.register>=O.price,B=!O.sold&&!a&&R.tokens>=O.tokenPrice;return`
              <div class="shop-card ${O.sold?"sold":""}">
                <div class="shop-glyph" style="color:${z.accent};border-color:${z.accent}">${z.glyph}</div>
                <div class="shop-info">
                  <div class="shop-name">${z.name}</div>
                  <div class="shop-desc">${z.shortDesc}</div>
                </div>
                <div class="shop-actions">
                  <button class="buy-btn" data-buy-cash="${q}" ${V?"":"disabled"}>
                    ${O.sold?"OWNED":a?"BELT FULL":Ce(O.price)+" BUY"}
                  </button>
                  ${!O.sold&&!a&&R.tokens>0?`<button class="buy-btn token" data-buy-token="${q}" ${B?"":"disabled"}>
                          ${O.tokenPrice} TKN
                        </button>`:""}
                </div>
              </div>
            `}).join(""),_=R.activeTools.length>=2,M=R.shopConsumables.map(O=>{const q=Ar[O.id],z=Sa(O.id)&&_,V=!O.sold&&!z&&R.register>=q.price,B=!O.sold&&!z&&R.tokens>=q.tokenPrice;return`<div class="shop-card consumable ${O.sold?"sold":""}">
      <div class="shop-glyph" style="color:${q.accent};border-color:${q.accent}">${q.glyph}</div>
      <div class="shop-info"><div class="shop-name">${q.name}</div><div class="shop-desc">${q.shortDesc}</div></div>
      <div class="shop-actions">
        <button class="buy-btn" data-consumable="${O.id}" ${V?"":"disabled"}>${O.sold?"HELD":z?"TRAY 2/2":Ce(q.price)}</button>
        ${!O.sold&&!z&&R.tokens>0?`<button class="buy-btn token" data-consumable-token="${O.id}" ${B?"":"disabled"}>${q.tokenPrice} TKN</button>`:""}
      </div>
    </div>`}).join(""),d=R.freeRerollAvailable||!R.shopRerolled&&R.register>=r,m=R.freeRerollAvailable?"FREE REROLL!":R.shopRerolled?"Rerolled":`Reroll (${Ce(r)})`,S=xt(R,"spare_fuse")?" + SPARE FUSE":"";let T="";n?T+=`<button class="primary-cta ${t?"":"danger"}" id="btn-end-night" type="button">
      ${t?`CLEAR NIGHT ${R.night} (+15% DAWN INTEREST)`:`SHORT BY ${Ce(e)} — LOCK DROP-SAFE`}
    </button>`:(T+=`<button class="primary-cta" id="btn-next-ticket" type="button">
      NEXT TICKET (TICKET ${R.ticketIndex+1}/${R.ticketsPerNight})
    </button>`,t&&(T+=`<button class="secondary-cta" id="btn-clock-early" type="button">
        CLOCK OUT EARLY • +${s+(xt(R,"spare_fuse")?1:0)} TOKEN${s>1||xt(R,"spare_fuse")?"S":""}${S}
      </button>`)),i.innerHTML=`
    <div class="${o}">
      <h2>${l}</h2>
      <p class="breakdown-line">${c}</p>
    </div>
    ${h}

    <div class="section-box">
      <div class="section-head">
        <span>DROP-SAFE QUOTA (NIGHT ${R.night})</span>
        <span style="color:${t?"var(--led-green)":"var(--led-amber)"}">
          ${t?"QUOTA MET ✓":`NEED ${Ce(e)}`}
        </span>
      </div>
      ${u}
      <div class="safe-stats">
        <span>Safe: <strong>${Ce(R.safeDropped)} / ${Ce(R.quota)}</strong></span>
        <span>Register: <strong style="color:var(--led-green)">${Ce(R.register)}</strong></span>
      </div>
      <div class="drop-btns">
        <button class="btn-sm" id="drop-25" ${R.register<=0?"disabled":""}>+25%</button>
        <button class="btn-sm" id="drop-50" ${R.register<=0?"disabled":""}>+50%</button>
        <button class="btn-sm accent" id="drop-exact" ${R.register<=0||t?"disabled":""}>Exact Quota</button>
        <button class="btn-sm" id="drop-all" ${R.register<=0?"disabled":""}>Drop All</button>
      </div>
    </div>

    <div class="section-box">
      <div class="section-head">
        <span>BACKROOM SHELF (RELICS ${R.relics.length}/${R.maxRelics})</span>
        <button class="btn-sm ${R.freeRerollAvailable?"accent":""}" id="btn-reroll" ${d?"":"disabled"}>
          ${m}
        </button>
      </div>
      ${f}
      <div class="shop-grid">${p}</div>
      <div class="section-head" style="margin-top:8px"><span>COUNTER TOOLS (TRAY ${R.activeTools.length}/2)</span></div>
      <div class="consumable-row">${M}</div>
    </div>

    <div class="drawer-footer">${T}</div>
  `;const E=O=>{Ea(R,O)>0&&(He.playSafeClunk(),rt(!1))};(b=i.querySelector("#drop-25"))==null||b.addEventListener("click",()=>E(Math.max(1,Math.floor(R.register*.25)))),(g=i.querySelector("#drop-50"))==null||g.addEventListener("click",()=>E(Math.max(1,Math.floor(R.register*.5)))),(y=i.querySelector("#drop-exact"))==null||y.addEventListener("click",()=>E(e)),(L=i.querySelector("#drop-all"))==null||L.addEventListener("click",()=>E(R.register)),(C=i.querySelector("#deposit-safe-cta"))==null||C.addEventListener("click",()=>E(R.register)),i.querySelectorAll("[data-sell-relic]").forEach(O=>{O.addEventListener("click",()=>{const q=O.dataset.sellRelic;Gc(R,q).ok&&(He.playSafeClunk(),rt(!1))})}),i.querySelectorAll("[data-buy-cash]").forEach(O=>{O.addEventListener("click",()=>{const q=Number(O.dataset.buyCash);lr(R,q,!1).ok&&(He.playRelicSpark(),rt(!1))})}),i.querySelectorAll("[data-buy-token]").forEach(O=>{O.addEventListener("click",()=>{const q=Number(O.dataset.buyToken);lr(R,q,!0).ok&&(He.playRelicSpark(),rt(!1))})}),i.querySelectorAll("[data-consumable]").forEach(O=>{O.addEventListener("click",()=>{const q=O.dataset.consumable;xl(R,q,!1).ok&&(He.playRelicSpark(),rt(!1))})}),i.querySelectorAll("[data-consumable-token]").forEach(O=>{O.addEventListener("click",()=>{const q=O.dataset.consumableToken;xl(R,q,!0).ok&&(He.playRelicSpark(),rt(!1))})}),(U=i.querySelector("#btn-reroll"))==null||U.addEventListener("click",()=>{bh(R)&&(He.playSafeClunk(),rt(!1))});const A=O=>{const q=Eh(R,O);for(const z of q)z.type==="dawn_clear"?(He.playCashOut(!1),Nr(`${z.text} • ${z.subtext||""}`),R.lastNightSummary&&ur({nightCleared:R.lastNightSummary.nightCleared,ending:R.ending})):z.type==="game_over"&&(He.playVoidBust(),ur({ending:R.ending}));gt.syncTicket(!0),rt(!1)};(k=i.querySelector("#btn-next-ticket"))==null||k.addEventListener("click",()=>A(!1)),(I=i.querySelector("#btn-clock-early"))==null||I.addEventListener("click",()=>A(!0)),(W=i.querySelector("#btn-end-night"))==null||W.addEventListener("click",()=>A(!1))}window.__MIDNIGHT_SCRATCH__={getState:()=>R,getStation:()=>Je==null?void 0:Je.getStation(),setStation:i=>xn(i),getTileCenter:i=>{const e=document.querySelector(`#ticket-grid [data-cell="${i}"]`),t=document.getElementById("ticket-overlay");if(e&&t&&!t.hidden){const s=e.getBoundingClientRect();return{x:s.left+s.width/2,y:s.top+s.height/2}}const n=gt==null?void 0:gt.getTileCanvasPoint(i);return!n||!Je?null:Je.projectTicketPoint(n.x,n.y)},getTicketInfo:()=>({name:R.ticket.name,flavor:R.ticket.flavor,ruleTag:R.ticket.ruleTag}),sampleTileUnderlay:i=>(gt==null?void 0:gt.sampleTileUnderlay(i))??[],getAutoClearThreshold:()=>.38,armTool:i=>{Bc(R,i),rt()},useToolOnTile:i=>{const e=Ko(i);return gt.redrawBase(),e},grantRelicForPreview:i=>{R.relics.includes(i)||(R.relics.push(i),gt.redrawBase(),rt())}};z_();
