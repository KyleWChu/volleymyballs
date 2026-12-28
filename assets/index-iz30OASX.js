(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Qn=1/120,na={points:21,winBy:2},lt={width:8,halfLength:8,netHeight:2.43,netDepth:1},np={width:9,halfLength:9},vl=i=>i>2?np:lt,Ge={radius:.105,mass:.27,airDensity:1.2,gravity:9.81,cdSlow:.42,cdFast:.18,crisisLo:11,crisisHi:18,maxLift:.35,floatWobble:2.4,floorBounce:.72,sandBounce:.12,netDamp:.12},tt={run:4.2,sprint:6.2,platform:1.6,accel:30,airAccel:3,jumpSquat:.07,jumpBase:.55,jumpApproach:.32,carry:.6},Ft={radius:.58,height:.85,forward:.4,ready:.08,apex:4.6},Un={spike:{full:.3,min:2.5,max:7.2},pass:{full:.8,min:1,max:9},set:{full:.8,min:.8,max:8},tip:{full:.3,min:1.5,max:4},serve:{full:1.1,min:1.5,max:9.2}},ms={clean:.08,earlyCost:.6,heldCost:.3,earlyShort:.6,heldLong:.3},Xa=.35,$e={radius:.62,height:2.05,forward:.3,ready:.07,apexMin:3.6,apexMax:6.5,apexDefault:4.6},Bs={lane:1.1,back:.05,side:.25,keyGrace:.1,step:.6,stepRange:.8},qe={radius:.62,reach:2.42,forward:.35,contactAt:.13,activeUntil:.22,duration:.42,sweet:.18,speed:22,softSpeed:13,topspin:6},fn={behind:.2,walk:2.5,hold:{up:1.15,forward:.38},toss:1.2,reach:2.35,contactAt:.49,duration:.85,softSpeed:11,speed:17.5},Ms={near:1.3,reach:2.42,half:.3,stuff:.45},Bn={min:.7,max:2.2,height:.42,forward:.5,radius:.55,soon:.34,speed:6.8,slide:.42,duration:.95,cost:.22,power:.3},qa={release:.6,centre:.14,pace:.5,sweet:.16},Vi={off:.4,moving:.3,range:1.7,step:3,drift:3.2,driftAccel:20,diveMin:1.5},ip=.3,R0=Object.freeze(Object.defineProperty({__proto__:null,BALL:Ge,BLOCK:Ms,BOOST:qa,COURT:lt,DIVE:Bn,EASY:Vi,INDOOR:np,MATCH:na,MOVE:tt,PASS:Ft,POSE_LATCH:Xa,POWER:Un,RELEASE:ms,SERVE:fn,SET:$e,SET_AIM:Bs,SPIKE:qe,TICK:Qn,TOUCH_COOLDOWN:ip,courtFor:vl},Symbol.toStringTag,{value:"Module"})),ke=(i=0,e=0,t=0)=>({x:i,y:e,z:t}),Wi=i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),_e=(i,e,t)=>Math.min(t,Math.max(e,i)),$a=()=>({pos:ke(0,Ge.radius,5),vel:ke(),spin:ke(),wobble:0,seed:0,t:0}),C0=i=>({...i,pos:{...i.pos},vel:{...i.vel},spin:{...i.spin}}),P0=Math.PI*Ge.radius**2,Qu=.5*Ge.airDensity*P0/Ge.mass,Zn=new Float64Array(3);function ef(i,e,t,n,s){const r=Math.sqrt(i*i+e*e+t*t),a=n.spin;let o=0,l=-Ge.gravity,c=0;if(r<.01){Zn[0]=o,Zn[1]=l,Zn[2]=c;return}const h=_e((r-Ge.crisisLo)/(Ge.crisisHi-Ge.crisisLo),0,1),u=Qu*(Ge.cdSlow+(Ge.cdFast-Ge.cdSlow)*h*h*(3-2*h))*r;o-=u*i,l-=u*e,c-=u*t;const f=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);if(f>.01){const d=Qu*Math.min(f*Ge.radius/r,Ge.maxLift)*r/f;o+=d*(a.y*t-a.z*e),l+=d*(a.z*i-a.x*t),c+=d*(a.x*e-a.y*i)}n.wobble!==0&&r>8&&(o+=n.wobble*Ge.floatWobble*Math.sin(s*5.2+n.seed),l+=Math.abs(n.wobble)*Ge.floatWobble*.5*Math.sin(s*6.7+n.seed*2.3)),Zn[0]=o,Zn[1]=l,Zn[2]=c}function As(i,e){const{pos:t,vel:n}=i,s=e/2;ef(n.x,n.y,n.z,i,i.t);const r=n.x+Zn[0]*s,a=n.y+Zn[1]*s,o=n.z+Zn[2]*s;ef(r,a,o,i,i.t+s),t.x+=r*e,t.y+=a*e,t.z+=o*e,n.x+=Zn[0]*e,n.y+=Zn[1]*e,n.z+=Zn[2]*e,i.t+=e}function L0(i,e,t,n=!1,s=lt.width){const a=Ge.radius,o=lt.netHeight;for(let l=0;l<4;l++){const c=i.pos.z>=0?1:-1;if(As(i,e/4),Math.abs(i.pos.x)<s/2+.5){const h=i.pos.y-o,u=Math.hypot(h,i.pos.z);if(h>0&&u<a){const f=h/u,d=i.pos.z/u,p=i.vel.y*f+i.vel.z*d;p<0&&(i.vel.y-=1.35*p*f,i.vel.z-=1.35*p*d,i.spin=ke(),t?.("tape",-p)),i.pos.y=o+f*a,i.pos.z=d*a}else h<=0&&i.pos.y>o-lt.netDepth&&(Math.abs(i.pos.z)<a||i.pos.z*c<0)&&(i.vel.z*c<0&&(t?.("net",Math.abs(i.vel.z)),i.vel.z*=-Ge.netDamp,i.vel.x*=.4,i.vel.y*=.4,i.spin=ke()),i.pos.z=c*a)}if(i.pos.y<a&&(i.pos.y=a,i.vel.y<0)){i.vel.y<-.4&&t?.("floor",-i.vel.y),i.vel.y=i.vel.y<-.4?-i.vel.y*(n?Ge.sandBounce:Ge.floorBounce):0;const h=n?.25:.82;i.vel.x*=h,i.vel.z*=h,i.spin=ke(),i.wobble=0}}}function Zt(i,e,t=5){const n=C0(i),s=1/120;let r=null;for(let a=0;a<t;a+=s){const{x:o,y:l,z:c}=n.pos;if(As(n,s),c*n.pos.z<0&&(r=l+(n.pos.y-l)*(c/(c-n.pos.z))),l>=e&&n.pos.y<e){const h=(l-e)/(l-n.pos.y);return{t:a+s*h,netY:r,pos:ke(o+(n.pos.x-o)*h,e,c+(n.pos.z-c)*h)}}if(n.pos.y<0)return null}return null}const sp=(i,e,t=ke())=>({pos:{...i},vel:{...e},spin:t,wobble:0,seed:0,t:0});function _l(i,e,t){const n=Ge.gravity;t=Math.max(t,i.y+.3,e.y+.3);const s=ke(0,Math.sqrt(2*n*(t-i.y)),0),r=s.y/n+Math.sqrt(2*(t-e.y)/n);s.x=(e.x-i.x)/r,s.z=(e.z-i.z)/r;for(let a=0;a<8;a++){const o=Zt(sp(i,s),e.y);if(!o){s.y*=1.04;continue}s.x+=(e.x-o.pos.x)/o.t,s.z+=(e.z-o.pos.z)/o.t}return s}function Bc(i,e,t,n){const s=n*2*Math.PI,r=Math.cos(e)*t;return{vel:ke(i.x*r,Math.sin(e)*t,i.z*r),spin:ke(i.z*s,0,-i.x*s)}}function Sr(i,e,t,n){const s=e.x-i.x,r=e.z-i.z,a=Math.max(.01,Math.hypot(s,r)),o=ke(s/a,0,r/a);let l=-1.3,c=.65,h=null;for(let f=0;f<18;f++){const d=(l+c)/2,p=Bc(o,d,t,n),x=Zt(sp(i,p.vel,p.spin),e.y);h=x?x.netY:null,(x?(x.pos.x-i.x)*o.x+(x.pos.z-i.z)*o.z:0)<a?l=d:c=d}const u=(l+c)/2;return{...Bc(o,u,t,n),netY:h,elev:u,dir:o}}const Xt=()=>({mx:0,mz:0,sprint:!1,jump:!1,hit:!1,set:!1,yaw:0,apex:$e.apexDefault}),wa=(i,e,t,n)=>({id:i,team:e,pos:ke(t,0,n),vel:ke(),face:ke(0,0,e===0?-1:1),grounded:!0,squat:-1,pose:"ready",poseTime:0,swing:"spike",swung:!1,runUp:0,cooldown:0,holding:!1,charge:0,power:0,aim:0,dir:{x:0,z:0},dirIdle:0,latch:0,latched:"platform",since:0,prevJump:!1,prevHit:!1,prevSet:!1,easy:!1}),yl=(i,e=lt)=>({court:e,ball:$a(),live:!1,held:null,players:i,events:[],time:0,boost:Yh()}),Yh=()=>({team:0,level:0,from:"pass"}),Ya=(i,e,t=!1)=>i.boost.team!==e.team?0:t?i.boost.level/2:Math.min(1,i.boost.level),jn=i=>i.easy?Vi.off:1,Kh=(i,e)=>ms.clean*(1+qa.release*Ya(i,e)),Jh=(i,e)=>.14+qa.centre*Ya(i,e),br=(i,e)=>qe.sweet+qa.sweet*Ya(i,e,!0),Ml=(i,e,t)=>ke(i.pos.x+i.face.x*e,i.pos.y+t,i.pos.z+i.face.z*e),kc=i=>Ml(i,qe.forward,qe.reach);function gs(i,e){i.pose!==e&&(i.pose=e,i.poseTime=0)}const rp=(i,e)=>Un[i].max-Un[i].min+(i==="serve"||i==="spike"?e.halfLength-lt.halfLength:0),ap=(i,e,t=lt)=>Un[i].min+rp(i,t)*e,wi=(i,e,t=lt)=>_e((e-Un[i].min)/rp(i,t),0,1);function Ir(i,e,t,n,s,r=lt){const a=Math.sin(n),o=-Math.cos(n),l=ap(i,s,r);if(i==="pass"||i==="set")return{x:e.x+a*l,z:e.z+o*l};const c=Math.max(.3,o*(t===0?-1:1)),h=Math.min(i==="serve"?26:14,(l+Math.abs(e.z))/c);return{x:e.x+a*h,z:e.z+o*h}}const Zh=(i,e)=>{const t=Math.sin(e);return Math.abs(t)>.35?t>0?1:-1:i===0?-1:1};function jh(i,e,t,n){if(Math.abs(t.z)>.3)return Math.atan2(t.x,-t.z);const s=ap("set",n),r=_e(Bs.lane*(e===0?1:-1)-i.z,-.7*s,.7*s);return Math.atan2(Math.sign(t.x)*Math.sqrt(s*s-r*r),-r)}function I0(i){const e=i.dir.x*i.face.x+i.dir.z*i.face.z;return e>.5?"front":e<-.5?"back":"side"}const op=2.9,lp=(i,e,t)=>{const n=Ir("set",i,e.team,jh(i,e.team,e.dir,e.power),e.power);return _l(i,ke(n.x,op,n.z),t)};function N0(i,e,t,n=.05){const s=Zt(i.ball,$e.height),r=Ml(e,$e.forward,$e.height),a=s&&Math.hypot(s.pos.x-r.x,s.pos.z-r.z)<$e.radius?s.pos:r,o={...$a(),pos:{...a},vel:lp(a,e,t)},l=[{...a}];for(let c=1;c<400;c++){if(As(o,1/120),o.vel.y<0&&o.pos.y<=op){l.push({...o.pos});break}c%Math.round(n*120)===0&&l.push({...o.pos})}return l}function cp(i){const e={...$a(),pos:ke(0,$e.height,0),vel:ke(1.8,Math.sqrt(2*Ge.gravity*(i-$e.height)),0)};for(;e.vel.y>0;)As(e,1/120);return e.pos.y}function D0(i,e,t,n,s){const r=e.team===0?1:-1;if(i.held===e.id){gs(e,"serve"),e.poseTime=0,e.swung=!1,e.holding=!1,e.latch=0,e.face=ke(Math.sin(t.yaw),0,-Math.cos(t.yaw));const a=Math.max(1,Math.hypot(t.mx,t.mz)),o=e.charge>0?0:fn.walk/a;e.vel.x=t.mx*o,e.vel.z=t.mz*o,e.pos.x=_e(e.pos.x+e.vel.x*s,-i.court.width/2,i.court.width/2),e.pos.z=r*_e((e.pos.z+e.vel.z*s)*r,i.court.halfLength+fn.behind,i.court.halfLength+fn.behind+3),Object.assign(i.ball,$a(),{pos:Ml(e,fn.hold.forward,fn.hold.up)}),t.hit&&(n||e.charge>0)?e.charge+=s:e.charge>0&&(e.power=Math.min(1,e.charge/Un.serve.full),e.aim=t.yaw,e.charge=0,e.vel=ke(),i.held=null,i.live=!0,i.ball.vel=ke(0,Math.sqrt(2*Ge.gravity*fn.toss),0))}else if(e.vel.x=e.vel.z=0,!e.swung&&e.poseTime>=fn.contactAt){e.swung=!0;const a=i.ball,o=Ir("serve",a.pos,e.team,e.aim,e.power,i.court),l=ke(o.x,Ge.radius,o.z);let c=fn.softSpeed+(fn.speed-fn.softSpeed)*e.power,h=Sr(a.pos,l,c,0);for(;(h.netY??0)<lt.netHeight+.25&&c>8;)h=Sr(a.pos,l,c-=.4,0);a.vel=h.vel,a.spin=ke(),a.wobble=e.team===0?.7:-.7,a.seed=i.time*7.31%6.28,a.t=0,Sl(i,e,"serve",1,"Serve")}else e.poseTime>fn.duration&&gs(e,"ready")}function hp(i,e,t,n,s=e.easy){const r=t.hit&&!e.prevHit,a=t.set&&!e.prevSet,o=t.jump&&!e.prevJump;e.prevHit=t.hit,e.prevSet=t.set,e.prevJump=t.jump,e.cooldown=Math.max(0,e.cooldown-n),e.poseTime+=n;const l=!e.grounded||e.squat>=0,c=t.hit||t.set;if(i.held===e.id||e.pose==="serve")return D0(i,e,t,r,n);if(e.pose==="dive"){e.poseTime>Bn.duration&&gs(e,"ready");const h=e.poseTime<.3?1:Math.max(0,1-(e.poseTime-.3)/Bn.slide)**2;return e.vel.x=e.face.x*e.runUp*h,e.vel.z=e.face.z*e.runUp*h,r?e.since=0:e.since+=n,Wl(i,e,n)}if(e.pose==="swing")e.poseTime>qe.duration&&gs(e,"ready");else if(l){const h=i.live&&e.charge===0&&Math.abs(e.pos.z)<Ms.near&&i.ball.pos.z*(e.team===0?1:-1)<0;gs(e,h?"block":"ready"),h||(c?(e.charge+=n,e.swing=t.hit?"spike":"tip"):e.charge>0&&(e.power=Math.min(1,e.charge/Un[e.swing].full),e.aim=t.yaw,e.charge=0,gs(e,"swing"),e.swung=!1))}else{if((r||a)&&(e.holding=!0,e.charge=0,e.latched=r?"platform":"hands",r||(e.aim=Zh(e.team,t.yaw)*Math.PI/2,e.dirIdle=1)),e.holding){if(e.power=Math.min(1,e.charge/Un[e.latched==="platform"?"pass":"set"].full),e.since=0,e.latch=Xa,e.latched==="platform")e.aim=t.yaw;else if(t.set){const h=Math.hypot(t.mx,t.mz);e.dirIdle=h>.3?0:e.dirIdle+n,h>.3?e.dir={x:t.mx/h,z:t.mz/h}:e.dirIdle>Bs.keyGrace&&(e.dir={x:Math.sign(e.aim),z:0})}(e.latched==="platform"?t.hit:t.set)?e.charge+=n:(e.holding=!1,e.charge=0)}else e.latch=Math.max(0,e.latch-n),e.since+=n;gs(e,e.holding||e.latch>0?e.latched:"ready")}if(e.pose==="platform"&&i.live&&e.cooldown<=0&&O0(i,e,t))return Wl(i,e,n);if(e.pose==="platform"){const h=i.ball.pos.x-e.pos.x,u=i.ball.pos.z-e.pos.z,f=Math.hypot(h,u);f>.3&&(e.face.x=h/f,e.face.z=u/f)}else if(!(e.grounded&&e.cooldown>0)){const h=e.pose==="swing"||e.pose==="hands"?e.aim:e.pose==="block"?e.team===0?0:Math.PI:t.yaw;e.face.x=Math.sin(h),e.face.z=-Math.cos(h)}if(e.grounded){const h=e.pose==="platform"?tt.platform:t.sprint?tt.sprint:tt.run,u=Math.max(1,Math.hypot(t.mx,t.mz)),f=e.pose==="hands"||s&&e.pose==="platform"&&Math.hypot(t.mx,t.mz)<.3?z0(i,e,s):{x:t.mx/u*h,z:t.mz/u*h},d=f.x-e.vel.x,p=f.z-e.vel.z,x=Math.hypot(d,p),m=x>0?Math.min(1,tt.accel*n/x):0;e.squat<0&&(e.vel.x+=d*m,e.vel.z+=p*m),e.squat<0&&o?(e.squat=0,e.holding=!1,e.latch=e.charge=0,e.runUp=_e(Math.hypot(e.vel.x,e.vel.z)/tt.sprint,0,1)):e.squat>=0&&(e.squat+=n)>=tt.jumpSquat&&(e.squat=-1,e.grounded=!1,e.vel.y=Math.sqrt(2*Ge.gravity*(tt.jumpBase+tt.jumpApproach*e.runUp)),e.vel.x*=tt.carry,e.vel.z*=tt.carry,i.events.push({type:"jump",player:e.id}))}else e.vel.x+=t.mx*tt.airAccel*n,e.vel.z+=t.mz*tt.airAccel*n,s&&i.live&&e.cooldown<=0&&B0(i,e,n),e.vel.y-=Ge.gravity*n;Wl(i,e,n),e.pos.y<=0&&!e.grounded&&(e.pos.y=0,e.vel.y=0,e.grounded=!0,e.vel.x*=.5,e.vel.z*=.5,e.charge>0&&(e.charge=0,i.events.push({type:"unreleased",player:e.id})))}function U0(i,e,t,n){hp({...i,events:[]},e,t,n,!1)}function Wl(i,e,t){e.pos.x+=e.vel.x*t,e.pos.y+=e.vel.y*t,e.pos.z+=e.vel.z*t;const n=e.team===0?1:-1;e.pos.z*n<.35&&(e.pos.z=.35*n,e.vel.z*n<0&&(e.vel.z=0)),e.pos.z=_e(e.pos.z,-i.court.halfLength-4,i.court.halfLength+4),e.pos.x=_e(e.pos.x,-i.court.width/2-3,i.court.width/2+3)}function O0(i,e,t){const n=Math.hypot(t.mx,t.mz);if(n<.5||i.ball.vel.y>1)return!1;const s=Zt(i.ball,Bn.height,Bn.soon);if(!s)return!1;const r=s.pos.x-e.pos.x,a=s.pos.z-e.pos.z,o=Math.hypot(r,a);return o<(e.easy?Vi.diveMin:Bn.min)||o>Bn.max||(r*t.mx+a*t.mz)/(o*n)<.6?!1:(gs(e,"dive"),e.power=Math.max(e.power,Bn.power),e.poseTime=0,e.holding=!1,e.face=ke(r/o,0,a/o),e.runUp=Math.min(Bn.speed,Math.max(2.5,(o-Bn.forward)/Math.max(.05,s.t))),e.vel=ke(e.face.x*e.runUp,0,e.face.z*e.runUp),!0)}function F0(i,e){const t=i.ball,n=e.team===0?1:-1,s=e.pos.y+Ms.reach;if(t.vel.z*n<2||Math.abs(t.pos.z)>.32||t.pos.y>s+Ge.radius||t.pos.y<lt.netHeight-.05||s<lt.netHeight+.1)return;const r=t.pos.x+t.vel.x*.01-e.pos.x;if(Math.abs(r)>Ms.half+Ge.radius)return;const a=Math.max(Math.abs(r)/(Ms.half+Ge.radius),(t.pos.y-s+.12)/.3),o=a<Ms.stuff,l=Math.abs(t.vel.z);o?(t.pos.z=-n*.16,t.vel=ke(t.vel.x*.3+r*4,-2.5-l*.12,-n*(1.5+l*.28))):(t.pos.z=n*.2,t.vel=ke(t.vel.x*.35+Math.sign(r)*1.5,3.5+l*.12,n*(1.5+l*.22))),t.spin=ke(),t.wobble=0,Sl(i,e,"block",o?1:.5,o?"Stuffed":"Got a touch")}function z0(i,e,t){const n=e.pose==="platform"?Ft:$e,s=i.live&&e.cooldown<=0?Zt(i.ball,n.height):null;if(!s)return{x:0,z:0};const r=s.pos.x-e.face.x*n.forward-e.pos.x,a=s.pos.z-e.face.z*n.forward-e.pos.z,o=Math.hypot(r,a),l=o>(t?Vi.range:Bs.stepRange)||o<.02?0:Math.min(t?Vi.step:Bs.step,o*6)/o;return{x:r*l,z:a*l}}function B0(i,e,t){if(i.ball.pos.z*(e.team===0?1:-1)<0)return;const n=e.pos.y+(e.vel.y>0?e.vel.y**2/(2*Ge.gravity):0),s=Zt(i.ball,qe.reach+n,.9);if(!s)return;const r=s.pos.x-e.face.x*qe.forward-e.pos.x,a=s.pos.z-e.face.z*qe.forward-e.pos.z,o=Math.hypot(r,a);if(o>Vi.range)return;const l=Math.min(1/Math.max(s.t,.08),Vi.drift/Math.max(o,.01)),c=r*l-e.vel.x,h=a*l-e.vel.z,u=Math.hypot(c,h),f=u>0?Math.min(1,Vi.driftAccel*t/u):0;e.vel.x+=c*f,e.vel.z+=h*f}function k0(i,e,t){const n=e.pose==="dive",s=e.pose==="platform"||n,r=n?{...Bn,ready:0}:s?Ft:$e,a=i.ball;if(e.poseTime<r.ready||n&&e.poseTime>.5)return;const o=Ml(e,r.forward,r.height),l=jn(e),c=ke((a.pos.x-o.x)*l,a.pos.y-o.y,(a.pos.z-o.z)*l),h=Wi(c);if(h>r.radius||c.x*(a.vel.x-e.vel.x)+c.y*(a.vel.y-e.vel.y)+c.z*(a.vel.z-e.vel.z)<0)return;const f=Ya(i,e),d=Jh(i,e),p=Kh(i,e),x=Wi(a.vel),m=Math.hypot(e.vel.x,e.vel.z),g=(n?Bn.cost:0)+_e((h-d)/(r.radius-d),0,1)*.6,v=n?0:_e((m-.6)/3,0,1)*.4*(e.easy?Vi.moving:1),M=_e((x-(s?14:9))/10,0,1)*(s?.3:.7)*(1-qa.pace*f),y=n?0:e.holding?ms.heldCost:_e((e.since-p)/(Xa-p),0,1)*ms.earlyCost,E=e.dir.x*e.face.x+e.dir.z*e.face.z,T=s?0:Bs.side*Math.sqrt(Math.max(0,1-E*E)),_=s?0:Bs.back*Math.max(0,-E),S=_e(g+v+M+y+T+_,0,1),C=Ir("pass",a.pos,e.team,e.aim,e.power),R=s?_l(a.pos,ke(C.x,$e.height,C.z),Ft.apex):lp(a.pos,e,t.apex),L=n?1:e.holding?1+ms.heldLong:1-ms.earlyShort*(y/ms.earlyCost);R.x*=L,R.z*=L,R.x+=S*(c.x*4+e.vel.x*.5+a.vel.x*.22),R.z+=S*(c.z*4+e.vel.z*.5+a.vel.z*.22),R.y*=1-.25*S,a.vel=R,a.spin=ke(),a.wobble=0;const D=Math.max(g,v,M,y,T),z=n?"Diving save":S<.12?"Clean":!s&&D===T?"Set sideways":D===v?"Moving at contact":D===g?"Reaching":D===M?"Too much pace":e.holding?"Held too long":"Released early",P=n||e.holding?0:_e(1.75-e.since/p,0,1)*_e((.45-S)/.3,0,1);Sl(i,e,s?"pass":"set",1-S,z,P,f)}function H0(i,e,t){if(e.swung||e.poseTime<qe.contactAt)return;const n=i.ball,s=kc(e),r=br(i,e),a=jn(e),o=ke((n.pos.x-s.x)*a,(n.pos.y-s.y)*.8,(n.pos.z-s.z)*a),l=Wi(o),c=o.x*e.face.x+o.z*e.face.z,h=o.x*-e.face.z+o.z*e.face.x,u=l<r?"Clean":Math.abs(o.y)>=Math.max(Math.abs(c),Math.abs(h))?o.y>0?"Early":"Late":Math.abs(h)>Math.abs(c)?"Ball too wide":c<0?"Ran under it":"Too far back";if(l>qe.radius){e.poseTime+t>qe.activeUntil&&(e.swung=!0,i.events.push({type:"whiff",player:e.id,note:u}));return}e.swung=!0;const f=1-_e((l-r)/(qe.radius-r),0,1),d=Ir(e.swing,n.pos,e.team,e.aim,e.power,i.court),p=ke(d.x,Ge.radius,d.z);if(e.swing==="tip")n.vel=_l(n.pos,p,Math.max(n.pos.y+.5,3.4)),n.spin=ke();else{let x=(qe.softSpeed+(qe.speed-qe.softSpeed)*e.power)*(.9+.1*e.runUp),m=Sr(n.pos,p,x,qe.topspin);for(;m.netY!==null&&m.netY<lt.netHeight+.28&&x>8;)m=Sr(n.pos,p,x-=.7,qe.topspin);x*=.7+.3*f;const g=1-f,v=m.elev+g*(o.y*(o.y>0?2.2:1.1)-Math.min(0,c)*.5-Math.max(0,c)*.3),M=g*h*.6,y=Math.cos(M),E=Math.sin(M),T=ke(m.dir.x*y-m.dir.z*E,0,m.dir.x*E+m.dir.z*y);Object.assign(n,Bc(T,v,x,qe.topspin*f))}n.wobble=0,Sl(i,e,e.swing,f,f>.92?"Clean":f>.75?`Slightly off: ${u.toLowerCase()}`:u,0,Ya(i,e,!0))}function Sl(i,e,t,n,s,r=0,a=0){e.cooldown=ip,e.latch=e.charge=0,e.holding=!1,i.boost={team:e.team,level:r*(1+a),from:t},i.events.push({type:"touch",kind:t,player:e.id,quality:n,speed:Wi(i.ball.vel),note:s,gave:i.boost.level,used:a})}function Qh(i,e,t){i.time+=t,i.players.forEach((n,s)=>hp(i,n,e[s],t)),i.live&&(L0(i.ball,t,(n,s)=>i.events.push({type:"surface",surface:n,speed:s,pos:{...i.ball.pos}}),i.sand,i.court.width),i.players.forEach((n,s)=>{if(n.cooldown>0)return;const r=-i.ball.pos.z*(n.team===0?1:-1);if(r>(n.pose==="block"?.35:.12)){n.pose==="swing"&&!n.swung&&r<2.5&&n.poseTime+t>qe.activeUntil&&(n.swung=!0,i.events.push({type:"whiff",player:n.id,note:"Ball over the net"}));return}n.pose==="platform"||n.pose==="hands"||n.pose==="dive"?k0(i,n,e[s]):n.pose==="swing"?H0(i,n,t):n.pose==="block"&&F0(i,n)}))}const ks=(i,e)=>Math.atan2(e.x-i.x,-(e.z-i.z)),St=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z);function qn(i,e,t,n=!0){const s=t.x-i.pos.x,r=t.z-i.pos.z,a=Math.hypot(s,r);if(a>.04){const o=Math.min(1,a*3)/a;e.mx=s*o,e.mz=r*o}e.sprint=n&&a>1}function Hc(i,e,t,n,s=0){const r=Xt();r.yaw=ks(e.pos,t),r.apex=n;const a=Zt(i.ball,$e.height);if(!a)return r;const o=Math.sign(t.x-a.pos.x)||1;qn(e,r,{x:a.pos.x-o*$e.forward,z:a.pos.z}),r.yaw=o*Math.PI/2;const l=Math.max(.03,wi("set",St(a.pos,t))*Un.set.full);return r.set=a.t>.03+s&&a.t<.03+s+l,r.set&&(r.mx=o,r.mz=0),r}function ko(i,e,t,n=0){const s=Xt();s.yaw=ks(e.pos,t);const r=Zt(i.ball,Ft.height);if(!r)return s;const a=Math.hypot(i.ball.vel.x,i.ball.vel.z)||1,o={x:r.pos.x+i.ball.vel.x/a*Ft.forward,z:r.pos.z+i.ball.vel.z/a*Ft.forward};qn(e,s,o);const l=Math.max(.03,wi("pass",St(e.pos,t))*Un.pass.full);return s.hit=r.t>.06+n&&r.t<.06+n+(St(e.pos,o)<.4?l:Math.min(l,.16)),s}function G0(i,e,t){const n=Xt(),s=i.team===0?1:-1;return n.yaw=s===1?0:Math.PI,!i.grounded||i.squat>=0||(qn(i,n,{x:e,z:s*.55},!0),n.jump=t<=eu(0)&&t>.1&&Math.abs(i.pos.z)<1.2),n}const eu=i=>tt.jumpSquat+Math.sqrt(2*(tt.jumpBase+tt.jumpApproach*i)/Ge.gravity),tu=1;function up(i,e=tu){const t=Zt(i.ball,qe.reach+tt.jumpBase+tt.jumpApproach*e-.05);return t&&t.t-eu(e)}function fr(i,e,t=1/0,n=e){const s=(l,c,h)=>{const u=St(i,h)||1;return{x:l.x-(h.x-i.x)/u*c,z:l.z-(h.z-i.z)/u*c}},r=eu(tu),a=s(i,qe.forward,e),o=s(a,tt.sprint*(tt.carry*(r-tt.jumpSquat)+tt.jumpSquat),n);return{start:s(o,1.6,n),takeoff:o,under:a,jumpIn:t-r,t}}function xs(i,e,t=e){const n=Zt(i.ball,qe.reach+tt.jumpBase+tt.jumpApproach*tu-.05);return n&&fr(n.pos,e,n.t,t)}function fp(i,e,t=0){const n=St(i.pos,e.takeoff)||1,s=tt.sprint,r=Math.min(s,(i.vel.x*(e.takeoff.x-i.pos.x)+i.vel.z*(e.takeoff.z-i.pos.z))/n);return e.jumpIn<=n/s+(s-r)**2/(2*tt.accel*s)+t}const V0=.225;function dp(i,e,t,n="spike",s=0,r=t){const a=Xt();a.yaw=ks(e.pos,t);const o=xs(i,t,r);if(!o)return a;if(!e.grounded||e.squat>=0){const l=wi(n,Math.abs(t.z),i.court)*Un[n].full,c=o.t-qe.contactAt-s;return a[n==="spike"?"hit":"set"]=c>0&&c<=Math.max(.02,l),a.mx=Math.sign(o.under.x-e.pos.x-e.vel.x*o.t),a.mz=Math.sign(o.under.z-e.pos.z-e.vel.z*o.t),a}if(o.jumpIn<=0)a.jump=!0;else if(fp(e,o)){qn(e,a,o.under),a.sprint=!0;const l=Math.hypot(a.mx,a.mz)||1;a.mx/=l,a.mz/=l}else qn(e,a,o.start);return a}const Zo={spike:{title:"Spike",goal:"Your setter puts it up. Run in, jump, and hit the ring."},pass:{title:"Pass",goal:"Get behind the serve, stop, and pass to the ring."},set:{title:"Set",goal:"Get under the ball, hold F, pick a side with A or D, release."},attack:{title:"Pass + Spike",goal:"Pass the serve to your setter, then attack."}},ns={x:1.2,z:1.3},ua=1.1;class W0{constructor(e,t=Math.random){this.name=e,this.rnd=t;const n=e==="set"?{x:1.2,z:2.4}:e==="spike"?{x:-2.2,z:4.2}:{x:-1,z:5.4};this.w=yl([wa(0,0,n.x,n.z),wa(1,0,ns.x,ns.z)]),this.nextTarget()}name;rnd;w;target={x:0,z:-5.5};attempts=0;made=0;streak=0;best=0;wait=1;touches=[];ended=!1;onResult=()=>{};get title(){return Zo[this.name].title}get goal(){return Zo[this.name].goal}involved=!0;get board(){return{big:`${this.made} / ${this.attempts}`,small:`Streak ${this.streak}   Best ${this.best}`}}get attacking(){return this.name==="spike"||this.name==="attack"}get attackPhase(){return this.name==="spike"||this.name==="attack"&&this.touches.includes(0)}get next(){const e=this.touches.length;return!this.w.live||this.ended?null:e===0?this.name==="spike"?null:this.name==="set"?"set":"pass":this.attacking&&this.touches[e-1]===1?"spike":null}myspot(e){const t=this.touches.length;return this.w.live&&!this.ended&&t===0&&this.name!=="spike"?this.standSpot(e):null}standSpot(e){const t=this.w.ball,n=this.touches[this.touches.length-1],s=this.touches.length,r=()=>Zt(t,Ge.radius)?.pos??null;if(this.ended||t.pos.y<.5)return null;const a=this.name==="set"?"set":this.name==="pass"?"pass":this.name==="spike"?s===0?"botset":n===1?"spike":null:s===0?"pass":s===1&&n===0?"botset":n===1?"spike":null;if(!a||s>0&&!this.attacking)return r();const o=a==="pass"?Ft.height:a==="spike"?qe.reach+tt.jumpBase:$e.height,l=Zt(t,o)?.pos;if(!l)return r();const c=a==="pass"?Ft.forward:a==="spike"?qe.forward:a==="set"?$e.forward:0,h=this.w.players[0],u=h.pose==="hands"?Math.sign(h.aim):Zh(h.team,e),f=a==="pass"?t.vel.x:a==="set"?-u:-Math.sin(e),d=a==="pass"?t.vel.z:a==="set"?0:Math.cos(e),p=Math.hypot(f,d)||1;return{x:l.x+f/p*c,z:l.z+d/p*c}}setSpot={x:-3,z:1.15};pickSetSpot(){const e=this.w.players[0].pos.x,t=ns.x,n=e<t?-1:1;this.setSpot={x:_e(Math.abs(e-t)<1.6?t+n*1.6:e,-3.4,3.4),z:1.15}}spikeGuide(){if(!this.w.live||this.ended||!this.attackPhase)return null;const e=this.touches.length;return this.touches[e-1]===1?xs(this.w,this.target):e===(this.name==="spike"?0:1)?fr(this.setSpot,this.target):null}needed(e){if(e==="serve"||e==="block")return null;if(e==="spike"||e==="tip")return this.attacking?wi(e,-this.target.z):null;const t=this.w.players[0].pos,n=this.name==="attack"?ns:this.target;return this.name==="spike"?null:wi(e,Math.hypot(n.x-t.x,n.z-t.z))}range(e,t){return e+(t-e)*this.rnd()}nextTarget(){this.target=this.attacking?{x:this.range(-2.8,2.8),z:this.range(-6.8,-5)}:this.name==="pass"?{...ns}:{x:this.rnd()<.5?-3:3,z:1.1}}feed(){const e=this.w,t=e.ball=$a();if(e.boost=Yh(),this.touches=[],this.ended=!1,this.nextTarget(),this.pickSetSpot(),e.live=!0,this.name==="spike"||this.name==="set"){t.pos=ke(this.range(-1,1),1.2,7.4);const o=this.name==="spike"?ns:{x:this.range(0,2),z:this.range(1.2,2.6)};t.vel=_l(t.pos,ke(o.x,$e.height,o.z),4.6);return}const n=e.players[0].pos,s=ke(_e(n.x+this.range(-1.8,1.8),-3.3,3.3),.85,_e(n.z+this.range(-1.5,1),3.8,7));t.pos=ke(this.range(-2.5,2.5),2.7,-8.6);let r=this.range(15,17.5),a=Sr(t.pos,s,r,0);for(;(a.netY??0)<lt.netHeight+.35&&r>11.5;)a=Sr(t.pos,s,r-=.4,0);t.vel=a.vel,t.wobble=1,t.seed=this.range(0,6)}finish(e,t){this.ended||(this.ended=!0,this.wait=1.5,this.attempts++,e?(this.made++,this.streak++,this.best=Math.max(this.best,this.streak)):this.streak=0,this.onResult({good:e,text:t}))}botInput(e){const t=this.w,n=t.players[1],s=this.touches[this.touches.length-1];if(!this.ended&&(this.name==="spike"?this.touches.length===0:this.name==="attack"&&s===0&&this.touches.length===1)&&t.live)return Hc(t,n,this.setSpot,e.apex);const a=Xt();return a.yaw=ks(n.pos,t.players[0].pos),qn(n,a,this.name==="spike"||this.name==="attack"?ns:{x:-5.4,z:5},!1),a}demoInput(){const e=this.w.players[0],t=Xt();t.yaw=ks(e.pos,this.target);const n=this.name==="spike"?{x:-2.2,z:4.2}:this.name==="set"?{x:1.2,z:2.4}:{x:-1,z:5.4};return!this.w.live||this.ended?(qn(e,t,n,!1),t):this.name==="set"?this.touches.length?t:Hc(this.w,e,this.target,$e.apexDefault):this.name!=="spike"&&!this.touches.length?ko(this.w,e,ns):this.name==="pass"?t:this.touches[this.touches.length-1]===1?dp(this.w,e,this.target):(qn(e,t,this.spikeGuide()?.start??{x:-2.2,z:4.2}),t)}tick(e,t){const n=this.w;(!n.live||this.ended)&&(this.wait-=t,this.wait<=0&&this.feed()),Qh(n,[e,this.botInput(e)],t);const s=n.events;n.events=[];for(const r of s)if(r.type==="touch"){if(this.touches.push(r.player),this.name==="attack"&&r.player===0&&this.touches.length===1&&this.pickSetSpot(),r.player===0&&!this.attacking&&!this.ended){const a=Zt(n.ball,this.name==="pass"?$e.height:2.9),o=a?Math.hypot(a.pos.x-this.target.x,a.pos.z-this.target.z):99;this.finish(o<ua,o<ua?"On target":o<20?`${o.toFixed(1)} m off`:"Shanked")}}else if(r.type==="surface"&&r.surface==="floor"&&!this.ended){const{x:a,z:o}=r.pos,l=Ge.radius;this.touches.includes(0)?o>0?this.finish(!1,this.attackPhase&&this.touches[this.touches.length-1]===0&&this.touches.length>1?"Into the net":"Dropped"):Math.abs(a)>lt.width/2+l||o<-lt.halfLength-l?this.finish(!1,"Out"):this.finish(!0,Math.hypot(a-this.target.x,o-this.target.z)<ua?"Bullseye":"In"):this.finish(!1,"No touch")}return s}}class pp{constructor(e){this.s=e}s;get mine(){return this.s.phase==="rally"&&this.s.plan?.actor===0?this.s.plan.kind:null}get next(){return{pass:"pass",free:"pass",set:"set",hit:"spike",leave:null}[this.mine??"leave"]}get involved(){return this.mine!==null&&this.mine!=="leave"}get say(){const{phase:e,server:t,plan:n,mate:s,crew:r}=this.s;if(e==="serve")return t===0?"Your serve: hold left click, let go to hit":"";if(r?.moved)return`Rotate! You're ${r.moved}${t===0?", and you serve":r.moved==="at the net"?". You set and block":""}`;if(e!=="rally"||!n)return"";const{team:a,actor:o,kind:l}=n;return a===1?this.s.mateBlocks?"I'll block, you cover":"":l==="leave"?"Out! Let it go":o!==0&&r?l==="set"?"Get ready to hit":l==="pass"?`Mine! ${r.youSet?"You set next":"Get ready to hit"}`:"Mine! Cover me":o!==0?l==="set"?"Get ready to hit":s?`${s}'s ball${l==="pass"?". You set next":""}`:l==="pass"?"Mine! You set next":"Mine!":{pass:"Yours! Pass it",set:r?"Yours! Set a hitter":s?`Set it to ${s}`:"Set it to me",hit:"Hit it!",free:"Get it over the net"}[l]}myspot(e){const t=this.mine;if(t!=="pass"&&t!=="set"&&t!=="free")return null;const n=this.s.w.ball,s=Zt(n,t==="set"?$e.height:Ft.height)?.pos;if(!s)return null;if(t==="set"){const a=this.s.w.players[0],o=a.pose==="hands"?Math.sign(a.aim):Zh(0,e);return{x:s.x-o*$e.forward,z:s.z}}const r=Math.hypot(n.vel.x,n.vel.z)||1;return{x:s.x+n.vel.x/r*Ft.forward,z:s.z+n.vel.z/r*Ft.forward}}spikeGuide(){const e={x:0,z:-5.5},{w:t,phase:n,plan:s,setSpot:r,crew:a}=this.s;return this.mine==="hit"?xs(t,e):n==="rally"&&s?.team===0&&s.actor!==0&&s.kind==="set"?fr(a?.lane??r,e):null}needed(e){const{w:t,crew:n,setSpot:s}=this.s,r=t.players[0].pos,a=t.players[1].pos;return e==="pass"?this.mine==="free"?wi("pass",r.z+5):wi("pass",St(r,n?.passTo??{x:_e(a.x*.45,-1.2,1.2),z:1.7})):e==="set"?wi("set",Math.max(1.7,Math.abs((n?s.x:a.x<r.x?-2.7:2.7)-r.x))):e==="serve"?wi("serve",7,t.court):null}}const jo=(i,e)=>i<e?0:1,Gr=(i,e)=>Array.from({length:e},(t,n)=>i*e+n),Xl=(i,e,t=1)=>jo(i,e)*e+(i+t+e)%e,Ho={easy:{react:.42,timing:.07,aim:1.25,sense:.15,pace:.8,block:.3},normal:{react:.28,timing:.032,aim:.65,sense:.55,pace:.92,block:.65},hard:{react:.17,timing:.018,aim:.35,sense:.95,pace:1,block:.95}},io={slow:.2,misread:1.2,lean:.2,dodge:.7},is=(i,e)=>{let t=i[0],n=1/0;for(const s of i){const r=e(s);r<n&&(n=r,t=s)}return t},tf=i=>i>=0?0:1,Rn=i=>i===0?1:-1,nf=(i,e,t=0)=>Math.abs(e.x)<=i.width/2+t&&Math.abs(e.z)<=i.halfLength+t,mp={2:[[-2,5.1],[2,5.1]],3:[[2.3,5.9],[.9,2.3],[-2.3,5.9]]},X0=1,q0=["back right","at the net","back left"],gp=(i,e,t)=>e===2?i%e:(i-t+e)%e,xp=Object.keys(mp).map(Number),vp=(i,e,t)=>{const[n,s]=mp[e][gp(i,e,t)],r=Rn(jo(i,e));return{x:n*r,z:s*r}};function Gc(i,e,t,n=2,s=0){const r=vp(i,n,s);return t!=="over"&&e===i?{x:r.x*.7,z:Math.sign(r.z)*(vl(n).halfLength+fn.behind+.3)}:r}function _p(i,e,t){const n={...Xt(),yaw:e.yaw,apex:e.apex};return qn(i,n,t),n}class yp{constructor(e,t=Math.random,n=2){this.level=e,this.rnd=t,this.size=n;const s=Array.from({length:n*2},(a,o)=>o),r=Ho[e==="easy"||n>2&&e==="normal"?"normal":"hard"];this.nextServer=[0,n],this.w=yl(s.map(a=>{const o=this.base(a);return wa(a,jo(a,n),o.x,n===2?Math.sign(o.z)*5:o.z)}),vl(n)),this.skills=s.map(a=>a===0?Ho.normal:a<n?r:Ho[e]),this.used=s.map(Xt)}level;rnd;size;title="You vs CPU";target=null;w;score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};count=0;last=-1;lastTeam=0;lastKind="serve";netSince=!1;wait=.6;nextServer;prevZ=0;served=0;serveAim=null;read=null;skills;humans=new Set([0]);stats={touches:0,rallies:0,reasons:{}};onPoint=()=>{};spread(e){return e*(this.rnd()+this.rnd()+this.rnd()-1.5)*1.15}team(e){return jo(e,this.size)}mates(e){return Gr(this.team(e),this.size).filter(t=>t!==e)}get wide(){return this.w.court.width/lt.width}get extra(){return this.w.court.halfLength-lt.halfLength}lead(e){return this.team(this.server)===e?this.server:Xl(this.nextServer[e],this.size,-1)}front(e){return Xl(this.lead(e),this.size,X0)}base(e){return vp(e,this.size,this.lead(this.team(e)))}home(e){return Gc(e,this.server,this.phase,this.size,this.lead(this.team(e)))}get formation(){return this.size===2?null:Gr(0,this.size).map(e=>({id:e,...this.base(e)}))}think(){const e=this.w.ball,t=Zt(e,Ge.radius)?.pos;if(!t||this.phase!=="rally"){this.plan=null;return}const n=tf(t.z),s=n!==this.lastTeam,r=s?0:this.count;if(!s&&this.lastKind==="serve"||r>=3){this.plan=null;return}const a=p=>this.skills[p],o=Zt(e,Ft.height)?.pos??t;let l;if(r===0)l=is(Gr(n,this.size),p=>St(this.w.players[p].pos,o)+St(this.base(p),o)*.35),this.setter=this.pickSetter(l);else if(r===1)l=is(this.mates(this.last),p=>St(this.w.players[p].pos,o)-(p===this.setter?2.5:0));else{const p=xs(this.w,{x:0,z:-Rn(n)*5.5})?.takeoff??o;l=is(this.mates(this.last),x=>St(this.w.players[x].pos,p)-(x===this.hitter?1.5:0))}const c=a(l),h=Rn(n),u=this.w.players[l],f={team:n,actor:l,kind:"pass",at:this.w.time+(s?c.react+(this.size>2&&this.lastKind==="spike"?io.slow:0):c.react*.4),target:{x:0,z:0},shot:"spike",early:this.spread(c.timing)};if(r===0)nf(this.w.court,t,Ge.radius+.25-c.sense*.15+this.spread(.35*(1-c.sense)))||(f.kind="leave"),f.target={x:this.passTo(l).x+this.spread(c.aim*.5),z:h*1.7+this.spread(c.aim*.4)};else if(r===1)this.pickAttack(u),f.kind="set",f.target={x:_e(this.setSpot.x+this.spread(c.aim*.35),-3.7*this.wide,3.7*this.wide),z:this.setSpot.z};else{const p=this.chooseShot(u,c),x=xs(this.w,p.at,this.runTo(n,p.at)),m=x&&x.under,g=x?St(u.pos,x.takeoff)/(tt.sprint*c.pace)+.12-x.jumpIn:9,v=m&&g<.22&&Math.abs(m.x)<4.8*this.wide&&m.z*h>.4&&m.z*h<4.2;f.kind=v?"hit":"free",f.shot=p.kind,f.target=v?{x:p.at.x+this.spread(c.aim),z:p.at.z+this.spread(c.aim)}:{x:this.spread(2.2),z:-h*(5.2+this.spread(1.2))},f.early=this.spread(c.timing)*1}this.plan=f,this.adjusted=!1;const d=1-n;(this.size===2?f.kind==="set":f.kind==="hit")?this.prepareDefense(d,this.size===2?this.hitter:l):f.kind!=="hit"&&(this.read=null)}pickSetter(e){const t=this.front(this.team(e));return t!==e?t:is(this.mates(e),n=>St(this.w.players[n].pos,{x:0,z:Rn(this.team(n))*1.7}))}passTo(e){const t=Rn(this.team(e));return this.size>2?{x:t*.9,z:t*1.7}:{x:_e(this.w.players[this.setter].pos.x*.45,-1.2,1.2),z:t*1.7}}pickAttack(e){const t=this.w.players,n=this.mates(e.id).sort((a,o)=>t[a].pos.x-t[o].pos.x),s=this.skills[e.id];this.lanes=new Map(n.map((a,o)=>[a,this.spotFor(t[a],e,n.length===1?void 0:o===0?-1:1)])),this.hitter=n.length===1?n[0]:is(n,a=>{const o=this.lanes.get(a),l=Math.min(3,...t.filter(c=>c.team!==e.team&&Math.abs(c.pos.z)<2).map(c=>Math.abs(c.pos.x-o.at.x)));return(o.apex-$e.apexDefault)*1.2-s.sense*l*.5-this.rnd()*1.6-(this.humans.has(a)?.4:0)});const r=this.lanes.get(this.hitter);this.setSpot=r.at,this.setApex=r.apex}prepareDefense(e,t){const n=Gr(e,this.size),s=this.w.players,r=Rn(e),a=u=>Math.abs(s[u].pos.x-this.setSpot.x),o=[],l=n.filter(u=>!this.humans.has(u)),c=n.some(u=>this.humans.has(u)&&s[u].pos.z*r<2.5);if(l.length&&!c){const u=is(l,f=>a(f)+(this.size>2?s[f].pos.z*r:0));this.rnd()<this.skills[u].block&&o.push(u)}const h=this.skills[l[0]??n[0]];this.read={by:e,hitter:t,blockers:o,error:this.spread(3.4*(1-h.sense)+(this.size>2?io.misread:.5)),late:this.spread(h.timing*2),seen:null}}expected(){const e=this.read,t=this.plan;if(!e)return null;const n=this.w.players[e.hitter],s=t?.actor===e.hitter&&t.kind==="hit"?xs(this.w,t.target):null,r=s?s.under:this.setSpot;let a={x:0,z:-Rn(n.team)*5.2};s&&!this.humans.has(e.hitter)?a=e.seen??={...t.target}:s&&(a=e.seen??Ir("spike",r,n.team,this.used[e.hitter].yaw,.75,this.w.court),(n.squat>=0||!n.grounded)&&(e.seen??=a)),a={x:_e(a.x+e.error,-this.w.court.width/2,this.w.court.width/2),z:_e(a.z+e.error*.4,.5-this.w.court.halfLength,this.w.court.halfLength-.5)};const o=Math.abs(r.z)/(Math.abs(r.z)+Math.abs(a.z)||1);return{at:a,t:s?s.t:9,x:r.x+(a.x-r.x)*o}}used;adjust(e,t){const n=this.plan,s=this.read;this.adjusted=!0;const r=s?.blockers.length?this.w.players[s.blockers[0]]:null;if(!r||this.rnd()>(.25+t.sense*.6)*(this.size>2?io.dodge:1))return;const a=-Rn(e.team),o=e.pos,l=[-3.1*this.wide,3.1*this.wide,0].map(c=>{const h=a*6,u=Math.abs(o.z)/(Math.abs(o.z)+6);return{x:c,z:h,clear:Math.abs(o.x+(c-o.x)*u-r.pos.x)}}).sort((c,h)=>h.clear-c.clear)[0];l.clear>.45?(n.target={x:l.x+this.spread(t.aim),z:l.z+this.spread(t.aim)},n.shot="spike"):(n.target={x:_e(r.pos.x*-.6,-2.5,2.5)+this.spread(t.aim),z:a*(3+this.spread(t.aim*.5))},n.shot="tip")}adjusted=!1;spotFor(e,t,n){const s=Rn(e.team),r=Zt(this.w.ball,$e.height)?.pos??t.pos,a=n??(e.pos.x<r.x?-1:1),o=3.4*this.wide,l=this.humans.has(e.id)?e.pos.x:a*2.7*this.wide;let c=(n?(l-r.x)*a:Math.abs(l-r.x))<1.7?r.x+a*1.7:l;Math.abs(c)>o&&(c=Math.abs(r.x+a*1.2)<=3.6*this.wide?_e(c,-o,o):r.x-a*1.8);const h={x:c,z:s*1.15},u=fr(h,{x:c*.4,z:-s*5.5}).start,f=Zt(this.w.ball,$e.height)?.t??.5,d=St(e.pos,u)/5+(e.pose==="dive"?Bn.duration-e.poseTime:0)-f;return d>.6&&Math.abs(c-e.pos.x)>2.2&&(h.x=Math.abs(r.x-(c+e.pos.x)/2)>1.4?(c+e.pos.x)/2:c),{at:h,apex:_e($e.apexDefault+Math.max(0,d)*1.8,$e.apexDefault,$e.apexMax)}}chooseShot(e,t){const n=-Rn(e.team),s=this.w.players.filter(l=>l.team!==e.team);let r={at:{x:0,z:n*5.5},kind:"spike"},a=-9;const o=this.w.court.halfLength/lt.halfLength;for(const[l,c,h,u]of[[-3,6.5,"spike",.5],[3,6.5,"spike",.5],[0,6.7,"spike",.3],[-3,4.6,"spike",.3],[3,4.6,"spike",.3],[0,5,"spike",0],[-2.2,2.4,"tip",.9],[2.2,2.4,"tip",.9]]){const f=l*this.wide,d=h==="tip"?c:c*o,p={x:f,z:n*d},x=Math.min(...s.map(g=>St(g.pos,p))),m=t.sense*(x-u)+(1-t.sense)*(2-Math.hypot(f,d-5)*.4)+this.rnd()*1.6;m>a&&(a=m,r={at:p,kind:h})}return r}bot(e){const t=this.w,n=t.players[e],s=Xt(),r=this.skills[e],a=this.plan,o=this.team(e);if(s.yaw=ks(n.pos,t.ball.pos),this.phase==="dead"||this.phase==="over")return qn(n,s,this.home(e),St(n.pos,this.home(e))>2.5),s;if(this.phase==="serve"){if(this.server!==e)return qn(n,s,this.base(e),!1),s;this.serveAim&&t.time-this.serveAim.from>1.4+this.serveAim.hold&&(this.serveAim=null),this.serveAim??=this.chooseServe(e,r),s.yaw=ks(n.pos,this.serveAim.at);const u=t.time-this.serveAim.from-.9;return s.hit=u>0&&u<this.serveAim.hold,s}if(n.pose==="serve")return s;const l=a?.team===o&&a.actor===e;if(a&&l&&t.time>=a.at&&a.kind!=="leave")return this.slow(n,this.play(n,a),r);if(a&&l)return s;const c=this.read?.by===o?this.expected():null;if(c&&this.read.blockers.includes(e))return this.slow(n,G0(n,_e(c.x,-3.8*this.wide,3.8*this.wide),c.t+.03+this.read.late),r);if(this.size>2){const u=this.place(e,c);return qn(n,s,u,St(n.pos,u)>1.5),this.slow(n,s,r)}let h=this.base(e);if(c&&this.read.blockers.length&&(h={x:_e(c.x*-.45,-2.2,2.2),z:Rn(o)*5.4}),c&&c.t<.1+.35*r.sense&&(this.read.blockers.length||St(c.at,n.pos)<St(c.at,this.w.players[this.mates(e)[0]].pos))&&(h={x:h.x+(c.at.x-h.x)*.75,z:h.z+(c.at.z-h.z)*.75}),a&&a.team===o&&a.kind!=="leave"&&t.time>=a.at){const u=Rn(o),f=this.w.players[a.actor];a.kind==="pass"?h={x:a.target.x,z:u*2.2}:a.kind==="set"?h=fr(this.setSpot,{x:this.setSpot.x*.4,z:-u*5.5}).start:h={x:_e(f.pos.x*-.35,-2,2),z:u*4.4}}return qn(n,s,h,St(n.pos,h)>1.5),this.slow(n,s,r)}runTo(e,t,n=this.setSpot.x){return this.size===2?t:{x:n*.4,z:-Rn(e)*5.5}}place(e,t){const n=this.w,s=n.players,r=this.team(e),a=Rn(r),o=this.plan,l=this.base(e),c=this.skills[e];let h=l;const u=(f,d)=>((f+.5)/d-.5)*n.court.width;if(o?.team===r&&o.kind!=="leave"){const f=this.mates(o.actor).sort((p,x)=>s[p].pos.x-s[x].pos.x),d=f.indexOf(e);if(n.time<o.at)h=l;else if(o.kind==="pass"){const p=f.filter(x=>x!==this.setter);h=e===this.setter?{x:this.passTo(o.actor).x,z:a*2.2}:{x:(p.indexOf(e)===0?-1:1)*3*this.wide,z:a*4.3}}else if(o.kind==="set"){const p=this.lanes.get(e)?.at;p&&(h=fr(p,this.runTo(r,p,p.x)).start)}else{const p=s[o.actor].pos,x=is(f,m=>St(s[m].pos,p));h=e===x?{x:p.x*.55,z:a*3.3}:{x:u(d,f.length)*.5-p.x*.15,z:a*5.8}}}else if(t){const f=Gr(r,this.size).filter(d=>!this.read.blockers.includes(d)).sort((d,p)=>s[d].pos.x-s[p].pos.x);h={x:u(f.indexOf(e),f.length)*.95-(this.read.blockers.length?_e(t.x*.25,-.8,.8):0),z:a*5.9},t.t<.1+io.lean*c.sense&&e===is(f,d=>St(s[d].pos,t.at))&&(h={x:h.x+(t.at.x-h.x)*.75,z:h.z+(t.at.z-h.z)*.75})}else o&&o.team!==r&&e===this.front(r)&&(h={x:_e(n.ball.pos.x*.35,-1.5,1.5),z:a*1});for(const f of this.humans)if(f!==e&&this.team(f)===r&&St(s[f].pos,h)<1.4){const p=Math.sign(h.x-s[f].pos.x)||Math.sign(s[e].pos.x-s[f].pos.x)||1;h={x:_e(s[f].pos.x+p*1.6,-n.court.width/2,n.court.width/2),z:h.z}}return h}claim(){const e=this.plan,t=this.w;if(!(this.size===2||!e||this.phase!=="rally"||e.kind==="leave"||this.humans.has(e.actor)))for(const n of this.humans){const s=t.players[n];if(s.team!==e.team||n===this.last)continue;const r=!s.grounded||s.squat>=0,a=r?e.kind==="hit"?xs(t,e.target)?.under:null:s.holding?Zt(t.ball,s.latched==="hands"?$e.height:Ft.height)?.pos:null;if(!(!a||St(s.pos,a)>1.3)){e.actor=n,e.kind==="pass"?this.setter=this.pickSetter(n):e.kind==="set"&&this.pickAttack(s);return}}}slow(e,t,n){return e.grounded&&!t.set&&(t.mx*=n.pace,t.mz*=n.pace),t}play(e,t){const n=this.w,s=this.skills[e.id];if(t.kind==="pass"||t.kind==="free")return ko(n,e,t.target,t.early);if(t.kind==="hit"&&e.squat>=0&&!this.adjusted&&this.adjust(e,s),t.kind==="hit"&&e.grounded&&e.squat<0){const l=xs(n,t.target,this.runTo(t.team,t.target)),c=l?St(e.pos,l.under)-tt.sprint*.95*l.t:9;if(!l||l.jumpIn<.05&&(c>.1||St(e.pos,l.takeoff)>1.1))return t.kind="free",t.target={x:this.spread(2),z:-Rn(this.team(e.id))*5.5},ko(n,e,t.target,t.early)}if(t.kind==="hit")return dp(n,e,t.target,t.shot,t.early,this.runTo(t.team,t.target));const r=Zt(n.ball,$e.height),a=this.humans.has(this.hitter)?Math.max(this.used[this.hitter].apex,this.setApex):this.setApex;return(r?St(e.pos,r.pos)/(tt.sprint*s.pace)+.25<r.t||e.pose==="hands"||St(e.pos,r.pos)<.7&&r.t>.15:!1)&&Math.abs(r.pos.x-t.target.x)>.8?Hc(n,e,t.target,a,t.early):ko(n,e,t.target,t.early)}chooseServe(e,t){const n=-Rn(this.team(e)),s=this.w.players.filter(o=>o.team!==this.team(e)),a={x:(this.rnd()<.5*t.sense?(s[0].pos.x+s[1].pos.x)/2:(this.rnd()-.5)*5.6*this.wide)+this.spread(t.aim*.6),z:n*_e(5+t.sense*1.7+this.extra+this.spread(t.aim*1.1),3,9+this.extra)};return{at:a,from:this.w.time,hold:Math.max(.05,wi("serve",Math.abs(a.z),this.w.court)*Un.serve.full)}}setApex=$e.apexDefault;rotated=!1;setter=1;hitter=0;lanes=new Map;get goal(){return`${{easy:"Easy",normal:"Normal",hard:"Hard"}[this.level]} opponents. First to ${na.points}, win by ${na.winBy}.`}get board(){return{big:`${this.score[0]} - ${this.score[1]}`,small:"Red        Blue"}}get crew(){return this.size===2?null:{youSet:this.setter===0,lane:this.lanes.get(0)?.at??this.setSpot,passTo:this.passTo(0),moved:this.rotated&&this.phase==="dead"?q0[gp(0,this.size,this.lead(0))]:null}}mate;coach=new pp(this);get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){return this.coach.spikeGuide()}needed(e){return this.coach.needed(e)}blocks(e){return this.read?.blockers.includes(e)??!1}get mateBlocks(){return this.mates(0).some(e=>this.blocks(e))}demoInput(){return this.bot(0)}get walking(){return this.phase==="dead"&&this.wait<1.2}award(e,t){if(this.phase!=="rally")return;this.phase="dead",this.rotated=e===0&&this.team(this.server)===1,this.wait=2.2,this.plan=null,this.score[e]++,this.stats.rallies++,this.stats.reasons[t]=(this.stats.reasons[t]??0)+1,e!==this.team(this.server)&&(this.nextServer[this.team(this.server)]=Xl(this.server,this.size),this.server=this.nextServer[e]);const[n,s]=this.score;Math.max(n,s)>=na.points&&Math.abs(n-s)>=na.winBy&&(this.phase="over"),this.onPoint({winner:e,reason:t,by:this.last})}startServe(){const e=this.w;this.phase="serve",this.served=e.time,this.serveAim=null,this.count=0,this.last=-1,this.netSince=!1,this.plan=null,this.read=null;for(const t of e.players){const n=this.home(t.id);St(t.pos,n)>.8&&(t.pos.x=n.x,t.pos.z=n.z),t.id===this.server&&(t.charge=0)}e.live=!1,e.held=this.server,e.boost=Yh()}rally(e){const t=this.w.ball;let n=!1;for(const s of e){if(this.phase!=="rally")return;if(s.type==="touch"){const r=this.team(s.player),a=1-r,o=r===this.lastTeam&&this.count>0;if(this.stats.touches++,o&&s.player===this.last)return this.award(a,"Double touch");if(o&&this.count>=3)return this.award(a,"Four touches");if(s.kind==="block"){this.count=0,this.last=-1,this.lastTeam=r,this.lastKind="block",this.netSince=!1,n=!0,this.prevZ=t.pos.z,this.read=null;continue}(s.kind==="spike"||s.kind==="tip")&&(this.read=null),this.count=o?this.count+1:1,this.last=s.player,this.lastTeam=r,this.lastKind=s.kind,this.netSince=!1,n=!0}else if(s.type==="surface"){if(s.surface!=="floor"){this.netSince=!0,n=!0;continue}const r=tf(s.pos.z),a=this.lastTeam,o=1-a,l=this.lastKind==="serve";return nf(this.w.court,s.pos,Ge.radius)?r!==a?this.award(a,l?"Ace":this.lastKind==="spike"?"Kill":this.lastKind==="tip"?"Tip winner":this.lastKind==="block"?"Block":"Not returned"):this.award(o,l?"Serve in the net":this.netSince?"Into the net":this.lastKind==="block"?"Off the block":"Dropped"):this.award(o,l?"Serve out":this.lastKind==="block"?"Off the block":this.count>1||this.lastKind==="spike"||this.lastKind==="tip"?"Out":"Shanked")}}if(this.prevZ*t.pos.z<0&&this.lastKind!=="block"){const s=this.lastTeam,r=1-s;if(t.pos.y<lt.netHeight-.1)return this.award(r,"Under the net");if(Math.abs(t.pos.x)>this.w.court.width/2+.05)return this.award(r,"Outside the antenna")}this.prevZ=t.pos.z,n&&this.think()}tick(e,t){return this.advance({0:e},t)}delay(e){this.wait=e}get untilServe(){return this.wait}serveLimit=1/0;advance(e,t){const n=this.w;for(const a of this.humans)this.used[a]=e[a]??Xt();this.phase==="dead"&&(this.wait-=t,this.wait<=0&&this.startServe()),this.claim();const s=this.phase==="serve"&&n.time-this.served>this.serveLimit;this.used=this.used.map((a,o)=>!this.humans.has(o)||s&&this.server===o?this.bot(o):this.walking?_p(n.players[o],a,this.home(o)):a),Qh(n,this.used,t),this.phase==="serve"&&n.held===null&&(this.phase="rally",this.lastTeam=this.team(this.server),this.lastKind="serve",this.count=0,this.prevZ=n.ball.pos.z);const r=n.events;return n.events=[],this.phase==="rally"&&this.rally(r),r}}const Mp=(()=>{let i=1;for(const e of JSON.stringify(R0))i=i*31+e.charCodeAt(0)>>>0;return`5-${i.toString(36)}`})(),sf=["ready","platform","hands","swing","serve","block","dive"],$0=["pass","set","spike","tip","serve","block"],Y0=["serve","rally","dead","over"],K0=["pass","set","hit","free","leave"],Sp=1,bp=2;class Ka{v;o=0;reading;constructor(e){this.reading=!!e,this.v=new DataView(e??new ArrayBuffer(8192))}u8(e){const t=this.o++;return this.reading||this.v.setUint8(t,e),this.v.getUint8(t)}i8(e){const t=this.o++;return this.reading||this.v.setInt8(t,_e(Math.round(e),-128,127)),this.v.getInt8(t)}i16(e){const t=this.o;return this.o+=2,this.reading||this.v.setInt16(t,_e(Math.round(e),-32767,32767)),this.v.getInt16(t)}u32(e){const t=this.o;return this.o+=4,this.reading||this.v.setUint32(t,e),this.v.getUint32(t)}f(e){const t=this.o;return this.o+=4,this.reading||this.v.setFloat32(t,e),this.v.getFloat32(t)}bits(...e){const t=this.u8(e.reduce((n,s,r)=>n|(s?1<<r:0),0));return e.map((n,s)=>!!(t&1<<s))}one(e,t){const n=e[this.u8(e.indexOf(t))];if(n===void 0)throw new Error("bad packet");return n}vec(e){e.x=this.f(e.x),e.y=this.f(e.y),e.z=this.f(e.z)}json(e){if(this.reading)return JSON.parse(new TextDecoder().decode(new Uint8Array(this.v.buffer,this.o)));const t=new TextEncoder().encode(JSON.stringify(e,(n,s)=>typeof s=="number"?Math.round(s*1e3)/1e3:s));if(this.o+t.length>this.v.byteLength){const n=new Uint8Array(this.o+t.length);n.set(new Uint8Array(this.v.buffer,0,this.o)),this.v=new DataView(n.buffer)}return new Uint8Array(this.v.buffer).set(t,this.o),this.o+=t.length,e}done(){return this.v.buffer.slice(0,this.o)}}const bl=i=>Math.atan2(Math.sin(i),Math.cos(i));function wl(i,e){[e.sprint,e.jump,e.hit,e.set]=i.bits(e.sprint,e.jump,e.hit,e.set),e.mx=i.i8(e.mx*127)/127,e.mz=i.i8(e.mz*127)/127;const t=Math.hypot(e.mx,e.mz);t>1&&(e.mx/=t,e.mz/=t),e.yaw=i.i16(bl(e.yaw)*1e4)/1e4,e.apex=_e(i.u8((e.apex-$e.apexMin)*40)/40+$e.apexMin,$e.apexMin,$e.apexMax)}function J0(i){const e={...i};return wl(new Ka,e),e}function Z0(i,e,t,n=0){const s=new Ka;s.u8(Sp),s.u32(i),s.u32(n),s.bits(e),s.u8(t.length);for(const r of t)wl(s,{...r});return s.done()}function j0(i){const e=new Ka(i);e.u8(0);const t=e.u32(0),n=e.u32(0),[s]=e.bits(!1),r=e.u8(0);if(r>40)throw new Error("bad packet");return{newest:t,away:s,seen:n,list:Array.from({length:r},()=>{const a=Xt();return wl(e,a),a})}}const Ls=(i,e)=>i.i16(Math.min(e,4)*8e3)/8e3,Vc=(i,e,t)=>{e.x=i.i16(e.x*t)/t,e.y=i.i16(e.y*t)/t,e.z=i.i16(e.z*t)/t};function Q0(i,e){Vc(i,e.pos,2e3),Vc(i,e.vel,1500);const t=i.i16(Math.atan2(e.face.x,-e.face.z)*1e4)/1e4;i.reading&&(e.face={x:Math.sin(t),y:0,z:-Math.cos(t)}),[e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy]=i.bits(e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy);const n=i.u8(sf.indexOf(e.pose)|(e.swing==="tip"?8:0)|(e.latched==="hands"?16:0)),s=sf[n&7];if(!s)throw new Error("bad packet");e.pose=s,e.swing=n&8?"tip":"spike",e.latched=n&16?"hands":"platform",e.squat=Ls(i,e.squat),e.poseTime=Ls(i,e.poseTime),e.cooldown=Ls(i,e.cooldown),e.charge=Ls(i,e.charge),e.dirIdle=Ls(i,e.dirIdle),e.latch=Ls(i,e.latch),e.since=Ls(i,e.since),e.runUp=i.i16(e.runUp*3e3)/3e3,e.power=i.i16(e.power*3e4)/3e4,e.aim=i.i16(bl(e.aim)*1e4)/1e4,e.dir.x=i.i16(e.dir.x*3e4)/3e4,e.dir.z=i.i16(e.dir.z*3e4)/3e4}function wp(i,e){if(i.u8(bp),e.round=i.u8(e.round),e.tick=i.u32(e.tick),e.margin=i.i8(e.margin),e.phase=i.one(Y0,e.phase),e.wait=i.f(e.wait),e.server=i.u8(e.server)&3,e.score=[i.u8(e.score[0]),i.u8(e.score[1])],e.blocker=i.i8(e.blocker),i.bits(!!e.plan)[0]){const r=e.plan??{team:0,actor:0,kind:"pass"};e.plan={team:i.u8(r.team)&1,actor:i.u8(r.actor)&3,kind:i.one(K0,r.kind)}}else e.plan=null;e.setSpot={x:i.f(e.setSpot.x),z:i.f(e.setSpot.z)};const t=e.w,n=t.ball;t.time=i.f(t.time),t.live=i.bits(t.live)[0];const s=i.i8(t.held??-1);t.held=s<0?null:s&3,i.vec(n.pos),i.vec(n.vel),Vc(i,n.spin,200),n.wobble=i.f(n.wobble),n.seed=i.f(n.seed),n.t=i.f(n.t),t.boost={team:i.u8(t.boost.team)&1,level:i.f(t.boost.level),from:i.one($0,t.boost.from)};for(const r of t.players)Q0(i,r);for(const r of e.used)wl(i,r);e.events=i.json(e.events)}const eg=i=>({...i,ball:{...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel},spin:{...i.ball.spin}},events:[],players:i.players.map(e=>({...e,pos:{...e.pos},vel:{...e.vel},face:{...e.face},dir:{...e.dir}}))});function tg(i){const e=new Ka;return wp(e,{...i,w:eg(i.w),used:i.used.map(t=>({...t}))}),e.done()}function ng(i){const e={round:0,tick:0,margin:0,phase:"dead",wait:0,server:0,score:[0,0],plan:null,setSpot:{x:0,z:0},blocker:-1,w:yl([0,1,2,3].map(t=>wa(t,t<2?0:1,0,0))),used:[Xt(),Xt(),Xt(),Xt()],events:[]};return wp(new Ka(i),e),e}const Qo=(i,e)=>i^e;function Tp(i,e){return e<2?i:{...i,mx:-i.mx,mz:-i.mz,yaw:bl(i.yaw+Math.PI)}}function ig(i,e){if(!e)return i;const t=e>=2,n=i.w,s=l=>l<0?l:Qo(l,e),r=l=>t?1-l:l,a=l=>{t&&(l.x=-l.x,l.z=-l.z)};[n.ball.pos,n.ball.vel,n.ball.spin,i.setSpot].forEach(a),t&&(n.ball.wobble=-n.ball.wobble),n.held!==null&&(n.held=s(n.held)),n.boost.team=r(n.boost.team);for(const l of n.players)l.id=s(l.id),l.team=r(l.team),[l.pos,l.vel,l.face,l.dir].forEach(a),t&&(l.aim=bl(l.aim+Math.PI));const o=l=>l.map((c,h)=>l[Qo(h,e)]);n.players=o(n.players),i.used=o(i.used.map(l=>Tp(l,e))),i.server=s(i.server),i.blocker=s(i.blocker),t&&(i.score=[i.score[1],i.score[0]]),i.plan&&(i.plan={...i.plan,team:r(i.plan.team),actor:s(i.plan.actor)});for(const{e:l,p:c}of i.events)l&&(l.type==="surface"?a(l.pos):l.player=s(l.player)),c&&(c.winner=r(c.winner),c.by=s(c.by));return i}const so=256,sg=24,rf=90,ql={ball:.1,others:.2,me:.08},rg=(i,e)=>ke(i.x-e.x,i.y-e.y,i.z-e.z);class Ep{constructor(e,t,n){this.seat=e,this.round=t,this.send=n}seat;round;send;title="Online match";size=2;formation=null;goal="First to 21, win by 2.";target=null;w=yl([0,1,2,3].map(e=>{const t=Gc(e,-1,"dead");return wa(e,e<2?0:1,t.x,t.z)}));score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};mateBlocks=!1;mate;onPoint=()=>{};away=!1;rate=1;stats={touches:0,snaps:0,corrections:0,jumps:0,late:0};now=0;base=null;fresh=!1;wait=0;mine=[];lastMine=Xt();queue=[];shown=[];seenEvent=0;margins=[];trustFrom=0;offBall=ke();offs=[ke(),ke(),ke(),ke()];coach=new pp(this);get ready(){return this.base!==null}get lead(){return this.base?this.now-this.base.tick:0}get walking(){return this.phase==="dead"&&this.wait<1.2}get board(){return{big:`${this.score[0]} - ${this.score[1]}`,small:"Red        Blue"}}get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){return this.coach.spikeGuide()}needed(e){return this.coach.needed(e)}demoInput(){return Xt()}get seen(){const e=(n,s)=>ke(n.x+s.x,Math.max(0,n.y+s.y),n.z+s.z),t=this.w;return{...t,ball:{...t.ball,pos:e(t.ball.pos,this.offBall)},players:t.players.map((n,s)=>({...n,pos:e(n.pos,this.offs[s])}))}}receive(e){const t=ig(ng(e),this.seat);if(t.round===this.round){this.stats.snaps++;for(const n of t.events)n.n>this.seenEvent&&(this.seenEvent=n.n,this.queue.push(n));this.base&&t.tick<=this.base.tick||(this.base||(this.now=t.tick+10),this.base=t,this.fresh=!0,this.pace(t))}}pace(e){if(e.tick<this.trustFrom)return;this.margins.push(e.margin),this.margins.length>60&&this.margins.shift(),e.margin<0&&this.stats.late++;const t=[...this.margins].sort((a,o)=>a-o),n=t[Math.floor(t.length*.05)],s=t.length,r=t[Math.floor(s*.25)];if(s>=4&&r<-4||s>=20&&n>16){const a=_e(this.now+4-(r<-4?r:n),e.tick+1,e.tick+rf);for(let o=this.now+1;o<=a;o++)this.mine[o%so]=this.lastMine;this.trustFrom=Math.max(this.now,a)+6,this.now=a,this.margins=[],this.rate=1,this.stats.jumps++}else this.rate=n<2?1+_e((3-n)*.012,0,.05):n>4?1-_e((n-3)*.008,0,.04):1}tick(e,t){if(!this.base)return[];this.fresh&&this.replay();const n=[];if(this.now-this.base.tick<rf){this.now++,this.lastMine=this.mine[this.now%so]=J0(e);for(const a of this.forward(this.now,t))this.isNews(this.now,a,!1)&&n.push(a)}if(this.now%2===0){const a=Math.min(sg,this.now),o=Array.from({length:a},(l,c)=>Tp(this.mine[(this.now-a+1+c)%so]??this.lastMine,this.seat));this.send(Z0(this.now,this.away,o,this.seenEvent))}const s=(a,o)=>{const l=Math.exp(-t/o);a.x*=l,a.y*=l,a.z*=l};s(this.offBall,ql.ball),this.offs.forEach((a,o)=>s(a,o?ql.others:ql.me));const r=this.queue;this.queue=[];for(const{at:a,e:o,p:l}of r.sort((c,h)=>c.at-h.at))o&&this.isNews(a,o,!0)&&n.push(o),l&&this.onPoint(l);return n}isNews(e,t,n){this.shown=this.shown.filter(r=>r.at>e-120);const s=this.shown.find(r=>r.sure!==n&&r.e.type===t.type&&Math.abs(r.at-e)<=(t.type==="surface"?40:28)&&(t.type==="surface"?r.e.surface===t.surface:r.e.player===t.player));if(s){if(!n)return!1;if(s.sure=!0,t.type==="touch"&&t.player===0){const r=s.e;if(r.note!==t.note||Math.abs(r.quality-t.quality)>.04)return this.stats.corrections++,t.fix=!0,!0}return!1}return t.type==="touch"&&t.player===0&&this.stats.touches++,this.shown.push({at:e,e:t,sure:n}),!0}replay(){const e=this.base,t=this.w;this.fresh=!1,this.now<e.tick&&(this.now=e.tick+4),e.w.sand=t.sand,this.w=e.w,this.phase=e.phase,this.wait=e.wait,this.server=e.server,this.score=e.score,this.plan=e.plan&&{at:0,target:{x:0,z:0},shot:"spike",early:0,...e.plan},this.setSpot=e.setSpot,this.mateBlocks=e.blocker===1&&!this.mate;for(let s=e.tick+1;s<=this.now;s++)this.forward(s,Qn);const n=(s,r,a,o)=>{const l=rg(r,a);s.x+=l.x,s.y+=l.y,s.z+=l.z,Wi(s)>o&&(s.x=s.y=s.z=0)};this.w.held!==null||t.held!==null?this.offBall=ke():n(this.offBall,t.ball.pos,this.w.ball.pos,4),this.w.players.forEach((s,r)=>n(this.offs[r],t.players[r].pos,s.pos,2.5))}forward(e,t){const n=this.w,s=this.base;this.phase==="dead"&&(this.wait-=t);const r=n.players.map((o,l)=>{const c=l===0&&!this.away?this.mine[e%so]??this.lastMine:ag(n,o,s.used[l]);if(!this.walking)return c;const h=Gc(Qo(l,this.seat),Qo(this.server,this.seat),this.phase),u=this.seat>=2?-1:1;return _p(o,c,{x:h.x*u,z:h.z*u})});Qh(n,r,t),this.phase==="serve"&&n.held===null&&(this.phase="rally");const a=n.events;return n.events=[],a.some(o=>o.type==="touch")&&(this.plan=null),a}}function ag(i,e,t){if(!(t.hit||t.set)||!e.grounded||i.held===e.id||!i.live)return t;const n=e.latched==="platform"?Ft:$e,s=i.ball,r=Math.hypot(s.pos.x-e.pos.x-e.face.x*n.forward,s.pos.y-n.height,s.pos.z-e.pos.z-e.face.z*n.forward);return e.cooldown>0||e.latch>0&&e.latch<Xa&&!e.holding||e.holding&&r<n.radius+Wi(s.vel)*.04?{...t,hit:!1,set:!1}:t}const og=2,lg=1.2;class cg{constructor(e,t,n,s=Math.random){this.round=t,this.clock=n,this.m=new yp(e,s),this.m.serveLimit=12,this.solo=this.m.skills,this.m.onPoint=r=>{this.tell({at:this.tickNo,p:{...r}}),this.onPoint(r)},this.m.delay(3)}round;clock;title="Online match";size=2;formation=null;target=null;m;tickNo=0;away=!1;easy=!1;onPoint=()=>{};log=[];count=0;solo;seats=[null,null,null,null];lastSent=-9;buttons="";get w(){return this.m.w}get goal(){return this.m.goal}get board(){return this.m.board}get score(){return this.m.score}get phase(){return this.m.phase}get server(){return this.m.server}get say(){return this.m.say}get walking(){return this.m.walking}get involved(){return this.m.involved}get next(){return this.m.next}myspot(e){return this.m.myspot(e)}standSpot(e){return this.m.standSpot(e)}spikeGuide(){return this.m.spikeGuide()}needed(e){return this.m.needed(e)}demoInput(){return Xt()}seat(e,t){this.seats[e]=t&&{feed:t,inputs:new Map,newest:0,last:Xt(),away:!0,heard:-9,margin:0,since:this.count}}teams(e,t){const n=Ho[this.m.level];this.m.mate=e,this.m.skills=t?[n,n,n,n]:[...this.solo]}present(e){const t=this.seats[e];return e===0?!this.away:!!t&&!t.away&&this.clock()-t.heard<lg}receive(e,t){const n=this.seats[e];if(!n)return;const{newest:s,away:r,list:a,seen:o}=j0(t);o<=this.count&&(n.since=Math.max(n.since,o)),!(s>this.tickNo+600)&&(a.forEach((l,c)=>{const h=s-a.length+1+c;h>this.tickNo&&n.inputs.set(h,l)}),s>=n.newest&&(n.newest=s,n.away=r),n.heard=this.clock())}tell(e){this.log.push({n:++this.count,...e}),this.log.length>60&&this.log.shift()}tick(e,t){const n=this.tickNo+1,s={0:e};this.m.humans.clear();for(let l=0;l<4;l++){const c=this.seats[l],h=this.present(l);if(h&&this.m.humans.add(l),this.m.w.players[l].easy=h&&this.easy,!c)continue;const u=c.inputs.get(n);u&&(c.last=u),c.inputs.delete(n),s[l]=c.last,c.margin=Math.min(c.margin,c.newest-n)}this.tickNo=n;const r=this.m.advance(s,t);for(const l of r)this.tell({at:n,e:l});const a=this.m.used.map(l=>+l.hit+2*+l.set+4*+l.jump).join(""),o=r.length>0||a!==this.buttons;return(n-this.lastSent>=og||o&&n-this.lastSent>=2)&&(this.lastSent=n,this.buttons=a,this.broadcast()),r}broadcast(){const e=this.m,t=[0,1,2,3].find(n=>e.blocks(n))??-1;for(const n of this.seats){if(!n||n.feed.backlog()>400)continue;const s={round:this.round,tick:this.tickNo,margin:n.margin,phase:e.phase,wait:e.untilServe,server:e.server,score:e.score,plan:e.plan,setSpot:e.setSpot,blocker:t,w:e.w,used:e.used,events:this.log.filter(r=>r.n>n.since)};n.feed.send(tg(s)),n.margin=127}}}const Wc=10,hg=["easy","normal","hard"],el=i=>(typeof i=="string"?i.replace(/[\p{C}\s]+/gu," ").trim().slice(0,12).trim():"")||"Player",Ap=()=>performance.now()/1e3,Xc=i=>{try{const e=JSON.parse(i);return e&&typeof e=="object"?e:null}catch{return null}};class Ja{constructor(e,t,n,s=Ap){this.code=e,this.clock=s,this.lobby={seats:[el(t),null,null,null],you:0,host:0,pings:[null,null,null,null],free:!0,easy:!1,level:n,playing:!1,round:0}}code;clock;hosting=!0;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby;wires=[null,null,null,null];heard=[0,0,0,0];n=0;accept(e){let t=!1;const n=s=>{this.to(e,{t:"no",why:s}),setTimeout(()=>e.close(),500)};e.onData=s=>{if(t)return this.hear(e,s);const r=typeof s=="string"?Xc(s):null;if(r?.t!=="hi")return;if(r.v!==Mp)return n("One of you has an older version of the game. Both refresh the page, then try again.");const a=[1,2,3].map(o=>o^this.lobby.host).find(o=>!this.wires[o]);if(a===void 0)return n("That game is full.");t=!0,this.wires[a]=e,this.heard[a]=this.clock(),this.lobby.seats[a]=el(r.name),this.plug(a),this.news(`${this.lobby.seats[a]} joined`,a),this.changed()},e.onClose=()=>{const s=this.wires.indexOf(e);s>=0&&this.drop(s)}}hear(e,t){const n=this.wires.indexOf(e);if(n<0)return;if(this.heard[n]=this.clock(),typeof t!="string"){try{this.game&&new Uint8Array(t,0,1)[0]===Sp&&this.game.receive(n^this.lobby.host,t)}catch{}return}const s=Xc(t);if(s){if(s.t==="ping"){e.send(JSON.stringify({t:"pong",at:Number(s.at)}));const r=this.lobby,a=r.pings[n],o=typeof s.ms=="number"&&s.ms>=0?Math.min(9999,Math.round(s.ms/10)*10):null;o!==null&&(a===null||Math.abs(a-o)>=20)&&(r.pings[n]=o,r.playing||this.changed())}s.t==="bye"&&(this.drop(n),e.close()),s.t==="move"&&this.lobby.free&&this.arrange(n,s.seat)}}drop(e){const t=this.lobby.seats[e];this.wires[e]=null,this.lobby.seats[e]=this.lobby.pings[e]=null,this.plug(e),this.news(`${t} left${this.lobby.playing?". CPU takes over":""}`,e),this.changed()}news(e,t){this.wires.forEach((n,s)=>{n&&s!==t&&this.to(n,{t:"news",text:e})}),this.onNews(e)}plug(e){const t=this.wires[e];this.game?.seat(e^this.lobby.host,t&&{send:n=>t.send(n),backlog:()=>t.backlog()}),this.game&&this.game.teams(this.lobby.seats[this.lobby.host^1]??void 0,!!(this.lobby.seats[this.lobby.host^2]??this.lobby.seats[this.lobby.host^3]))}to(e,t){e.send(JSON.stringify(t))}changed(){this.n++,this.wires.forEach((e,t)=>{e&&this.to(e,{t:"lobby",n:this.n,lobby:{...this.lobby,you:t}})}),this.onChange()}arrange(e,t){const n=this.lobby;if(!(n.playing||e===t||![e,t].every(s=>[0,1,2,3].includes(s))||!n.seats[e])){for(const s of[this.wires,n.seats,n.pings,this.heard])[s[e],s[t]]=[s[t],s[e]];n.host===e?n.host=t:n.host===t&&(n.host=e),n.you=n.host,this.changed()}}move(e){this.arrange(this.lobby.host,e)}shuffle(e=Math.random){if(this.lobby.playing)return;const t=[0,1,2,3].filter(n=>this.lobby.seats[n]).map(n=>({name:this.lobby.seats[n],wire:this.wires[n],heard:this.heard[n],ping:this.lobby.pings[n],host:n===this.lobby.host,k:e()})).sort((n,s)=>n.k-s.k);this.lobby.seats=[null,null,null,null],this.lobby.pings=[null,null,null,null],this.wires=[null,null,null,null],t.forEach((n,s)=>{const r=[0,2,1,3][s];this.lobby.seats[r]=n.name,this.wires[r]=n.wire,this.lobby.pings[r]=n.ping,this.heard[r]=n.heard,n.host&&(this.lobby.host=this.lobby.you=r)}),this.changed()}setEasy(e){this.lobby.playing||(this.lobby.easy=e,this.changed())}setFree(e){this.lobby.free=e,this.changed()}setLevel(e){this.lobby.playing||(this.lobby.level=e,this.changed())}start(e){this.lobby.round=(this.lobby.round+1)%256,this.lobby.playing=!0,this.game=new cg(this.lobby.level,this.lobby.round,this.clock,e),this.game.easy=this.lobby.easy;for(const t of[0,1,2,3])t!==this.lobby.host&&this.plug(t);this.changed()}finish(){this.lobby.playing&&(this.lobby.playing=!1,this.game=null,this.changed())}beat(){this.wires.forEach((e,t)=>{e&&this.clock()-this.heard[t]>Wc&&(this.drop(t),e.close())})}leave(){for(const e of this.wires)e&&(this.to(e,{t:"bye"}),setTimeout(()=>e.close(),300));this.wires.fill(null),this.game=null}}class Za{constructor(e,t,n,s=Ap){this.code=e,this.wire=n,this.clock=s,this.heard=s(),n.onData=r=>this.hear(r),n.onClose=()=>this.end("Lost the connection to the host."),this.to({t:"hi",v:Mp,name:el(t)})}code;wire;clock;hosting=!1;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby={seats:[null,null,null,null],you:-1,host:0,pings:[null,null,null,null],free:!0,easy:!1,level:"normal",playing:!1,round:0};n=0;heard;pinged=0;over=!1;get seated(){return this.lobby.you>=0}to(e){this.over||this.wire.send(JSON.stringify(e))}end(e){this.over||(this.over=!0,this.game=null,this.wire.close(),this.onEnd(e))}health={from:0,last:0,updates:0,gaps:0,worst:0,worstPing:0,lastGap:-99};time(e){const t=this.health,n=e-t.last;t.last&&n<Wc?(t.worst=Math.max(t.worst,n),n>.15&&(t.gaps++,t.lastGap=e)):t.from||=e,t.last=e,t.updates++}get unsteady(){return this.clock()-this.health.lastGap<5}report(){const e=this.health,t=this.game?.stats,n=e.last-e.from;return!t||n<5?"Play for a few seconds first.":["Volleymyballs connection report",`Ping: ${this.ping??"?"} ms, worst ${e.worstPing} ms`,`Updates: ${(e.updates/n).toFixed(0)} a second for ${Math.round(n)} s`,`Pauses over 150 ms: ${e.gaps}, longest ${Math.round(e.worst*1e3)} ms`,`Presses that arrived late: ${(100*t.late/Math.max(1,t.snaps)).toFixed(1)}%`,`Touches corrected by the host: ${t.corrections} of ${t.touches}`,`Clock jumps: ${t.jumps}`].join(`
`)}hear(e){if(this.over)return;if(this.heard=this.clock(),typeof e!="string"){try{this.game&&new Uint8Array(e,0,1)[0]===bp&&(this.game.receive(e),this.time(this.heard))}catch{}return}const t=Xc(e);if(t){if(t.t==="no"&&this.end(String(t.why)),t.t==="bye"&&this.end("The host ended the game."),t.t==="news"&&this.onNews(String(t.text)),t.t==="pong"){const n=(this.clock()-t.at)*1e3;this.ping=Math.round(this.ping===null?n:this.ping*.7+n*.3),this.health.worstPing=Math.max(this.health.worstPing,Math.round(n))}if(t.t==="lobby"&&t.n>this.n&&Array.isArray(t.lobby?.seats)){this.n=t.n;const n=t.lobby;this.lobby={seats:[0,1,2,3].map(s=>n.seats[s]?el(n.seats[s]):null),you:Number(n.you)&3,host:Number(n.host)&3,pings:[0,1,2,3].map(s=>typeof n.pings?.[s]=="number"?n.pings[s]:null),free:!!n.free,easy:!!n.easy,level:hg.includes(n.level)?n.level:"normal",playing:!!n.playing,round:Number(n.round)||0},n.playing?this.game?.round!==this.lobby.round&&(this.game=new Ep(this.lobby.you^this.lobby.host,this.lobby.round,s=>{!this.over&&this.wire.backlog()<400&&this.wire.send(s)})):(this.game=null,this.health.last=0),this.game&&(this.game.mate=this.lobby.seats[this.lobby.you^1]??void 0),this.onChange()}}}move(e){this.to({t:"move",seat:e})}beat(){const e=this.clock();this.over||(e-this.pinged>1&&(this.pinged=e,this.wire.send(JSON.stringify({t:"ping",at:e,ms:this.ping}))),e-this.heard>Wc&&this.end("Lost the connection to the host."))}get silence(){return this.clock()-this.heard}leave(){this.over||(this.to({t:"bye"}),this.over=!0,this.game=null,setTimeout(()=>this.wire.close(),300))}}const ug="modulepreload",fg=function(i,e){return new URL(i,e).href},af={},dg=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(h=>{if(h=fg(h,n),h in af)return;af[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const x=a[p];if(x.href===h&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":ug,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((p,x)=>{d.addEventListener("load",p),d.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},of="ABCDEFGHJKMNPQRSTVWXYZ",Rp="vb2v2-",tl=5,pg=()=>Array.from(crypto.getRandomValues(new Uint32Array(tl)),i=>of[i%of.length]).join(""),nu=i=>(i.includes("#")?i.slice(i.lastIndexOf("=")+1):i).toUpperCase().replace(/[^A-Z]/g,"").slice(0,tl),Cp={debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]}},Pp=async()=>(await dg(async()=>{const{Peer:i}=await import("./bundler-DFDDU4u8.js");return{Peer:i}},[],import.meta.url)).Peer,Lp=i=>{const e={send:s=>{i.open&&i.send(s)},close:()=>i.close(),backlog:()=>i.dataChannel?.bufferedAmount??0,onData:()=>{},onClose:()=>{}};let t=!1;const n=()=>{t||(t=!0,e.onClose())};return i.on("data",s=>e.onData(s)),i.on("close",n),i.on("error",n),e},dr="Could not reach the matchmaking service. Check your internet connection and try again.";async function Ip(i,e=4){const t=await Pp().catch(()=>{throw new Error(dr)}),n=pg(),s=new t(Rp+n,Cp);try{await new Promise((a,o)=>{const l=setTimeout(()=>o(new Error(dr)),12e3);s.on("open",()=>{clearTimeout(l),a()}),s.on("error",c=>{clearTimeout(l),o(c)})})}catch(a){if(s.destroy(),a.type==="unavailable-id"&&e>1)return Ip(i,e-1);throw new Error(dr)}s.on("connection",a=>a.on("open",()=>i(Lp(a))));let r=!1;return s.on("disconnected",()=>{const a=()=>{if(!r&&!s.destroyed&&s.disconnected){try{s.reconnect()}catch{}setTimeout(a,5e3)}};setTimeout(a,1e3)}),{code:n,close:()=>{r=!0,s.destroy()}}}async function mg(i){const e=await Pp().catch(()=>{throw new Error(dr)}),t=new e(Cp);try{const n=await new Promise((s,r)=>{let a=!1;const o=setTimeout(()=>r(new Error(a?"Found the game, but could not connect to it. One of your networks may be blocking direct connections. Try another network, such as a phone hotspot.":dr)),2e4),l=c=>{clearTimeout(o),r(new Error(c))};t.on("open",()=>{a=!0;const c=t.connect(Rp+i,{reliable:!1,serialization:"raw"});c.on("open",()=>{clearTimeout(o),s(c)}),c.on("error",()=>l("Could not connect to that game. Try again."))}),t.on("error",c=>l(c.type==="peer-unavailable"?`No game found with the code ${i}. Check it with the host.`:dr))});return{wire:Lp(n),close:()=>t.destroy()}}catch(n){throw t.destroy(),n}}const Np=.8,gg=qe.radius/Np;function iu(i,e){const t={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},n=1/240;let s=e.pos.y,r=e.vel.y,a=e.squat>=0?tt.jumpSquat-e.squat:0;a>0&&(r=0);let o=t.pos.y-(s+qe.reach);if(o<=0){const l=r-t.vel.y;return l>.5?{t:o/l,closing:l}:null}for(let l=0;l<1.3;l+=n){if(a>0)a-=n,a<=0&&(r=Math.sqrt(2*Ge.gravity*(tt.jumpBase+tt.jumpApproach*e.runUp)));else if(r-=Ge.gravity*n,s+=r*n,s<0)return null;As(t,n);const c=t.pos.y-(s+qe.reach);if(c<=0){const h=(o-c)/n;return{t:l+n*o/(o-c),closing:h}}o=c}return null}function Dp(i,e){const t=i.live&&!e.grounded?iu(i,e):null;if(!t)return null;const n={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}};for(let s=0;s<t.t;s+=1/240)As(n,1/240);return{x:n.pos.x-e.pos.x-e.vel.x*t.t-e.face.x*qe.forward,z:n.pos.z-e.pos.z-e.vel.z*t.t-e.face.z*qe.forward}}function Up(i,e){const t=e.latched==="platform",n=t?Ft:$e,s={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},r=1/240;let a=1/0;for(let o=0;o<1.5;o+=r){let l=e.face.x,c=e.face.z;if(t){const f=s.pos.x-e.pos.x,d=s.pos.z-e.pos.z,p=Math.hypot(f,d);p>.3&&(l=f/p,c=d/p)}const h=jn(e),u=Math.hypot((s.pos.x-e.pos.x-l*n.forward)*h,s.pos.y-n.height,(s.pos.z-e.pos.z-c*n.forward)*h);if(u>a&&a<n.radius)return Math.max(0,o-r);if(a=u,As(s,r),s.pos.y<0)return null}return null}class xg{toIdeal=null;clean=.04;reach=.13;result=null;jumpedEarly=!1;idealAt=null;wasSwing=!1;wasHolding=!1;reset(){this.toIdeal=this.idealAt=this.result=null,this.wasSwing=this.wasHolding=this.jumpedEarly=!1}tick(e,t){const n=!t.grounded||t.squat>=0,s=t.pose==="swing";if(!n)return this.wasSwing=!1,this.ground(e,t);if(this.wasHolding&&(this.wasHolding=!1,this.idealAt=null),n&&!s&&this.wasSwing===!1&&e.live&&t.cooldown<=0){const a=iu(e,t);a?(this.result=null,this.jumpedEarly=!1,this.idealAt=e.time+a.t-qe.contactAt,this.clean=br(e,t)/Np/a.closing,this.reach=gg/a.closing):e.ball.pos.y>t.pos.y+qe.reach&&(this.idealAt=null)}let r=null;return s&&!this.wasSwing&&(this.wasSwing=!0,this.idealAt!==null?r=this.result=this.read(e.time-this.idealAt):e.live&&e.ball.pos.y>t.pos.y+qe.reach&&(this.result=null,this.jumpedEarly=!0)),this.toIdeal=s||this.idealAt===null?null:this.idealAt-e.time,r}ground(e,t){let n=null;if(t.holding&&e.live){const s=Up(e,t);this.clean=Kh(e,t),this.reach=Xa,this.idealAt=s===null?null:e.time+s,this.result=null,this.jumpedEarly=!1}else this.wasHolding&&t.cooldown>0?n=this.result={error:0,percent:Math.round(100*(1-ms.heldCost)),clean:!1,held:!0}:this.wasHolding&&this.idealAt!==null&&(n=this.result=this.read(Math.min(0,e.time-this.idealAt))),this.idealAt=null;return this.wasHolding=t.holding,this.toIdeal=this.idealAt===null?null:this.idealAt-e.time,n}read(e){const t=Math.abs(e),n=t<=this.clean?100-10*(t/this.clean):90*Math.max(0,1-(t-this.clean)/(this.reach-this.clean));return{error:e,percent:Math.round(n),clean:t<=this.clean}}}const vg=2;function _g(i,e,t){if(!i.live)return null;const n={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},s=1/120,r=[],a=t&&t!=="spike"&&e.pose==="hands"?"set":t&&t!=="spike"&&e.pose==="platform"?"pass":t,o=!e.grounded||e.squat>=0,l=a==="spike"&&o?iu(i,e):null,c=a==="spike"?qe.reach+tt.jumpBase+tt.jumpApproach-.05:a==="set"?$e.height:Ft.height;let h=l?l.t:a&&a!=="spike"&&e.holding?Up(i,e):null,u=l?.closing??0;const f=Math.round(i.time*120);for(let m=1;m<420;m++){const g=n.pos.y,v=n.pos.z;if(As(n,s),n.pos.y<Ge.radius||v*n.pos.z<0&&n.pos.y<lt.netHeight)break;h===null&&a&&!(a==="spike"&&o)&&g>=c&&n.pos.y<c&&(h=m*s,u=-n.vel.y),r.push({n:f+m,t:m*s,at:{...n.pos}})}if(!r.length)return null;let d=null;if(h!==null)if(a==="spike"){const m=br(i,e),g=o?Dp(i,e):null,v=g?Math.hypot(g.x,g.z)*jn(e):0,M=Math.max(m*.35,Math.sqrt(Math.max(0,m*m-v*v)))/.8/Math.max(1,u)-s;d=[h-qe.contactAt-M,h-qe.contactAt+M]}else d=[h-Kh(i,e),h];const p=h===null?null:r.reduce((m,g)=>Math.abs(g.t-h)<Math.abs(m.t-h)?g:m);return{points:r.map(m=>({n:m.n,at:m.at,now:!!d&&m.t>=d[0]&&m.t<=d[1],after:h!==null&&m.t>h})).filter(m=>m.now||m.n%vg===0),meet:p&&p.at,window:d}}const su="187",yg=0,lf=1,Mg=2,fa=1,Sg=2,ia=3,bs=0,On=1,pn=2,zn=0,da=1,qc=2,cf=3,hf=4,Op=5,bi=100,bg=101,wg=102,Tg=103,Eg=104,sa=200,Ag=201,Rg=202,Cg=203,Fp=204,zp=205,$c=206,Pg=207,Yc=208,Lg=209,Ig=210,Ng=211,Dg=212,Ug=213,Og=214,Kc=0,Jc=1,Zc=2,Ta=3,jc=4,Qc=5,eh=6,th=7,ru=0,Fg=1,zg=2,Xi=0,Bp=1,kp=2,Hp=3,au=4,Gp=5,Vp=6,Wp=7,uf="attached",Bg="detached",Xp=300,wr=301,Ea=302,$l=303,Yl=304,Pn=1e3,Ti=1001,nl=1002,qt=1003,qp=1004,ra=1005,mn=1006,Go=1007,Ei=1008,kn=1009,$p=1010,Yp=1011,Aa=1012,ou=1013,Ri=1014,ei=1015,vn=1016,lu=1017,cu=1018,Hs=1020,Kp=35902,Jp=35899,Zp=1021,jp=1022,ti=1023,ws=1026,Hi=1027,hu=1028,uu=1029,Gs=1030,fu=1031,du=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,lh=37496,ch=37488,hh=37489,il=37490,uh=37491,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,vh=37814,_h=37815,yh=37816,Mh=37817,Sh=37818,bh=37819,wh=37820,Th=37821,Eh=36492,Ah=36494,Rh=36495,Ch=36283,Ph=36284,sl=36285,Lh=36286,Ra=2300,Ca=2301,Kl=2302,ff=2303,df=2400,pf=2401,mf=2402,kg=2500,Hg=0,Qp=1,Ih=2,Gg=3200,Pa=0,Vg=1,vs="",Vt="srgb",$n="srgb-linear",rl="linear",xt="srgb",Jl=7680,Wg=519,Xg=512,qg=513,$g=514,em=515,Yg=516,Kg=517,tm=518,nm=519,im=35044,gf="300 es",fi=2e3,La=2001;function Jg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jg(){const i=Ia("canvas");return i.style.display="block",i}const xf={};function al(...i){const e="THREE."+i.shift();console.log(e,...i)}function sm(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=sm(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=sm(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pr(...i){const e=i.join(" ");e in xf||(xf[e]=!0,Pe(...i))}function Qg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ex={[Kc]:Kc,[Zc]:eh,[jc]:jc,[Ta]:Qc,[Jc]:Jc,[eh]:Zc,[th]:th,[Qc]:Ta};class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vf=1234567;const pa=Math.PI/180,Tr=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function tx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function nx(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function ix(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function sx(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function rx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ox(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lx(i,e){return i+Math.random()*(e-i)}function cx(i){return i*(.5-Math.random())}function hx(i){i!==void 0&&(vf=i);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ux(i){return i*pa}function fx(i){return i*Tr}function dx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function px(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mx(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,e){if(e.constructor===Float32Array)return i;const t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gu(i,e){if(e.constructor===Float32Array)return i;const t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Mi={DEG2RAD:pa,RAD2DEG:Tr,generateUUID:pi,clamp:Qe,euclideanModulo:pu,mapLinear:tx,inverseLerp:nx,lerp:ma,damp:ix,pingpong:sx,smoothstep:rx,smootherstep:ax,randInt:ox,randFloat:lx,randFloatSpread:cx,seededRandom:hx,degToRad:ux,radToDeg:fx,isPowerOfTwo:dx,ceilPowerOfTwo:px,floorPowerOfTwo:rm,setQuaternionFromProperEuler:mx,normalize:gu,denormalize:mu},zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;let le=zu;class ni{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bu=class Bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;let N=Bu;const Zl=new N,_f=new ni,ku=class ku{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*T,r[6]=a*g+o*y+l*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*M+u*T,r[7]=c*g+h*y+u*_,r[2]=f*x+d*v+p*E,r[5]=f*m+d*M+p*T,r[8]=f*g+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;let Ve=ku;const jl=new Ve,yf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gx(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:rl,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const nt=gx();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ks;class xx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=Ia("canvas")),Ks.width=e.width,Ks.height=e.height;const s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vx=0;class xu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let _x=0;const ec=new N;class jt extends $s{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=Ti,s=Ti,r=mn,a=Ei,o=ti,l=kn,c=jt.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=pi(),this.name="",this.source=new xu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Xp;jt.DEFAULT_ANISOTROPY=1;const Hu=class Hu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(d+1)/2,E=(g+1)/2,T=(h+f)/4,_=(u+x)/4,S=(p+m)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;let wt=Hu;class yx extends $s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends yx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class am extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mx extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const xl=class xl{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,bx)}lookAt(e,t,n){const s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ss.crossVectors(n,Vn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ss.crossVectors(n,Vn)),ss.normalize(),ro.crossVectors(Vn,ss),s[0]=ss.x,s[4]=ro.x,s[8]=Vn.x,s[1]=ss.y,s[5]=ro.y,s[9]=Vn.y,s[2]=ss.z,s[6]=ro.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],E=n[15],T=s[0],_=s[4],S=s[8],C=s[12],R=s[1],L=s[5],D=s[9],z=s[13],P=s[2],V=s[6],q=s[10],G=s[14],ee=s[3],W=s[7],Q=s[11],te=s[15];return r[0]=a*T+o*R+l*P+c*ee,r[4]=a*_+o*L+l*V+c*W,r[8]=a*S+o*D+l*q+c*Q,r[12]=a*C+o*z+l*G+c*te,r[1]=h*T+u*R+f*P+d*ee,r[5]=h*_+u*L+f*V+d*W,r[9]=h*S+u*D+f*q+d*Q,r[13]=h*C+u*z+f*G+d*te,r[2]=p*T+x*R+m*P+g*ee,r[6]=p*_+x*L+m*V+g*W,r[10]=p*S+x*D+m*q+g*Q,r[14]=p*C+x*z+m*G+g*te,r[3]=v*T+M*R+y*P+E*ee,r[7]=v*_+M*L+y*V+E*W,r[11]=v*S+M*D+y*q+E*Q,r[15]=v*C+M*z+y*G+E*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*f,M=o*d-c*u,y=o*f-l*u,E=a*d-c*h,T=a*f-l*h,_=a*u-o*h;return t*(x*v-m*M+g*y)-n*(p*v-m*E+g*T)+s*(p*M-x*E+g*_)-r*(p*y-x*T+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,M=t*l-s*a,y=t*c-r*a,E=n*l-s*o,T=n*c-r*o,_=s*c-r*l,S=h*x-u*p,C=h*m-f*p,R=h*g-d*p,L=u*m-f*x,D=u*g-d*x,z=f*g-d*m,P=v*z-M*D+y*L+E*R-T*C+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(o*z-l*D+c*L)*V,e[1]=(s*D-n*z-r*L)*V,e[2]=(x*_-m*T+g*E)*V,e[3]=(f*T-u*_-d*E)*V,e[4]=(l*R-a*z-c*C)*V,e[5]=(t*z-s*R+r*C)*V,e[6]=(m*y-p*_-g*M)*V,e[7]=(h*_-f*y+d*M)*V,e[8]=(a*D-o*R+c*S)*V,e[9]=(n*R-t*D-r*S)*V,e[10]=(p*T-x*y+g*v)*V,e[11]=(u*y-h*T-d*v)*V,e[12]=(o*C-a*L-l*S)*V,e[13]=(t*L-n*C+s*S)*V,e[14]=(x*M-p*E-m*v)*V,e[15]=(h*E-u*M+f*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,E=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length();const o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);const c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===fi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===La)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fi,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===fi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===La)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xl.prototype.isMatrix4=!0;let ze=xl;const Js=new N,ai=new ze,Sx=new N(0,0,0),bx=new N(1,1,1),ss=new N,ro=new N,Vn=new N,Sf=new ze,bf=new ni;class Yi{constructor(e=0,t=0,n=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class om{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wx=0;const wf=new N,Zs=new ni,Di=new ze,ao=new N,Vr=new N,Tx=new N,Ex=new ni,Tf=new N(1,0,0),Ef=new N(0,1,0),Af=new N(0,0,1),Rf={type:"added"},Ax={type:"removed"},js={type:"childadded",child:null},tc={type:"childremoved",child:null};class Tt extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new N,t=new Yi,n=new ni,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new om,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Vr,ao,this.up):Di.lookAt(ao,Vr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Di),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),js.child=e,this.dispatchEvent(js),js.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rx={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ee{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=pu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return nt.workingToColorSpace(An.copy(this),e),Math.round(Qe(An.r*255,0,255))*65536+Math.round(Qe(An.g*255,0,255))*256+Math.round(Qe(An.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(An.copy(this),t);const n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Vt){nt.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,s=An.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(oo);const n=ma(rs.h,oo.h,t),s=ma(rs.s,oo.s,t),r=ma(rs.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Ee;Ee.NAMES=lm;class vu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new vu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cx extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oi=new N,Ui=new N,sc=new N,Oi=new N,Qs=new N,er=new N,Cf=new N,rc=new N,ac=new N,oc=new N,lc=new wt,cc=new wt,hc=new wt;class ui{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Ui.subVectors(n,t),sc.subVectors(e,t);const a=oi.dot(oi),o=oi.dot(Ui),l=oi.dot(sc),c=Ui.dot(Ui),h=Ui.dot(sc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Ui.subVectors(e,t),oi.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),oi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Qs.subVectors(s,n),er.subVectors(r,n),rc.subVectors(e,n);const l=Qs.dot(rc),c=er.dot(rc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,s);const h=Qs.dot(ac),u=er.dot(ac);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Qs,a);oc.subVectors(e,r);const d=Qs.dot(oc),p=er.dot(oc);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(er,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Cf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Cf,o);const g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),co.subVectors(this.max,Wr),tr.subVectors(e.a,Wr),nr.subVectors(e.b,Wr),ir.subVectors(e.c,Wr),as.subVectors(nr,tr),os.subVectors(ir,nr),Is.subVectors(tr,ir);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Is.z,Is.y,as.z,0,-as.x,os.z,0,-os.x,Is.z,0,-Is.x,-as.y,as.x,0,-os.y,os.x,0,-Is.y,Is.x,0];return!uc(t,tr,nr,ir,co)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,tr,nr,ir,co))?!1:(ho.crossVectors(as,os),t=[ho.x,ho.y,ho.z],uc(t,tr,nr,ir,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fi=[new N,new N,new N,new N,new N,new N,new N,new N],li=new N,lo=new Zi,tr=new N,nr=new N,ir=new N,as=new N,os=new N,Is=new N,Wr=new N,co=new N,ho=new N,Ns=new N;function uc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);const o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yt=new N,uo=new le;let Px=0;class tn extends $s{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Px++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=im,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.array)}}class cm extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hm extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Lx=new Zi,Xr=new N,fc=new N;class Li{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Lx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const t=Xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(fc)),this.expandByPoint(Xr.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ix=0;const Yn=new ze,dc=new Tt,sr=new N,Wn=new Zi,qr=new Zi,ln=new N;class Ht extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jg(e)?hm:cm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Wn.min,qr.min),Wn.expandByPoint(ln),ln.addVectors(Wn.max,qr.max),Wn.expandByPoint(ln)):(Wn.expandByPoint(qr.min),Wn.expandByPoint(qr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),ln.add(sr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;const h=new N,u=new N,f=new N,d=new le,p=new le,x=new le,m=new N,g=new N;function v(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[C].add(m),o[R].add(m),o[L].add(m),l[C].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){const L=M[C],D=L.start,z=L.count;for(let P=D,V=D+z;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new N,E=new N,T=new N,_=new N;function S(C){T.fromBufferAttribute(s,C),_.copy(T);const R=o[C];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(_,R);const D=E.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const In=new N;class _u{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){al("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _u(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){al("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.data.array)}}const pc=new N,Dx=new N,Ux=new Ve;class fs{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pc.subVectors(n,t).cross(Dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ux.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ox=0;class ii extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=da,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fp,this.blendDst=zp,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new N,mc=new N,fo=new N,po=new N;class El{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(mc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(fo,f),d}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(h);let _,S,C,R,L,D,z,P,V,q,G,ee;if(y>=E&&y>=T?(C=l,D=u,V=p,ee=g,l>=0?(_=c,S=h,R=f,L=d,z=x,P=m,q=v,G=M):(_=h,S=c,R=d,L=f,z=m,P=x,q=M,G=v)):E>=T?(C=c,D=f,V=x,ee=v,c>=0?(_=h,S=l,R=d,L=u,z=m,P=p,q=M,G=g):(_=l,S=h,R=u,L=d,z=p,P=m,q=g,G=M)):(C=h,D=d,V=m,ee=M,h>=0?(_=l,S=c,R=u,L=f,z=p,P=x,q=g,G=v):(_=c,S=l,R=f,L=u,z=x,P=p,q=v,G=g)),C===0)return null;const W=_/C,Q=S/C,te=1/C,ye=R-W*D,Be=L-Q*D,J=z-W*V,me=P-Q*V,Me=q-W*ee,Re=G-Q*ee,fe=Me*me-Re*J,Ue=ye*Re-Be*Me,mt=J*Be-me*ye;if(s){if(fe<0||Ue<0||mt<0)return null}else if((fe<0||Ue<0||mt<0)&&(fe>0||Ue>0||mt>0))return null;const Oe=fe+Ue+mt;if(Oe===0)return null;const at=te*(fe*D+Ue*V+mt*ee);return(Oe>0?at<0:at>0)?null:this.at(at/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lf=new ze,Ds=new El,mo=new Li,If=new N,go=new N,xo=new N,vo=new N,gc=new N,_o=new N,Nf=new N,yo=new N;class Ae extends Tt{constructor(e=new Ht,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(gc.fromBufferAttribute(u,e),a?_o.addScaledVector(gc,h):_o.addScaledVector(gc.sub(t),h))}t.add(_o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(mo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(mo,If)===null||Ds.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=M;y<E;y+=3){const T=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Mo(this,g,e,n,c,h,u,T,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Mo(this,a,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=M;y<E;y+=3){const T=y,_=y+1,S=y+2;s=Mo(this,g,e,n,c,h,u,T,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,M=m+1,y=m+2;s=Mo(this,a,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Fx(i,e,t,n,s,r,a,o){let l;if(e.side===On?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,go),i.getVertexPosition(l,xo),i.getVertexPosition(c,vo);const h=Fx(i,e,t,n,go,xo,vo,Nf);if(h){const u=new N;ui.getBarycoord(Nf,go,xo,vo,u),s&&(h.uv=ui.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=ui.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=ui.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};ui.getNormal(go,xo,vo,f.normal),h.face=f,h.barycoord=u}return h}const $r=new wt,Df=new wt,Uf=new wt,zx=new wt,Of=new ze,So=new N,xc=new Li,Ff=new ze,vc=new El;class Bx extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uf,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(s),e.ray.intersectsSphere(xc)!==!1&&(Ff.copy(s).invert(),vc.copy(e.ray).applyMatrix4(Ff),!(this.boundingBox!==null&&vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Df.fromBufferAttribute(s.attributes.skinIndex,e),Uf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Uf.getComponent(r);if(a!==0){const o=Df.getComponent(r);Of.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(zx.copy($r).applyMatrix4(Of),a)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}}class um extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ja extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,h=qt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zf=new ze,kx=new ze;class Al{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:kx;zf.multiplyMatrices(o,t[r]),zf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Al(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ja(t,e,e,ti,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new um),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ol extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rr=new ze,Bf=new ze,bo=[],kf=new Zi,Hx=new ze,Yr=new Ae,Kr=new Li;class Ci extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),kf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(kf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Kr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Bf.multiplyMatrices(n,rr),Yr.matrixWorld=Bf,Yr.raycast(e,bo);for(let a=0,o=bo.length;a<o;a++){const l=bo[a];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(s*this.count),s,this.count,hu,ei));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Us=new Li,Gx=new le(.5,.5),wo=new N;class Na{constructor(e=new fs,t=new fs,n=new fs,s=new fs,r=new fs,a=new fs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-v).normalize(),s[1].setComponents(c+a,d+h,g+p,E+v).normalize(),s[2].setComponents(c+o,d+u,g+x,E+M).normalize(),s[3].setComponents(c-o,d-u,g-x,E-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,E-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-y).normalize(),t===fi)s[5].setComponents(c+l,d+f,g+m,E+y).normalize();else if(t===La)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=Gx.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hf=new ze;class yu{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Na),n[s].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Na),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new yu().copy(this)}}class fm extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ll=new N,cl=new N,Gf=new ze,Jr=new El,To=new Li,_c=new N,Vf=new N;class Mu extends Tt{constructor(e=new Ht,t=new fm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new ht(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Gf.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(Gf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=h.getX(x),v=h.getX(x+1),M=Eo(this,e,Jr,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=Eo(this,e,Jr,l,x,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=Eo(this,e,Jr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=Eo(this,e,Jr,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Eo(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ll.fromBufferAttribute(o,s),cl.fromBufferAttribute(o,r),t.distanceSqToSegment(ll,cl,_c,Vf)>n)return;_c.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_c);if(!(c<e.near||c>e.far))return{distance:c,point:Vf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Wf=new N,Xf=new N;class Vx extends Mu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wf.fromBufferAttribute(t,s),Xf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wf.distanceTo(Xf);e.setAttribute("lineDistance",new ht(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wx extends Mu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Su extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qf=new ze,Nh=new El,Ao=new Li,Ro=new N;class dm extends Tt{constructor(e=new Ht,t=new Su){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;qf.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(qf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){const m=c.getX(p);Ro.fromBufferAttribute(u,m),$f(Ro,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Ro.fromBufferAttribute(u,p),$f(Ro,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $f(i,e,t,n,s,r,a){const o=Nh.distanceSqToPoint(i);if(o<t){const l=new N;Nh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pm extends jt{constructor(e=[],t=wr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Er extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vs extends jt{constructor(e,t,n=Ri,s,r,a,o=qt,l=qt,c,h=ws,u=1){if(h!==ws&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mm extends Vs{constructor(e,t=Ri,n=wr,s,r,a=qt,o=qt,l,c=ws){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gm extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rt extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function p(x,m,g,v,M,y,E,T,_,S,C){const R=y/_,L=E/S,D=y/2,z=E/2,P=T/2,V=_+1,q=S+1;let G=0,ee=0;const W=new N;for(let Q=0;Q<q;Q++){const te=Q*L-z;for(let ye=0;ye<V;ye++){const Be=ye*R-D;W[x]=Be*v,W[m]=te*M,W[g]=P,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(ye/_),u.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let te=0;te<_;te++){const ye=f+te+V*Q,Be=f+te+V*(Q+1),J=f+(te+1)+V*(Q+1),me=f+(te+1)+V*Q;l.push(ye,Be,me),l.push(Be,J,me),ee+=6}o.addGroup(d,ee,C),d+=ee,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ga extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new N,g=new N;for(let v=0;v<=p;v++){let M=0,y=0,E=0,T=0;if(v<=n){const C=v/n,R=C*Math.PI/2;y=-h-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),M=C*u}else if(v<=n+r){const C=(v-n)/r;y=-h+C*t,E=e,T=0,M=u+C*f}else{const C=(v-n-r)/n,R=C*Math.PI/2;y=h+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),M=u+f+C*u}const _=Math.max(0,Math.min(1,M/d));let S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let C=0;C<=s;C++){const R=C/s,L=R*Math.PI*2,D=Math.sin(L),z=Math.cos(L);g.x=-E*z,g.y=y,g.z=E*D,o.push(g.x,g.y,g.z),m.set(-E*z,T,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,_)}if(v>0){const C=(v-1)*x;for(let R=0;R<s;R++){const L=C+R,D=C+R+1,z=v*x+R,P=v*x+R+1;a.push(L,D,z),a.push(D,P,z)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class xa extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new N,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xn extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function v(){const y=new N,E=new N;let T=0;const _=(t-e)/n;for(let S=0;S<=r;S++){const C=[],R=S/r,L=R*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,P=z*l+o,V=Math.sin(P),q=Math.cos(P);E.x=L*V,E.y=-R*n+m,E.z=L*q,u.push(E.x,E.y,E.z),y.set(V,_,q).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-R),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const R=x[C][S],L=x[C+1][S],D=x[C+1][S+1],z=x[C][S+1];(e>0||C!==0)&&(h.push(R,L,z),T+=3),(t>0||C!==r-1)&&(h.push(L,D,z),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){const E=p,T=new le,_=new N;let S=0;const C=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const L=p;for(let D=0;D<=s;D++){const P=D/s*l+o,V=Math.cos(P),q=Math.sin(P);_.x=C*q,_.y=m*R,_.z=C*V,u.push(_.x,_.y,_.z),f.push(0,R,0),T.x=V*.5+.5,T.y=q*.5*R+.5,d.push(T.x,T.y),p++}for(let D=0;D<s;D++){const z=E+D,P=L+D;y===!0?h.push(P,P+1,z):h.push(P+1,P,z),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bu extends xn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new ze;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class wu extends Ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xx extends wu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Yf=new N,Kf=new N,yc=new Tu,Mc=new Tu,Sc=new Tu;class qx extends Ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kf.subVectors(s[0],s[1]).add(s[0]),c=Kf);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yf),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),yc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Mc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Sc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yc.calc(l),Mc.calc(l),Sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $x(i,e){const t=1-i;return t*t*e}function Yx(i,e){return 2*(1-i)*i*e}function Kx(i,e){return i*i*e}function va(i,e,t,n){return $x(i,e)+Yx(i,t)+Kx(i,n)}function Jx(i,e){const t=1-i;return t*t*t*e}function Zx(i,e){const t=1-i;return 3*t*t*i*e}function jx(i,e){return 3*(1-i)*i*i*e}function Qx(i,e){return i*i*i*e}function _a(i,e,t,n,s){return Jx(i,e)+Zx(i,t)+jx(i,n)+Qx(i,s)}class xm extends Ii{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ev extends Ii{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y),_a(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vm extends Ii{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tv extends Ii{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _m extends Ii{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nv extends Ii{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ym extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jf(o,l.x,c.x,h.x,u.x),Jf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var Zf=Object.freeze({__proto__:null,ArcCurve:Xx,CatmullRomCurve3:qx,CubicBezierCurve:xm,CubicBezierCurve3:ev,EllipseCurve:wu,LineCurve:vm,LineCurve3:tv,QuadraticBezierCurve:_m,QuadraticBezierCurve3:nv,SplineCurve:ym});class iv extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Zf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class jf extends iv{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vm(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new _m(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new xm(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ym(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new wu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gr extends jf{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new jf().fromJSON(s))}return this}}function sv(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Mm(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function Mm(i,e,t,n,s){let r;if(s===yv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qf(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(Oa(r),r=r.next),r}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&pv(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?av(i,n,s,r):rv(i)){e.push(l.i,i.i,c.i),Oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ov(Ws(i),e),Da(i,e,t,n,s,r,2)):a===2&&lv(i,e,t,n,s,r):Da(Ws(i),e,t,n,s,r,1);break}}}function rv(i){const e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&aa(s,o,r,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function av(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Dh(d,p,e,t,n),v=Dh(x,m,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&aa(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&aa(o,h,l,u,c,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&aa(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&aa(o,h,l,u,c,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ov(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ar(n,s)&&bm(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),Oa(t),Oa(t.next),t=i=s),t=t.next}while(t!==i);return Ws(t)}function lv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xv(a,o)){let l=wm(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cv(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Mm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gv(c))}s.sort(hv);for(let r=0;r<s.length;r++)t=uv(s[r],t);return t}function hv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function uv(i,e){const t=fv(i,e);if(!t)return e;const n=wm(t,i);return Ws(n,n.next),Ws(t,t.next)}function fv(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&dv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function dv(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function pv(i,e,t,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mv(s)}function mv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function aa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Sm(i,e,t,n,s,r,a,o)}function xv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vv(i,e)&&(Ua(i,e)&&Ua(e,i)&&_v(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Ar(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function bm(i,e,t,n){const s=Po(Ot(i,e,t)),r=Po(Ot(i,e,n)),a=Po(Ot(t,n,i)),o=Po(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&Co(i,t,e)||r===0&&Co(i,n,e)||a===0&&Co(t,i,n)||o===0&&Co(t,e,n))}function Co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function vv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function _v(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wm(i,e){const t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(i,e,t,n){const s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Mv{static triangulate(e,t,n=2){return sv(e,t,n)}}class ya{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ya.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ed(e),td(n,e);let a=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,td(n,t[l]);const o=Mv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ed(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function td(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ut extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*f-a;for(let M=0;M<c;M++){const y=M*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const M=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;d.push(M,y,T),d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rl extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new N,p=new le;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,M=v,y=v+n+1,E=v+n+2,T=v+1;o.push(M,y,T),o.push(y,E,T)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rr extends Ht{constructor(e=new gr([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(a,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;ya.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];ya.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=ya.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],M=v[0]+u,y=v[1]+u,E=v[2]+u;n.push(M,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Sv(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Rr(n,e.curveSegments)}}function Sv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Xn extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new N,f=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],M=g/n,y=a+M*o,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E);let _=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=s+C*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const M=h[g][v+1],y=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&d.push(M,y,T),(g!==n-1||l<Math.PI)&&d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Cr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(nd(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){const e={};for(let t=0;t<i.length;t++){const n=Cr(i[t]);for(const s in n)e[s]=n[s]}return e}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const _s={clone:Cr,merge:Nn};var wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ev extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ji extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class si extends ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Av extends ii{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Qt extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=ru,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rv extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cv extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Pv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function id(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Lv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Nr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Iv extends Nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pf:r=e,o=2*t-n;break;case mf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pf:a=e,l=2*n-t;break;case mf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+y*a[u+E];return r}}class Nv extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class Dv extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Uv extends Nr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}const f=o*2,d=e-1;for(let p=0;p!==o;++p){const x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],M=u[g+1],y=e*f+p*2,E=h[y],T=h[y+1],_=Fv(n,t,v,E,s);r[p]=Em(_,x,M,T,m)}return r}}function Em(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ov(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Em(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Ov(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Iv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Uv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case Kl:t=this.InterpolantFactoryMethodSmooth;break;case ff:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Kl;case this.InterpolantFactoryMethodBezier:return ff}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kl,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ca;class Dr extends mi{constructor(e,t,n){super(e,t,n)}}Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Ra;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Am extends mi{constructor(e,t,n,s){super(e,t,n,s)}}Am.prototype.ValueTypeName="color";class Fa extends mi{constructor(e,t,n,s){super(e,t,n,s)}}Fa.prototype.ValueTypeName="number";class zv extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}}class za extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zv(this.times,this.values,this.getValueSize(),e)}}za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;class Ur extends mi{constructor(e,t,n){super(e,t,n)}}Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Ra;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class hl extends mi{constructor(e,t,n,s){super(e,t,n,s)}}hl.prototype.ValueTypeName="vector";class Bv{constructor(e="",t=-1,n=[],s=kg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Hv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Pv(l);l=id(l,1,h),c=id(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Fa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function kv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fa;case"vector":case"vector2":case"vector3":case"vector4":return hl;case"color":return Am;case"quaternion":return za;case"bool":case"boolean":return Dr;case"string":return Ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kv(i.type);if(i.times===void 0){const n=[],s=[];Lv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),oa(i.settings)&&(t.settings={inTangents:ds(i.settings.inTangents,Float32Array),outTangents:ds(i.settings.outTangents,Float32Array)}),t}const Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ad(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ad(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Gv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Vv=new Gv;class Or{constructor(e){this.manager=e!==void 0?e:Vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Or.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi={};class Wv extends Error{constructor(e,t){super(e),this.response=t}}class Rm extends Or{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Bi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let x=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let T=0,_=h.length;T<_;T++){const S=h[T];S.onProgress&&S.onProgress(E)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Wv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Gi.add(`file:${e}`,c);const h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ar=new WeakMap;class Xv extends Or{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ar.get(a);u===void 0&&(u=[],ar.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Ia("img");function l(){h(),t&&t(this);const u=ar.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Gi.remove(`image:${e}`);const f=ar.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class qv extends Or{constructor(e){super(e)}load(e,t,n,s){const r=new jt,a=new Xv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Cl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class $v extends Cl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bc=new ze,od=new N,ld=new N;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===La||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lo=new N,Io=new ni,gi=new N;class Cm extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Io,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Io,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lo,Io,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Io,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new N,cd=new le,hd=new le;class Dn extends Cm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,cd,hd),t.subVectors(hd,cd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yv extends Eu{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Kv extends Cl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jv extends Eu{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class Zv extends Cl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pl extends Cm{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jv extends Eu{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $o extends Cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new jv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ma{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const wc=new WeakMap;class Qv extends Or{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{wc.has(a)===!0?(s&&s(wc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),wc.set(l,c),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const or=-90,lr=1;class Oh extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(or,lr,e,t);s.layers=this.layers,this.add(s);const r=new Dn(or,lr,e,t);r.layers=this.layers,this.add(r);const a=new Dn(or,lr,e,t);a.layers=this.layers,this.add(a);const o=new Dn(or,lr,e,t);o.layers=this.layers,this.add(o);const l=new Dn(or,lr,e,t);l.layers=this.layers,this.add(l);const c=new Dn(or,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class e_ extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Au="\\[\\]\\.:\\/",t_=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",n_="[^"+Au.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",Ru),s_=/(WCOD+)?/.source.replace("WCOD",n_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),o_=new RegExp("^"+i_+s_+r_+a_+"$"),l_=["material","materials","bones","map"];class c_{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(e){const t=o_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=c_;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ud(i,e,t,n){const s=h_(n);switch(t){case Zp:return i*e;case hu:return i*e/s.components*s.byteLength;case uu:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case fu:return i*e*2/s.components*s.byteLength;case jp:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case du:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(e,8)/2;case ah:case oh:case ch:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lh:case il:case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eh:case Ah:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(i){switch(i){case kn:case $p:return{byteLength:1,components:1};case Aa:case Yp:case vn:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case Ri:case ou:case ei:return{byteLength:4,components:1};case Kp:case Jp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);function Pm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function u_(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U_=`#define PI 3.141592653589793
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
} // validated`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,iy=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hy=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,by=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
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
#endif`,Uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,tM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fM=`uniform sampler2D t2D;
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`#include <common>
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
}`,vM=`#if DEPTH_PACKING == 3200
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
}`,_M=`#define DISTANCE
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
}`,yM=`#define DISTANCE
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`uniform float scale;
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
}`,wM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,EM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,RM=`#define LAMBERT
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
}`,CM=`#define MATCAP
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
}`,PM=`#define MATCAP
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
}`,LM=`#define NORMAL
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
}`,IM=`#define NORMAL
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
}`,NM=`#define PHONG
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
}`,DM=`#define PHONG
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
}`,UM=`#define STANDARD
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
}`,OM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,zM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,kM=`uniform vec3 diffuse;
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
}`,HM=`#include <common>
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
}`,GM=`uniform vec3 color;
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
}`,VM=`uniform float rotation;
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
}`,WM=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:f_,alphahash_pars_fragment:d_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:x_,aomap_fragment:v_,aomap_pars_fragment:__,batching_pars_vertex:y_,batching_vertex:M_,begin_vertex:S_,beginnormal_vertex:b_,bsdfs:w_,iridescence_fragment:T_,bumpmap_pars_fragment:E_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:I_,color_pars_vertex:N_,color_vertex:D_,common:U_,defaultnormal_vertex:O_,displacementmap_pars_vertex:F_,displacementmap_vertex:z_,emissivemap_fragment:B_,emissivemap_pars_fragment:k_,colorspace_fragment:H_,colorspace_pars_fragment:G_,envmap_fragment:V_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:iy,envmap_vertex:$_,fog_vertex:Y_,fog_pars_vertex:K_,fog_fragment:J_,fog_pars_fragment:Z_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:Q_,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ty,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:ay,lights_phong_pars_fragment:oy,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:hy,lights_fragment_maps:uy,lights_fragment_end:fy,lightprobes_pars_fragment:dy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:xy,map_fragment:vy,map_pars_fragment:_y,map_particle_fragment:yy,map_particle_pars_fragment:My,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:by,morphinstance_vertex:wy,morphcolor_vertex:Ty,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ry,normal_fragment_begin:Cy,normal_fragment_maps:Py,normal_pars_fragment:Ly,normal_pars_vertex:Iy,normal_vertex:Ny,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Uy,clearcoat_normal_fragment_maps:Oy,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:zy,opaque_fragment:By,packing:ky,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Vy,dithering_pars_fragment:Wy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Yy,shadowmap_vertex:Ky,shadowmask_pars_fragment:Jy,skinbase_vertex:Zy,skinning_pars_vertex:jy,skinning_vertex:Qy,skinnormal_vertex:eM,specularmap_fragment:tM,specularmap_pars_fragment:nM,tonemapping_fragment:iM,tonemapping_pars_fragment:sM,transmission_fragment:rM,transmission_pars_fragment:aM,uv_pars_fragment:oM,uv_pars_vertex:lM,uv_vertex:cM,worldpos_vertex:hM,background_vert:uM,background_frag:fM,backgroundCube_vert:dM,backgroundCube_frag:pM,cube_vert:mM,cube_frag:gM,depth_vert:xM,depth_frag:vM,distance_vert:_M,distance_frag:yM,equirect_vert:MM,equirect_frag:SM,linedashed_vert:bM,linedashed_frag:wM,meshbasic_vert:TM,meshbasic_frag:EM,meshlambert_vert:AM,meshlambert_frag:RM,meshmatcap_vert:CM,meshmatcap_frag:PM,meshnormal_vert:LM,meshnormal_frag:IM,meshphong_vert:NM,meshphong_frag:DM,meshphysical_vert:UM,meshphysical_frag:OM,meshtoon_vert:FM,meshtoon_frag:zM,points_vert:BM,points_frag:kM,shadow_vert:HM,shadow_frag:GM,sprite_vert:VM,sprite_frag:WM},xe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Si={basic:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Nn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Nn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Nn([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Nn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Nn([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Nn([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Nn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Nn([xe.lights,xe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Si.physical={uniforms:Nn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const No={r:0,b:0,g:0},XM=new ze,Lm=new Ve;Lm.set(-1,0,0,0,1,0,0,0,1);function qM(i,e,t,n,s,r){const a=new Ee(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1;const y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Ae(new rt(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Cr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XM.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=nt.getTransfer(y.colorSpace)!==xt,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ae(new Ut(2,2),new cn({name:"BackgroundMaterial",uniforms:Cr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=nt.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(No,Tm(i)),t.buffers.color.setClear(No.r,No.g,No.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function $M(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(L,D,z,P,V){let q=!1;const G=u(L,P,z,D);r!==G&&(r=G,c(r.object)),q=d(L,P,z,V),q&&p(L,P,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,D,z,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,z,P){const V=P.wireframe===!0;let q=n[D.id];q===void 0&&(q={},n[D.id]=q);const G=L.isInstancedMesh===!0?L.id:0;let ee=q[G];ee===void 0&&(ee={},q[G]=ee);let W=ee[z.id];W===void 0&&(W={},ee[z.id]=W);let Q=W[V];return Q===void 0&&(Q=f(l()),W[V]=Q),Q}function f(L){const D=[],z=[],P=[];for(let V=0;V<t;V++)D[V]=0,z[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:P,object:L,attributes:{},index:null}}function d(L,D,z,P){const V=r.attributes,q=D.attributes;let G=0;const ee=z.getAttributes();for(const W in ee)if(ee[W].location>=0){const te=V[W];let ye=q[W];if(ye===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),te===void 0||te.attribute!==ye||ye&&te.data!==ye.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function p(L,D,z,P){const V={},q=D.attributes;let G=0;const ee=z.getAttributes();for(const W in ee)if(ee[W].location>=0){let te=q[W];te===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));const ye={};ye.attribute=te,te&&te.data&&(ye.data=te.data),V[W]=ye,G++}r.attributes=V,r.attributesNum=G,r.index=P}function x(){const L=r.newAttributes;for(let D=0,z=L.length;D<z;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){const z=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;z[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),V[L]!==D&&(i.vertexAttribDivisor(L,D),V[L]=D)}function v(){const L=r.newAttributes,D=r.enabledAttributes;for(let z=0,P=D.length;z<P;z++)D[z]!==L[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function M(L,D,z,P,V,q,G){G===!0?i.vertexAttribIPointer(L,D,z,V,q):i.vertexAttribPointer(L,D,z,P,V,q)}function y(L,D,z,P){x();const V=P.attributes,q=z.getAttributes(),G=D.defaultAttributeValues;for(const ee in q){const W=q[ee];if(W.location>=0){let Q=V[ee];if(Q===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const te=Q.normalized,ye=Q.itemSize,Be=e.get(Q);if(Be===void 0)continue;const J=Be.buffer,me=Be.type,Me=Be.bytesPerElement,Re=me===i.INT||me===i.UNSIGNED_INT||Q.gpuType===ou;if(Q.isInterleavedBufferAttribute){const fe=Q.data,Ue=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,mt=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe,fe.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)m(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Oe=0;Oe<W.locationSize;Oe++)M(W.location+Oe,ye/W.locationSize,me,te,Ue*Me,(mt+ye/W.locationSize*Oe)*Me,Re)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)g(W.location+fe,Q.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let fe=0;fe<W.locationSize;fe++)M(W.location+fe,ye/W.locationSize,me,te,ye*Me,ye/W.locationSize*fe*Me,Re)}}else if(G!==void 0){const te=G[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}v()}function E(){C();for(const L in n){const D=n[L];for(const z in D){const P=D[z];for(const V in P){const q=P[V];for(const G in q)h(q[G].object),delete q[G];delete P[V]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;const D=n[L.id];for(const z in D){const P=D[z];for(const V in P){const q=P[V];for(const G in q)h(q[G].object),delete q[G];delete P[V]}}delete n[L.id]}function _(L){for(const D in n){const z=n[D];for(const P in z){const V=z[P];if(V[L.id]===void 0)continue;const q=V[L.id];for(const G in q)h(q[G].object),delete q[G];delete V[L.id]}}}function S(L){for(const D in n){const z=n[D],P=L.isInstancedMesh===!0?L.id:0,V=z[P];if(V!==void 0){for(const q in V){const G=V[q];for(const ee in G)h(G[ee].object),delete G[ee];delete V[q]}delete z[P],Object.keys(z).length===0&&delete n[D]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function YM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function KM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kn&&_!==ei&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function JM(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new fs,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,M=v*4;let y=g.clippingState||null;l.value=y,y=h(p,f,M,d);for(let E=0;E!==M;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class Cu extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pm(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:zn});r.uniforms.tEquirect.value=t;const a=new Ae(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=mn),new Oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const fd=256,ZM=3,jM=20,Im=256,Nm=16,QM=3,eS=new N,tS=new Ee;class Ba{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oh(1,10,null),this._boxMesh=new Ae(new rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=eS}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tS));const m=new Oh(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fd,rm(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===Ea?this._setSize(e.image.length===0?fd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=dd(e,!1,!1),n=Math.log2(e)-ZM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wr||e.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nS(),this._integrationMaterial=iS());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nm);for(let a=0;a<=n;a++){const o=Ba.lodToRoughness(a,n);if(a>n-QM)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sS());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function dd(i,e,t){return new Cu(i,{minFilter:Ei,generateMipmaps:e,type:vn,colorSpace:$n,depthBuffer:t})}function Qa(i,e,t){return new cn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:On,blending:zn,depthTest:!1,depthWrite:!1})}function nS(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function iS(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function sS(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jM}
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
	`)}function pd(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===$l||d===Yl)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Cu(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===$l||d===Yl,x=d===wr||d===Ea;if(p||x){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ba(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ba(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===$l?f.mapping=wr:d===Yl&&(f.mapping=Ea),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function aS(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function oS(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?hm:cm,y=new M(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){const _=x.array;g=x.version;for(let S=0,C=0;S<v;S+=3){const R=_[S+0],L=_[S+1],D=_[S+2];E[C++]=R,E[C++]=L,E[C++]=L,E[C++]=D,E[C++]=D,E[C++]=R}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){const C=_+0,R=_+1,L=_+2;E[S++]=C,E[S++]=R,E[S++]=R,E[S++]=L,E[S++]=L,E[S++]=C}}y.version=g;const T=r.get(p);T&&e.remove(T),r.set(p,y)}function f(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function lS(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cS(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hS(i,e,t){const n=new WeakMap,s=new wt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*E*4*u),_=new am(T,y,E,u);_.type=ei,_.needsUpdate=!0;const S=M*4;for(let R=0;R<u;R++){const L=m[R],D=g[R],z=v[R],P=y*E*4*R;for(let V=0;V<L.count;V++){const q=V*S;d===!0&&(s.fromBufferAttribute(L,V),T[P+q+0]=s.x,T[P+q+1]=s.y,T[P+q+2]=s.z,T[P+q+3]=0),p===!0&&(s.fromBufferAttribute(D,V),T[P+q+4]=s.x,T[P+q+5]=s.y,T[P+q+6]=s.z,T[P+q+7]=0),x===!0&&(s.fromBufferAttribute(z,V),T[P+q+8]=s.x,T[P+q+9]=s.y,T[P+q+10]=s.z,T[P+q+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new le(y,E)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uS(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const fS={[Bp]:"LINEAR_TONE_MAPPING",[kp]:"REINHARD_TONE_MAPPING",[Hp]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Gp]:"CUSTOM_TONE_MAPPING"};function dS(i,e,t,n,s,r){const a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ht;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));const u=new Ev({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),d=new Pl(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const T=a.width,_=a.height;M.length>0&&o===null&&(o=new _n(T,_,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(T,_,{type:vn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Vs(T,_),r===!0&&(c.format=Hi,c.type=Hs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){const R=M[C];R.setSize&&R.setSize(T,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Xi&&M.length===0)return!1;if(v=T,T!==null){const _=T.width,S=T.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=g,m=!0;let _=a,S=o;for(let C=0;C<M.length;C++){const R=M[C];R.enabled!==!1&&(R.render(E,S,_,T),R.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},nt.getTransfer(p)===xt&&(u.defines.SRGB_TRANSFER="");const C=fS[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Dm=new jt,Um=new Vs(1,1),Om=new mm(1),Fm=new am,zm=new Mx,Bm=new pm,gd=[],xd=[],vd=new Float32Array(16),_d=new Float32Array(9),yd=new Float32Array(4);function Fr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function gS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function xS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function vS(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),sn(t,n)}}function _S(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),sn(t,n)}}function yS(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),sn(t,n)}}function MS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function SS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function bS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function wS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function TS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ES(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function AS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function RS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=nm,i.needsUpdate=!0),i}function CS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il(Um):r=Dm,t.setTexture2D(e||r,s)}function PS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zm,s)}function LS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(Om):r=Bm,t.setTextureCube(e||r,s)}function IS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fm,s)}function NS(i){switch(i){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return xS;case 35674:return vS;case 35675:return _S;case 35676:return yS;case 5124:case 35670:return MS;case 35667:case 35671:return SS;case 35668:case 35672:return bS;case 35669:case 35673:return wS;case 5125:return TS;case 36294:return ES;case 36295:return AS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return CS;case 35679:case 36299:case 36307:return PS;case 35680:case 36300:case 36308:case 36293:return LS;case 36289:case 36303:case 36311:case 36292:return IS}}function DS(i,e){i.uniform1fv(this.addr,e)}function US(i,e){const t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function OS(i,e){const t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function FS(i,e){const t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function zS(i,e){const t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BS(i,e){const t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kS(i,e){const t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function HS(i,e){i.uniform1iv(this.addr,e)}function GS(i,e){i.uniform2iv(this.addr,e)}function VS(i,e){i.uniform3iv(this.addr,e)}function WS(i,e){i.uniform4iv(this.addr,e)}function XS(i,e){i.uniform1uiv(this.addr,e)}function qS(i,e){i.uniform2uiv(this.addr,e)}function $S(i,e){i.uniform3uiv(this.addr,e)}function YS(i,e){i.uniform4uiv(this.addr,e)}function KS(i,e,t){const n=this.cache,s=e.length,r=Ll(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Il(Um):a=Dm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function JS(i,e,t){const n=this.cache,s=e.length,r=Ll(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zm,r[a])}function ZS(i,e,t){const n=this.cache,s=e.length,r=Ll(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Il(Om):a=Bm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jS(i,e,t){const n=this.cache,s=e.length,r=Ll(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fm,r[a])}function QS(i){switch(i){case 5126:return DS;case 35664:return US;case 35665:return OS;case 35666:return FS;case 35674:return zS;case 35675:return BS;case 35676:return kS;case 5124:case 35670:return HS;case 35667:case 35671:return GS;case 35668:case 35672:return VS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return qS;case 36295:return $S;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return jS}}class e1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=NS(t.type)}}class t1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QS(t.type)}}class n1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Tc=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function i1(i,e,t){const n=i.name,s=n.length;for(Tc.lastIndex=0;;){const r=Tc.exec(n),a=Tc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(t,c===void 0?new e1(o,i,e):new t1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new n1(o),Md(t,u)),t=u}}}class Yo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);i1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Sd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const s1=37297;let r1=0;function a1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bd=new Ve;function o1(i){nt._getMatrix(bd,nt.workingColorSpace,i);const e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case rl:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+a1(i.getShaderSource(e),o)}else return r}function l1(i,e){const t=o1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const c1={[Bp]:"Linear",[kp]:"Reinhard",[Hp]:"Cineon",[au]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Gp]:"Custom"};function h1(i,e){const t=c1[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Do=new N;function u1(){nt.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function d1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function la(i){return i!==""}function Td(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(m1,g1)}function g1(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(x1,v1)}function v1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const _1={[fa]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function y1(i){return _1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const M1={[Ea]:"ENVMAP_MODE_REFRACTION"};function S1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const b1={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Fg]:"ENVMAP_BLENDING_MIX",[zg]:"ENVMAP_BLENDING_ADD"};function w1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":b1[i.combine]||"ENVMAP_BLENDING_NONE"}function T1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S1(t),u=w1(t),f=f1(t),d=d1(r),p=s.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),m.length>0&&(m+=`
`)):(x=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?je.tonemapping_pars_fragment:"",t.toneMapping!==Xi?h1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,l1("linearToOutputTexel",t.outputColorSpace),u1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=Fh(a),a=Td(a,t),a=Ed(a,t),o=Fh(o),o=Td(o,t),o=Ed(o,t),a=Ad(a),o=Ad(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+a,M=g+m+o,y=Sd(s,s.VERTEX_SHADER,v),E=Sd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",P=L.trim(),V=D.trim(),q=z.trim();let G=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{const W=wd(s,y,"vertex"),Q=wd(s,E,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+Q)}else P!==""?Pe("WebGLProgram: Program Info Log:",P):(V===""||q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(E),_=new Yo(s,p),S=p1(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,s1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}let E1=0;class A1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new R1(e),t.set(e,n)),n}}class R1{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}}function C1(i){return i===Gs||i===il||i===sl}function P1(i,e,t,n,s,r){const a=new om,o=new A1,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,R,L,D){const z=R.fog,P=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||V,q),ee=f[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Q!==void 0?Q.length:0;let ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let Be,J,me,Me;if(ee){const ge=Si[ee];Be=ge.vertexShader,J=ge.fragmentShader}else{Be=_.vertexShader,J=_.fragmentShader;const ge=o.getVertexShaderStage(_),gt=o.getFragmentShaderStage(_);o.update(_,ge,gt),me=ge.id,Me=gt.id}const Re=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,mt=L.isBatchedMesh===!0,Oe=!!_.map,at=!!_.matcap,ut=!!G,Je=ut&&G.isPMREMTexture===!0,Gt=!!_.aoMap,Nt=!!_.lightMap,rn=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Fn=!!_.displacementMap,Bt=!!_.emissiveMap,yn=!!_.metalnessMap,Mn=!!_.roughnessMap,Sn=_.anisotropy>0,O=_.clearcoat>0,bn=_.diffuseRoughness>0,yt=_.dispersion>0,Mt=_.retroreflectivity>0,ce=_.iridescence>0,Lt=_.sheen>0,Le=_.transmission>0,Fe=Sn&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,b=O&&!!_.clearcoatNormalMap,B=O&&!!_.clearcoatRoughnessMap,ne=bn&&!!_.diffuseRoughnessMap,j=ce&&!!_.iridescenceMap,se=ce&&!!_.iridescenceThicknessMap,oe=Lt&&!!_.sheenColorMap,$=Lt&&!!_.sheenRoughnessMap,K=!!_.specularMap,re=!!_.specularColorMap,I=!!_.specularIntensityMap,Z=Le&&!!_.transmissionMap,Y=Le&&!!_.thicknessMap,ue=!!_.gradientMap,ae=!!_.alphaMap,he=_.alphaTest>0,Ie=!!_.alphaHash,Ze=!!_.extensions;let ie=Xi;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ie=i.toneMapping);const De=Je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ke={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:J,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:mt,batchingColor:mt&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:at,envMap:ut,envMapMode:ut&&G.mapping,envMapPMREM:Je,envMapMaxLod:Je?De.length-1:null,envMapSize:Je?De[0].width:null,aoMap:Gt,lightMap:Nt,bumpMap:rn,normalMap:Et,displacementMap:Fn,emissiveMap:Bt,normalMapObjectSpace:Et&&_.normalMapType===Vg,normalMapTangentSpace:Et&&_.normalMapType===Pa,packedNormalMap:Et&&_.normalMapType===Pa&&C1(_.normalMap.format),metalnessMap:yn,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:Fe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:bn,diffuseRoughnessMap:ne,dispersion:yt,retroreflection:Mt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:se,sheen:Lt,sheenColorMap:oe,sheenRoughnessMap:$,specularMap:K,specularColorMap:re,specularIntensityMap:I,transmission:Le,transmissionMap:Z,thicknessMap:Y,gradientMap:ue,opaque:_.transparent===!1&&_.blending===da&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Ie,combine:_.combine,mapUv:Oe&&d(_.map.channel),aoMapUv:Gt&&d(_.aoMap.channel),lightMapUv:Nt&&d(_.lightMap.channel),bumpMapUv:rn&&d(_.bumpMap.channel),normalMapUv:Et&&d(_.normalMap.channel),displacementMapUv:Fn&&d(_.displacementMap.channel),emissiveMapUv:Bt&&d(_.emissiveMap.channel),metalnessMapUv:yn&&d(_.metalnessMap.channel),roughnessMapUv:Mn&&d(_.roughnessMap.channel),anisotropyMapUv:Fe&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:re&&d(_.specularColorMap.channel),specularIntensityMapUv:I&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:ae&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Et||Sn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Oe||ae),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ye,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const S=f[_.type];let C;if(S){const R=Si[S];C=_s.clone(R.uniforms)}else C=_.uniforms;return C}function M(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new T1(i,S,_,s),c.push(C),h.set(S,C)),C}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function L1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const M=o(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,m,g){const v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||I1),n.length>1&&n.sort(d||Cd),s.length>1&&s.sort(d||Cd)}function u(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function N1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Pd,i.set(n,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ee};break;case"SpotLight":t={position:new N,direction:new N,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function U1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let O1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z1(i){const e=new D1,t=U1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,E=0,T=0,_=0,S=0,C=0,R=0;c.sort(F1);for(let D=0,z=c.length;D<z;D++){const P=c[D],V=P.color,q=P.intensity,G=P.distance;let ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Gs?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*q,u+=V.g*q,f+=V.b*q;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],q);R++}else if(P.isSunLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ee;const ye=Q.getViewportCount();for(let Be=0;Be<ye;Be++)n.sunShadowMatrix[x+Be]=Q.getMatrix(Be),n.sunShadowCascade[x+Be]=Q._cascadeData[Be];x+=ye,p++}n.sun[d]=W,d++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=W,m++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(V).multiplyScalar(q),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;const Q=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ee,_++}v++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(V).multiplyScalar(q),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=W,M++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=W,g++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(q),W.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==M||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=M,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=R,n.version=O1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ld(i){const e=new z1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ld(i),e.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],V1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Id=new ze,Zr=new N,Ec=new N;function W1(i,e,t){let n=new Na;const s=new le,r=new le,a=new wt,o=new Rv,l=new Cv,c={},h=t.maxTextureSize,u={[bs]:On,[On]:bs,[pn]:pn},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:k1,fragmentShader:H1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ht;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ae(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(T,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Sg&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=g!==this.type;z&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=T.length;P<V;P++){const q=T[P],G=q.shadow;if(G===void 0){Pe("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ia){if(q.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new _n(s.x,s.y,{format:Gs,type:vn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Vs(s.x,s.y,ei),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=ws,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt}else q.isPointLight?(G.map=new Cu(s.x),G.map.depthTexture=new mm(s.x,Ri)):(G.map=new _n(s.x,s.y),G.map.depthTexture=new Vs(s.x,s.y,Ri)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=ws,this.type===fa?(G.map.depthTexture.compareFunction=W?tm:em,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);const te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let ye=0;ye<Q;ye++){const Be=G.getCamera(ye);if(q.isPointLight){const J=G.camera,me=G.matrix,Me=q.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),Zr.setFromMatrixPosition(q.matrixWorld),J.position.copy(Zr),Ec.copy(J.position),Ec.add(G1[ye]),J.up.copy(V1[ye]),J.lookAt(Ec),J.updateMatrixWorld(),me.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Id.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Id,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(G.map),i.clear());const J=G.getViewport(ye);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}n=G.getFrustum(ye),y(_,S,Be,q,te,this.type)}G.isPointLightShadow!==!0&&this.type===ia&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,L)};function v(T,_){const S=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new _n(s.x,s.y,{format:Gs,type:vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function M(T,_,S,C){let R=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=R.uuid,z=_.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let V=P[z];V===void 0&&(V=R.clone(),P[z]=V,_.addEventListener("dispose",E)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,C===ia?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=i.properties.get(R);D.light=S}return R}function y(T,_,S,C,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===ia)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const P=e.update(T),V=T.material;if(Array.isArray(V)){const q=P.groups;for(let G=0,ee=q.length;G<ee;G++){const W=q[G],Q=V[W.materialIndex];if(Q&&Q.visible){const te=M(T,Q,C,L);T.onBeforeShadow(i,T,_,S,P,te,W),i.renderBufferDirect(S,null,P,te,T,W),T.onAfterShadow(i,T,_,S,P,te,W)}}}else if(V.visible){const q=M(T,V,C,L);T.onBeforeShadow(i,T,_,S,P,q,null),i.renderBufferDirect(S,null,P,q,T,null),T.onAfterShadow(i,T,_,S,P,q,null)}}const z=T.children;for(let P=0,V=z.length;P<V;P++)y(z[P],_,S,C,R,L)}function E(T){T.target.removeEventListener("dispose",E);for(const S in c){const C=c[S],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function X1(i,e){function t(){let I=!1;const Z=new wt;let Y=null;const ue=new wt(0,0,0,0);return{setMask:function(ae){Y!==ae&&!I&&(i.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){I=ae},setClear:function(ae,he,Ie,Ze,ie){ie===!0&&(ae*=Ze,he*=Ze,Ie*=Ze),Z.set(ae,he,Ie,Ze),ue.equals(Z)===!1&&(i.clearColor(ae,he,Ie,Ze),ue.copy(Z))},reset:function(){I=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,Y=null,ue=null,ae=null;return{setReversed:function(he){if(Z!==he){const Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Z=he;const Ze=ae;ae=null,this.setClear(Ze)}},getReversed:function(){return Z},setTest:function(he){he?fe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(he){Y!==he&&!I&&(i.depthMask(he),Y=he)},setFunc:function(he){if(Z&&(he=ex[he]),ue!==he){switch(he){case Kc:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Ta:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case eh:i.depthFunc(i.GREATER);break;case th:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=he}},setLocked:function(he){I=he},setClear:function(he){ae!==he&&(ae=he,Z&&(he=1-he),i.clearDepth(he))},reset:function(){I=!1,Y=null,ue=null,ae=null,Z=!1}}}function s(){let I=!1,Z=null,Y=null,ue=null,ae=null,he=null,Ie=null,Ze=null,ie=null;return{setTest:function(De){I||(De?fe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(De){Z!==De&&!I&&(i.stencilMask(De),Z=De)},setFunc:function(De,Ke,ge){(Y!==De||ue!==Ke||ae!==ge)&&(i.stencilFunc(De,Ke,ge),Y=De,ue=Ke,ae=ge)},setOp:function(De,Ke,ge){(he!==De||Ie!==Ke||Ze!==ge)&&(i.stencilOp(De,Ke,ge),he=De,Ie=Ke,Ze=ge)},setLocked:function(De){I=De},setClear:function(De){ie!==De&&(i.clearStencil(De),ie=De)},reset:function(){I=!1,Z=null,Y=null,ue=null,ae=null,he=null,Ie=null,Ze=null,ie=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,E=null,T=null,_=null,S=new Ee(0,0,0),C=0,R=!1,L=null,D=null,z=null,P=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ee>=2);let Q=null,te={};const ye=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),J=new wt().fromArray(ye),me=new wt().fromArray(Be);function Me(I,Z,Y,ue){const ae=new Uint8Array(4),he=i.createTexture();i.bindTexture(I,he),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Y;Ie++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Z+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return he}const Re={};Re[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Ta),rn(!1),Et(lf),fe(i.CULL_FACE),Gt(zn);function fe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ue(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function mt(I,Z){return f[I]!==Z?(i.bindFramebuffer(I,Z),f[I]=Z,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Oe(I,Z){let Y=p,ue=!1;if(I){Y=d.get(Z),Y===void 0&&(Y=[],d.set(Z,Y));const ae=I.textures;if(Y.length!==ae.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ie=ae.length;he<Ie;he++)Y[he]=i.COLOR_ATTACHMENT0+he;Y.length=ae.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function at(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const ut={[bi]:i.FUNC_ADD,[bg]:i.FUNC_SUBTRACT,[wg]:i.FUNC_REVERSE_SUBTRACT};ut[Tg]=i.MIN,ut[Eg]=i.MAX;const Je={[sa]:i.ZERO,[Ag]:i.ONE,[Rg]:i.SRC_COLOR,[Fp]:i.SRC_ALPHA,[Ig]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[$c]:i.DST_ALPHA,[Cg]:i.ONE_MINUS_SRC_COLOR,[zp]:i.ONE_MINUS_SRC_ALPHA,[Lg]:i.ONE_MINUS_DST_COLOR,[Pg]:i.ONE_MINUS_DST_ALPHA,[Ng]:i.CONSTANT_COLOR,[Dg]:i.ONE_MINUS_CONSTANT_COLOR,[Ug]:i.CONSTANT_ALPHA,[Og]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(I,Z,Y,ue,ae,he,Ie,Ze,ie,De){if(I===zn){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),I!==Op){if(I!==g||De!==R){if((v!==bi||E!==bi)&&(i.blendEquation(i.FUNC_ADD),v=bi,E=bi),De)switch(I){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}M=null,y=null,T=null,_=null,S.set(0,0,0),C=0,g=I,R=De}return}ae=ae||Z,he=he||Y,Ie=Ie||ue,(Z!==v||ae!==E)&&(i.blendEquationSeparate(ut[Z],ut[ae]),v=Z,E=ae),(Y!==M||ue!==y||he!==T||Ie!==_)&&(i.blendFuncSeparate(Je[Y],Je[ue],Je[he],Je[Ie]),M=Y,y=ue,T=he,_=Ie),(Ze.equals(S)===!1||ie!==C)&&(i.blendColor(Ze.r,Ze.g,Ze.b,ie),S.copy(Ze),C=ie),g=I,R=!1}function Nt(I,Z){I.side===pn?Ue(i.CULL_FACE):fe(i.CULL_FACE);let Y=I.side===On;Z&&(Y=!Y),rn(Y),I.blending===da&&I.transparent===!1?Gt(zn):Gt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function rn(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Et(I){I!==yg?(fe(i.CULL_FACE),I!==D&&(I===lf?i.cullFace(i.BACK):I===Mg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),D=I}function Fn(I){I!==z&&(G&&i.lineWidth(I),z=I)}function Bt(I,Z,Y){I?(fe(i.POLYGON_OFFSET_FILL),(P!==Z||V!==Y)&&(P=Z,V=Y,a.getReversed()&&(Z=-Z,Y=-Y),i.polygonOffset(Z,Y))):Ue(i.POLYGON_OFFSET_FILL)}function yn(I){I?fe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Mn(I){I===void 0&&(I=i.TEXTURE0+q-1),Q!==I&&(i.activeTexture(I),Q=I)}function Sn(I,Z,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+q-1:Y=Q);let ue=te[Y];ue===void 0&&(ue={type:void 0,texture:void 0},te[Y]=ue),(ue.type!==I||ue.texture!==Z)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(I,Z||Re[I]),ue.type=I,ue.texture=Z)}function O(){const I=te[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function bn(){try{i.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ce(){try{i.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Fe(){try{i.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function B(){try{i.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ne(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function j(I,Z){u[I]!==Z&&(i.pixelStorei(I,Z),u[I]=Z)}function se(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function oe(I){me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function $(I,Z){let Y=c.get(Z);Y===void 0&&(Y=new WeakMap,c.set(Z,Y));let ue=Y.get(I);ue===void 0&&(ue=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,ue,ue),Y.set(I,ue))}function K(I,Z,Y){const ae=c.get(Z).get(I);l[ae]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,E=null,T=null,_=null,S=new Ee(0,0,0),C=0,R=!1,L=null,D=null,z=null,P=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ue,bindFramebuffer:mt,drawBuffers:Oe,useProgram:at,setBlending:Gt,setMaterial:Nt,setFlipSided:rn,setCullFace:Et,setLineWidth:Fn,setPolygonOffset:Bt,setScissorTest:yn,activeTexture:Mn,bindTexture:Sn,unbindTexture:O,compressedTexImage2D:bn,compressedTexImage3D:yt,texImage2D:b,texImage3D:B,pixelStorei:j,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Fe,texStorage3D:A,texSubImage2D:Mt,texSubImage3D:ce,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Le,scissor:se,viewport:oe,reset:re}}function q1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):Ia("canvas")}function v(A,b,B){let ne=1;const j=Fe(A);if((j.width>B||j.height>B)&&(ne=B/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(ne*j.width),oe=Math.floor(ne*j.height);f===void 0&&(f=g(se,oe));const $=b?g(se,oe):f;return $.width=se,$.height=oe,$.getContext("2d").drawImage(A,0,0,se,oe),Pe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+oe+")."),$}else return"data"in A&&Pe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,b,B,ne,j,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let oe;ne&&(oe=e.get("EXT_texture_norm16"),oe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&oe&&($=oe.R16_EXT),B===i.SHORT&&oe&&($=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),b===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&oe&&($=oe.RG16_EXT),B===i.SHORT&&oe&&($=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&oe&&($=oe.RGB16_EXT),B===i.SHORT&&oe&&($=oe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){const K=se?rl:nt.getTransfer(j);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=K===xt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&oe&&($=oe.RGBA16_EXT),B===i.SHORT&&oe&&($=oe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(A,b){let B;return A?b===null||b===Ri||b===Hs?B=i.DEPTH24_STENCIL8:b===ei?B=i.DEPTH32F_STENCIL8:b===Aa&&(B=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===Hs?B=i.DEPTH_COMPONENT24:b===ei?B=i.DEPTH_COMPONENT32F:b===Aa&&(B=i.DEPTH_COMPONENT16),B}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=new WeakRef(A);n.get(A).__ref=b,p.add(b),x.register(A,b,b)}function R(A){const b=n.get(A).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function L(A){z(A.target)}function D(A){P(A.target)}function z(A){A.removeEventListener("dispose",L),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",D),R(A),ee(A)}function V(){for(const A of p){const b=A.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):z(b))}p.clear(),u.clear()}function q(A){const b=n.get(A);if(b.__webglInit===void 0)return;const B=A.source,ne=d.get(B);if(ne){const j=ne[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(ne).length===0&&d.delete(B)}n.remove(A)}function G(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const B=A.source,ne=d.get(B);delete ne[b.__cacheKey],a.memory.textures--}function ee(A){const b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();const B=A.depthTexture;if(B&&B.renderTarget===A&&z(B),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let se=0;se<b.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(b.__webglFramebuffer[j][se]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ne=A.textures;for(let j=0,se=ne.length;j<se;j++){const oe=n.get(ne[j]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(A)}let W=0;function Q(){W=0}function te(){return W}function ye(A){W=A}function Be(){const A=W;return A>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function J(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function me(A,b){const B=n.get(A);if(A.isVideoTexture&&Lt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const ne=A.image;if(ne===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Me(A,b){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Nt(B,A,b);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Re(A,b){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Nt(B,A,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function fe(A,b){const B=n.get(A);if(A.version>0&&B.__version!==A.version){rn(B,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}const Ue={[Pn]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},mt={[qt]:i.NEAREST,[qp]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Oe={[Xg]:i.NEVER,[nm]:i.ALWAYS,[qg]:i.LESS,[em]:i.LEQUAL,[$g]:i.EQUAL,[tm]:i.GEQUAL,[Yg]:i.GREATER,[Kg]:i.NOTEQUAL};function at(A,b){if(b.type===ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Go||b.magFilter===ra||b.magFilter===Ei||b.minFilter===mn||b.minFilter===Go||b.minFilter===ra||b.minFilter===Ei)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,mt[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qt||b.minFilter!==ra&&b.minFilter!==Ei||b.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ut(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",L),C(b));const ne=b.source;let j=d.get(ne);j===void 0&&(j={},d.set(ne,j));const se=J(b);if(se!==A.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[se].usedTimes++;const oe=j[A.__cacheKey];oe!==void 0&&(j[A.__cacheKey].usedTimes--,oe.usedTimes===0&&G(b)),A.__cacheKey=se,A.__webglTexture=j[se].texture}return B}function Je(A,b,B){return Math.floor(Math.floor(A/B)/b)}function Gt(A,b,B,ne){const se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,ne,b.data);else{se.sort((I,Z)=>I.start-Z.start);let oe=0;for(let I=1;I<se.length;I++){const Z=se[oe],Y=se[I],ue=Z.start+Z.count,ae=Je(Y.start,b.width,4),he=Je(Z.start,b.width,4);Y.start<=ue+1&&ae===he&&Je(Y.start+Y.count-1,b.width,4)===ae?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++oe,se[oe]=Y)}se.length=oe+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,Z=se.length;I<Z;I++){const Y=se[I],ue=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),he=ue%b.width,Ie=Math.floor(ue/b.width),Ze=ae,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,he,Ie,Ze,ie,B,ne,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function Nt(A,b,B){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);const j=ut(A,b),se=b.source;t.bindTexture(ne,A.__webglTexture,i.TEXTURE0+B);const oe=n.get(se);if(se.version!==oe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ie=nt.getPrimaries(nt.workingColorSpace),De=b.colorSpace===vs?null:nt.getPrimaries(b.colorSpace),Ke=b.colorSpace===vs||ie===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,s.maxTextureSize);K=Le(b,K);const re=r.convert(b.format,b.colorSpace),I=r.convert(b.type);let Z=T(b.internalFormat,re,I,b.normalized,b.colorSpace,b.isVideoTexture);at(ne,b);let Y;const ue=b.mipmaps,ae=b.isVideoTexture!==!0,he=oe.__version===void 0||j===!0,Ie=se.dataReady,Ze=S(b,K);if(b.isDepthTexture)Z=_(b.format===Hi,b.type),he&&(ae?t.texStorage2D(i.TEXTURE_2D,1,Z,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,re,I,null));else if(b.isDataTexture)if(ue.length>0){ae&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,ue[0].width,ue[0].height);for(let ie=0,De=ue.length;ie<De;ie++)Y=ue[ie],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,I,Y.data):t.texImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,re,I,Y.data);b.generateMipmaps=!1}else ae?(he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,K.width,K.height),Ie&&Gt(b,K,re,I)):t.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,re,I,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Z,ue[0].width,ue[0].height,K.depth);for(let ie=0,De=ue.length;ie<De;ie++)if(Y=ue[ie],b.format!==ti)if(re!==null)if(ae){if(Ie)if(b.layerUpdates.size>0){const Ke=ud(Y.width,Y.height,b.format,b.type);for(const ge of b.layerUpdates){const gt=Y.data.subarray(ge*Ke/Y.data.BYTES_PER_ELEMENT,(ge+1)*Ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ge,Y.width,Y.height,1,re,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Z,Y.width,Y.height,K.depth,0,Y.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,I,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Z,Y.width,Y.height,K.depth,0,re,I,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,ue[0].width,ue[0].height);for(let ie=0,De=ue.length;ie<De;ie++)Y=ue[ie],b.format!==ti?re!==null?ae?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,Y.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,I,Y.data):t.texImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,re,I,Y.data)}else if(b.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Z,K.width,K.height,K.depth),Ie)if(b.layerUpdates.size>0){const ie=ud(K.width,K.height,b.format,b.type);for(const De of b.layerUpdates){const Ke=K.data.subarray(De*ie/K.data.BYTES_PER_ELEMENT,(De+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,K.width,K.height,1,re,I,Ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,I,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,re,I,K.data);else if(b.isData3DTexture)ae?(he&&t.texStorage3D(i.TEXTURE_3D,Ze,Z,K.width,K.height,K.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,I,K.data)):t.texImage3D(i.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,re,I,K.data);else if(b.isFramebufferTexture){if(he)if(ae)t.texStorage2D(i.TEXTURE_2D,Ze,Z,K.width,K.height);else{let ie=K.width,De=K.height;for(let Ke=0;Ke<Ze;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,Z,ie,De,0,re,I,null),ie>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(b),ie.onpaint=De=>{const Ke=De.changedElements;for(const ge of u)Ke.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{const Ke=i.RGBA,ge=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,ge,gt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&he){const ie=Fe(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ze,Z,ie.width,ie.height)}for(let ie=0,De=ue.length;ie<De;ie++)Y=ue[ie],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,re,I,Y):t.texImage2D(i.TEXTURE_2D,ie,Z,re,I,Y);b.generateMipmaps=!1}else if(ae){if(he){const ie=Fe(K);t.texStorage2D(i.TEXTURE_2D,Ze,Z,ie.width,ie.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,I,K)}else t.texImage2D(i.TEXTURE_2D,0,Z,re,I,K);M(b)&&b.mipmapsAutoUpdate===!0&&y(ne),oe.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function rn(A,b,B){if(b.image.length!==6)return;const ne=ut(A,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);const se=n.get(j);if(j.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+B);const oe=nt.getPrimaries(nt.workingColorSpace),$=b.colorSpace===vs?null:nt.getPrimaries(b.colorSpace),K=b.colorSpace===vs||oe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let ge=0;ge<6;ge++)!re&&!I?Z[ge]=v(b.image[ge],!0,s.maxCubemapSize):Z[ge]=I?b.image[ge].image:b.image[ge],Z[ge]=Le(b,Z[ge]);const Y=Z[0],ue=r.convert(b.format,b.colorSpace),ae=r.convert(b.type);let he=T(b.internalFormat,ue,ae,b.normalized,b.colorSpace);const Ie=b.isVideoTexture!==!0,Ze=se.__version===void 0||ne===!0,ie=j.dataReady;let De=S(b,Y);at(i.TEXTURE_CUBE_MAP,b);let Ke;if(b.isDepthTexture){if(he=_(b.format===Hi,b.type),Ze)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,Y.width,Y.height,0,ue,ae,null)}else if(re){Ie&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,he,Y.width,Y.height);for(let ge=0;ge<6;ge++){Ke=Z[ge].mipmaps;for(let gt=0;gt<Ke.length;gt++){const an=Ke[gt];b.format!==ti?ue!==null?Ie?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt,0,0,an.width,an.height,ue,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt,he,an.width,an.height,0,an.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt,0,0,an.width,an.height,ue,ae,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt,he,an.width,an.height,0,ue,ae,an.data)}}}else{if(Ke=b.mipmaps,Ie&&Ze){Ke.length>0&&De++;const ge=Fe(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,he,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){Ie?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z[ge].width,Z[ge].height,ue,ae,Z[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,Z[ge].width,Z[ge].height,0,ue,ae,Z[ge].data);for(let gt=0;gt<Ke.length;gt++){const es=Ke[gt].image[ge].image;Ie?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt+1,0,0,es.width,es.height,ue,ae,es.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt+1,he,es.width,es.height,0,ue,ae,es.data)}}else{Ie?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue,ae,Z[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,ue,ae,Z[ge]);for(let gt=0;gt<Ke.length;gt++){const an=Ke[gt];Ie?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt+1,0,0,ue,ae,an.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,gt+1,he,ue,ae,an.image[ge])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),se.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Et(A,b,B,ne,j,se){const oe=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=T(B.internalFormat,oe,$,B.normalized,B.colorSpace),re=n.get(b),I=n.get(B);if(I.__renderTarget=b,!re.__hasExternalTextures){const Z=Math.max(1,b.width>>se),Y=Math.max(1,b.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,K,Z,Y,b.depth,0,oe,$,null):t.texImage2D(j,se,K,Z,Y,0,oe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,I.__webglTexture,0,Mt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,I.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const ne=b.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,se=_(b.stencilBuffer,j),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(b),se,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,A)}else{const ne=b.textures;for(let j=0;j<ne.length;j++){const se=ne[j],oe=r.convert(se.format,se.colorSpace),$=r.convert(se.type),K=T(se.internalFormat,oe,$,se.normalized,se.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(b),K,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(A,b,B){const ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(b.depthTexture);j.__renderTarget=b;const se=ne?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||se.width!==b.width||se.height!==b.height)&&(se.width=b.width,se.height=b.height,b.depthTexture.needsUpdate=!0),ne?fe(b.depthTexture,0):me(b.depthTexture,0);const oe=j.__webglTexture,$=Mt(b),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,re=b.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ws)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,oe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,oe,0);else if(b.depthTexture.format===Hi)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,oe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(A){const b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=ne}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ne=0;ne<6;ne++)Bt(b.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?Bt(b.__webglFramebuffer[0],A,0):Bt(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=i.createRenderbuffer(),Fn(b.__webglDepthbuffer[ne],A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fn(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(A,b,B){const ne=n.get(A);b!==void 0&&Et(ne.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&yn(A)}function Sn(A){const b=A.texture,B=n.get(A),ne=n.get(b);A.addEventListener("dispose",D),C(A);const j=A.textures,se=A.isWebGLCubeRenderTarget===!0,oe=j.length>1;if(oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)B.__webglFramebuffer[$][K]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(oe)for(let $=0,K=j.length;$<K;$++){const re=n.get(j[$]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ce(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const K=j[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);const re=r.convert(K.format,K.colorSpace),I=r.convert(K.type),Z=T(K.internalFormat,re,I,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),at(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Et(B.__webglFramebuffer[$][K],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Et(B.__webglFramebuffer[$],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let $=0,K=j.length;$<K;$++){const re=j[$],I=n.get(re);let Z=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,I.__webglTexture),at(Z,re),Et(B.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+$,Z,0),M(re)&&y(Z)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),at($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Et(B.__webglFramebuffer[K],A,b,i.COLOR_ATTACHMENT0,$,K);else Et(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,$,0);M(b)?y($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&yn(A)}function O(A){const b=A.textures;for(let B=0,ne=b.length;B<ne;B++){const j=b[B];if(M(j)&&j.mipmapsAutoUpdate===!0){const se=E(A),oe=n.get(j).__webglTexture;t.bindTexture(se,oe),y(se),t.unbindTexture()}}}const bn=[];function yt(A){if(A.samples>0){if(ce(A)===!1){const b=A.textures,B=A.width,ne=A.height;let j=i.COLOR_BUFFER_BIT;const se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(A),$=b.length>1;if($)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<b.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const I=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,B,ne,0,0,B,ne,j,i.NEAREST),l===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const I=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function ce(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Le(A,b){const B=A.colorSpace,ne=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==$n&&B!==vs&&(nt.getTransfer(B)===xt?(ne!==ti||j!==kn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",B)),b}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ye,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=fe,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ce,this.dispose=V}function $1(i,e){function t(n,s=vs){let r;const a=nt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===lu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$p)return i.BYTE;if(n===Yp)return i.SHORT;if(n===Aa)return i.UNSIGNED_SHORT;if(n===ou)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Zp)return i.ALPHA;if(n===jp)return i.RGB;if(n===ti)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===uu)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ah||n===oh||n===lh||n===ch||n===hh||n===il||n===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ah||n===oh)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ch)return r.COMPRESSED_R11_EAC;if(n===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===il)return r.COMPRESSED_RG11_EAC;if(n===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eh||n===Ah||n===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eh)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Ph||n===sl||n===Lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`;class J1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new cn({vertexShader:Y1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z1 extends $s{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new J1,g={},v=t.getContextAttributes();let M=null,y=null;const E=[],T=[],_=new le;let S=null,C=null;const R=new Dn;R.viewport=new wt;const L=new Dn;L.viewport=new wt;const D=[R,L],z=new e_;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=E[J];return me===void 0&&(me=new nc,E[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=E[J];return me===void 0&&(me=new nc,E[J]=me),me.getGripSpace()},this.getHand=function(J){let me=E[J];return me===void 0&&(me=new nc,E[J]=me),me.getHandSpace()};function q(J){const me=T.indexOf(J.inputSource);if(me===-1)return;const Me=E[me];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<E.length;J++){const me=T[J];me!==null&&(T[J]=null,E[J].disconnect(me))}P=null,V=null,m.reset();for(const J in g)delete g[J];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Hi:ws,Re=v.stencil?Hs:Ri);const Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new _n(f.textureWidth,f.textureHeight,{format:ti,type:kn,depthTexture:new Vs(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _n(d.framebufferWidth,d.framebufferHeight,{format:ti,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(J){for(let me=0;me<J.removed.length;me++){const Me=J.removed[me],Re=T.indexOf(Me);Re>=0&&(T[Re]=null,E[Re].disconnect(Me))}for(let me=0;me<J.added.length;me++){const Me=J.added[me];let Re=T.indexOf(Me);if(Re===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=T.length){T.push(Me),Re=Ue;break}else if(T[Ue]===null){T[Ue]=Me,Re=Ue;break}if(Re===-1)break}const fe=E[Re];fe&&fe.connect(Me)}}function W(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let me=J.near,Me=J.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),z.near=L.near=R.near=me,z.far=L.far=R.far=Me,(P!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,V=z.far),z.layers.mask=J.layers.mask|6,R.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;const Re=J.parent,fe=z.cameras;W(z,Re);for(let Ue=0;Ue<fe.length;Ue++)W(fe[Ue],Re);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,z,Re)};function Q(J,me,Me){Me===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Tr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return g[J]};let te=null;function ye(J,me){if(h=me.getViewerPose(c||a),p=me,h!==null){const Me=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Re=!1;Me.length!==z.cameras.length&&(z.cameras.length=0,Re=!0);for(let Oe=0;Oe<Me.length;Oe++){const at=Me[Oe];let ut=null;if(d!==null)ut=d.getViewport(at);else{const Gt=u.getViewSubImage(f,at);ut=Gt.viewport,Oe===0&&(e.setRenderTargetTextures(y,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(y))}let Je=D[Oe];Je===void 0&&(Je=new Dn,Je.layers.enable(Oe),Je.viewport=new wt,D[Oe]=Je),Je.matrix.fromArray(at.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(at.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ut.x,ut.y,ut.width,ut.height),Oe===0&&(z.matrix.copy(Je.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Re===!0&&z.cameras.push(Je)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Oe=u.getDepthInformation(Me[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Me.length;Oe++){const at=Me[Oe].camera;if(at){let ut=g[at];ut||(ut=new gm,g[at]=ut);const Je=u.getCameraImage(at);ut.sourceTexture=Je}}}}for(let Me=0;Me<E.length;Me++){const Re=T[Me],fe=E[Me];Re!==null&&fe!==void 0&&fe.update(Re,me,c||a)}te&&te(J,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}const Be=new Pm;Be.setAnimationLoop(ye),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const j1=new ze,km=new Ve;km.set(-1,0,0,0,1,0,0,0,1);function Q1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Tm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===On&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===On&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(km),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,e,t,n){let s={},r={};function a(v,M){const y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(v,E);const T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){const M=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,_=y.length;T<_;T++){const S=y[T];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],T,C,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,E){if(f(v,M,y,E)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const R=_[C],L=x(R,!0);u(R,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,E){const T=v.value,_=M+"_"+y;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);const S=E[_];let C=!1;for(let R=0;R<T.length;R++)d(T[R],S,R)===!0&&(C=!0);return C}return d(T,E,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const E=M[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const E=16;for(let _=0,S=M.length;_<S;_++){const C=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,L=C.length;R<L;R++){const D=C[R],z=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[_])||Array.isArray(D.value);let V=y;for(let G=0,ee=z.length;G<ee;G++){const W=z[G],Q=x(W,P),te=y%E,ye=te%Q.boundary,Be=te+ye;y+=ye,Be!==0&&E-Be<Q.storage&&(y+=E-Be),G===0&&(V=y),y+=Q.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function nb(){return xi===null&&(xi=new ja(tb,16,16,Gs,vn),xi.name="DFG_LUT",xi.minFilter=mn,xi.magFilter=mn,xi.wrapS=Ti,xi.wrapT=Ti,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class ib{constructor(e={}){const{canvas:t=jg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,m=new Set([du,fu,uu]),g=new Set([kn,Ri,Aa,Hs,lu,cu]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const _=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,D=null,z=null,P=null,V=null;this._outputColorSpace=Vt;let q=0,G=0,ee=null,W=-1,Q=null;const te=new wt,ye=new wt;let Be=null;const J=new Ee(0);let me=0,Me=t.width,Re=t.height,fe=1,Ue=null,mt=null;const Oe=new wt(0,0,Me,Re),at=new wt(0,0,Me,Re);let ut=!1;const Je=new Na,Gt=new yu;let Nt=!1,rn=!1;const Et=new ze,Fn=new N,Bt=new wt,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mn=!1;function Sn(){return ee===null?fe:1}let O=n;function bn(w,U){return t.getContext(w,U)}let yt,Mt,ce,Lt,Le,Fe,A,b,B,ne,j,se,oe,$,K,re,I,Z,Y,ue,ae,he,Ie;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){const U="webgl2";if(O=bn(U,w),O===null)throw bn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(w){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),He("WebGLRenderer: "+w.message),w}function Ze(){yt=new aS(O),yt.init(),ae=new $1(O,yt),Mt=new KM(O,yt,e,ae),ce=new X1(O,yt),Mt.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),z=O.createFramebuffer(),P=O.createFramebuffer(),V=O.createFramebuffer(),Lt=new cS(O),Le=new L1,Fe=new q1(O,yt,ce,Le,Mt,ae,Lt),A=new rS(R),b=new u_(O),he=new $M(O,b),B=new oS(O,b,Lt,he),ne=new uS(O,B,b,he,Lt),Z=new hS(O,Mt,Fe),K=new JM(Le),j=new P1(R,A,yt,Mt,he,K),se=new Q1(R,Le),oe=new N1,$=new B1(yt),I=new qM(R,A,ce,ne,p,l),re=new W1(R,ne,Mt),Ie=new eb(O,Lt,Mt,ce),Y=new YM(O,yt,Lt),ue=new lS(O,yt,Lt),Lt.programs=j.programs,R.capabilities=Mt,R.extensions=yt,R.properties=Le,R.renderLists=oe,R.shadowMap=re,R.state=ce,R.info=Lt}x!==kn&&(C=new dS(x,t.width,t.height,o,s,r));const ie=new Z1(R,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w!==void 0&&(fe=w,this.setSize(Me,Re,!1))},this.getSize=function(w){return w.set(Me,Re)},this.setSize=function(w,U,X=!0){if(ie.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,Re=U,t.width=Math.floor(w*fe),t.height=Math.floor(U*fe),X===!0&&(t.style.width=w+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Me*fe,Re*fe).floor()},this.setDrawingBufferSize=function(w,U,X){Me=w,Re=U,fe=X,t.width=Math.floor(w*X),t.height=Math.floor(U*X),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===kn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,U,X,k){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,U,X,k),ce.viewport(te.copy(Oe).multiplyScalar(Sn()).round())},this.getScissor=function(w){return w.copy(at)},this.setScissor=function(w,U,X,k){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,U,X,k),ce.scissor(ye.copy(at).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){ce.setScissorTest(ut=w)},this.setOpaqueSort=function(w){Ue=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,X=!0){let k=0;if(w){let H=!1;if(ee!==null){const pe=ee.texture.format;H=m.has(pe)}if(H){const pe=ee.texture.type,be=g.has(pe),de=I.getClearColor(),ve=I.getClearAlpha(),Ce=de.r,We=de.g,it=de.b;be?(v[0]=Ce,v[1]=We,v[2]=it,v[3]=ve,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Ce,M[1]=We,M[2]=it,M[3]=ve,O.clearBufferiv(O.COLOR,0,M))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),oe.dispose(),$.dispose(),Fe.dispose(),Le.dispose(),A.dispose(),ne.dispose(),B.dispose(),he.dispose(),Ie.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Vu),ie.removeEventListener("sessionend",Wu),Rs.stop()};function De(w){w.preventDefault(),al("WebGLRenderer: Context Lost."),L=!0}function Ke(){al("WebGLRenderer: Context Restored."),L=!1;const w=Lt.autoReset,U=re.enabled,X=re.autoUpdate,k=re.needsUpdate,H=re.type;Ze(),Lt.autoReset=w,re.enabled=U,re.autoUpdate=X,re.needsUpdate=k,re.type=H}function ge(w){He("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){const U=w.target;U.removeEventListener("dispose",gt),an(U)}function an(w){es(w),Le.remove(w)}function es(w){const U=Le.get(w).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,X,k,H,pe){U===null&&(U=yn);const be=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=T0(w,U,X,k,H);ce.setMaterial(k,be);let ve=X.index,Ce=1;if(k.wireframe===!0){if(ve=B.getWireframeAttribute(X),ve===void 0)return;Ce=2}const We=X.drawRange,it=X.attributes.position;let we=We.start*Ce,st=(We.start+We.count)*Ce;pe!==null&&(we=Math.max(we,pe.start*Ce),st=Math.min(st,(pe.start+pe.count)*Ce)),ve!==null?(we=Math.max(we,0),st=Math.min(st,ve.count)):it!=null&&(we=Math.max(we,0),st=Math.min(st,it.count));const $t=st-we;if($t<0||$t===1/0)return;he.setup(H,k,de,X,ve);let Ct,At=Y;if(ve!==null&&(Ct=b.get(ve),At=ue,At.setIndex(Ct)),H.isMesh)k.wireframe===!0?(ce.setLineWidth(k.wireframeLinewidth*Sn()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(H.isLine){let wn=k.linewidth;wn===void 0&&(wn=1),ce.setLineWidth(wn*Sn()),H.isLineSegments?At.setMode(O.LINES):H.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else H.isPoints?At.setMode(O.POINTS):H.isSprite&&At.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))At.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const wn=H._multiDrawStarts,Te=H._multiDrawCounts,Ln=H._multiDrawCount,ft=ve?b.get(ve).bytesPerElement:1,Cs=Le.get(k).currentProgram.getUniforms();for(let Tn=0;Tn<Ln;Tn++)Cs.setValue(O,"_gl_DrawID",Tn),At.render(wn[Tn]/ft,Te[Tn])}else if(H.isInstancedMesh)At.renderInstances(we,$t,H.count);else if(X.isInstancedBufferGeometry){const wn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,wn);At.renderInstances(we,$t,Te)}else At.render(we,$t)};function Gu(w,U,X,k){D!==null&&w.isNodeMaterial&&D.setObject(k,w),Nt===!0&&K.setState(w,X,!1),w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=On,w.needsUpdate=!0,Hr(w,U,k),w.side=bs,w.needsUpdate=!0,Hr(w,U,k),w.side=pn):Hr(w,U,k)}this.compile=function(w,U,X=null){X===null&&(X=w),D!==null&&D.renderStart(w,U,X),T=$.get(X),T.init(U),S.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),rn=this.localClippingEnabled,Nt=K.init(this.clippingPlanes,rn),Nt===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&re.render(T.state.shadowsArray,X,U);const k=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pe=H.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){const de=pe[be];Gu(de,X,U,H),k.add(de)}else Gu(pe,X,U,H),k.add(pe)}),T=S.pop(),D!==null&&D.renderEnd(),k},this.compileAsync=function(w,U,X=null){const k=this.compile(w,U,X);return new Promise(H=>{function pe(){if(k.forEach(function(be){const ve=Le.get(be).currentProgram;(ve===void 0||ve.isReady())&&k.delete(be)}),k.size===0){H(w);return}setTimeout(pe,10)}yt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Gl=null;function b0(w){Gl&&Gl(w)}function Vu(){Rs.stop()}function Wu(){Rs.start()}const Rs=new Pm;Rs.setAnimationLoop(b0),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(w){Gl=w,ie.setAnimationLoop(w),w===null?Rs.stop():Rs.start()},ie.addEventListener("sessionstart",Vu),ie.addEventListener("sessionend",Wu),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(w,U);const X=ie.enabled===!0&&ie.isPresenting===!0,k=C!==null&&(ee===null||X)&&C.begin(R,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,U,ee),T=$.get(w,S.length),T.init(U),T.state.textureUnits=Fe.getTextureUnits(),S.push(T),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Gt.setFromArrayCamera(U):Je.setFromProjectionMatrix(Et,fi,U.reversedDepth),rn=this.localClippingEnabled,Nt=K.init(this.clippingPlanes,rn),E=oe.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&Vl(be,U,-1/0,R.sortObjects)}Vl(w,U,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Ue,mt),Mn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Mn&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&K.beginShadows();const H=T.state.shadowsArray;if(re.render(H,w,U),Nt===!0&&K.endShadows(),(k&&C.hasRenderPass())===!1){const be=E.opaque,de=E.transmissive;if(T.setupLights(),U.isArrayCamera){const ve=U.cameras;if(de.length>0)for(let Ce=0,We=ve.length;Ce<We;Ce++){const it=ve[Ce];qu(be,de,w,it)}Mn&&I.render(w);for(let Ce=0,We=ve.length;Ce<We;Ce++){const it=ve[Ce];Xu(E,w,it,it.viewport)}}else de.length>0&&qu(be,de,w,U),Mn&&I.render(w),Xu(E,w,U)}ee!==null&&G===0&&(Fe.updateMultisampleRenderTarget(ee),Fe.updateRenderTargetMipmap(ee)),k&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,U),he.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Fe.setTextureUnits(T.state.textureUnits),Nt===!0&&K.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function Vl(w,U,X,k){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const be=U.isArrayCamera?Gt:Je;if(!w.frustumCulled||w.intersectsFrustum(be)){k&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);const de=ne.update(w),ve=w.material;ve.visible&&E.push(w,de,ve,X,Bt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const be=U.isArrayCamera?Gt:Je;if(!w.frustumCulled||w.intersectsFrustum(be)){const de=ne.update(w),ve=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Bt.copy(de.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(ve)){const Ce=de.groups;for(let We=0,it=Ce.length;We<it;We++){const we=Ce[We],st=ve[we.materialIndex];st&&st.visible&&E.push(w,de,st,X,Bt.z,we,U)}}else ve.visible&&E.push(w,de,ve,X,Bt.z,null,U)}}}const pe=w.children;for(let be=0,de=pe.length;be<de;be++)Vl(pe[be],U,X,k)}function Xu(w,U,X,k){const{opaque:H,transmissive:pe,transparent:be}=w;T.setupLightsView(X),Nt===!0&&K.setGlobalState(R.clippingPlanes,X),k&&ce.viewport(te.copy(k)),H.length>0&&to(H,U,X),pe.length>0&&to(pe,U,X),be.length>0&&to(be,U,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function qu(w,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){const we=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new _n(1,1,{generateMipmaps:!0,type:we?vn:kn,minFilter:Ei,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=T.state.transmissionRenderTarget[k.id],be=k.viewport||te;pe.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(J),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),Mn&&I.render(X);const We=R.toneMapping;R.toneMapping=Xi;const it=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Nt===!0&&K.setGlobalState(R.clippingPlanes,k),to(w,X,k),Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe),yt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let st=0,$t=U.length;st<$t;st++){const Ct=U[st],{object:At,geometry:wn,material:Te,group:Ln}=Ct;if(Te.side===pn&&At.layers.test(k.layers)){const ft=Te.side;Te.side=On,Te.needsUpdate=!0,$u(At,X,k,wn,Te,Ln),Te.side=ft,Te.needsUpdate=!0,we=!0}}we===!0&&(Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe))}R.setRenderTarget(de,ve,Ce),R.setClearColor(J,me),it!==void 0&&(k.viewport=it),R.toneMapping=We}function to(w,U,X){const k=U.isScene===!0?U.overrideMaterial:null;for(let H=0,pe=w.length;H<pe;H++){const be=w[H],{object:de,geometry:ve,group:Ce}=be;let We=be.material;We.allowOverride===!0&&k!==null&&(We=k),de.layers.test(X.layers)&&$u(de,U,X,ve,We,Ce)}}function $u(w,U,X,k,H,pe){D!==null&&H.isNodeMaterial&&D.setObject(w,H),w.onBeforeRender(R,U,X,k,H,pe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,U,X,k,w,pe),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=On,H.needsUpdate=!0,R.renderBufferDirect(X,U,k,H,w,pe),H.side=bs,H.needsUpdate=!0,R.renderBufferDirect(X,U,k,H,w,pe),H.side=pn):R.renderBufferDirect(X,U,k,H,w,pe),w.onAfterRender(R,U,X,k,H,pe)}function Yu(w){let U=0;for(const X of w)X.texture!==null&&U++;return U}function Hr(w,U,X){U.isScene!==!0&&(U=yn);const k=Le.get(w),H=T.state.lights,pe=T.state.shadowsArray,be=H.state.version,de=j.getParameters(w,H.state,pe,U,X,T.state.lightProbeGridArray),ve=j.getProgramCacheKey(de);let Ce=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;const We=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=A.get(w.envMap||k.environment,We),k.envMapRotation=k.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",gt),Ce=new Map,k.programs=Ce,k.programVariants=new Map);let it=Ce.get(ve);if(it!==void 0){if(k.currentProgram===it&&k.lightsStateVersion===be)return Ju(w,de),it}else de.uniforms=j.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,X,de),w.onBeforeCompile(de,R),it=j.acquireProgram(de,ve),Ce.set(ve,it),k.uniforms=de.uniforms;const we=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=K.uniform),Ju(w,de),k.needsLights=A0(w),k.lightsStateVersion=be,k.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.lightProbe.value=H.state.probe,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Yu(T.state.lightProbeGridArray),k.currentProgram=it,k.uniformsList=null,it}function w0(w,U,X,k,H){const pe=Le.get(w),be=pe.currentProgram.id+","+k+","+H;let de=pe.programVariants.get(be);return de===void 0?(de=Hr(w,U,X),pe.programVariants.set(be,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=H),de}function Ku(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Yo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ju(w,U){const X=Le.get(w);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function T0(w,U,X,k,H){U.isScene!==!0&&(U=yn),Fe.resetTextureUnits();const pe=U.fog,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,de=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ce=A.get(k.envMap||be,ve),We=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,it=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,$t=!!X.morphAttributes.color;let Ct=Xi;k.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ct=R.toneMapping);const At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wn=At!==void 0?At.length:0,Te=Le.get(k),Ln=T.state.lights;if(Nt===!0&&(rn===!0||w!==Q)){const Dt=w===Q&&k.id===W;K.setState(k,w,Dt)}let ft=!1,Cs=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Ln.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ce||k.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==We||Te.vertexTangents!==it||Te.morphTargets!==we||Te.morphNormals!==st||Te.morphColors!==$t||Te.morphTargetsCount!==wn||Te.numLightProbeGrids!==Yu(T.state.lightProbeGridArray)?ft=!0:(Te.outputColorSpace!==de||Te.toneMapping!==Ct)&&(Cs=!0):(ft=!0,Te.__version=k.version);let Tn=Te.currentProgram;(ft===!0||Cs===!0)&&(Tn=Cs===!0?w0(k,U,H,de,Ct):Hr(k,U,H),D&&k.isNodeMaterial&&D.onUpdateProgram(k,Tn,Te));let no=!1,ts=!1,Ps=!1;const ot=Tn.getUniforms(),hn=Te.uniforms;if(ce.useProgram(Tn.program)&&(no=!0,ts=!0,Ps=!0),k.id!==W&&(W=k.id,ts=!0),no||Q!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",w.projectionMatrix),ot.setValue(O,"viewMatrix",w.matrixWorldInverse);const on=ot.map.cameraPosition;on!==void 0&&on.setValue(O,Fn.setFromMatrixPosition(w.matrixWorld)),Mt.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ot.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,ts=!0,Ps=!0)}if(Te.needsLights&&(Ln.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Ln.state.sunShadowMap,Fe),Ln.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Ln.state.directionalShadowMap,Fe),Ln.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Ln.state.spotShadowMap,Fe),Ln.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Ln.state.pointShadowMap,Fe)),H.isSkinnedMesh){ot.setOptional(O,H,"bindMatrix"),ot.setOptional(O,H,"bindMatrixInverse");const Dt=H.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ot.setValue(O,"boneTexture",Dt.boneTexture,Fe))}H.isBatchedMesh&&(ot.setOptional(O,H,"batchingTexture"),ot.setValue(O,"batchingTexture",H._matricesTexture,Fe),ot.setOptional(O,H,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",H._indirectTexture,Fe),ot.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",H._colorsTexture,Fe));const ri=X.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Z.update(H,X,Tn),(ts||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,ot.setValue(O,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=nb()),ts){if(ot.setValue(O,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&E0(hn,Ps),pe&&k.fog===!0&&se.refreshFogUniforms(hn,pe),se.refreshMaterialUniforms(hn,k,fe,Re,T.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){const Dt=y;let on=0;for(const Ni of T.state.lightProbeGridArray)Ni.texture!==null&&(Dt.textures[on]=Ni.texture,Dt.min[on]=Ni.boundingBox.min,Dt.max[on]=Ni.boundingBox.max,Dt.resolution[on]=Ni.resolution,on++);for(const Ni in Dt)Dt[Ni].length=on;hn.probesSH.value=Dt.textures,hn.probesMin.value=Dt.min,hn.probesMax.value=Dt.max,hn.probesResolution.value=Dt.resolution}Yo.upload(O,Ku(Te),hn,Fe)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Yo.upload(O,Ku(Te),hn,Fe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ot.setValue(O,"center",H.center),ot.setValue(O,"modelViewMatrix",H.modelViewMatrix),ot.setValue(O,"normalMatrix",H.normalMatrix),ot.setValue(O,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){const Dt=k.uniformsGroups;for(let on=0,Ni=Dt.length;on<Ni;on++){const ju=Dt[on];Ie.update(ju,Tn),Ie.bind(ju,Tn)}}return Tn}function E0(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function A0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,U,X){const k=Le.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=U,Le.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const X=Le.get(w);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,X=0){ee=w,q=U,G=X;let k=null,H=!1,pe=!1;if(w){const de=Le.get(w);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),te.copy(w.viewport),ye.copy(w.scissor),Be=w.scissorTest,ce.viewport(te),ce.scissor(ye),ce.setScissorTest(Be),W=-1;return}else if(de.__webglFramebuffer===void 0)Fe.setupRenderTarget(w);else if(de.__hasExternalTextures)Fe.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const We=w.depthTexture;if(de.__boundDepthTexture!==We){if(We!==null&&Le.has(We)&&(w.width!==We.image.width||w.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(w)}}const ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);const Ce=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?k=Ce[U][X]:k=Ce[U],H=!0):w.samples>0&&Fe.useMultisampledRTT(w)===!1?k=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[X]:k=Ce,te.copy(w.viewport),ye.copy(w.scissor),Be=w.scissorTest}else te.copy(Oe).multiplyScalar(fe).floor(),ye.copy(at).multiplyScalar(fe).floor(),Be=ut;if(X!==0&&(k=z),ce.bindFramebuffer(O.FRAMEBUFFER,k)&&ce.drawBuffers(w,k),ce.viewport(te),ce.scissor(ye),ce.setScissorTest(Be),H){const de=Le.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,X)}else if(pe){const de=U;for(let ve=0;ve<w.textures.length;ve++){const Ce=Le.get(w.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,Ce.__webglTexture,X,de)}}else if(w!==null&&X!==0){const de=Le.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,X)}W=-1};function Zu(w){const U=Le.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Mt.textureFormatReadable(w.format),U.__typeReadable=Mt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,X,k,H,pe,be,de=0){if(!(w&&w.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(ve=ve[be],Array.isArray(ve)&&(ve=ve[0])),ve){ce.bindFramebuffer(O.FRAMEBUFFER,ve);try{const Ce=w.textures[de],We=Ce.format,it=Ce.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);const we=Zu(Ce);if(we.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-k&&X>=0&&X<=w.height-H&&O.readPixels(U,X,k,H,ae.convert(We),ae.convert(it),pe)}finally{const Ce=ee!==null?Le.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,U,X,k,H,pe,be,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(ve=ve[be],Array.isArray(ve)&&(ve=ve[0])),ve)if(U>=0&&U<=w.width-k&&X>=0&&X<=w.height-H){ce.bindFramebuffer(O.FRAMEBUFFER,ve);const Ce=w.textures[de],We=Ce.format,it=Ce.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);const we=Zu(Ce);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(U,X,k,H,ae.convert(We),ae.convert(it),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const $t=ee!==null?Le.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,$t);const Ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qg(O,Ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(st),O.deleteSync(Ct),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,X=0){const k=Math.pow(2,-X),H=Math.floor(w.image.width*k),pe=Math.floor(w.image.height*k),be=U!==null?U.x:0,de=U!==null?U.y:0;Fe.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,be,de,H,pe),ce.unbindTexture()},this.copyTextureToTexture=function(w,U,X=null,k=null,H=0,pe=0){let be,de,ve,Ce,We,it,we,st,$t;const Ct=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(X!==null)be=X.max.x-X.min.x,de=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,We=X.min.y,it=X.isBox3?X.min.z:0;else{const ot=Math.pow(2,-H);be=Math.floor(Ct.width*ot),de=Math.floor(Ct.height*ot),w.isDataArrayTexture?ve=Ct.depth:w.isData3DTexture?ve=Math.floor(Ct.depth*ot):ve=1,Ce=0,We=0,it=0}k!==null?(we=k.x,st=k.y,$t=k.z):(we=0,st=0,$t=0);const At=ae.convert(U.format),wn=ae.convert(U.type);let Te;U.isData3DTexture?(Fe.setTexture3D(U,0),Te=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Fe.setTexture2DArray(U,0),Te=O.TEXTURE_2D_ARRAY):(Fe.setTexture2D(U,0),Te=O.TEXTURE_2D),ce.activeTexture(O.TEXTURE0),ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Ln=ce.getParameter(O.UNPACK_ROW_LENGTH),ft=ce.getParameter(O.UNPACK_IMAGE_HEIGHT),Cs=ce.getParameter(O.UNPACK_SKIP_PIXELS),Tn=ce.getParameter(O.UNPACK_SKIP_ROWS),no=ce.getParameter(O.UNPACK_SKIP_IMAGES);ce.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),ce.pixelStorei(O.UNPACK_SKIP_ROWS,We),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,it);const ts=w.isDataArrayTexture||w.isData3DTexture,Ps=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const ot=Le.get(w),hn=Le.get(U),ri=Le.get(ot.__renderTarget),Dt=Le.get(hn.__renderTarget);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let on=0;on<ve;on++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,H,it+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,pe,$t+on)),O.blitFramebuffer(Ce,We,Ce+be,We+de,we,st,we+be,st+de,O.DEPTH_BUFFER_BIT,O.NEAREST);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Le.has(w)){const ot=Le.get(w),hn=Le.get(U);ce.bindFramebuffer(O.READ_FRAMEBUFFER,P),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let ri=0;ri<ve;ri++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,H,it+ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,H),Ps?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hn.__webglTexture,pe,$t+ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hn.__webglTexture,pe),H!==0?O.blitFramebuffer(Ce,We,Ce+be,We+de,we,st,we+be,st+de,O.COLOR_BUFFER_BIT,O.NEAREST):Ps?O.copyTexSubImage3D(Te,pe,we,st,$t+ri,Ce,We,be,de):O.copyTexSubImage2D(Te,pe,we,st,Ce,We,be,de);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ps?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Te,pe,we,st,$t,be,de,ve,At,wn,Ct.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,pe,we,st,$t,be,de,ve,At,Ct.data):O.texSubImage3D(Te,pe,we,st,$t,be,de,ve,At,wn,Ct):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,we,st,be,de,At,wn,Ct.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,we,st,Ct.width,Ct.height,At,Ct.data):O.texSubImage2D(O.TEXTURE_2D,pe,we,st,be,de,At,wn,Ct);ce.pixelStorei(O.UNPACK_ROW_LENGTH,Ln),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Cs),ce.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,no),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),ce.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&Fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Fe.setTextureCube(w,0):w.isData3DTexture?Fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Fe.setTexture2DArray(w,0):Fe.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){q=0,G=0,ee=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class Hm{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sb=new Pl(-1,1,1,-1,0,1);class rb extends Ht{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const ab=new rb;class Nl{constructor(e){this._mesh=new Ae(ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Uo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ze},cameraProjectionMatrixInverse:{value:new ze},cameraWorldMatrix:{value:new ze},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Oo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ac={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ob(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=lb(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],l=2*Math.PI*o/n,c=new N(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new ja(s,e,e);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}function lb(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const Fo={defines:{SAMPLES:16,SAMPLE_VECTORS:Gm(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new ze},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Gm(i,e,t){const n=cb(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function cb(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new N(Math.cos(r),Math.sin(r),a))}return n}const xr={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class hb{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,x=t-d;let m,g;p>x?(m=1,g=0):(m=0,g=1);const v=p-m+h,M=x-g+h,y=p-1+2*h,E=x-1+2*h,T=l&255,_=c&255,S=this.perm[T+this.perm[_]]%12,C=this.perm[T+m+this.perm[_+g]]%12,R=this.perm[T+1+this.perm[_+1]]%12;let L=.5-p*p-x*x;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[S],p,x));let D=.5-v*v-M*M;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[C],v,M));let z=.5-y*y-E*E;return z<0?r=0:(z*=z,r=z*z*this._dot(this.grad3[R],y,E)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,x=h-p,m=u-p,g=f-p,v=e-x,M=t-m,y=n-g;let E,T,_,S,C,R;v>=M?M>=y?(E=1,T=0,_=0,S=1,C=1,R=0):v>=y?(E=1,T=0,_=0,S=1,C=0,R=1):(E=0,T=0,_=1,S=1,C=0,R=1):M<y?(E=0,T=0,_=1,S=0,C=1,R=1):v<y?(E=0,T=1,_=0,S=0,C=1,R=1):(E=0,T=1,_=0,S=1,C=1,R=0);const L=v-E+d,D=M-T+d,z=y-_+d,P=v-S+2*d,V=M-C+2*d,q=y-R+2*d,G=v-1+3*d,ee=M-1+3*d,W=y-1+3*d,Q=h&255,te=u&255,ye=f&255,Be=this.perm[Q+this.perm[te+this.perm[ye]]]%12,J=this.perm[Q+E+this.perm[te+T+this.perm[ye+_]]]%12,me=this.perm[Q+S+this.perm[te+C+this.perm[ye+R]]]%12,Me=this.perm[Q+1+this.perm[te+1+this.perm[ye+1]]]%12;let Re=.6-v*v-M*M-y*y;Re<0?s=0:(Re*=Re,s=Re*Re*this._dot3(this.grad3[Be],v,M,y));let fe=.6-L*L-D*D-z*z;fe<0?r=0:(fe*=fe,r=fe*fe*this._dot3(this.grad3[J],L,D,z));let Ue=.6-P*P-V*V-q*q;Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this._dot3(this.grad3[me],P,V,q));let mt=.6-G*G-ee*ee-W*W;return mt<0?o=0:(mt*=mt,o=mt*mt*this._dot3(this.grad3[Me],G,ee,W)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,p;const x=(e+t+n+s)*l,m=Math.floor(e+x),g=Math.floor(t+x),v=Math.floor(n+x),M=Math.floor(s+x),y=(m+g+v+M)*c,E=m-y,T=g-y,_=v-y,S=M-y,C=e-E,R=t-T,L=n-_,D=s-S,z=C>R?32:0,P=C>L?16:0,V=R>L?8:0,q=C>D?4:0,G=R>D?2:0,ee=L>D?1:0,W=z+P+V+q+G+ee,Q=a[W][0]>=3?1:0,te=a[W][1]>=3?1:0,ye=a[W][2]>=3?1:0,Be=a[W][3]>=3?1:0,J=a[W][0]>=2?1:0,me=a[W][1]>=2?1:0,Me=a[W][2]>=2?1:0,Re=a[W][3]>=2?1:0,fe=a[W][0]>=1?1:0,Ue=a[W][1]>=1?1:0,mt=a[W][2]>=1?1:0,Oe=a[W][3]>=1?1:0,at=C-Q+c,ut=R-te+c,Je=L-ye+c,Gt=D-Be+c,Nt=C-J+2*c,rn=R-me+2*c,Et=L-Me+2*c,Fn=D-Re+2*c,Bt=C-fe+3*c,yn=R-Ue+3*c,Mn=L-mt+3*c,Sn=D-Oe+3*c,O=C-1+4*c,bn=R-1+4*c,yt=L-1+4*c,Mt=D-1+4*c,ce=m&255,Lt=g&255,Le=v&255,Fe=M&255,A=o[ce+o[Lt+o[Le+o[Fe]]]]%32,b=o[ce+Q+o[Lt+te+o[Le+ye+o[Fe+Be]]]]%32,B=o[ce+J+o[Lt+me+o[Le+Me+o[Fe+Re]]]]%32,ne=o[ce+fe+o[Lt+Ue+o[Le+mt+o[Fe+Oe]]]]%32,j=o[ce+1+o[Lt+1+o[Le+1+o[Fe+1]]]]%32;let se=.6-C*C-R*R-L*L-D*D;se<0?h=0:(se*=se,h=se*se*this._dot4(r[A],C,R,L,D));let oe=.6-at*at-ut*ut-Je*Je-Gt*Gt;oe<0?u=0:(oe*=oe,u=oe*oe*this._dot4(r[b],at,ut,Je,Gt));let $=.6-Nt*Nt-rn*rn-Et*Et-Fn*Fn;$<0?f=0:($*=$,f=$*$*this._dot4(r[B],Nt,rn,Et,Fn));let K=.6-Bt*Bt-yn*yn-Mn*Mn-Sn*Sn;K<0?d=0:(K*=K,d=K*K*this._dot4(r[ne],Bt,yn,Mn,Sn));let re=.6-O*O-bn*bn-yt*yt-Mt*Mt;return re<0?p=0:(re*=re,p=re*re*this._dot4(r[j],O,bn,yt,Mt)),27*(h+u+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class hi extends Hm{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ob(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new _n(this.width,this.height,{type:vn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new cn({defines:Object.assign({},Uo.defines),uniforms:_s.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:zn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Av,this.normalMaterial.blending=zn,this.pdMaterial=new cn({defines:Object.assign({},Fo.defines),uniforms:_s.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new cn({defines:Object.assign({},Oo.defines),uniforms:_s.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,blending:zn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new cn({uniforms:_s.clone(xr.uniforms),vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Yc,blendDst:sa,blendEquation:bi,blendSrcAlpha:$c,blendDstAlpha:sa,blendEquationAlpha:bi}),this.blendMaterial=new cn({uniforms:_s.clone(Ac.uniforms),vertexShader:Ac.vertexShader,fragmentShader:Ac.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Op,blendSrc:Yc,blendDst:sa,blendEquation:bi,blendSrcAlpha:$c,blendDstAlpha:sa,blendEquationAlpha:bi}),this._fsQuad=new Nl(null),this._originalClearColor=new Ee,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Vs;s.format=Hi,s.type=Hs,this.normalRenderTarget=new _n(this.width,this.height,{minFilter:qt,magFilter:qt,type:vn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Gm(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case hi.OUTPUT.Off:break;case hi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new hb,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new ja(s,e,e,ti,kn);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}}hi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ub={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pr extends Hm{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new _n(r,a,{type:vn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new _n(r,a,{type:vn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=ub;this.highPassUniforms=_s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_s.clone(xr.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:qc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Pr.BlurDirectionX=new le(1,0);Pr.BlurDirectionY=new le(0,1);class fb extends hi{constructor(e,t,n){super(e,t,4,4),this.skip=n,this.output=hi.OUTPUT.Off,this.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1,scale:1.25,samples:8}),this.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,samples:8});const s=this,r=s._overrideVisibility.bind(s);s._overrideVisibility=()=>{r();for(const a of this.skip())a.visible&&(a.visible=!1,s._visibilityCache.push(a))}}skip;get result(){return this.pdRenderTarget.texture}}const db=new le(1,0),pb=new le(0,1);class mb extends Pr{constructor(){super(new le(4,4),.16,.35,1.5),this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius}quad=new Nl;draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}from(e,t){const n=this.materialHighPassFilter;n.uniforms.tDiffuse.value=t,n.uniforms.luminosityThreshold.value=this.threshold,this.draw(e,n,this.renderTargetBright);let s=this.renderTargetBright;this.separableBlurMaterials.forEach((r,a)=>{r.uniforms.colorTexture.value=s.texture,r.uniforms.direction.value=db,this.draw(e,r,this.renderTargetsHorizontal[a]),r.uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,r.uniforms.direction.value=pb,this.draw(e,r,this.renderTargetsVertical[a]),s=this.renderTargetsVertical[a]}),this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}get result(){return this.renderTargetsHorizontal[0].texture}}const gb=()=>new cn({uniforms:{picture:{value:null},shade:{value:null},glow:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D picture, shade, glow; varying vec2 u;
    void main(){
      gl_FragColor = vec4(texture2D(picture, u).rgb, 1.0);
      #ifdef FULL
        gl_FragColor.rgb = gl_FragColor.rgb * texture2D(shade, u).rgb + texture2D(glow, u).rgb;
      #endif
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb; float d = length((u - 0.5) * vec2(1.0, 0.85)); // darker corners, a little more contrast, cool shadows
      c *= 1.0 - smoothstep(0.4, 0.9, d) * 0.26; float l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(l), c, 0.98);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22); c += vec3(-0.006, 0.0, 0.012) * (1.0 - l); gl_FragColor.rgb = c; }`});class xb{constructor(e,t,n,s){this.gl=e,this.scene=t,this.cam=n,this.shading=new fb(t,n,s),this.setFull(!0)}gl;scene;cam;rt=new _n(4,4,{type:vn,samples:4});shading;glow=new mb;quad=new Nl(gb());full=!0;setFull(e){this.full=e;const t=this.quad.material;t.defines=e?{FULL:1}:{},t.needsUpdate=!0}setSize(e,t){this.rt.setSize(e,t),this.shading.setSize(e>>1,t>>1),this.glow.setSize(e>>2,t>>2)}render(){const{gl:e,rt:t}=this,n=this.quad.material.uniforms;e.setRenderTarget(t),e.clear(),e.render(this.scene,this.cam),n.picture.value=t.texture,this.full&&(this.shading.render(e,t,t,0,!1),this.glow.from(e,t.texture),n.shade.value=this.shading.result,n.glow.value=this.glow.result),e.setRenderTarget(null),this.quad.render(e)}}function It(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const p=Nd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Nd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new tn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Dd(i,e){if(e===Hg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ih||e===Qp){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Ih)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const un=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],Ud=(i,e)=>{const t=i.map(un),n=e?un(e):null;return s=>n&&s.strip===1?n:t[s.face%t.length]},cr=un("#f3f1ea"),ka={classic:{title:"Classic",panels:!0,color:i=>i.strip===1?[240,238,230]:(i.face+(i.up?0:1))%2?[28,62,128]:[238,190,48]},neon:{title:"Neon",panels:!0,color:Ud(["#d8f51d"],"#c3e60f")},blaze:{title:"Blaze",panels:!0,color:i=>i.strip===1?un("#ffd23f"):(i.face+(i.up?0:1))%2?un("#e8361e"):un("#ff7a1a")},retro:{title:"Retro",panels:!0,color:Ud(["#f1ead8","#ece3cd","#f6f0e2"])},beach:{title:"Beach",panels:!1,color:i=>{if(Math.abs(i.d[1])>.955)return cr;const e=Math.floor((Math.atan2(i.d[2],i.d[0])/Math.PI+1)/2*6)%6;return[cr,un("#e5352b"),cr,un("#ffc81f"),cr,un("#1f8fd6")][e]}},galaxy:{title:"Galaxy",panels:!0,color:i=>i.strip===1?un("#f4e9ff"):(i.face+(i.up?0:1))%2?un("#7a3ff2"):un("#19c7c1")},stars:{title:"Stars",panels:!0,color:i=>{if(i.face!==1&&i.strip!==1)return i.strip===0?un("#d42a30"):cr;if(i.face!==1)return un("#2350a8");const e=Math.atan2(i.v,i.u),t=Math.hypot(i.u,i.v),n=(e/(Math.PI*2)*5%1+1)%1;return t<.34+.44*Math.abs(n*2-1)**1.6?cr:un("#2350a8")}},melon:{title:"Melon",panels:!1,color:i=>{const e=Math.atan2(i.d[2],i.d[0]);return Math.sin(e*9+Math.sin(i.d[1]*14)*.5+Math.sin(i.d[1]*31+e*3)*.25)>.25?un("#2f8f3e"):un("#b9ec6a")}}};function vb(i){const e=i.map(Math.abs),t=e[0]>=e[1]&&e[0]>=e[2]?0:e[1]>=e[2]?1:2,n=Math.atan(i[(t+1)%3]/e[t])/(Math.PI/4),s=Math.atan(i[(t+2)%3]/e[t])/(Math.PI/4),r=(n+1)*1.5%1;return{d:i,face:t,up:i[t]>0,strip:Math.min(2,Math.floor((n+1)*1.5)),u:n,v:s,edge:Math.min(Math.min(r,1-r)/1.5,1-Math.abs(s),1-Math.abs(n))}}const Vm=(i,e)=>{const t=vb(e),n=i.panels?Math.min(1,t.edge/.035):1;return{c:i.color(t),seam:n}},Rc=new Map;function ul(i="classic"){if(Rc.has(i))return Rc.get(i);const e=1024,t=512,n=()=>{const c=document.createElement("canvas");c.width=e,c.height=t;const h=c.getContext("2d");return{c,g:h,img:h.createImageData(e,t)}},s=n(),r=n(),a=ka[i];for(let c=0;c<t;c++)for(let h=0;h<e;h++){const u=h/e*Math.PI*2,f=(c+.5)/t*Math.PI,d=(c*e+h)*4,{c:p,seam:x}=Vm(a,[-Math.cos(u)*Math.sin(f),Math.cos(f),Math.sin(u)*Math.sin(f)]),m=.62+.38*x;for(let g=0;g<3;g++)s.img.data[d+g]=p[g]*m,r.img.data[d+g]=255*Math.sqrt(x)*(.94+.06*((h^c)&1));s.img.data[d+3]=r.img.data[d+3]=255}s.g.putImageData(s.img,0,0),r.g.putImageData(r.img,0,0);const o=new Er(s.c);o.colorSpace=Vt,o.anisotropy=16;const l=new si({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:0,bumpMap:new Er(r.c),bumpScale:1.6,roughness:.48,clearcoat:.15,clearcoatRoughness:.5});return Rc.set(i,l),l}function _b(i,e){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),s=n.createImageData(e,e),r=e/2-1,[a,o,l,c]=[Math.cos(.5),Math.sin(.5),Math.cos(-.45),Math.sin(-.45)];for(let h=0;h<e;h++)for(let u=0;u<e;u++){const f=(u+.5-e/2)/r,d=-(h+.5-e/2)/r,p=Math.hypot(f,d);if(p>1.02)continue;const x=Math.sqrt(Math.max(0,1-p*p)),m=d*a-x*o,g=d*o+x*a,v=[f*l+g*c,m,-f*c+g*l],M=Math.hypot(...v)||1,{c:y,seam:E}=Vm(ka[i],v.map(C=>C/M)),T=.42+.68*Math.max(0,f*-.35+d*.7+x*.62),_=60*Math.max(0,f*-.3+d*.55+x*.78)**40,S=(h*e+u)*4;for(let C=0;C<3;C++)s.data[S+C]=Math.min(255,y[C]*(.6+.4*E)*T+_);s.data[S+3]=255*Math.min(1,Math.max(0,(1.02-p)*r*.8))}return n.putImageData(s,0,0),t}const dt={x:19,front:24,back:23,y:12.5},Wt=(i,e=.8,t=0)=>new ji({color:i,roughness:e,metalness:t});let Od=42;const _t=()=>(Od=Od*16807%2147483647)/2147483647;function Cn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function dn(i){const e=new Er(i);return e.colorSpace=Vt,e.anisotropy=16,e}const Xs='"Helvetica Neue", Arial, sans-serif';function Dl(i,e,t,n,s){i.save(),i.translate(e,t),i.strokeStyle=s,i.lineWidth=n*.09,i.lineCap="round",i.beginPath(),i.arc(0,0,n,0,Math.PI*2),i.stroke(),i.clip();for(let r=0;r<3;r++){i.rotate(Math.PI*2/3);for(const a of[0,.34,.68])i.beginPath(),i.moveTo(a*n*.5,-a*n*.85),i.quadraticCurveTo(n*(.35+a*.5),-n*(.55+a*.4),n*1.05,-n*(.25+a)),i.stroke()}i.restore()}const fl={w:26,d:32};function yb(i){const[t,n]=Cn(fl.w*128,fl.d*128),s=t.width,r=t.height,a=.08*128;for(let f=0;f<s;f+=a)for(let d=-_t()*160;d<r;){const p=(.7+_t()*1.3)*128,x=52+_t()*5.5,m=27+_t()*4;n.fillStyle=`hsl(${m} ${46+_t()*10}% ${x}%)`,n.fillRect(f,d,a+1,p),n.fillStyle="rgba(90,50,20,.10)";for(let g=0;g<3;g++)n.fillRect(f+_t()*a,d,1,p);n.fillStyle="rgba(60,30,10,.35)",n.fillRect(f,d,a,1),n.fillRect(f,d,.8,p),d+=p}const o=i.width*128,l=i.halfLength*2*128,c=(s-o)/2,h=(r-l)/2;n.globalCompositeOperation="multiply",n.fillStyle="#3a6488",n.beginPath(),n.rect(0,0,s,r),n.rect(c,h,o,l),n.fill("evenodd"),n.globalCompositeOperation="source-over",n.fillStyle="rgba(16,44,74,.5)",n.beginPath(),n.rect(0,0,s,r),n.rect(c,h,o,l),n.fill("evenodd"),n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(235,243,250,.8)",n.font=`800 ${.95*128}px ${Xs}`;for(const f of[h-2.1*128,h+l+2.1*128])n.fillText("VOLLEYMYBALLS",s/2,f,o*.98);for(const f of[c-2.1*128,c+o+2.1*128])Dl(n,f,r/2,.95*128,"rgba(235,243,250,.75)");const u=.05*128;return n.strokeStyle="#f6f6f2",n.lineWidth=u,n.strokeRect(c+u/2,h+u/2,o-u,l-u),n.fillStyle="#f6f6f2",n.fillRect(c,r/2-u/2,o,u),dn(t)}class Mb{mesh;target=new _n(4,4,{type:vn,samples:0});cam=new Dn;matrix=new ze;strength={value:1};constructor(e){const t=new ji({map:yb(e),roughness:.62});t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tMirror:{value:this.target.texture},mMirror:{value:this.matrix},uMirror:this.strength}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mMirror; varying vec4 vMirror;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMirror = mMirror * modelMatrix * vec4(position, 1.0);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMirror; uniform float uMirror; varying vec4 vMirror;`).replace("#include <opaque_fragment>",`
          if (uMirror > 0.0) { vec2 mu = vMirror.xy / vMirror.w; vec3 mir = vec3(0.0); float mw = 0.0;
          for (int i = -1; i <= 1; i++) for (int j = -2; j <= 2; j++) { // varnish blurs more up-down than sideways
            float w = exp(-float(i * i) * 0.95 - float(j * j) * 0.45);
            mir += min(texture2D(tMirror, mu + vec2(float(i) * 0.0021, float(j) * 0.006)).rgb, vec3(6.0)) * w; mw += w; }
          float fr = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0);
          outgoingLight += mir / mw * (0.055 + 0.5 * fr) * uMirror; }
          #include <opaque_fragment>`)},this.mesh=new Ae(new Ut(fl.w,fl.d).rotateX(-Math.PI/2),t),this.mesh.receiveShadow=!0}resize(e,t){this.target.setSize(Math.max(4,Math.round(e/3)),Math.max(4,Math.round(t/3)))}render(e,t,n,s,r){if(this.strength.value=r?1:0,!r)return;n.updateMatrixWorld();const a=n.matrixWorld.elements,o=this.cam;o.position.set(a[12],-a[13],a[14]),o.up.set(a[4],-a[5],a[6]),o.lookAt(a[12]-a[8],-a[13]+a[9],a[14]-a[10]),o.updateMatrixWorld(),o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);const l=s.map(h=>h.visible);s.forEach(h=>h.visible=!1),this.mesh.visible=!1;const c=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.target),e.clear(),e.render(t,o),e.setRenderTarget(null),e.shadowMap.autoUpdate=c,this.mesh.visible=!0,s.forEach((h,u)=>h.visible=l[u])}}class Pu{group=new gn;sheet;geo;hits=[];still=!0;constructor(e,t={tape:15987695,mesh:1711392,pad:1520986}){const n=e.width+1,s=lt.netDepth,[r,a]=Cn(64,64);a.strokeStyle="#fff",a.lineWidth=5,a.strokeRect(0,0,64,64);const o=dn(r);o.wrapS=o.wrapT=Pn,o.repeat.set(n*10,s*10),this.geo=new Ut(n,s,60,8);const l=new Ae(this.geo,new ji({map:o,color:t.mesh,transparent:!0,side:pn,depthWrite:!1,roughness:.9}));l.position.y=lt.netHeight-s/2,l.renderOrder=2,this.group.add(l),this.sheet=l;const c=(f,d,p)=>{const x=new Ae(It(f),d);return x.castShadow=p,this.group.add(x),x},h=f=>[f(-1),f(1)],u=f=>f*(n/2+.12);c([[lt.netHeight-.035,.07],[lt.netHeight-s,.05]].map(([f,d])=>new rt(n,d,.012).translate(0,f,0)),Wt(t.tape,.75),!0),c(h(f=>new rt(.05,s,.014).translate(f*e.width/2,lt.netHeight-s/2,0)),Wt(t.tape),!1);for(const f of[0,1])c([-1,1].flatMap(d=>Array.from({length:9},(p,x)=>new xn(.008,.008,.1,8).translate(d*e.width/2,lt.netHeight-.95+(x*2+1-f)*.1,.01))),Wt(f?13642274:16119285,.5),!1);for(const f of[c(h(d=>new xn(.045,.045,2.62,20).translate(u(d),1.31,0)),Wt(12173510,.3,.8),!0),c(h(d=>new xn(.13,.13,1.9,24).translate(u(d),.95,0)),Wt(t.pad,.65),!0),c(h(d=>new xn(.2,.24,.05,24).translate(u(d),.025,0)),Wt(2764339,.5,.5),!0)])f.receiveShadow=!0}hit(e,t,n){this.hits.push({x:e,y:t-lt.netHeight+lt.netDepth/2,t:0,a:Math.min(.3,n*.016)}),this.still=!1}update(e){if(this.still)return;this.hits.forEach(s=>s.t+=e),this.hits=this.hits.filter(s=>s.t<1.6);const t=this.geo.attributes.position,n=lt.netDepth/2;for(let s=0;s<t.count;s++){const r=t.getX(s),a=t.getY(s);let o=0;for(const l of this.hits){const c=Math.hypot(r-l.x,(a-l.y)*1.4);o-=l.a*Math.exp(-l.t*3.2-c*1.5)*Math.cos(l.t*15-c*4)*Math.min(1,l.t*18)*(1-(a/n)**4*.8)}t.setZ(s,o)}t.needsUpdate=!0,this.geo.computeVertexNormals(),this.still=this.hits.length===0}}const Wm=i=>({x:-i.width/2-1.35,y:1.05}),jr=new Tt,Xm=(i,e,t,n)=>{jr.position.set(t.x,t.y,t.z),jr.rotation.y=t.r,jr.scale.setScalar(n),jr.updateMatrix(),i.setMatrixAt(e,jr.matrix)};function qm(i,e,t,n=1){const s=[],r=(v,M)=>v.setAttribute("arm",new tn(new Float32Array(v.attributes.position.count).fill(M),1)),a=v=>[-1,1].map(v),o=It([r(new xn(.17,.135,.46,8,1,!0).scale(1.05,1,.66).translate(0,.3,0),0),...a(v=>r(new Xn(.075,6,4).scale(1.5,.8,1).translate(v*.125,.515,0),0)),...a(v=>r(new ga(.047,.22,1,5).rotateX(.3).rotateZ(v*.12).translate(v*.215,.37,.03),1)),...a(v=>r(new xn(.036,.042,.25,5,1,!0).rotateX(1.25).rotateY(-v*.3).translate(v*.2,.23,.15),1))]),l=It([...a(v=>r(new ga(.08,.32,1,5).rotateX(1.5).translate(v*.1,.07,.22),0)),...a(v=>r(new xn(.062,.052,.4,5,1,!0).translate(v*.11,-.16,.43),0))]),c=It([r(new Xn(.098,9,7).scale(.88,1.18,.98).translate(0,.74,.025),0),r(new xn(.045,.055,.12,5,1,!0).translate(0,.59,0),0),r(new Xn(.018,3,2).translate(0,.73,.125),0),...a(v=>r(new Xn(.036,5,3).scale(.9,.8,1.3).translate(v*.16,.19,.28),1))]),h=It(a(v=>r(new rt(.03,.01,.012).translate(v*.032,.757,.112),0))),u=()=>new Xn(.11,8,4,0,Math.PI*2,0,1.75).scale(.93,1.14,1.04).rotateX(-.45).translate(0,.765,0),f=r(u(),0),d=It([r(u(),0),r(new ga(.085,.16,1,6).scale(1.05,1,.55).translate(0,.64,-.07),0)]),p={shirt:[14276300,3817544,8228251,9271896,5596762,3360607,7230816,12170667,2303788,5988713,4212044],legs:[2569290,1777187,4866616,3359836,7040883],skin:[15121051,13342065,10052159,6635050,15780267],hair:[1709330,3022872,5913890,9399098,986638,7827818]},x=i.map(v=>{const M=_t()<.34?v.side<0||v.side===0&&v.x<0?10238515:3825556:null,y=n*.56-v.row*.02+_t()*.1;return{q:v,fan:M,dim:y,size:.92+_t()*.16,long:_t()<.42}}),m=(v,M,y)=>{const E=new Qt;E.onBeforeCompile=_=>{Object.assign(_.uniforms,{uT:e,uE:t}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float uT, uE; attribute float arm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            float id = instanceMatrix[3].x * 7.13 + instanceMatrix[3].z * 3.71 + instanceMatrix[3].y * 5.3, up = smoothstep(0.08, 0.45, uE) * step(0.3, fract(id * 1.7)), beat = sin(uT * (7.0 + fract(id) * 3.0) + id);
            if (arm > 0.5) { float a = -up * (2.35 + 0.3 * beat), ca = cos(a), sa = sin(a); vec2 q = transformed.yz - vec2(0.5, 0.0); transformed.yz = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca) + vec2(0.5, 0.0); }
            transformed.y += max(0.0, beat) * 0.2 * uE * step(0.3, fract(id * 1.7));
            transformed.x += sin(uT * (0.5 + fract(id * 2.3) * 0.5) + id) * 0.025 * position.y;`)};const T=new Ci(v,E,M.length);T.frustumCulled=!1,s.push(T),M.forEach((_,S)=>{Xm(T,S,_.q,_.size),T.setColorAt(S,new Ee(y(_)).multiplyScalar(_.dim))})},g=v=>v[Math.floor(_t()*v.length)];return m(o,x,v=>v.fan??g(p.shirt)),m(l,x,()=>g(p.legs)),m(c,x,()=>g(p.skin)),m(h,x,()=>4862502),m(f,x.filter(v=>!v.long),()=>g(p.hair)),m(d,x.filter(v=>v.long),()=>g(p.hair)),s}function $m(){const[i,e]=Cn(4096,128),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#12304f"),t.addColorStop(1,"#081d38"),e.fillStyle=t,e.fillRect(0,0,4096,128);for(let n=0;n<4;n++){const s=n*1024;n%2===1&&(e.fillStyle="#7d241e",e.fillRect(s,0,1024,128)),e.fillStyle="#f2b84b";for(let a=0;a<4;a++){const o=s+30+a*34;e.beginPath(),e.moveTo(o,20),e.lineTo(o+20,20),e.lineTo(o+48,64),e.lineTo(o+20,108),e.lineTo(o,108),e.lineTo(o+28,64),e.fill()}e.fillStyle="#f4f7fa",e.font=`800 82px ${Xs}`,e.textAlign="left",e.textBaseline="middle",e.fillText("VOLLEYMYBALLS",s+200,69,690),Dl(e,s+955,64,42,"#f4f7fa")}e.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=4)e.fillRect(0,n,4096,1);return i}function Ym(i,e,t){const n=Wm(i),s=(a,o,l,c,h,u)=>new rt(a,o,l).translate(c,h,u),r=n.x;t.push(s(.62,.06,.6,r,n.y-.03,0),s(.1,.9,.56,r+.33,.62,0));for(const a of[-1,1])for(const o of[-1,1])e.push(s(.045,o<0||a<0?n.y+.95:n.y,.045,r+a*.29,(o<0||a<0?n.y+.95:n.y)/2,o*.28));e.push(s(.6,.04,.04,r,n.y+.93,-.28),s(.04,.04,.56,r-.29,n.y+.93,0));for(const a of[.3,.62,.94])e.push(s(.5,.04,.08,r,a,.3))}class Km{group=new gn;board;constructor(){const[e,t]=Cn(1536,576),n=dn(e);this.board={g:t,t:n,last:""};const s=new Ae(new Ut(9.6,3.6),new en({map:n,color:14211288}));s.position.z=.22;const r=new Ae(new rt(10,4,.4),Wt(1185565,.4,.4));this.group.add(r,s)}show(e,t,n){const s=e+t+n,{g:r,t:a}=this.board;if(s===this.board.last)return;this.board.last=s;const o=r.createLinearGradient(0,0,0,576);o.addColorStop(0,"#12305a"),o.addColorStop(1,"#071427"),r.fillStyle=o,r.fillRect(0,0,1536,576),r.textAlign="center",r.textBaseline="middle";const l=(h,u,f,d,p,x=1400)=>{r.fillStyle=p,r.font=`800 ${d}px ${Xs}`,r.fillText(h,u,f,x)};r.fillStyle="#f2b84b",r.fillRect(0,0,1536,112),l(e.toUpperCase(),768,60,78,"#0b1a2e");const c=/^(\d+) - (\d+)$/.exec(t);if(c)for(const[h,u]of["#b8281f","#1d5fb8"].entries()){const f=60+h*728;r.fillStyle=u,r.fillRect(f,150,688,320),l(c[h+1],f+344,320,300,"#fff")}else l(t,768,310,270,"#fff");l(n,768,526,56,"#b9cbdc"),r.fillStyle="rgba(0,0,0,.13)";for(let h=0;h<576;h+=4)r.fillRect(0,h,1536,1);a.needsUpdate=!0}}class Sb{constructor(e){this.court=e,this.floor=new Mb(e),this.net=new Pu(e);const t=this.group;t.add(this.floor.mesh,this.net.group);const n=new Ae(new Ut(dt.x*2,60).rotateX(-Math.PI/2),Wt(1779507,.9));n.position.y=-.02,n.receiveShadow=!0,t.add(n),this.shell(),this.roof(),this.stands(),this.board.group.position.set(0,8.5,-24+.4),t.add(this.board.group),this.far=t.children.filter(s=>s!==this.floor.mesh&&s!==this.net.group&&s!==n),this.boards(),this.courtside(),t.traverse(s=>{s.updateMatrix(),s.matrixAutoUpdate=!1})}court;mood={sky:922651,fog:[1713972,26,95],exposure:1.02,env:.75,key:{color:16774372,power:2.5,at:[.8,14,1.5]},fills:[[-12,9,10,1.35,14871551],[9,9,-12,1.5,16773340]],hemi:[14083317,9071176,.5],marks:{main:16777215,guide:8381338},officials:4,sand:!1,crowd:!0,glow:0};group=new gn;floor;net;time={value:0};excite={value:0};crowd=[];far=[];scroll=[];board=new Km;cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}update(e){this.time.value+=e;for(const t of this.scroll)t.offset.x=(t.offset.x+e*.012*t.repeat.x)%1;this.excite.value*=Math.exp(-e*.9),this.net.update(e)}shell(){const e=this.group,t=dt.y+1,n=dt.front+dt.back,s=d=>{const[p,x]=Cn(1024,1024),m=T=>1024*(1-T/t);x.fillStyle="#4c545e",x.fillRect(0,0,1024,1024),x.fillStyle="#262b33",x.fillRect(0,m(5.6),1024,1024);for(let T=0;T<1024;T+=16)x.fillStyle="rgba(0,0,0,.4)",x.fillRect(T,m(5.6),5,1024),x.fillStyle="rgba(255,255,255,.05)",x.fillRect(T+5,m(5.6),2,1024);for(let T=0;T<4;T++)for(let _=0;_<3;_++)x.fillStyle=`rgba(255,255,255,${_t()*.05})`,x.fillRect(T*256,m(5.6+(_+1)*2.6),256,1024*2.6/t),x.strokeStyle="rgba(8,14,22,.6)",x.lineWidth=4,x.strokeRect(T*256,m(5.6+(_+1)*2.6),256,1024*2.6/t);x.fillStyle="#e8a93c",x.fillRect(0,m(5.72),1024,9);const[g,v]=Cn(16,1024),M=v.createLinearGradient(0,m(10.6),0,m(5.6));M.addColorStop(0,"#7f8894"),M.addColorStop(.25,"#39414b"),M.addColorStop(1,"#0b0d11"),v.fillStyle="#05080c",v.fillRect(0,0,16,1024),v.fillStyle=M,v.fillRect(0,m(10.6),16,m(0)-m(10.6));const y=dn(p),E=dn(g);return y.wrapS=E.wrapS=Pn,y.repeat.x=E.repeat.x=d/10,new Qt({map:y,emissive:16777215,emissiveMap:E,emissiveIntensity:.75})},r=(d,p,x,m)=>{const g=new Ae(new Ut(d,t),s(d));g.position.set(p,t/2,x),g.rotation.y=m,e.add(g)};r(dt.x*2,0,-24,0),r(dt.x*2,0,dt.back,Math.PI),r(n,-19,-.5,Math.PI/2),r(n,dt.x,-.5,-Math.PI/2);const a=[new rt(dt.x*2,.09,.09).translate(0,10.7,-24+.1),new rt(dt.x*2,.09,.09).translate(0,10.7,dt.back-.1),...[-1,1].map(d=>new rt(.09,.09,n).translate(d*(dt.x-.1),10.7,-.5))];e.add(new Ae(It(a),new en({color:new Ee(1.5,1.5,1.45)})));const[o,l]=Cn(512,384);l.fillStyle="#0c131c",l.fillRect(0,0,512,384);for(const d of[26,262]){const p=l.createLinearGradient(0,70,0,384);p.addColorStop(0,"#5a6f86"),p.addColorStop(1,"#33424f"),l.fillStyle=p,l.fillRect(d,78,224,306),l.fillStyle="#b9d2e6",l.fillRect(d+72,116,80,110),l.fillStyle="#c9d0d6",l.fillRect(d+20,262,184,12)}l.fillStyle="#0f8a4b",l.fillRect(186,12,140,52),l.fillStyle="#eafff2",l.font=`800 40px ${Xs}`,l.textAlign="center",l.textBaseline="middle",l.fillText("EXIT",256,40);const c=new en({map:dn(o),color:11579568});for(const[d,p,x]of[[-9,dt.back-.05,Math.PI],[9,dt.back-.05,Math.PI],[-15,-24+.05,0],[15,-24+.05,0]]){const m=new Ae(new Ut(3.2,2.4),c);m.position.set(d,1.2,p),m.rotation.y=x,e.add(m)}const[h,u]=Cn(2048,256);u.fillStyle="#e9eff5",u.font=`800 210px ${Xs}`,u.textAlign="center",u.textBaseline="middle",u.fillText("VOLLEYMYBALLS",1024,136,2e3);const f=new Ae(new Ut(18,2.25),new Qt({map:dn(h),transparent:!0}));f.position.set(0,7.8,dt.back-.06),f.rotation.y=Math.PI,e.add(f)}roof(){const e=this.group,t=dt.front+dt.back,[n,s]=Cn(64,8),r=s.createLinearGradient(0,0,64,0);[["0","#46525e"],[".4","#56636f"],[".5","#1b2128"],[".9","#242c34"],["1","#46525e"]].forEach(([x,m])=>r.addColorStop(+x,m)),s.fillStyle=r,s.fillRect(0,0,64,8);const a=dn(n);a.wrapS=a.wrapT=Pn,a.repeat.set(76,1);const o=new Ae(new Ut(dt.x*2,t).rotateX(Math.PI/2),new Qt({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.16}));o.position.set(0,dt.y+.85,-.5),e.add(o);const l=[],c=[];for(let x=-20;x<=20;x+=5){for(const m of[dt.y+.1,dt.y-1])for(const g of[-.16,.16])l.push(new rt(dt.x*2,.09,.09).translate(0,m,x+g));for(let m=0,g=-19;g<dt.x;g+=1.4,m++)l.push(new rt(.055,1.5,.055).rotateZ(m%2?.82:-.82).translate(g+.7,dt.y-.45,x))}for(let x=-15;x<=15;x+=5)l.push(new rt(.07,.07,t).translate(x,dt.y+.2,-.5));for(const x of[-1,1]){c.push(new xn(.5,.5,t,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,dt.y-.4,-.5));for(let m=-21;m<22;m+=1.75)c.push(new xn(.53,.53,.07,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,dt.y-.4,m))}e.add(new Ae(It(l),new Qt({color:8885924,emissive:1317408})),new Ae(It(c),new Qt({color:11121853,emissive:1844009})));const h=[],u=[];for(const x of[-10,-5,0,5,10])for(const m of[-7.5,-2.5,2.5,7.5]){for(const g of[-.45,.45])h.push(new rt(.8,.05,.62).translate(m+g,dt.y-1.24,x));u.push(new rt(1.95,.2,.84).translate(m,dt.y-1.1,x))}e.add(new Ae(It(h),new en({color:new Ee(2.6,2.5,2.3)})),new Ae(It(u),new Qt({color:2106924})));const f=[["#8f2b25","#e6c27a"],["#27466f","#dfe5ea"],["#c29a4a","#1b2634"]].map(([x,m])=>{const[g,v]=Cn(256,512);return v.fillStyle=x,v.fillRect(0,0,256,512),v.fillStyle=m,v.fillRect(0,0,256,14),v.beginPath(),v.moveTo(0,400),v.lineTo(256,320),v.lineTo(256,360),v.lineTo(0,440),v.fill(),v.beginPath(),v.moveTo(0,460),v.lineTo(256,380),v.lineTo(256,396),v.lineTo(0,476),v.fill(),Dl(v,128,170,82,m),new Qt({map:dn(g),side:pn,emissive:16777215,emissiveMap:dn(g),emissiveIntensity:.05})}),d=[[],[],[]];let p=0;for(const x of[-1,1])for(let m=-17.5;m<=17.5;m+=5)d[p++%3].push(new Ut(1.5,3).rotateY(-x*Math.PI/2).translate(x*(dt.x-.5),8.3,m));for(const x of[-13.5,-10.5,10.5,13.5])d[p++%3].push(new Ut(1.5,3).translate(x,8.3,-24+.5));d.forEach((x,m)=>e.add(new Ae(It(x),f[m])))}boards(){const e=this.group,t=$m(),n=[],s=(r,a,o,l)=>{const c=dn(t);c.wrapS=Pn,c.repeat.x=r/26,this.scroll.push(c);const h=new Ae(new Ut(r,.76),new ji({color:2236962,map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.72,roughness:.4}));h.position.set(a,.44,o),h.rotation.y=l,h.translateZ(.07),e.add(h),n.push(new rt(r+.06,.86,.12).rotateY(l).translate(a,.43,o))};s(16.4,0,-this.court.halfLength-5,0);for(const r of[-1,1])s(26,r*(this.court.width/2+4.6),0,-r*Math.PI/2);e.add(new Ae(It(n),Wt(1382686,.5,.3)))}stands(){const e=[],t=[],n=[],s=[],r=[],a=[],h=new N(0,1,0),u=.95,f=(v,M,y,E)=>{const T=(S,C,R,L,D,z,P)=>S.push(new rt(C,R,L).translate(D,z,P).rotateY(y)),_=[];for(let S=-v/2+3.75;S<v/2;S+=7.5)_.push(S);T(e,v,u,.3,0,u/2,-(M-.95)),T(e,v,.1,.7,0,u-.05,-(M-.6));for(const S of[.42,.85])T(s,v,.035,.035,0,u+S,-(M-.95));for(let S=-v/2;S<=v/2+.01;S+=v/Math.round(v/1.9))T(s,.035,.87,.035,S,u+.43,-(M-.95));for(let S=0;S<9;S++){const C=u+.46*(S+1)-.3,R=-(M+S*.82);T(e,v,C,.82,0,C/2,R),T(t,v,.05,.03,0,C-.02,R+.82/2+.01);for(const L of _)T(n,.95,.46/2,.82/2,L,C+.46/4,R-.82/4),T(n,.95,.02,.82/2,L,C+.01,R+.82/4);for(let L=-v/2+.4;L<v/2-.3;L+=.6){if(_.some(z=>Math.abs(L-z)<.72))continue;const D=(z,P,V,q)=>{const G=new N(L+z,C+P,R+V).applyAxisAngle(h,y);return{x:G.x,y:G.y,z:G.z,r:y+q,row:S,side:E}};r.push(D(0,0,-.08,0)),_t()>.13&&a.push(D((_t()-.5)*.1,.4,-.08,(_t()-.5)*.5))}}};f(22,this.court.halfLength+6.6,0,0),f(34,this.court.width/2+6.2,Math.PI/2,-1),f(34,this.court.width/2+6.2,-Math.PI/2,1);const d=(v,M)=>this.group.add(new Ae(It(v),M)),p=(v,M=0)=>new Qt({color:v,emissive:M});d(e,p(3951194)),d(t,p(7767962)),d(n,p(8885408)),d(s,p(11977420,1053978));const x=It([new rt(.48,.05,.42).translate(0,.38,.06),new rt(.48,.44,.05).rotateX(-.16).translate(0,.62,-.19),new rt(.07,.38,.2).translate(0,.19,-.05)]),m=new Ci(x,new Qt,r.length);m.frustumCulled=!1,this.crowd.push(m),this.group.add(m),r.forEach((v,M)=>{Xm(m,M,v,1),m.setColorAt(M,new Ee(2833749).multiplyScalar(.8+_t()*.12))});const g=qm(a,this.time,this.excite);this.crowd.push(...g),this.group.add(...g)}courtside(){const e=this.group,t=this.court.width/2,n=(p,x)=>{const m=new Ae(It(p),x);m.castShadow=m.receiveShadow=!0,e.add(m)},s=(p,x,m,g,v,M)=>new rt(p,x,m).translate(g,v,M),r=[],a=[],o=[],l=[];Ym(this.court,r,a);const c=t+3.95;a.push(s(.6,.72,2.6,c,.37,0)),l.push(s(.7,.04,2.7,c,.75,0)),o.push(s(.03,.24,.36,c-.05,.9,-.55),s(.24,.02,.36,c+.1,.78,-.55),s(.1,.2,.5,c-.1,.87,.5));for(const p of[-1,1])for(let x=0;x<4;x++){const m=p*(3.6+x*.62);(p>0?o:a).push(s(.44,.05,.46,c,.45,m),s(.05,.42,.46,c+.22,.7,m));for(const g of[-.18,.18])for(const v of[-.19,.19])r.push(s(.03,.44,.03,c+g,.22,m+v));x%2&&l.push(new xn(.035,.035,.2,10).translate(c-.3,.1,m))}const h=-t-3.7,u=-6.4;for(const p of[-.38,.38])for(const x of[-.3,.3])r.push(s(.03,.95,.03,h+p,.52,u+x));for(const p of[.45,.95]){for(const x of[-.3,.3])r.push(s(.78,.03,.03,h,p,u+x));for(const x of[-.38,.38])r.push(s(.03,.03,.62,h+x,p,u))}a.push(s(.76,.03,.6,h,.44,u));const f=new Ci(new Xn(.105,20,14),ul(),11),d=new Tt;for(let p=0;p<11;p++){const x=p<6?0:1,m=p-x*6;d.position.set(h-.24+m%3*.23,.57+x*.18,u-.12+Math.floor(m/3)*.23+x*.05),d.rotation.set(p,p*2,p*3),d.updateMatrix(),f.setMatrixAt(p,d.matrix)}e.add(f),n(r,Wt(11187388,.35,.7)),n(a,Wt(2375775,.6)),n(o,Wt(1711394,.5)),n(l,Wt(15330800,.5))}}const Fd=-34,zd=12375780;function cs(i){const e=Array.from({length:i*i},_t),t=(s,r)=>e[(r%i+i)%i*i+(s%i+i)%i],n=s=>s*s*(3-2*s);return(s,r)=>{const a=Math.floor(s),o=Math.floor(r),l=n(s-a),c=n(r-o);return(t(a,o)*(1-l)+t(a+1,o)*l)*(1-c)+(t(a,o+1)*(1-l)+t(a+1,o+1)*l)*c}}class Fs{static N=160;points;pos=new Float32Array(Fs.N*3);vel=new Float32Array(Fs.N*3);left=new Float32Array(Fs.N);next=0;busy=!1;constructor(){this.pos.fill(-50);const e=new Ht;e.setAttribute("position",new tn(this.pos,3)),this.points=new dm(e,new Su({color:14467216,size:.05,transparent:!0,opacity:.85,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3}add(e,t,n){for(let s=0,r=Math.round(10+n*34);s<r;s++){const a=this.next++%Fs.N,o=Math.random()*Math.PI*2,l=Math.random()*1.5*(.4+n);this.pos.set([e+Math.cos(o)*.1,.02,t+Math.sin(o)*.1],a*3),this.vel.set([Math.cos(o)*l,(.6+Math.random()*1.9)*(.5+n),Math.sin(o)*l],a*3),this.left[a]=1}this.busy=!0}update(e){if(!(!this.busy||e<=0)){this.busy=!1;for(let t=0;t<Fs.N;t++)if(!(this.left[t]<=0)){this.busy=!0,this.left[t]-=e,this.vel[t*3+1]-=9.8*e;for(let n=0;n<3;n++)this.pos[t*3+n]+=this.vel[t*3+n]*e;this.pos[t*3+1]<0&&(this.left[t]=0,this.pos[t*3+1]=-50)}this.points.geometry.attributes.position.needsUpdate=!0}}}class Lu{constructor(e){this.size=e,this.net=new Pu(e,Lu.LOOK);const t=this.group;t.add(this.net.group),this.skyAndSea(),this.sand(),this.palms(),this.shoreLife(),this.stands(),this.far=t.children.filter(n=>n!==this.net.group),this.court(),t.add(this.spray.points),this.far.push(this.spray.points)}size;group=new gn;net;static LOOK={tape:15909424,mesh:2106924,pad:1462412};floor=null;crowd=[];far=[];mood={sky:5216207,fog:[zd,60,420],exposure:.86,env:.62,key:{color:16773590,power:3.5,at:[2.6,14,3.2]},fills:[[-10,8,12,.55,13624575],[6,6,-14,.6,15003903]],hemi:[12573951,14860428,.75],marks:{main:864087,guide:686666},officials:2,sand:!0,crowd:!0,glow:.06};time={value:0};excite={value:0};board=new Km;spray=new Fs;update(e){this.time.value+=e,this.excite.value*=Math.exp(-e*.9),this.net.update(e),this.spray.update(e)}cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}puff(e,t,n){this.spray.add(e,t,n)}skyAndSea(){const[e,t]=Cn(2048,1024),n=t.createLinearGradient(0,0,0,512);[[0,"#1d64ad"],[.45,"#3f8cc9"],[.8,"#86bde0"],[1,"#cfe5ef"]].forEach(([f,d])=>n.addColorStop(f,d)),t.fillStyle=n,t.fillRect(0,0,2048,1024);const s=t.getImageData(0,300,2048,212),r=cs(16),a=cs(32),o=cs(64),l=cs(128);for(let f=0;f<212;f++)for(let d=0;d<2048;d++){const p=d/128,x=f/128*2.6,m=r(p,x)*.52+a(p*2,x*2)*.26+o(p*4,x*4)*.14+l(p*8,x*8)*.08,g=Mi.smoothstep(f,40,130)*(1-Mi.smoothstep(f,188,212)),v=Mi.smoothstep(m,.54,.7)*g*.85,M=(f*2048+d)*4;for(let y=0;y<3;y++)s.data[M+y]+=([250,251,252][y]-(1-Mi.smoothstep(m,.56,.78))*14-s.data[M+y])*v}t.putImageData(s,0,300);const c=new Ae(new Xn(640,48,24),new en({map:dn(e),side:On,fog:!1}));this.group.add(c);const h=new Ae(new Ut(1300,640).rotateX(-Math.PI/2).translate(0,0,Fd-316),new cn({transparent:!0,uniforms:{uT:this.time,haze:{value:new Ee(zd)}},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`varying vec3 vP; uniform float uT; uniform vec3 haze;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec3 v = cameraPosition - vP; float dist = length(v); v /= dist; float d = ${Fd.toFixed(1)} - vP.z, calm = 1.0 / (1.0 + dist * 0.018);
          vec2 q = vP.xz, w = vec2(0.0);
          w += vec2(0.35, 1.0) * cos(dot(q, vec2(0.35, 1.0)) * 0.9 + uT * 1.3) * 0.07; w += vec2(-0.6, 0.8) * cos(dot(q, vec2(-0.6, 0.8)) * 1.9 + uT * 1.9) * 0.06;
          w += (vec2(n(q * 1.7 + uT * 0.6), n(q * 1.7 - uT * 0.5 + 9.0)) - 0.5) * 0.35; w += (vec2(n(q * 5.0 + uT), n(q * 5.0 - uT + 5.0)) - 0.5) * 0.3;
          vec3 N = normalize(vec3(-w.x * calm, 1.0, -w.y * calm)); float fr = 0.03 + 0.97 * pow(1.0 - max(dot(N, v), 0.0), 5.0); vec3 r = reflect(-v, N);
          vec3 body = mix(vec3(0.10, 0.42, 0.42), vec3(0.012, 0.13, 0.24), smoothstep(0.0, 46.0, d + 7.0 * n(q * 0.08)));
          vec3 col = mix(body, mix(vec3(0.55, 0.75, 0.86), vec3(0.09, 0.27, 0.55), clamp(r.y * 1.6, 0.0, 1.0)), fr * 0.75);
          col += vec3(1.0, 0.95, 0.8) * pow(max(dot(r, normalize(vec3(0.25, 0.6, -0.75))), 0.0), 220.0) * 1.2;
          float edge = d + sin(uT * 0.55 + q.x * 0.07) * 1.3 + (n(vec2(q.x * 0.35, uT * 0.15)) - 0.5) * 2.4, foam = smoothstep(1.5, 0.1, edge) * smoothstep(-0.2, 0.3, edge) * (0.55 + 0.6 * n(q * 3.0));
          for (int k = 0; k < 2; k++) { float at = 15.0 - mod(uT * 0.8 + float(k) * 7.5, 15.0), wob = d - at - 2.2 * n(vec2(q.x * 0.12, float(k) * 7.0)); foam += smoothstep(1.0, 0.0, abs(wob)) * smoothstep(0.35, 0.75, n(vec2(q.x * 0.25 + float(k) * 3.0, q.y * 1.4))) * smoothstep(15.0, 9.0, at) * 0.8; }
          col = mix(col, vec3(0.93, 0.96, 0.96), clamp(foam, 0.0, 1.0)); col = mix(col, haze, smoothstep(70.0, 400.0, dist) * 0.75);
          gl_FragColor = vec4(col, smoothstep(-0.1, 0.8, edge)); }`}));h.position.y=-.34,h.renderOrder=-1,this.group.add(h);const u=(f,d,p,x,m)=>{const g=new gr;g.moveTo(-p,-2);for(let M=0;M<=24;M++){const y=M/24;g.lineTo(-p+2*p*y,x*Math.sin(Math.PI*y)**.7*(.75+.25*Math.sin(y*17+f))-1)}g.lineTo(p,-2);const v=new Ae(new Rr(g),new en({color:m,fog:!1}));v.position.set(f,0,d),this.group.add(v)};u(-190,-330,130,26,8826559),u(-250,-300,90,17,7182757),u(230,-340,120,19,9418181);for(const[f,d,p]of[[-62,-170,1],[38,-230,1.2],[96,-190,.9]]){const x=new gr([[0,1],[0,11],[5.4,1.4]].map(([M,y])=>new le(M*p,y*p))),m=new gr([[-.4,1.4],[-.4,9.4],[-3.8,1.4]].map(([M,y])=>new le(M*p,y*p))),g=new Ae(new Rr([x,m]),new en({color:15988212,side:pn})),v=new Ae(new rt(7*p,1.1*p,1.6*p),new en({color:3493994}));g.position.set(f,-.3,d),v.position.set(f,0,d),this.group.add(g,v)}}sand(){const[t,n]=Cn(512,512),[s,r]=Cn(512,512),a=n.createImageData(512,512),o=r.createImageData(512,512),l=cs(6),c=cs(24),h=cs(128);for(let v=0;v<512;v++)for(let M=0;M<512;M++){const y=M/512,E=v/512,T=l(y*6,E*6),_=c(y*24,E*24),S=h(y*128,E*128),C=(v*512+M)*4,R=.8+.09*T+.09*_+.05*S+.05*_t();a.data.set([232*R,203*R,156*R,255],C);const L=255*(.3*T+.5*_+.2*S);o.data.set([L,L,L,255],C)}n.putImageData(a,0,0),r.putImageData(o,0,0);const u=dn(t),f=new Er(s);for(const v of[u,f])v.wrapS=v.wrapT=Pn,v.repeat.set(60,45);const d=new Ut(320,180,128,96).rotateX(-Math.PI/2).translate(0,0,40),p=d.attributes.position,x=new Float32Array(p.count*3),m=cs(9);for(let v=0;v<p.count;v++){const M=p.getX(v),y=p.getZ(v),E=Mi.smoothstep(Math.max(Math.abs(M)-15,y-17,0),0,26),T=Mi.smoothstep(-y,25,46);p.setY(v,E*(1-T)*m(M*.07+20,y*.07+20)*(2.4+Math.max(0,y-25)*.05)-T*1.5);const _=1-.42*Mi.smoothstep(-y,30.5,34);x.set([_,_*.98,_*.95],v*3)}d.setAttribute("color",new tn(x,3)),d.computeVertexNormals();const g=new Ae(d,new ji({map:u,bumpMap:f,bumpScale:5,roughness:1,vertexColors:!0,envMapIntensity:.6}));g.receiveShadow=!0,this.group.add(g)}court(){const e=this.size.width/2,t=this.size.halfLength,n=[],s=(l,c,h,u)=>n.push(new rt(l,.012,c).translate(h,.008,u));for(const l of[-1,1])s(.06,t*2,l*(e-.03),0),s(e*2,.06,0,l*(t-.03));const r=new Ae(It(n),Wt(1397408,.7));r.receiveShadow=!0,this.group.add(r),this.far.push(r);const a=[],o=[];Ym(this.size,a,o);for(const[l,c]of[[a,Wt(15265007,.5,.2)],[o,Wt(1727132,.6)]]){const h=new Ae(It(l),c);h.castShadow=h.receiveShadow=!0,this.group.add(h)}}palms(){const e=[],t=[],s=u=>1.1*u*u;for(let u=0;u<12;u++){const f=u/12,d=new xn(.17-.07*(f+1/12),.21-.07*f,7.2/12+.02,9);d.rotateZ(-Math.atan((s(f+1/12)-s(f))/(7.2/12))).translate((s(f)+s(f+1/12))/2,7.2*(f+1/24),0),e.push(d)}const r=new N(s(1),7.2,0);for(let u=0;u<15;u++){const f=u/15*Math.PI*2+_t()*.3,d=.15+_t()*.75,p=2.9+_t()*.7,x=g=>new N(r.x+Math.cos(f)*p*g,r.y+d*g*1.7-2.7*g*g,Math.sin(f)*p*g),m=new N(-Math.sin(f),0,Math.cos(f));for(let g=1;g<34;g++){const v=g/34,M=x(v),y=x(v+.02),E=.8*Math.sin(Math.PI*Math.min(1,v*.86+.13));for(const T of[-1,1]){const _=y.clone().addScaledVector(m,T*E*.85);_.x+=Math.cos(f)*.42,_.z+=Math.sin(f)*.42,_.y-=E*(.6+_t()*.35),t.push(M.x,M.y,M.z,y.x,y.y,y.z,_.x,_.y,_.z)}}}const a=new Ht;a.setAttribute("position",new ht(t,3)),a.computeVertexNormals();const o=[[-17,-19,1],[-20,-8,1.15],[-18.5,3,.95],[-21,12,1.1],[17.5,-20,1.05],[19,-10,.92],[21,1,1.12],[18,11,1],[-26,-15,1.2],[27,-16,1.15],[-29,4,1.1],[30,7,1.2],[-9,27,1.1],[3,30,1.2],[13,26,1],[-22,24,1.15],[25,24,1.1]],l=new Tt,c=new Ci(It(e),new Qt({color:9203534}),o.length),h=new Ci(a,new Qt({color:5929532,emissive:1054730,side:pn}),o.length);o.forEach(([u,f,d],p)=>{l.position.set(u,-.1,f),l.rotation.y=_t()*6.3,l.scale.setScalar(d),l.updateMatrix(),c.setMatrixAt(p,l.matrix),h.setMatrixAt(p,l.matrix)}),c.frustumCulled=h.frustumCulled=!1,this.group.add(c,h)}shoreLife(){const e=(h,u)=>{const f=new Ee(u),d=h.attributes.position.count,p=new Float32Array(d*3);for(let x=0;x<d;x++)p.set([f.r,f.g,f.b],x*3);return h.setAttribute("color",new tn(p,3)),h},t=[],n=(h,u,f,d,p,x,m)=>t.push(e(new rt(h,u,f).translate(d,p,x),m)),s=[14176319,3111095,15184700,3906703];[[-13.5,-21],[-7.5,-24.5],[8.5,-23],[14,-25.5],[-22,-25],[23,-24],[1.5,-27]].forEach(([h,u],f)=>{const d=s[f%4];t.push(e(new xn(.03,.03,2.3,6).translate(h,1.15,u),15328472));for(let p=0;p<8;p++)t.push(e(new bu(1.35,.55,2,1,!0,p*Math.PI/4,Math.PI/4).translate(h,2.25,u),p%2?16052454:d));n(.75,.03,1.8,h-.6,.04,u+.4,s[(f+1)%4]),n(.75,.03,1.8,h+.55,.04,u+.5,15789280)});const r=-14.5,a=-29;for(const h of[-1,1])for(const u of[-1,1])n(.16,2.2,.16,r+h*1.1,.9,a+u*.9,15262160);n(3,.12,2.6,r,2,a,14273972),n(2.1,1.7,1.7,r,2.9,a-.2,14176319),n(1.5,.7,.05,r,3.1,a+.67,2376271),n(2.7,.12,2.5,r,3.85,a,16052454);for(const h of[-1,1])n(.06,.8,.06,r+h*1.45,2.45,a+1.25,16052454);n(3,.06,.06,r,2.85,a+1.25,16052454),this.group.add(new Ae(It(t.map(h=>h.index?h.toNonIndexed():h)),new Qt({vertexColors:!0,side:pn})));const o=$m(),l=(h,u,f,d)=>{const p=dn(o);p.wrapS=Pn,p.repeat.x=h/26;const x=new Ae(new Ut(h,.72),new Qt({map:p}));x.position.set(u,.38,f),x.rotation.y=d,this.group.add(x)};l(16.4,0,-13,0);for(const h of[-1,1])l(22,h*8.6,-2,-h*Math.PI/2);this.board.group.scale.setScalar(.5),this.board.group.position.set(-11.6,3.3,-16),this.board.group.rotation.y=.35,this.group.add(this.board.group);const c=new Ae(It([-1,1].map(h=>new rt(.1,2.3,.1).translate(-11.6+h*1.7*Math.cos(.35),1.1,-16.1-h*1.7*Math.sin(.35)))),Wt(15265007,.5));this.group.add(c);for(const[h,u]of[[-7.6,14176319],[6.9,3111095]]){const[f,d]=Cn(128,512);d.fillStyle=`#${u.toString(16)}`,d.fillRect(0,0,128,512),d.save(),d.translate(64,256),d.rotate(-Math.PI/2),d.fillStyle="#fff",d.font=`800 58px ${Xs}`,d.textAlign="center",d.textBaseline="middle",d.fillText("VOLLEYMYBALLS",0,4,470),d.restore();const p=new Ae(new Ut(.7,2.8),new Qt({map:dn(f),side:pn}));p.position.set(h+.37,2,-14.2);const x=new Ae(new xn(.03,.03,3.5,8),Wt(15265007));x.position.set(h,1.75,-14.2),this.group.add(p,x)}}stands(){const e=[],t=[];for(const n of[-1,1])for(const s of[-5.5,4.5])for(let r=0;r<4;r++){const a=n*(10.4+r*.8),o=.45+r*.42;e.push(new rt(.42,.06,8.6).translate(a,o,s),new rt(.42,.05,8.6).translate(a-n*.42,o-.4,s));for(const l of[-4,0,4])e.push(new rt(.08,o,.08).translate(a,o/2,s+l));for(let l=-4;l<=4;l+=.62)_t()>.2&&t.push({x:a+n*.04,y:o+.03,z:s+l+(_t()-.5)*.12,r:-n*Math.PI/2+(_t()-.5)*.6,row:r,side:n})}this.group.add(new Ae(It(e),new Qt({color:13218956}))),this.crowd=qm(t,this.time,this.excite,1.45),this.group.add(...this.crowd)}}const Kt={x:12,front:18,back:17,y:10};class Iu{constructor(e){this.court=e,this.net=new Pu(e,Iu.LOOK);const t=this.group;t.add(this.net.group),this.room(),this.far=t.children.filter(n=>n!==this.net.group),this.kit()}court;group=new gn;net;static LOOK={tape:15987695,mesh:1316892,pad:2765629};floor=null;crowd=[];far=[];mood={sky:2765885,fog:[2765885,60,160],exposure:1.05,env:.7,key:{color:16777215,power:1.9,at:[.3,14,.6]},fills:[[-10,5,9,.9,16777215],[10,5,-9,.9,16777215]],hemi:[16777215,14673644,1.15],marks:{main:16777215,guide:9306032},officials:0,sand:!1,crowd:!1,glow:.22};update(e){this.net.update(e)}cheer(){}scoreboard(){}room(){const e=this.group,t=Kt.front+Kt.back,n=(Kt.back-Kt.front)/2,s=96,r=Kt.x*2*s,a=t*s,[o,l]=Cn(r,a),c=r/2,h=Kt.front*s,u=this.court.width*s,f=this.court.halfLength*s;l.fillStyle="#39454f",l.fillRect(0,0,r,a),l.fillStyle="#566673",l.fillRect(c-u/2,h-f,u,f*2);for(let v=0;v<26e3;v++)l.fillStyle=_t()<.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.05)",l.fillRect(_t()*r,_t()*a,2,2);l.strokeStyle="#eef2f4",l.lineWidth=.05*s,l.strokeRect(c-u/2+2.4,h-f+2.4,u-4.8,f*2-4.8),l.fillStyle="#eef2f4",l.fillRect(c-u/2,h-2.4,u,4.8);const d=new Ae(new Ut(Kt.x*2,t).rotateX(-Math.PI/2),new ji({map:dn(o),roughness:.85,envMapIntensity:.5}));d.position.z=n,d.receiveShadow=!0,e.add(d);const p=(v,M,y,E,T)=>{const[_,S]=Cn(2048,1024),C=D=>1024*(1-D/Kt.y),R=2048/v;S.fillStyle="#46535f",S.fillRect(0,0,2048,1024),S.fillStyle="#33404b",S.fillRect(0,C(2),2048,1024),S.fillStyle="rgba(0,0,0,.35)";for(let D=0;D<v;D+=1.2)S.fillRect(D*R,C(2),3,1024);S.fillStyle="#61717f",S.fillRect(0,C(2.06),2048,7),T&&(Dl(S,1024-4.05*R,C(1.1),.42*102,"#8c9baa"),S.fillStyle="#8c9baa",S.font=`800 ${.62*102}px ${Xs}`,S.textAlign="left",S.textBaseline="middle",S.fillText("VOLLEYMYBALLS TRAINING",1024-3.3*R,C(1.08),7.6*R));const L=new Ae(new Ut(v,Kt.y),new Qt({map:dn(_)}));L.position.set(M,Kt.y/2,y),L.rotation.y=E,e.add(L)};p(Kt.x*2,0,-18,0,!0),p(Kt.x*2,0,Kt.back,Math.PI,!1),p(t,-12,n,Math.PI/2,!1),p(t,Kt.x,n,-Math.PI/2,!1);const x=new Ae(new Ut(Kt.x*2,t).rotateX(Math.PI/2),new Qt({color:3819090,emissive:1120028}));x.position.set(0,Kt.y,n),e.add(x);const m=[],g=[];for(let v=-15;v<=15;v+=5)m.push(new rt(Kt.x*2,.35,.18).translate(0,Kt.y-.18,v));for(const v of[-1,1])for(let M=-15;M<=14;M+=3.6)g.push(new rt(.3,.06,2.8).translate(v*(Kt.x-.9),Kt.y-.5,M));e.add(new Ae(It(m),new Qt({color:4872035})),new Ae(It(g),new en({color:new Ee(1.5,1.52,1.55)})))}kit(){const e=this.group,t=[],n=[],s=[],r=(c,h,u,f,d,p)=>new rt(c,h,u).translate(f,d,p),a=[];for(const[c,h]of[[-10.8,-8],[-10.8,6.5],[10.8,-3]]){for(const u of[-.45,.45])for(const f of[-.32,.32])t.push(r(.035,.95,.035,c+u,.52,h+f));for(const u of[.45,.72,.98]){for(const f of[-.32,.32])t.push(r(.93,.025,.025,c,u,h+f));for(const f of[-.45,.45])t.push(r(.025,.025,.64,c+f,u,h))}n.push(r(.9,.03,.64,c,.44,h));for(let u=0;u<20;u++){const f=u<12?0:1,d=u-f*12;a.push([c-.32+d%4*.21,.57+f*.18,h-.2+Math.floor(d/4)*.2+f*.08])}}for(const c of[0,2.4])n.push(r(.42,.07,1.9,11.2,.45,c),r(.3,.42,.08,11.2,.21,c-.7),r(.3,.42,.08,11.2,.21,c+.7));for(let c=0;c<5;c++)s.push(r(1.3,.1,2.2,-11,.06+c*.11,-1+c%2*.05));for(let c=0;c<3;c++)n.push(r(.9-c*.12,.3,.7,11,.15+c*.3,7));const o=new Ci(new Xn(.105,18,12),ul("retro"),a.length),l=new Tt;a.forEach((c,h)=>{l.position.set(...c),l.rotation.set(h,h*2,h*3),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),e.add(o);for(const[c,h]of[[t,Wt(10134958,.4,.6)],[n,Wt(2041389,.7)],[s,Wt(3231851,.8)]]){const u=new Ae(It(c),h);u.receiveShadow=!0,e.add(u)}}}const vr={gym:{title:"Arena",note:"Crowd and officials",best:"Retro or Neon",make:i=>new Sb(i)},beach:{title:"Beach",note:"Sand, sea and sun",best:"Blaze or Neon",make:i=>new Lu(i)},training:{title:"Training",note:"Easiest to see the ball",best:"Retro or Beach",make:i=>new Iu(i)}};function Jm(i){const e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}class bb extends Or{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rb(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new Pb(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new kb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new Ib(t)}),this.register(function(t){return new Nb(t)}),this.register(function(t){return new Db(t)}),this.register(function(t){return new Ub(t)}),this.register(function(t){return new Ab(t)}),this.register(function(t){return new Ob(t)}),this.register(function(t){return new Lb(t)}),this.register(function(t){return new zb(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new Tb(t)}),this.register(function(t){return new Bd(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bd(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ma.extractUrlBase(e);a=Ma.resolveURL(c,this.path)}else a=Ma.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jm){try{a[et.KHR_BINARY_GLTF]=new Vb(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new nw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new Eb;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Wb(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new Xb;break;case et.KHR_MESH_QUANTIZATION:a[u]=new qb;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function wb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Tb{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$n);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $o(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zv(h),c.distance=u;break;case"spot":c=new Kv(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Eb{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){const s=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}}class Ab{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Rb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}}class Cb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Pb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Lb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Ib{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class Nb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Db{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}}class Ub{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Ob{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}}class Fb{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class zb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){const n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Bb{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class kb{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Hb{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Bd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Gb{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const x=new ze,m=new N,g=new ni,v=new N(1,1,1),M=new Ci(p.geometry,p.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&v.fromBufferAttribute(l.SCALE,E),M.setMatrixAt(E,x.compose(m,g,v));let y=null;for(const E in l)if(E==="_COLOR_0"){const T=l[E];M.instanceColor=new ol(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){const _=M.geometry;y=new Ht,y.name=_.name;for(const S in _.attributes)y.setAttribute(S,_.attributes[S]);for(const S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}const T=l[E];y.setAttribute(E,new ol(T.array,T.itemSize,T.normalized))}Tt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const jm="glTF",Qr=12,kd={JSON:1313821514,BIN:5130562};class Vb{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Qr,r=new DataView(e,Qr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===kd.JSON){const c=new Uint8Array(e,Qr+a,o);this.content=n.decode(c)}else if(l===kd.BIN){const c=Qr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Wb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=zh[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=zh[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=_r[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},o,c,$n,f)})})}}class Xb{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class qb{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class Qm extends Nr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,M=g-f+u;for(let y=0;y!==o;y++){const E=a[x+y+o],T=a[x+y+l]*h,_=a[p+y+o],S=a[p+y]*h;r[y]=v*E+M*T+m*_+g*S}return r}}const $b=new ni;class Yb extends Qm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return $b.fromArray(r).normalize().toArray(r),r}}const Kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hd={9728:qt,9729:mn,9984:qp,9985:Go,9986:ra,9987:Ei},Gd={33071:Ti,33648:nl,10497:Pn},Cc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kb={CUBICSPLINE:void 0,LINEAR:Ca,STEP:Ra},Pc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ji({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bs})),i.DefaultMaterial}function Os(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function jb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qb(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lc(t.attributes):e=i.indices+":"+Lc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lc(i.targets[n]);return e}function Lc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ew(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tw=new ze;class nw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new qv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Os(r,o,s),_i(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Ma.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Cc[s.type],o=_r[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new tn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Cc[s.type],c=_r[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(v);M||(x=new c(o,g*d,s.count*d/h),M=new Nx(x,d/h),t.cache.add(v,M)),m=new _u(M,l,f%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),m=new tn(x,l,p);if(s.sparse!==void 0){const g=Cc.SCALAR,v=_r[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new v(a[1],M,s.sparse.count*g),T=new c(a[2],y,s.sparse.count*l);o!==null&&(m=new tn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=E.length;_<S;_++){const C=E[_];if(m.setX(C,T[_*l]),l>=2&&m.setY(C,T[_*l+1]),l>=3&&m.setZ(C,T[_*l+2]),l>=4&&m.setW(C,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Hd[f.magFilter]||mn,h.minFilter=Hd[f.minFilter]||Ei,h.wrapS=Gd[f.wrapS]||Pn,h.wrapT=Gd[f.wrapT]||Pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){const g=new jt(m);g.needsUpdate=!0,d(g)}),t.load(Ma.resolveURL(f,r.path),x,void 0,p)})})}const u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),_i(f,a),f.userData.mimeType=a.mimeType||ew(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Su,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new fm,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ji}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],$n),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pn);const h=r.alphaMode||Pc.OPAQUE;if(h===Pc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Pc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==en){const u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],$n)}return r.emissiveTexture!==void 0&&a!==en&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),_i(u,r),t.associations.set(u,{materials:e}),r.extensions&&Os(s,u,r),u})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Vd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Qb(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vd(new Ht,c,t),c.mode===Kn.TRIANGLE_STRIP?f=f.then(d=>Dd(d,Qp)):c.mode===Kn.TRIANGLE_FAN&&(f=f.then(d=>Dd(d,Ih))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Jb(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],m=a[d];let g;const v=c[d];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Bx(x,v):new Ae(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Kn.LINES)g=new Vx(x,v);else if(m.mode===Kn.LINE_STRIP)g=new Mu(x,v);else if(m.mode===Kn.LINE_LOOP)g=new Wx(x,v);else if(m.mode===Kn.POINTS)g=new dm(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&jb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),_i(g,r),m.extensions&&Os(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Os(s,u[0],r),u[0];const f=new gn;r.extensions&&Os(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dn(Mi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Al(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,y=f.length;M<y;M++){const E=f[M],T=d[M],_=p[M],S=x[M],C=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const R=n._createAnimationTracks(E,T,_,S,C);if(R)for(let L=0;L<R.length;L++)g.push(R[L])}const v=new Bv(r,void 0,g);return _i(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new um:c.length>1?h=new gn:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),_i(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){const u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new gn;n.name&&(r.name=s.createUniqueName(n.name)),_i(r,n),n.extensions&&Os(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(Jm(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof ii||f instanceof jt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}hs[r.path]===hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(hs[r.path]){case hs.weights:h=Fa;break;case hs.rotation:h=za;break;case hs.translation:case hs.scale:h=hl;break;default:n.itemSize===1?h=Fa:h=hl;break}const u=s.interpolation!==void 0?Kb[s.interpolation]:Ca,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const x=new h(l[d]+"."+hs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Bh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof za?Yb:Qm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function iw(i,e,t){const n=e.attributes,s=new Zi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){const h=Bh(_r[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const x=Bh(_r[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Li;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Vd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=zh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),_i(i,e),iw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zb(i,e.targets,t):i})}const pt=(i=0,e=0,t=0)=>new N(i,e,t),ea=pt(1),Ic=pt(0,1),Nc=pt(0,0,1),ci=(i,e,t)=>{const n=_e((t-i)/(e-i),0,1);return n*n*(3-2*n)},ct=Mi.lerp;function sw(i){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.fillStyle=i.shirt,t.fillRect(0,0,1024,512);for(const s of[0,512]){t.fillStyle=i.trim;for(const a of[-1,1])t.beginPath(),t.moveTo(s+256+a*128,512),t.lineTo(s+256+a*150,215),t.lineTo(s+256+a*200,215),t.lineTo(s+256+a*200,512),t.fill(),t.fillRect(s+256+(a>0?196:-236),60,40,200);if(!i.number)continue;t.save(),t.beginPath(),t.rect(s+100,0,312,512),t.clip(),t.fillStyle=i.trim,t.beginPath(),t.moveTo(s+100,372),t.lineTo(s+412,318),t.lineTo(s+412,356),t.lineTo(s+100,410),t.fill(),t.fillStyle="rgba(255,255,255,.85)",t.beginPath(),t.moveTo(s+100,418),t.lineTo(s+412,364),t.lineTo(s+412,371),t.lineTo(s+100,425),t.fill(),t.restore(),t.fillStyle="#fff",t.strokeStyle=i.trim,t.lineJoin="round",t.textAlign="center",t.textBaseline="middle";const r=s>0;t.font=`800 ${r?190:84}px "Helvetica Neue", Arial, sans-serif`,t.lineWidth=r?18:9,t.strokeText(String(i.number),s+256,r?250:215),t.fillText(String(i.number),s+256,r?250:215)}const n=new Er(e);return n.flipY=!1,n.channel=1,n.colorSpace=Vt,n.anisotropy=8,n}const Wd=new Map;function rw(i){const e=Wd.get(i);if(e)return e;const t=i.image,n=document.createElement("canvas");n.width=t.width,n.height=t.height;const s=n.getContext("2d");s.drawImage(t,0,0);const r=s.getImageData(0,0,n.width,n.height);for(let o=0;o<r.data.length;o+=4){const l=(r.data[o]*.3+r.data[o+1]*.59+r.data[o+2]*.11)/255,c=255*Math.min(.95,.42+l*.85);r.data[o]=c,r.data[o+1]=c,r.data[o+2]=Math.min(255,c*1.02)}s.putImageData(r,0,0);const a=new Er(n);return a.flipY=!1,a.colorSpace=Vt,Wd.set(i,a),a}function aw(i,e){i.geometry.computeBoundingBox();const t=i.geometry.boundingBox,n=t.max.y-t.min.y;e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = vec2(abs(position.x), position.y - (${t.min.y.toFixed(4)})) / ${n.toFixed(4)};
if (vRest.y > 0.055 && vRest.y < 0.52 && vRest.x < 0.2) transformed += normal * ${(n*.014).toFixed(4)} * smoothstep(0.52, 0.42, vRest.y);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRest;`).replace("#include <map_fragment>",`#include <map_fragment>
if (vRest.y < 0.55 && vRest.x < 0.2) diffuseColor.rgb = vec3(0.012, 0.018, 0.03);`)}}const Xd=()=>({pelvis:pt(),pitch:0,spine:0,twist:0,hl:pt(.3,.95,.1),hr:pt(-.3,.95,.1),pl:pt(.5,-.3,-.8),pr:pt(-.5,-.3,-.8),fl:pt(.17,0,0),fr:pt(-.17,0,0),tl:0,tr:0,wrist:0}),ow=new bb,Dc=new Map,lw=i=>(Dc.has(i)||Dc.set(i,ow.loadAsync(`./models/player-${i}.glb`).then(e=>e.scene,()=>{throw new Error(`player model ${i} is missing`)})),Dc.get(i));class dl{root=new gn;hair=null;b={};g=Xd();phase=0;gait=0;yaw=null;land=0;wasGrounded=!0;follow=0;followKind="pass";clock=Math.random()*9;sole=0;rest=new Map;static async load(e){const t=new dl;t.official=!e.number;const n=Jm(await lw(e.model));return t.root.add(n),n.traverse(s=>{s.isBone&&(t.b[s.name]=s);const r=s;if(!r.isSkinnedMesh)return;t.skeleton??=r.skeleton,r.skeleton=t.skeleton,r.skeleton.update=()=>{},r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1;const a=r.material=r.material.clone();r.name==="jersey"&&(a.map=sw(e),a.normalScale.setScalar(e.number?1.3:.5)),r.name==="shorts"&&a.color.set(e.shorts),r.name==="kneepads"&&a.color.set(1382428),r.name==="shoes"&&(a.map=rw(a.map),r.geometry.computeBoundingBox(),t.sole=-r.geometry.boundingBox.min.y),r.name==="hair"&&(t.hair=r,a.alphaToCoverage=!0,a.color.set(11906212)),r.name==="skin"&&(a.roughness=.52,a.color.set(15785942),e.number||aw(r,a)),(r.name==="eyes"||r.name==="brows")&&(r.castShadow=!1),e.number||(r.castShadow=!1,r.name==="kneepads"&&(r.visible=!1))}),t.restLimb("upperarm01_L","lowerarm01_L","wrist_L"),t.restLimb("upperarm01_R","lowerarm01_R","wrist_R"),t.restLimb("upperleg01_L","lowerleg01_L","foot_L",Nc),t.restLimb("upperleg01_R","lowerleg01_R","foot_R",Nc),t}dress(e){this.root.traverse(t=>{const n=t;n.name==="shoes"&&n.material.color.set(e?2764598:16777215),n.name==="kneepads"&&!this.official&&(n.visible=!e)})}official=!1;basis(e,t){const n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new ni().setFromRotationMatrix(new ze().makeBasis(e,n,e.clone().cross(n)))}restLimb(e,t,n,s){const r=this.b[t].position.clone().normalize(),a=this.b[n].position.clone().normalize(),o=s?s.clone().cross(r.clone().add(a)).normalize():r.clone().cross(a).normalize();this.rest.set(e,{q1:this.basis(r,o).invert(),q2:this.basis(a,o).invert(),h:o})}reach(e,t,n,s,r){const[a,o,l]=n.map(_=>this.b[_]),c=this.rest.get(n[0]),h=a.position.clone().applyQuaternion(e).add(t),u=o.position.length(),f=l.position.length(),d=s.clone().sub(h),p=_e(d.length(),Math.abs(u-f)+.03,(u+f)*.997);d.normalize();const x=r.clone().addScaledVector(d,-r.dot(d));x.lengthSq()<1e-6&&x.set(0,0,1),x.normalize();const m=_e((u*u+p*p-f*f)/(2*u*p),-1,1),g=Math.sqrt(1-m*m),v=h.clone().addScaledVector(d,u*m).addScaledVector(x,u*g),M=h.clone().addScaledVector(d,p),y=x.clone().cross(d),E=this.basis(v.clone().sub(h).normalize(),y).multiply(c.q1),T=this.basis(M.sub(v).normalize(),y).multiply(c.q2);return a.quaternion.copy(e).invert().multiply(E),o.quaternion.copy(E).invert().multiply(T),T}headAt(e){return this.root.updateMatrixWorld(!0),this.b.head.getWorldPosition(e)}skeleton;send(e){const t=this.skeleton;t&&(t.boneTexture||t.computeBoneTexture(),this.root.updateMatrixWorld(),Al.prototype.update.call(t),e.initTexture(t.boneTexture))}showHead(e){this.b.neck01.scale.setScalar(e?1:.001),this.hair&&(this.hair.visible=e)}touch(e){this.follow=.32,this.followKind=e}update(e,t,n,s){const r=Math.atan2(e.face.x,e.face.z);this.yaw??=r,this.yaw+=Math.atan2(Math.sin(r-this.yaw),Math.cos(r-this.yaw))*(1-Math.exp(-s*14)),this.root.position.set(e.pos.x,e.pos.y+this.sole,e.pos.z),this.root.rotation.y=this.yaw,this.clock+=s,this.follow=Math.max(0,this.follow-s),e.grounded&&!this.wasGrounded&&(this.land=1),this.wasGrounded=e.grounded,this.land*=Math.exp(-s*7);const a=(m,g=!1)=>{const v=m.x-(g?0:e.pos.x),M=m.z-(g?0:e.pos.z),y=Math.cos(this.yaw),E=Math.sin(this.yaw);return pt(v*y-M*E,m.y-(g?0:e.pos.y),v*E+M*y)},o=a(t),l=a(e.vel,!0);l.y=0;const c=l.length(),h=Xd();let u=13;const f=Math.sin(this.clock*1.7)*.006;if(e.pose==="platform"){u=22,h.pelvis.set(0,-.27,-.12),h.pitch=.28,h.spine=.42;const m=pt(0,Ft.height,Ft.forward+.12),g=1-ci(.35,.9,o.distanceTo(m)),v=pt(_e(o.x,-.35,.35)*g,ct(.8,_e(o.y-.13,.55,1.15),g),ct(.62,_e(o.z+.1,.45,.72),g));h.hl.copy(v).add(pt(.035)),h.hr.copy(v).add(pt(-.035)),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.fl.set(.34,0,.08),h.fr.set(-.34,0,-.06),h.wrist=.25}else if(e.pose==="hands"){u=24,h.pelvis.set(0,-.13,-.03),h.pitch=.03,h.spine=-.08;const m=pt(0,$e.height,$e.forward),g=1-ci(.3,.8,o.distanceTo(m)),v=pt(_e(o.x,-.3,.3)*g,ct(1.86,_e(o.y-.2,1.7,2.12),g),ct($e.forward+.04,_e(o.z-.02,.05,.5),g));h.hl.copy(v).add(pt(.13)),h.hr.copy(v).add(pt(-.13)),h.pl.set(1,-.35,.45),h.pr.set(-1,-.35,.45),h.fl.set(.2,0,.1),h.fr.set(-.2,0,-.1),h.wrist=-.35}else if(e.pose==="serve"){const m=e.poseTime/fn.contactAt;if(h.pelvis.set(0,-.05,0),h.fl.set(.14,0,.18),h.fr.set(-.16,0,-.16),h.pr.set(-1,.1,-.5),u=16,m<=0){const g=Math.min(1,e.charge*4);h.hl.set(.07,1,.36),h.pl.set(.5,-1,-.2),h.twist=-.45*g,h.spine=.06-.14*g,h.hr.set(ct(-.12,-.4,g),ct(1.08,1.72,g),ct(.36,-.2,g))}else m<.72?(u=22,h.hl.set(.1,ct(1.2,2.05,m/.72),.4),h.hr.set(-.42,1.78,-.24),h.twist=-.5,h.spine=-.16):m<1.1?(u=46,h.hr.copy(o.distanceTo(pt(0,fn.reach,fn.hold.forward))<.6?o.clone().add(pt(0,-.08,-.13)):pt(-.05,fn.reach-.08,.3)),h.hl.set(.3,1.25,.2),h.twist=.3,h.wrist=.2):(u=15,h.hr.set(.02,1.05,.46),h.hl.set(.34,1.05,.05),h.twist=.4,h.spine=.3,h.pelvis.z=.08)}else if(e.pose==="dive"){const m=ci(.55,.95,e.poseTime);u=e.poseTime<.3?26:12,h.pelvis.set(0,ct(-.72,-.3,m),ct(.05,-.05,m)),h.pitch=ct(1.32,.4,m),h.spine=ct(-.12,.35,m),h.hl.set(.06,ct(.34,.8,m),ct(.98,.5,m)),h.hr.set(-.06,ct(.34,.8,m),ct(.98,.5,m)),h.pl.set(.6,-.4,.2),h.pr.set(-.6,-.4,.2),h.fl.set(.16,ct(.16,0,m),ct(-.84,.05,m)),h.fr.set(-.14,ct(.26,0,m),ct(-.72,-.1,m)),h.tl=h.tr=ct(1.2,0,m)}else if(e.pose==="block")u=26,h.hl.set(.17,Ms.reach-.08,.3),h.hr.set(-.17,Ms.reach-.08,.3),h.pl.set(1,0,.2),h.pr.set(-1,0,.2),h.spine=.08,h.wrist=.25,h.fl.set(.13,.1,-.12),h.fr.set(-.13,.1,-.12),h.tl=h.tr=.7;else if(e.squat>=0)u=34,h.pelvis.set(0,-.32,-.12),h.pitch=.35,h.spine=.4,h.hl.set(.38,.95,-.42),h.hr.set(-.38,.95,-.42),h.fl.set(.2,0,.12),h.fr.set(-.2,0,-.1),h.tl=h.tr=.25;else if(e.grounded)n?(h.pelvis.set(0,-.15+f,-.07),h.pitch=.16,h.spine=.26+f,h.hl.set(.25,1,.36),h.hr.set(-.25,1,.36),h.fl.set(.25,0,.05),h.fr.set(-.25,0,-.04)):(h.pelvis.set(.02,-.02,0),h.spine=.05+f*1.5,h.hl.set(.3,.86,.09),h.hr.set(-.3,.86,.09));else{const m=e.pose==="swing"?e.poseTime/qe.contactAt:-1;if(h.fl.set(.13,.2,-.32),h.fr.set(-.15,.3,-.42),h.tl=h.tr=.75,m<.3)u=15,h.spine=-.28,h.pitch=-.08,h.twist=-.6,h.hr.set(-.42,1.78,-.2),h.pr.set(-.8,.5,-.5),h.hl.set(.12,2.02,.4),h.pl.set(.8,-.5,0),e.vel.y<-2.4&&m<0&&(h.spine=.1,h.twist=0,h.hl.set(.4,1.35,.25),h.hr.set(-.4,1.35,.25),h.fl.set(.17,.06,0),h.fr.set(-.17,.06,0),h.tl=h.tr=.4);else if(m<1.12){u=48;const g=pt(-.06,qe.reach,qe.forward),v=o.distanceTo(g)<qe.radius+.15?o.clone():g;h.hr.copy(v).add(pt(0,-.1,-.13)),h.pr.set(-.9,.2,-.2),h.spine=.05,h.pitch=.05,h.twist=.32,h.hl.set(.32,1.25,.18),h.wrist=.2}else u=19,h.spine=.5,h.pitch=.1,h.twist=.5,h.hr.set(.1,1,.42),h.pr.set(-.8,.1,.3),h.hl.set(.4,1.05,-.15),h.fl.set(.15,.1,-.02),h.fr.set(-.16,.12,.02),h.tl=h.tr=.45,h.wrist=.5}if(this.follow>0&&e.pose!=="swing"&&e.pose!=="serve"&&e.pose!=="dive"&&e.grounded){const m=ci(0,.1,this.follow);u=20;const g=a({x:e.dir.x,y:0,z:e.dir.z},!0),v=Math.max(0,-g.z);if(this.followKind==="set"){h.hl.set(.15,ct(1.7,2.14,m),.24),h.hr.set(-.15,ct(1.7,2.14,m),.24),h.pl.set(1,-.3,.3),h.pr.set(-1,-.3,.3),h.pelvis.set(0,.03*m,.02),h.spine=-.05-.3*v*m,h.tl=h.tr=.45*m;for(const M of[h.hl,h.hr])M.x+=g.x*.16,M.z=.24-.16*Math.abs(g.x)-.36*v}this.followKind==="pass"&&(h.hl.set(.035,1.05,.66),h.hr.set(-.035,1.05,.66),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.pelvis.y=-.14,h.spine=.3)}if(this.gait+=((e.grounded&&e.squat<0&&e.pose!=="dive"?ci(.25,1.2,c):0)-this.gait)*(1-Math.exp(-s*14)),this.gait>.01&&c>.05){const m=1.25+c*.11,g=ct(.6,.34,ci(1,5.5,c));this.phase=(this.phase+s*m)%1;const v=l.clone().normalize(),M=Math.abs(v.x),y=Math.min(c*g/m,M>.6?.62:1.15),E=ci(2,5,c),T=(D,z)=>{const P=(this.phase+D)%1;let V,q=0,G=0;if(P<g){const ee=P/g;V=.5-ee,G=ci(.55,1,ee)*.6,q=G*.12}else{const ee=(P-g)/(1-g);V=-.5+ci(0,1,ee),q=Math.sin(Math.PI*ee)*ct(.1,.3,E)*(1-ee*.4)+.07*(1-ee),G=ct(.9,-.2,ci(0,.8,ee))}return{v:pt(z*ct(.17,.1,E)+v.x*V*y,q,v.z*V*y-.03),toe:G}},_=T(0,1),S=T(.5,-1),C=this.gait;h.fl.lerp(_.v,C),h.fr.lerp(S.v,C),h.tl=ct(h.tl,_.toe,C),h.tr=ct(h.tr,S.toe,C);const R=Math.cos(this.phase*2*Math.PI),L=Math.cos(this.phase*4*Math.PI)*.025;if(e.pose==="ready"&&this.follow<=0){h.pelvis.lerp(pt(0,-.09-.03*E+L,0),C),h.pitch=ct(h.pitch,.06+.1*E*Math.max(0,v.z),C),h.spine=ct(h.spine,.14,C),h.twist=-R*.16*C;const D=(z,P)=>pt(z*(.27-.07*Math.max(0,P)),1.1+.16*P*E,.14+.32*P*ct(.5,1,E));h.hl.lerp(D(1,-R),C),h.hr.lerp(D(-1,R),C)}else h.pelvis.y+=L*.5;u=Math.max(u,24)}h.pelvis.y-=this.land*.2,h.spine+=this.land*.3;const d=1-Math.exp(-s*u),p=this.g,x=Math.max(d,1-Math.exp(-s*40)*(this.gait>.5?1:0)-(this.gait>.5?0:1));for(const m of["pelvis","hl","hr","pl","pr"])p[m].lerp(h[m],d);for(const m of["pitch","spine","twist","wrist"])p[m]+=(h[m]-p[m])*d;p.fl.lerp(h.fl,x),p.fr.lerp(h.fr,x),p.tl+=(h.tl-p.tl)*x,p.tr+=(h.tr-p.tr)*x,this.solve(p,o)}solve(e,t){const n=this.b,s=()=>new ni,r=n.root.userData.rest??=n.root.position.clone();n.root.position.copy(r).add(e.pelvis);const a=s().setFromAxisAngle(Ic,e.twist*.3).multiply(s().setFromAxisAngle(ea,e.pitch));n.root.quaternion.copy(a);const o=s().setFromAxisAngle(Ic,e.twist*.35).multiply(s().setFromAxisAngle(ea,e.spine*.5));n.spine04.quaternion.copy(o),n.spine02.quaternion.copy(o);const l=n.spine04.position.clone().applyQuaternion(a).add(n.root.position),c=a.clone().multiply(o),h=n.spine02.position.clone().applyQuaternion(c).add(l),u=c.clone().multiply(o);for(const[g,v,M,y]of[["L",1,e.hl,e.pl],["R",-1,e.hr,e.pr]]){const E=n[`clavicle_${g}`],T=E.position.clone().applyQuaternion(u).add(h);E.quaternion.setFromAxisAngle(Nc,v*.55*ci(1.35,2.25,M.y));const _=u.clone().multiply(E.quaternion);this.reach(_,T,[`upperarm01_${g}`,`lowerarm01_${g}`,`wrist_${g}`],M,y),n[`wrist_${g}`].quaternion.setFromAxisAngle(this.rest.get(`upperarm01_${g}`).h,e.wrist)}for(const[g,v,M,y]of[["L",1,e.fl,e.tl],["R",-1,e.fr,e.tr]]){const E=pt(M.x,M.y+.079+Math.max(0,y)*.1,M.z+.01),T=this.reach(a,n.root.position,[`upperleg01_${g}`,`lowerleg01_${g}`,`foot_${g}`],E,pt(v*.22,0,1));n[`foot_${g}`].quaternion.copy(T).invert().multiply(s().setFromAxisAngle(ea,y)),n[`toe1-1_${g}`]?.quaternion.setFromAxisAngle(ea,-Math.max(0,y)*(M.y<.12?.8:0))}const f=pt(0,1.72,.05).add(e.pelvis),d=t.clone().sub(f),p=_e(Math.atan2(d.x,Math.max(.05,d.z)),-1.1,1.1),x=_e(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-.75,.6),m=u.clone().invert().multiply(s().setFromAxisAngle(Ic,p).multiply(s().setFromAxisAngle(ea,x*.85)));this.look.slerp(m,.18),n.neck01.quaternion.identity().slerp(this.look,.4),n.head.quaternion.copy(n.neck01.quaternion).invert().multiply(this.look)}look=new ni}const Ul={close:{title:"Close",fov:50},first:{title:"First person",fov:74},wide:{title:"Wide",fov:62}},qd=1.75,$d=2.3,Yd=.75,e0=.0022;class cw{yaw=0;pitch=-.05;sensitivity=e0;up=0;away=1;reset(){this.yaw=0,this.pitch=-.05}turn(e,t){this.yaw=Math.atan2(Math.sin(this.yaw+e*this.sensitivity),Math.cos(this.yaw+e*this.sensitivity)),this.pitch=_e(this.pitch-t*this.sensitivity,-1.35,1.4)}track(e,t,n,s,r){const a=this.camera(e,n),o=t.x-a.x,l=t.z-a.z,c=1-Math.exp(-s*10),h=(r??Math.atan2(o,-l))-this.yaw;this.yaw+=Math.atan2(Math.sin(h),Math.cos(h))*c,this.pitch+=(_e(Math.atan2(t.y-a.y,Math.hypot(o,l))+(n==="close"?this.tilt:0),-.6,1.1)-this.pitch)*c}get dir(){const e=Math.cos(this.pitch);return{x:Math.sin(this.yaw)*e,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*e}}get tilt(){return Math.atan(this.up/9)}move(e,t,n=this.yaw){const s=Math.sin(n),r=Math.cos(n);return{mx:e*r+t*s,mz:e*s-t*r}}camera(e,t){if(t==="first")return{x:e.x,y:e.y+qd,z:e.z};const n=this.dir,s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=$d*this.away*Math.max(.8,Math.cos(this.pitch));return{x:e.x-s*a+r*Yd,y:e.y+qd+.25+this.up-n.y*$d*(n.y>0?.5:.7),z:e.z+r*a+s*Yd}}}const us=(i,e)=>new en({color:i,transparent:!0,opacity:e,depthWrite:!1}),zo=(i,e,t,n)=>{const s=new Ae(new Rl(i-e,i,64).rotateX(-Math.PI/2),us(t,n));return s.position.y=.015,s.renderOrder=3,s};class ps{static N=12;mesh;pts=[];pos=new Float32Array(ps.N*6);col=new Float32Array(ps.N*8);amount=0;hot=0;constructor(){const e=new Ht,t=[];e.setAttribute("position",new tn(this.pos,3)),e.setAttribute("color",new tn(this.col,4));for(let n=0;n<ps.N-1;n++)t.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);e.setIndex(t),this.mesh=new Ae(e,new en({vertexColors:!0,transparent:!0,depthWrite:!1,side:pn})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}clear(){this.pts=[],this.amount=0}update(e,t,n,s,r){if((!s||this.pts[0]&&this.pts[0].distanceTo(e)>3)&&(this.pts=[]),r>0&&(this.pts.unshift(e.clone()),this.pts.length=Math.min(this.pts.length,ps.N)),this.amount+=(_e((t-11)/10,0,1)-this.amount)*Math.min(1,r*12),this.mesh.visible=this.pts.length>2&&this.amount>.02,!!this.mesh.visible){for(let a=0;a<ps.N;a++){const o=this.pts[Math.min(a,this.pts.length-1)],l=this.pts[Math.min(a+1,this.pts.length-1)],c=1-a/(ps.N-1),h=o.clone().sub(a+1<this.pts.length?l:this.pts[this.pts.length-2]).cross(n.clone().sub(o)).normalize().multiplyScalar(Ge.radius*.85*c);a+1>=this.pts.length&&h.set(0,0,0),this.pos.set([o.x+h.x,o.y+h.y,o.z+h.z,o.x-h.x,o.y-h.y,o.z-h.z],a*6);const u=c*c*.42*this.amount*_e((o.distanceTo(n)-1.5)/3,0,1),f=this.hot,d=[1,.97-.38*f,.88-.78*f,u*(1+f*.7)];this.col.set([...d,...d],a*8)}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.color.needsUpdate=!0}}}const hw=3,t0=[{model:"a",shirt:"#b8281f",trim:"#7d1510",shorts:1316895,number:7},{model:"b",shirt:"#b8281f",trim:"#7d1510",shorts:1316895,number:11},{model:"c",shirt:"#b8281f",trim:"#7d1510",shorts:1316895,number:5},{model:"c",shirt:"#1d5fb8",trim:"#0f376f",shorts:14278114,number:4},{model:"a",shirt:"#1d5fb8",trim:"#0f376f",shorts:14278114,number:9},{model:"b",shirt:"#1d5fb8",trim:"#0f376f",shorts:14278114,number:2}],uw=i=>t0[i].number,fw=.16,dw=["b","c","a","b"].map(i=>({model:i,shirt:"#e9edf1",trim:"#17304f",shorts:1317928,number:0})),pw=i=>{const e=Wm(i),t=i.width/2+1.6,n=-i.halfLength-1.4;return[[e.x,e.y,0,Math.PI/2],[-e.x,0,0,-Math.PI/2],[-t,0,n,.6],[t,0,n,-.6]].map(([s,r,a,o])=>({x:s,y:r,z:a,yaw:o}))},mw=i=>({pos:{x:i.x,y:i.y,z:i.z},vel:{x:0,y:0,z:0},face:{x:Math.sin(i.yaw),y:0,z:Math.cos(i.yaw)},dir:{x:0,y:0,z:1},grounded:!0,pose:"ready",poseTime:0,squat:-1,charge:0});function gw(i){i.floor?.target.dispose(),i.group.traverse(e=>{const t=e;t.geometry?.dispose();for(const n of[t.material??[]].flat()){for(const s of Object.values(n))s instanceof jt&&s.dispose();n.dispose()}e instanceof Ci&&e.dispose()})}class xw{scene=new Cx;cam=new Dn(62,1,.1,90);gl;showLanding=!0;high=!0;ready;venue;court=lt;built=new Map;key;fills;hemi=new $v;overlays;hero=!1;drift=0;grounded=[];athletes=[];bodies=[];officials=[];stage=new gn;beat=0;post;ball;blob;landing=zo(.34,.05,16777215,.9);target=zo(ua,.12,16738842,1);fill;aim=new gn;aimMat=new en({color:16777215,transparent:!0,opacity:.95,depthTest:!1});showFlight=!1;flight=new Ci(new Xn(1,8,6),us(16777215,.85),220);meet=new Ae(new Rl(Ge.radius*1.12,Ge.radius*1.42,40),us(8381338,.95));tint={path:new Ee,now:new Ee};pathApex=null;path=new Ci(new Xn(1,12,8),us(16766586,.9),60);runway=new gn;takeoff=zo(.36,.07,8381338,.95);closing=zo(1,.05,16777215,.8);steps=[];arrow=new gn;streak=new ps;look=new N(0,2,-2);shake=0;slowFrames=0;constructor(){const e=this.gl=new ib({antialias:!1,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=fa,e.toneMapping=au,document.body.prepend(e.domElement);const t=this.scene;t.add(this.stage);const n=this.key=new $o;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=5,n.shadow.normalBias=.025,n.shadow.bias=-2e-4,Object.assign(n.shadow.camera,{left:-9,right:9,top:14,bottom:-14,near:1,far:18}),t.add(n),this.fills=[new $o,new $o],t.add(...this.fills,this.hemi),this.ball=new Ae(new Xn(Ge.radius,48,32),ul()),this.ball.castShadow=!0,t.add(this.ball),this.blob=new Ae(new xa(1,40).rotateX(-Math.PI/2),us(0,.45)),this.blob.position.y=.012,this.blob.renderOrder=3,t.add(this.blob),this.fill=new Ae(new xa(ua-.08,64).rotateX(-Math.PI/2),us(16738842,.22)),this.fill.position.y=.013,this.fill.renderOrder=3,t.add(this.landing,this.target,this.fill,this.streak.mesh);const s=(c,h,u,f)=>{const d=new Ae(new Ut(c,h).rotateX(-Math.PI/2),this.aimMat);d.position.set(u,0,f),d.renderOrder=5,this.aim.add(d)};for(const c of[-1,1])s(.26,.065,c*.27,0),s(.065,.26,0,c*.27);const r=new Ae(new xa(.055,20).rotateX(-Math.PI/2),this.aimMat);r.renderOrder=5,this.aim.add(r),this.aim.position.y=.03,t.add(this.aim);const a=new gr([[-.05,.5],[.05,.5],[.05,1.5],[.17,1.5],[0,1.85],[-.17,1.5],[-.05,1.5]].map(([c,h])=>new le(c,h))),o=new Ae(new Rr(a).rotateX(-Math.PI/2),us(16777215,.75));o.renderOrder=3,this.arrow.add(o),t.add(this.arrow);const l=new Rr(new gr([[-.2,-.12],[0,.08],[.2,-.12],[.2,0],[0,.2],[-.2,0]].map(([c,h])=>new le(c,h)))).rotateX(-Math.PI/2);for(let c=0;c<4;c++){const h=new Ae(l,us(8381338,.35+c*.15));h.renderOrder=3,this.steps.push(h),this.runway.add(h)}this.runway.add(this.takeoff,this.closing),t.add(this.runway),this.path.frustumCulled=!1,this.path.renderOrder=4,t.add(this.path);for(const c of[this.flight,this.meet])c.material.depthTest=!1;this.flight.frustumCulled=!1,this.flight.renderOrder=4,this.meet.renderOrder=5,t.add(this.flight,this.meet),this.cam.position.set(0,3,10),this.overlays=[this.landing,this.target,this.fill,this.aim,this.arrow,this.path,this.flight,this.meet,this.runway],this.post=new xb(e,t,this.cam,()=>[...this.venue.crowd,...this.venue.far,this.venue.net.sheet,this.stage,this.blob,this.streak.mesh,...this.overlays]),this.ready=Promise.all(t0.map(c=>dl.load(c))).then(c=>(this.athletes=c,c.forEach(h=>t.add(h.root)),Promise.all(dw.map(h=>dl.load(h))))).then(c=>{this.officials=c,c.forEach(h=>{this.stage.add(h.root),h.send(e)}),this.dress()}),addEventListener("resize",()=>this.resize())}inset=0;mode="close";head=new N;cut=!0;setMode(e){this.mode=e,this.cut=!0,this.cam.fov=Ul[e].fov,this.cam.near=e==="first"?.05:.1,this.resize()}sharp=1.35;resize(){const e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,this.high?this.sharp:1);this.gl.setPixelRatio(n),this.gl.setSize(e,t),this.post.setSize(Math.floor(e*n),Math.floor(t*n)),this.venue.floor?.resize(e*n,t*n),this.cam.aspect=e/t,this.cam.setViewOffset(e,t,-this.inset/2,0,e,t),this.cam.updateProjectionMatrix()}setQuality(e){this.high=e,e&&(this.sharp=1.35),this.slowFrames=0,this.post.setFull(e),this.resize()}setCourt(e,t=this.court){const n=this.scene;if(this.venue&&n.remove(this.venue.group),t!==this.court){for(const o of this.built.values())gw(o.venue),o.env.dispose();this.built.clear(),this.court=t}let s=this.built.get(e);const r=s?.venue??vr[e].make(t),a=r.mood;this.venue=r,n.add(r.group),n.background=new Ee(a.sky),n.fog=new vu(...a.fog),this.gl.toneMappingExposure=a.exposure,this.key.color.set(a.key.color),this.key.intensity=a.key.power,this.key.position.set(...a.key.at),a.fills.forEach(([o,l,c,h,u],f)=>{this.fills[f].position.set(o,l,c),this.fills[f].intensity=h,this.fills[f].color.set(u)}),this.hemi.color.set(a.hemi[0]),this.hemi.groundColor.set(a.hemi[1]),this.hemi.intensity=a.hemi[2];for(const o of[this.landing,this.closing,this.arrow.children[0]])o.material.color.set(a.marks.main);this.aimMat.color.set(a.marks.main),this.tint.path.set(a.marks.main),this.tint.now.set(a.sand?a.marks.guide:1032778),this.meet.material.color.copy(this.tint.now);for(const o of[this.takeoff,...this.steps])o.material.color.set(a.marks.guide);if(this.steps.forEach((o,l)=>o.material.opacity=a.sand?.7+l*.1:.35+l*.15),this.blob.material.opacity=a.sand?.6:.45,!s){const o=[this.ball,this.blob,this.stage,this.streak.mesh,...this.overlays,...this.athletes.map(h=>h.root)],l=o.map(h=>h.visible);o.forEach(h=>h.visible=!1),n.environment=null;const c=new Ba(this.gl);s={venue:r,env:c.fromScene(n,.03,.1,600,{position:new N(0,2.2,2)}).texture},c.dispose(),o.forEach((h,u)=>h.visible=l[u]),this.built.set(e,s)}n.environment=s.env,n.environmentIntensity=a.env,this.cam.far=a.sand?700:90,this.dress(),this.resize()}dress(){const e=this.venue.mood;this.athletes.forEach(t=>t.dress(e.sand)),this.officials.forEach((t,n)=>t.root.visible=n<e.officials),this.ball.material.emissiveIntensity=e.glow}setBall(e){this.ball.material=ul(e),this.dress()}bump(e){this.shake=Math.max(this.shake,e)}onEvent(e){e.type==="touch"&&(this.bodies[e.player]?.touch(e.kind),this.streak.clear(),this.streak.hot=e.kind==="spike"?e.used:0),e.type==="surface"&&e.surface==="net"&&this.venue.net.hit(e.pos.x,e.pos.y,e.speed),e.type==="surface"&&e.surface==="floor"&&this.venue.puff?.(e.pos.x,e.pos.z,Math.min(1,e.speed/14))}cheer(e){this.venue.cheer(e)}draw(e,t,n,s,r,a,o){const l=t.ball,c=t.players[0],h={x:l.pos.x+l.vel.x*r,y:Math.max(Ge.radius,l.pos.y+l.vel.y*r),z:l.pos.z+l.vel.z*r},u=t.live||t.held!==null;this.ball.visible=this.blob.visible=u,this.ball.position.set(h.x,h.y,h.z);const f=Wi(l.spin),d=f>.1?new N(l.spin.x/f,l.spin.y/f,l.spin.z/f):new N(1,0,0);this.ball.rotateOnWorldAxis(d,(f>.1?f:1.2)*s),this.blob.position.x=h.x,this.blob.position.z=h.z,this.blob.scale.setScalar(.11+h.y*.02);const p=t.live&&this.showLanding?e.standSpot(o.yaw):null,x=this.showLanding&&c.grounded?e.spikeGuide():null;if(this.runway.visible=!!x,x){const M=-Math.atan2(x.takeoff.x-x.start.x,-(x.takeoff.z-x.start.z));this.steps.forEach((y,E)=>{const T=E/4;y.position.set(x.start.x+(x.takeoff.x-x.start.x)*T,.016,x.start.z+(x.takeoff.z-x.start.z)*T),y.rotation.y=M});for(const y of[this.takeoff,this.closing])y.position.x=x.takeoff.x,y.position.z=x.takeoff.z;this.closing.visible=x.jumpIn>0&&x.jumpIn<2,this.closing.visible&&this.closing.scale.set(.36+x.jumpIn*1.6,1,.36+x.jumpIn*1.6)}this.landing.visible=!!p&&!x,p&&(this.landing.position.x=p.x,this.landing.position.z=p.z);for(const M of[this.target,this.fill])M.visible=!!e.target,e.target&&(M.position.x=e.target.x,M.position.z=e.target.z);this.aim.visible=!!n,n&&(this.aim.position.x=n.x,this.aim.position.z=n.z),this.arrow.visible=this.mode==="wide",this.arrow.position.set(c.pos.x,.02,c.pos.z),this.arrow.rotation.y=-(c.pose==="hands"?jh(c.pos,c.team,c.dir,c.power):o.yaw);const m=[0,hw];this.bodies=t.players.map(M=>this.athletes[m[M.team]++]);for(const M of this.athletes)M.root.visible=this.bodies.includes(M);this.bodies.forEach((M,y)=>{const E=t.players[y];M&&(M.update(E,u?h:{x:0,y:1.6,z:-3},t.live,s),M.send(this.gl))});const g=this.beat++%Math.max(1,this.officials.length),v=this.officials[g];v&&(v.update(mw(pw(this.court)[g]),u?h:{x:0,y:1.5,z:0},!1,this.beat<=8?1:s*this.officials.length),v.send(this.gl)),t.players.forEach((M,y)=>{M.grounded&&this.grounded[y]===!1&&this.venue.puff?.(M.pos.x,M.pos.z,.3),M.pose==="dive"&&M.poseTime<.5&&M.grounded&&this.beat%5===0&&this.venue.puff?.(M.pos.x+M.face.x*.5,M.pos.z+M.face.z*.5,.25),this.grounded[y]=M.grounded}),this.venue.update(s),this.venue.scoreboard(a,e.board.big,e.board.small),this.mode==="wide"?this.wideCamera(t,h,o,s):this.lookCamera(c,o,s),this.debug&&(this.cam.position.set(...this.debug.from),this.cam.lookAt(...this.debug.to)),this.drawPath(t,c),this.drawFlight(t,c,e.next,h),this.hero?this.showcase(s):this.ball.castShadow=!this.venue.mood.sand,this.streak.update(this.ball.position,Wi(l.vel),this.cam.position,t.live,s),this.venue.floor?.render(this.gl,this.scene,this.cam,[...this.overlays,this.blob,this.streak.mesh,this.stage,...this.venue.crowd,...this.hero?[this.ball]:[]],this.high),this.mode==="first"&&!this.hero&&(this.bodies[0]?.showHead(!1),this.bodies[0]?.send(this.gl)),this.post.render(),this.bodies[0]?.showHead(!0)}offscreen(){if(!this.ball.visible)return null;const e=this.ball.position.clone().applyMatrix4(this.cam.matrixWorldInverse),t=e.z>-.1,n=this.ball.position.clone().project(this.cam),s=this.inset,r=innerWidth,a=innerHeight,o=(n.x+1)/2*r,l=(1-n.y)/2*a;if(!t&&o>s+8&&o<r-8&&l>8&&l<a-8)return null;const c=(s+r)/2,h=a/2;let u=e.x,f=-e.y;t&&Math.abs(u)<.3&&Math.abs(f)<.3&&(f=1);const d=Math.min(((r-s)/2-46)/Math.abs(u||1e-6),(a/2-46)/Math.abs(f||1e-6));return{x:c+u*d,y:h+f*d,angle:Math.atan2(f,u)}}showcase(e){this.drift+=e;const t=.5+Math.sin(this.drift*.11)*.55,n=this.cam;n.fov!==48&&(n.fov=48,n.updateProjectionMatrix()),n.position.set(Math.sin(t)*13.5,3.1+Math.sin(this.drift*.17)*.4,Math.cos(t)*13.5),n.up.set(0,1,0),n.lookAt(0,1.75,-1),n.updateMatrixWorld(),this.ball.visible=!0,this.ball.castShadow=!1,this.ball.position.copy(n.localToWorld(new N(.36,-.17,-1.05))),this.ball.rotateOnWorldAxis(new N(.25,1,0).normalize(),e*.7);for(const s of[this.blob,this.streak.mesh,...this.overlays])s.visible=!1}setHero(e){this.hero=e,this.setMode(this.mode),e&&this.streak.clear()}drawFlight(e,t,n,s){const r=this.showFlight&&!this.hero&&t.pose!=="serve"?_g(e,t,n):null,a=r?.points.at(-1)?.at,o=!!r&&!!a&&(n!==null||a.z>0);if(this.flight.visible=o,this.meet.visible=o&&!!r.meet,!o)return;const l=new ze,c=this.cam.position;let h=0;for(const u of r.points){const f=u.at,d=Math.hypot(f.x-s.x,f.y-s.y,f.z-s.z),p=Math.hypot(f.x-c.x,f.y-c.y,f.z-c.z);if(d<Ge.radius*1.5||p<.25||h>=220)continue;const x=(u.now?.05:n&&!u.after?.026:.015)*_e(p/4,.1,1.8);this.flight.setMatrixAt(h,l.makeScale(x,x,x).setPosition(f.x,f.y,f.z)),this.flight.setColorAt(h++,u.now?this.tint.now:this.tint.path)}this.flight.count=h,this.flight.instanceMatrix.needsUpdate=!0,this.flight.instanceColor&&(this.flight.instanceColor.needsUpdate=!0),r.meet&&(this.meet.position.set(r.meet.x,r.meet.y,r.meet.z),this.meet.quaternion.copy(this.cam.quaternion),this.meet.scale.setScalar(_e(this.meet.position.distanceTo(c)/2.2,.12,1.2)))}drawPath(e,t){if(this.path.visible=this.pathApex!==null&&e.live&&t.pose==="hands"&&t.cooldown<=0,!this.path.visible)return;const n=N0(e,t,this.pathApex),s=new ze,r=new N,a=Math.min(60,n.length);for(let o=0;o<a;o++){const l=n[o],c=r.set(l.x,l.y,l.z).distanceTo(this.cam.position),h=.034*_e(c/5,.6,2)*_e((c-.5)/.8,0,1)*(o===a-1?2.2:1);this.path.setMatrixAt(o,s.makeScale(h,h,h).setPosition(l.x,l.y,l.z))}this.path.count=a,this.path.instanceMatrix.needsUpdate=!0}lookCamera(e,t,n){const s=this.cam,r=t.dir;this.shake*=Math.exp(-n*14);const a=this.shake*.35*Math.sin(performance.now()*.09);if(this.mode==="first"){const o=e.pose==="dive"?-.14:fw,l=this.bodies[0]?.headAt(new N)??new N(e.pos.x,e.pos.y+1.7,e.pos.z);l.sub(new N(e.pos.x,e.pos.y,e.pos.z)),this.head.lerp(l,this.cut?1:1-Math.exp(-n*12)),s.position.set(e.pos.x+this.head.x-Math.sin(t.yaw)*o,e.pos.y+this.head.y+(e.pose==="dive"?.24:.1),e.pos.z+this.head.z+Math.cos(t.yaw)*o)}else{const o=t.camera(e.pos,this.mode);s.position.set(o.x,o.y,o.z)}this.cut=!1,this.mode==="close"&&(r.y-=t.tilt),s.up.set(0,1,0),s.lookAt(s.position.x+r.x+a*.2,s.position.y+r.y+a*.15,s.position.z+r.z)}wideCamera(e,t,n,s){const r=e.players[0],a=e.ball,o=this.cut?1:1-Math.exp(-s*9),l=this.cam.position,c=e.live&&Wi(a.vel)>1?_e(t.z+3.2-(r.pos.z+5),0,5):0,h=new N(r.pos.x*.92,2.9+n.up+r.pos.y*.45+c*.12,r.pos.z+5*n.away+c);l.lerp(h,c>0?1-Math.exp(-s*6):o);const u=Mi.degToRad(this.cam.fov/2),f=10,d=-.1-n.tilt;let p=d,x=_e(n.yaw*.2,-.15,.15);if(e.live&&t.z<l.z-.6){const g=l.z-t.z,v=Math.atan2(t.y-l.y,Math.hypot(g,t.x-l.x)),M=Math.atan2(t.x-l.x,g);p=_e(Math.max(p,v-u*.78),d,.42);const y=Math.atan(Math.tan(u)*this.cam.aspect)*.8;x=_e(x,M-y,M+y)}this.look.lerp(new N(Math.tan(x)*f,Math.tan(p)*f,-f),1-Math.exp(-s*7)),this.shake*=Math.exp(-s*14);const m=this.shake*Math.sin(performance.now()*.09);this.cam.lookAt(l.x+this.look.x+m,l.y+this.look.y+m*.7,l.z+this.look.z),this.cut=!1}debug=null;pace=1/60;trial=null;capped=!1;get framePace(){return this.pace}watch(e){if(this.pace+=(e-this.pace)*.03,this.trial){if(this.high)return this.trial=null,!1;if(++this.trial.frames<120)return!1;const t=this.pace<this.trial.before*.85;return this.trial=null,t?!1:(this.capped=!0,this.setQuality(!0),!0)}return!this.high||this.capped||(this.slowFrames=e>.019?this.slowFrames+1:Math.max(0,this.slowFrames-2),this.slowFrames<150)?!1:(this.slowFrames=0,this.sharp>1.1&&devicePixelRatio>1?(this.sharp=1.1,this.resize(),!1):(this.trial={before:this.pace,frames:0},this.setQuality(!1),!0))}}class vw{last=null;swing=null;air=null;tried=null;now=null;near=null;ghost=null;over=!1;ballAge=0;reset(){this.last=this.swing=this.air=null,this.clear(),this.over=!1,this.ghost=null}clear(){this.tried=this.now=this.near=null}before(e,t,n,s){!t.easy||!e.live||t.pose==="serve"||e.held===t.id?this.ghost=null:(!this.ghost||t.grounded&&(t.cooldown>0||!this.tried&&t.pose!=="platform"&&t.pose!=="hands"))&&(this.ghost=structuredClone(t)),this.look(e,t,n),this.ghost&&U0(e,this.ghost,s,Qn)}look(e,t,n){const s=this.ghost?{x:t.pos.x-this.ghost.pos.x,z:t.pos.z-this.ghost.pos.z}:void 0,r=e.ball,a=r.vel;if(r.t<this.ballAge-.5&&(this.over=!1),this.ballAge=r.t,t.pose==="swing"&&!t.swung&&t.poseTime<=qe.contactAt+Qn){const g=kc(t);this.swing={x:r.pos.x-g.x,z:r.pos.z-g.z,clean:br(e,t)/jn(t),reach:qe.radius/jn(t),yaw:t.aim,help:s}}if(t.grounded)this.air=null;else if(t.charge>0&&e.live){const g=kc(t),v=Math.hypot(r.pos.x-g.x,r.pos.y-g.y,r.pos.z-g.z);(!this.air||v<this.air.d)&&(this.air={x:r.pos.x-g.x,z:r.pos.z-g.z,d:v,clean:br(e,t)/jn(t),reach:qe.radius/jn(t),yaw:n,help:s})}if(!e.live||this.over)return this.clear();if(t.cooldown>0)return;const o=t.pose==="platform"||t.pose==="hands"||t.pose==="dive";if(o&&(this.tried=t.pose==="platform"?"pass":t.pose==="hands"?"set":"dive"),!this.tried||!t.grounded)return;const l=this.tried==="pass"?Ft:this.tried==="set"?$e:Bn,c=r.pos.x+a.x*Qn-t.pos.x,h=r.pos.y+a.y*Qn-l.height,u=r.pos.z+a.z*Qn-t.pos.z,f=Math.hypot(c,u),d=this.tried==="pass"&&f>.3,p=d?c/f:t.face.x,x=d?u/f:t.face.z;this.now={x:c-p*l.forward,z:u-x*l.forward,clean:(Jh(e,t)+.02)/jn(t),reach:l.radius/jn(t),yaw:n,help:s};const m=Math.hypot(this.now.x,h,this.now.z);(!this.near||m<this.near.d)&&(this.near={...this.now,d:m,up:o})}after(e){let t=null;for(const n of e)if(!(n.type==="touch"&&n.fix)){if(n.type==="touch"){const s=n.kind==="spike"||n.kind==="tip",r=s?this.swing:this.now;n.player===0&&r&&(s||n.kind==="pass"||n.kind==="set")&&(this.last={...r,kind:n.note==="Diving save"?"dive":n.kind,quality:n.quality,note:n.note}),n.player===0&&(this.swing=null),this.clear(),this.over=!1}else if(n.type==="whiff"&&n.player===0&&this.swing)this.last={...this.swing,kind:"spike",quality:0,note:n.note,miss:n.note},this.swing=null;else if(n.type==="unreleased"&&n.player===0&&this.air)this.last={...this.air,kind:"spike",quality:0,note:"",miss:"Never released"};else if(n.type==="surface"&&n.surface==="floor"){if(this.tried&&this.near&&n.pos.z>0&&!this.over){const s=this.near,r=Math.hypot(s.x,s.z)<s.reach,a=r&&!s.up?"Arms down too soon":"Missed";this.last=t={...s,kind:this.tried,quality:0,note:"",miss:a}}this.clear(),this.over=!0}}return t}}let Xe=null,Ha,$i,n0=1;function _w(i){n0=i,Xe&&$i.gain.setTargetAtTime(i,Xe.currentTime,.02)}function i0(){if(Xe){Xe.resume();return}Xe=new AudioContext,$i=Xe.createGain(),$i.gain.value=n0,$i.connect(Xe.destination),Ha=Xe.createBuffer(1,Xe.sampleRate*1.5,Xe.sampleRate);const i=Ha.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}function Ko(i,e,t,n=.12,s=0){if(!Xe)return;const r=Xe.createStereoPanner();r.pan.value=s,r.connect($i);const a=Xe.currentTime,o=Xe.createOscillator(),l=Xe.createGain();if(o.frequency.setValueAtTime(e*1.8,a),o.frequency.exponentialRampToValueAtTime(e,a+.05),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l).connect(r),o.start(a),o.stop(a+n),t<=0)return;const c=Xe.createBufferSource(),h=Xe.createBiquadFilter(),u=Xe.createGain();c.buffer=Ha,h.type="bandpass",h.frequency.value=1500,h.Q.value=.7,u.gain.setValueAtTime(t,a),u.gain.exponentialRampToValueAtTime(.001,a+.07),c.connect(h).connect(u).connect(r),c.start(a),c.stop(a+.08)}function yw(i){Xe&&(i>1.2?[660,990]:[660]).forEach((e,t)=>{const n=Xe.currentTime+.04+t*.09,s=Xe.createOscillator(),r=Xe.createGain();s.type="sine",s.frequency.value=e,r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.06*Math.min(1,i),n+.015),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),s.connect(r).connect($i),s.start(n),s.stop(n+.36)})}function s0(i){if(!Xe)return;const e=Xe.currentTime,t=Xe.createBufferSource(),n=Xe.createBiquadFilter(),s=Xe.createGain();t.buffer=Ha,t.loop=!0,n.type="bandpass",n.frequency.setValueAtTime(700,e),n.frequency.linearRampToValueAtTime(1100,e+.4),n.Q.value=.6,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13*i,e+.25),s.gain.exponentialRampToValueAtTime(.001,e+1.2+i),t.connect(n).connect(s).connect($i),t.start(e),t.stop(e+1.3+i)}let hr=null;function Mw(i){if(!Xe)return;if(!i){hr&&(hr.g.gain.setTargetAtTime(0,Xe.currentTime,.2),hr.s.stop(Xe.currentTime+1),hr=null);return}if(hr)return;const e=Xe.createBufferSource(),t=Xe.createBiquadFilter(),n=Xe.createGain(),s=Xe.createGain(),r=Xe.createOscillator(),a=Xe.createGain();e.buffer=Ha,e.loop=!0,t.type="lowpass",t.frequency.value=520,s.gain.value=.6,r.frequency.value=.12,a.gain.value=.4,r.connect(a).connect(s.gain),n.gain.setValueAtTime(0,Xe.currentTime),n.gain.setTargetAtTime(.05,Xe.currentTime,.8),e.connect(t).connect(s).connect(n).connect($i),e.start(),r.start(),hr={s:e,g:n}}function Sw(){if(!Xe)return;const i=Xe.currentTime,e=Xe.createGain(),t=Xe.createOscillator(),n=Xe.createGain();e.connect($i),e.gain.setValueAtTime(1e-4,i),e.gain.exponentialRampToValueAtTime(.05,i+.02),e.gain.setValueAtTime(.05,i+.22),e.gain.exponentialRampToValueAtTime(1e-4,i+.32),t.frequency.value=38,n.gain.value=90,t.connect(n),t.start(i),t.stop(i+.33);for(const s of[2350,2790]){const r=Xe.createOscillator();r.type="triangle",r.frequency.value=s,n.connect(r.frequency),r.connect(e),r.start(i),r.stop(i+.33)}}const F=i=>document.getElementById(i),Qi=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},Nu=i=>{try{return localStorage.getItem(i)}catch{return null}},bw=i=>Nu(i)??"",zr=(i,e,t)=>{const n=Nu(i);return n!==null&&Object.hasOwn(e,n)?n:t},r0=i=>{try{const e=JSON.parse(Nu(i)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}},ur=i=>[...document.querySelectorAll(`#${i} button`)],di=(i,e,t)=>ur(i).forEach(n=>n.setAttribute("aria-pressed",String(n.dataset[e]===t))),yr=(i,e="")=>Object.assign(document.createElement(i),{textContent:e});function Ys(i,e,t,n,...s){const r=yr("button");r.append(...s),r.dataset[e]=t,r.onclick=n,F(i).append(r)}const pl={easy:"Easy",normal:"Normal",hard:"Hard"};class ww{constructor(e){this.host=e;for(const t of Object.keys(pl))Ys("cpus","c",t,()=>{const n=this.host();n&&(n.setLevel(t),Qi("cpu",t))},pl[t]);ur("ease2").forEach(t=>t.onclick=()=>this.host()?.setEasy(t.dataset.e==="1")),ur("locks").forEach(t=>t.onclick=()=>this.host()?.setFree(t.dataset.f==="1")),F("shuffle").onclick=()=>{this.held=null,this.host()?.shuffle()}}host;held=null;shown=null;reset(){this.held=null}draw(e,t){this.shown={room:e,title:t};const{seats:n,you:s,host:r,free:a,level:o,easy:l}=e.lobby,c=this.host(),h=!!c||a;this.held!==null&&!n[this.held]&&(this.held=null),F("lobbytitle").textContent=t,F("bigcode").textContent=e.code;const u=f=>yr("h3",`Team ${f+1}${s>>1===f?" (yours)":""}`);F("seats").replaceChildren(u(0),u(1),...[0,2,1,3].map(f=>this.seat(e,f,c,h))),F("seathint").textContent=this.held!==null?`Moving ${n[this.held]}. Click where they should go.`:c?"Click a player, then where they should go. Or click an open spot to move there yourself.":h?"Click any spot to move there.":"Only the host can change teams.",F("shuffle").hidden=F("lockrow").hidden=!c,di("locks","f",a?"1":"0"),di("cpus","c",o),di("ease2","e",l?"1":"0");for(const f of[...ur("cpus"),...ur("ease2")])f.disabled=!c;F("begin").hidden=!c,F("lobbywait").textContent=c?"The CPU plays any empty spots. Friends can also join after you start.":`Waiting for ${n[r]??"the host"} to start.`}seat(e,t,n,s){const{seats:r,you:a,pings:o}=e.lobby,l=r[t],c=yr("button"),{held:h}=this;return c.append(t===a?`${l} (you)`:l??"CPU",yr("span",h!==null?t===h?"Click again to cancel":l?`Swap with ${l}`:"Put them here":this.status(e,t,!!n,s,o[t]))),c.classList.toggle("held",t===h),c.disabled=!s||!n&&t===a,c.setAttribute("aria-pressed",String(t===a)),c.onclick=()=>{if(!n)return e.move(t);if(h===null&&l)this.held=t;else{const u=h??a;if(this.held=null,u!==t)return n.arrange(u,t)}this.shown&&this.draw(this.shown.room,this.shown.title)},c}status(e,t,n,s,r){const{seats:a,you:o,host:l}=e.lobby;return a[t]?[t===l&&"Host",t!==o&&!n&&s?"Click to swap places":t!==l&&"Joined",r!==null&&`${r} ms ping`].filter(Boolean).join(". "):s?"Click to move here":"Open spot"}}const Uc=i=>`${Math.round(i)}%`;class Tw{options;now={};constructor(e){this.options={height:{min:-.4,max:1.6,usual:0,show:n=>Math.abs(n)<.05?"Normal":`${Math.abs(n).toFixed(1)} m ${n>0?"higher":"lower"}`,set:n=>{e.up=n}},distance:{min:70,max:200,usual:100,show:Uc,set:n=>{e.away=n/100}},mouse:{min:25,max:350,usual:100,show:Uc,set:n=>{e.sensitivity=e0*n/100}},sound:{min:0,max:100,usual:100,show:n=>n<1?"Off":Uc(n),set:n=>_w((n/100)**2)}};const t=r0("options");for(const n of this.names){const s=t[n];this.set(n,typeof s=="number"&&isFinite(s)?s:this.options[n].usual,!1),F(`o-${n}`).oninput=r=>{i0(),this.set(n,+r.target.value)}}F("o-sound").onchange=()=>Ko(.5,105,.3),F("defaults").onclick=()=>this.names.forEach(n=>this.set(n,this.options[n].usual))}get names(){return Object.keys(this.options)}set(e,t,n=!0){const s=this.options[e],r=F(`o-${e}`),a=_e(t,s.min,s.max);this.now[e]=a,s.set(a),r.value=String(a),F(`v-${e}`).textContent=s.show(a),r.setAttribute("aria-valuetext",s.show(a)),n&&Qi("options",JSON.stringify(this.now))}mouseSpeed(e){this.set("mouse",this.now.mouse*e)}opened(e){for(const t of["height","distance"])F(`o-${t}`).disabled=e;F("firstnote").hidden=!e,F(e?"o-mouse":"o-height").focus()}}const Se=new xw,a0=Object.keys(Zo);let Ne,Rt=null,Ye=null,Pt=Xt(),ml=!1,Ai=!1,Hn=!1,Gn=!0;const ki=new Set,qs=new Set,bt=()=>!!Ye?.game&&Ne===Ye.game,Ol=new Set;function Ts(){F("title").textContent=Ne.title,F("goal").textContent=Ne.goal,F("laid").textContent=Rt?"All aids on, off":"Spot and jump aids",F("score").hidden=!!Rt,F("match").hidden=!Rt,Rt?(F("us").textContent=String(Rt.score[0]),F("them").textContent=String(Rt.score[1]),F("usdot").hidden=Rt.server>=Rt.size,F("themdot").hidden=Rt.server<Rt.size):F("score").innerHTML=`<b>${Ne.board.big}</b><br>${Ne.board.small.replace(/ {2,}/,", ")}`,Ew(),F("foot").textContent=[`Set height ${cp(Pt.apex).toFixed(1)} m`,ml&&!bt()&&"Half speed",bt()&&Ye.ping!==null&&`Ping ${Ye.ping} ms${Ye instanceof Za&&Ye.unsteady?", unsteady connection":""}`,!Se.high&&"Fast graphics (G for full)",Rt&&(d0()?"All aids on (L to turn off)":"L for all aids"),(bt()?Ye.lobby.easy:eo)&&"Easy contact",Ai&&"Demo playing (B to take over)",bt()?"Esc for menu":"Esc to pause"].filter(Boolean).join("   ")}function Ew(){const i=Rt?.formation;if(F("spots").toggleAttribute("hidden",!i),!i)return;const e=t=>`translate(${60+t.x*12} ${t.z*12+6})`;F("spotmarks").innerHTML=i.map(t=>`<g transform="${e(t)}" class="${t.id===0?"you":""}"><circle r="15"/><text>${t.id===0?"You":uw(t.id)}</text></g>`).join("")}function Br(){F("spots").style.left=F("keys").hidden?"20px":"288px",F("spots").style.top=F("keys").hidden?"76px":"14px",Se.inset=Gn||Fl?innerWidth<900?0:520:F("keys").hidden||innerWidth<900?0:280,F("call").style.paddingLeft=F("match").style.paddingLeft=F("say").style.paddingLeft=`${Se.inset}px`,F("foot").style.left=Se.inset?"288px":"20px",F("radar").style.left=`calc(50% + ${Se.inset/2-370}px)`,F("cue").style.left=`calc(50% + ${Se.inset/2}px)`,F("height").style.right=`calc(50% - ${Se.inset/2+160}px)`,F("boost").style.left=F("last").style.left=`calc(50% + ${Se.inset/2+300}px)`,F("power").style.right=`calc(50% - ${Se.inset/2+290}px)`,F("meter").style.left=`calc(50% + ${Se.inset/2+310}px)`,Se.venue&&Se.resize()}addEventListener("resize",Br);Br();const gl=new vw,Jn=new xg;let Es=!0,Ki=!0,o0=0;const Oc={early:.42,late:.16},ta=i=>_e((i+Oc.early)/(Oc.early+Oc.late),0,1)*100,Aw=i=>i.clean?"good":i.percent>=50?"ok":"bad",kh=i=>{if(i.held)return"Held too long";const e=Math.round(Math.abs(i.error)*1e3);return e<8?"Perfect":`${e} ms ${i.error<0?"early":"late"}`};function Rw(){const i=Jn.result,e=Jn.toIdeal!==null&&Ne.involved;if(F("meter").classList.toggle("off",!Es||!(e||i||Jn.jumpedEarly)),F("meter").classList.toggle("past",!e),!e&&!i){Jn.jumpedEarly&&(F("read").className="bad",F("pct").textContent="",F("ms").textContent="Jumped too early");return}const t=ta(e?-Jn.toIdeal:i.error);F("fill").style.height=F("needle").style.bottom=`${t}%`,F("ideal").style.bottom=`${ta(0)}%`,F("zone").style.bottom=`${ta(-Jn.clean)}%`,F("zone").style.height=`${ta(Jn.clean)-ta(-Jn.clean)}%`,F("read").className=i&&!e?Aw(i):"",F("pct").textContent=i&&!e?`${i.percent}%`:"",F("ms").textContent=i&&!e?kh(i):""}const Jt=new cw,Jo=Object.keys(Ul);function Du(i){Se.setMode(i),Qi("view",i),di("views","v",i)}const Hh=new Tw(Jt);let Fl=!1;function zl(i){Fl=i,F("settings").hidden=!i,document.body.classList.toggle("setting",i),Se.setHero(Gn&&!i),F("pause").hidden=i||Hn||Gn,F("home").hidden=i||!Gn||!!Ye,F("lobby").hidden=i||!Gn||!Ye,Br(),i&&Hh.opened(Se.mode==="first")}function Cw(){const{team:i,level:e,from:t}=Ne.w.boost,n=i===0&&e>.15&&Ne.w.live;F("boost").classList.toggle("off",!n),n&&(F("b1").style.width=`${Math.min(1,e)*100}%`,F("b2").style.width=`${Math.max(0,e-1)*100}%`,F("btext").textContent=`${t==="pass"?"Set":"Spike"} boost${e>1.2?" x2":""}`)}let Kd=0;function zs(i,e,t){F("word").textContent=i,F("word").className=t,F("detail").textContent=e,F("call").classList.add("on"),clearTimeout(Kd),Kd=window.setTimeout(()=>F("call").classList.remove("on"),1100)}let kt=null;function ys(){F("last").hidden=!kt,kt&&(F("lkind").textContent=`Last ${kt.kind}`,F("lout").textContent=kt.outcome,F("lout").className=kt.tone,F("llines").replaceChildren(...kt.lines.map(i=>yr("div",i))))}let vi="",yi=null;const Uu=i=>i==="easy"||i==="normal"||i==="hard";let Pi="easy";const l0=Object.fromEntries(xp.map(i=>[i,`${i}v${i}`]));let Bl=+zr("size",l0,"2"),eo=zr("contact",{easy:1,normal:1},"normal")==="easy";const Ou=(i,e)=>{F("headline").textContent=i,F("resume").textContent=e},Ga={drill:{spot:!0,path:!0},match:{spot:!1,path:!1}};{const i=r0("aids");for(const e of["drill","match"])for(const t of["spot","path"]){const n=i[e]?.[t];typeof n=="boolean"&&(Ga[e][t]=n)}typeof i.meter=="boolean"&&(Es=i.meter)}function Pw(){Ga[Rt?"match":"drill"]={spot:Se.showLanding,path:Ki},Qi("aids",JSON.stringify({...Ga,meter:Es}))}function Ji(i){if(Pi=i,Uu(i)){const e=new yp(i,Math.random,Bl);Gh(e,e)}else{const e=new W0(i);e.onResult=t=>{yi=t},Gh(e,null)}}function Gh(i,e){Ne&&(Ga[Rt?"match":"drill"]={spot:Se.showLanding,path:Ki}),Ne=i,Rt=e,bt()||(i.w.players[0].easy=eo),e&&(e.onPoint=Dw),document.body.classList.toggle("online",bt()),F("esclabel").textContent=bt()?"Menu":"Pause",_0();const t=Ga[Rt?"match":"drill"];Se.showLanding=t.spot,Ki=t.path,Se.venue&&Se.court!==i.w.court&&Se.setCourt(kl.now,i.w.court),vi="",yi=null,Ai=!1,Ne.w.sand=Se.venue.mood.sand,Ou(bt()?"Menu":"Paused",bt()?"Back to the match":"Resume"),F("pausenote").textContent=bt()?"The match carries on. The CPU plays for you until you come back.":"",F("restart").hidden=bt()&&!Ye.hosting,F("report").hidden=!(bt()&&Ye instanceof Za),F("restart").textContent=bt()?"End match, change teams":"Start over",F("gohome").textContent=bt()?"Leave game":"Home",Jn.reset(),ca=null,F("call").classList.remove("on"),gl.reset(),kt=null,ys(),Jt.reset(),di("drills","d",Pi),di("levels","d",Pi),Ts()}for(const i of["easy","normal","hard"])Ys("levels","d",i,()=>Ji(i),pl[i]);for(const i of xp)Ys("sizes","n",String(i),()=>{Bl=i,Qi("size",String(i)),di("sizes","n",String(i)),Ji(Uu(Pi)?Pi:"easy")},l0[i]);di("sizes","n",String(Bl));a0.forEach((i,e)=>Ys("drills","d",i,()=>Ji(i),`${e+1}. ${Zo[i].title}`));const kl={now:zr("court",vr,"gym")},c0={now:zr("ball",ka,"classic")};function h0(i){kl.now=i,Se.setCourt(i),Ne.w.sand=Se.venue.mood.sand,Qi("court",i),di("courts","court",i),F("balltip").textContent=`Easiest to see here: ${vr[i].best}`}function u0(i){c0.now=i,Se.setBall(i),Qi("ball",i),di("balls","ball",i)}for(const i of Object.keys(vr)){const e=new Image;e.src=`./courts/${i}.jpg`,e.alt="",Ys("courts","court",i,()=>h0(i),e,vr[i].title,yr("span",vr[i].note))}for(const i of Object.keys(ka))Ys("balls","ball",i,()=>u0(i),_b(i,84),ka[i].title);function f0(i){eo=i,Qi("contact",i?"easy":"normal"),bt()||(Ne.w.players[0].easy=i),di("ease","e",i?"1":"0")}ur("ease").forEach(i=>i.onclick=()=>f0(i.dataset.e==="1"));function kr(i){Hn=i,Fl&&zl(!1),F("pause").hidden=i||Gn,Mw(i&&Se.venue.mood.sand),i||(ki.clear(),qs.clear(),document.exitPointerLock?.())}function Lr(i){Gn=i,F("home").hidden=!i||!!Ye,F("lobby").hidden=!i||!Ye,document.body.classList.toggle("home",i),Se.setHero(i),i&&Ji(Pi),kr(!1),Br()}async function Hl(){Gn&&!bt()&&Lr(!1),Rt?.phase==="over"&&!bt()&&Ji(Pi),i0(),kr(!0);try{await Se.gl.domElement.requestPointerLock()}catch{}}F("opensettings").onclick=F("menusettings").onclick=()=>zl(!0);F("settingsdone").onclick=()=>zl(!1);F("resume").onclick=Hl;F("restart").onclick=()=>{if(Ye instanceof Ja){Va="Online game",Ye.finish();return}Ji(Pi),Hl()};F("gohome").onclick=()=>{Ye?Fu():Lr(!0)};F("play").onclick=Hl;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Gn&&kr(!1)});addEventListener("blur",()=>{ki.clear(),qs.clear()});let Jd=!0;const d0=()=>Se.showLanding&&Ki&&Es;function Lw(){const i=!d0();i&&(Jd=Es),Se.showLanding=Ki=i,Es=i||Jd}const Vh=i=>{Pt.apex=_e(Pt.apex+i,$e.apexMin,$e.apexMax),o0=performance.now()+1800,Ts()};addEventListener("keydown",i=>{if(i.code==="Escape"){if(Fl)return zl(!1);Gn||kr(!1)}if(!(i.repeat||i.metaKey||i.ctrlKey||i.target instanceof HTMLInputElement)){if(!Ye){const e="1234".indexOf(i.key);e>=0&&i.key&&Ji(a0[e]),i.key==="5"&&Ji(Uu(Pi)?Pi:"easy")}Hn&&(i.code==="Space"&&i.preventDefault(),ki.add(i.code),Ol.add(i.code),i.code==="KeyH"&&(F("keys").hidden=!F("keys").hidden,Br()),i.code==="KeyV"&&Du(Jo[(Jo.indexOf(Se.mode)+1)%Jo.length]),i.code==="Minus"&&Hh.mouseSpeed(1/1.2),i.code==="Equal"&&Hh.mouseSpeed(1.2),i.code==="KeyM"&&(Es=!Es),i.code==="KeyC"&&(Ki=!Ki),i.code==="KeyG"&&Se.setQuality(!Se.high),i.code==="KeyT"&&!bt()&&(ml=!ml),i.code==="KeyL"&&(Rt?Lw():Se.showLanding=!Se.showLanding),(i.code==="KeyL"||i.code==="KeyC"||i.code==="KeyM")&&Pw(),i.code==="KeyB"&&!bt()&&(Ai=!Ai),i.code==="KeyQ"&&Vh(-.4),i.code==="KeyE"&&Vh(.4),Ts())}});addEventListener("keyup",i=>ki.delete(i.code));addEventListener("mousedown",i=>{if(Hn){const e=i.ctrlKey?2:i.button;qs.add(e),Ol.add("m"+e)}});addEventListener("mouseup",i=>{qs.delete(i.button),i.button===0&&qs.delete(2)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{Hn&&Vh(-Math.sign(i.deltaY)*.1)},{passive:!0});addEventListener("mousemove",i=>{!Hn||Ai||Jt.turn(i.movementX,Se.mode==="wide"?0:i.movementY)});let Bo=null;function Iw(){const i=n=>ki.has(n)?1:0;Pt.mx=i("KeyD")-i("KeyA"),Pt.mz=i("KeyS")-i("KeyW");const e=Math.hypot(Pt.mx,Pt.mz);e>1&&(Pt.mx/=e,Pt.mz/=e),Pt.sprint=ki.has("ShiftLeft")||ki.has("ShiftRight");const t=(n,s)=>s||Ol.has(n);return Pt.jump=t("Space",ki.has("Space")),Pt.hit=t("m0",qs.has(0)),Pt.set=t("m2",qs.has(2))||t("KeyF",ki.has("KeyF")),Bo=Pt.set?Bo??(Se.mode==="wide"?0:Math.round(Jt.yaw/(Math.PI/2))*Math.PI/2):null,Bo!==null&&Ne.w.players[0].grounded?Object.assign(Pt,Jt.move(Pt.mx,-Pt.mz,Bo)):Se.mode!=="wide"&&Object.assign(Pt,Jt.move(Pt.mx,-Pt.mz)),Pt.yaw=Jt.yaw,Pt}function Nw(i){if(Se.mode==="wide")return 0;const e=Ne.w.players[0].pos,t=i.x-e.x,n=i.z-e.z,s=Math.hypot(t,n);return s<.8?0:_e((t*Math.cos(Jt.yaw)+n*Math.sin(Jt.yaw))/s,-1,1)*.8}function Dw({winner:i,reason:e,by:t}){const n=Rt,s=i===0,r=t===0;if(Sw(),Ts(),s){const c=r||e==="Block"?.9:.5;Se.cheer(c),Se.venue.mood.crowd&&s0(c)}if(r&&kt&&!kt.outcome&&(kt.outcome=e,kt.tone=s?"good":"bad",ys()),zs(s?"Your point":"Their point",e,s?"good":"bad"),n.phase!=="over")return;const[a,o]=n.score,l=`${s?"You won":"You lost"} ${a} to ${o}`;if(bt()){zs(l,e,s?"good":"bad"),Va=l,setTimeout(()=>{Rt===n&&Ye instanceof Ja&&Ye.finish()},4e3);return}Ou(l,"Play again"),setTimeout(()=>{Rt===n&&(document.exitPointerLock?.(),kr(!1))},1800)}function Uw(i){for(const e of i){if(e.type==="touch"&&e.fix){kt&&(kt.lines=kt.lines.map(n=>n.startsWith("Contact")?`Contact ${Math.round(e.quality*100)}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`:n),ys());continue}const t=Nw(e.type==="surface"?e.pos:Ne.w.players[e.player].pos);if(Se.onEvent(e),e.type==="touch"&&Ne.w.players[e.player].team===0&&e.gave>.3&&yw(e.gave),e.type==="surface"&&Ko(_e(e.speed/22,.05,.5),e.surface!=="floor"?130:Se.venue.mood.sand?48:75,e.surface!=="floor"?.03:Se.venue.mood.sand?.02:e.speed/60,.12,t),e.type==="touch"){const n=Math.round(e.speed*3.6);if(e.kind==="spike"||e.kind==="serve"||e.kind==="block"?(Ko(.55+e.quality*.3,95,.35+e.quality*.5,.16,t),e.player===0&&Se.bump(.12+.3*e.quality)):Ko(.3,e.kind==="pass"?120:170,.08,.12,t),e.player===0){const s=e.kind==="spike"||e.kind==="tip"||(e.kind==="pass"||e.kind==="set")&&e.note!=="Diving save",r=Math.round(e.quality*100),a=s?Jn.result:null;vi=e.kind==="serve"?`${n} km/h`:e.kind==="block"?"You blocked it":e.kind==="spike"?`${a?`Timing ${a.percent}%, `:""}contact ${r}%, ${n} km/h`:`${e.kind==="tip"?"Tip":e.kind==="set"?"Set":"Pass"} ${r}%${e.quality>.88?"":`, ${e.note.toLowerCase()}`}`;const o=[`Power ${Math.round(Ne.w.players[0].power*100)}%`];e.kind==="spike"&&Ss!==null&&o.unshift(Xh(Ss)),a&&o.push(`Timing ${a.percent}%, ${kh(a).toLowerCase()}`),e.kind==="block"&&(o.length=0),e.used>.15&&o.push(`Had ${Math.round(e.used*100)}% boost`),(e.kind==="pass"||e.kind==="set")&&e.gave>.15&&o.push(`Gave ${e.kind==="pass"?"set":"spike"} boost${e.gave>1.2?" x2":""}`),e.kind!=="serve"&&o.push(`Contact ${r}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`),(e.kind==="spike"||e.kind==="serve")&&o.push(`${n} km/h`),kt={kind:e.kind==="set"?`${I0(Ne.w.players[0])} set`:e.kind,lines:o,outcome:"",tone:"ok"},ys(),(e.kind!=="serve"||!Rt)&&zs(e.note,vi,e.quality>.88?"good":e.quality>.5?"ok":"bad")}}if(e.type==="unreleased"&&e.player===0&&Ne.w.live&&(vi="Let go of the button to swing",kt={kind:"spike",lines:[vi],outcome:"Never released",tone:"bad"},ys(),zs("Never released",vi,"bad")),e.type==="whiff"&&e.player===0){vi=`Missed: ${e.note.toLowerCase()}`;const n=Jn.result;kt={kind:"spike",lines:[...Ss!==null?[Xh(Ss)]:[],`Power ${Math.round(Ne.w.players[0].power*100)}%`,...n?[`Timing ${n.percent}%, ${kh(n).toLowerCase()}`]:[],e.note],outcome:"Missed",tone:"bad"},ys(),zs("Missed",e.note,"bad")}}if(yi){if(yi.good){const e=yi.text==="Bullseye"?1:.45;Se.cheer(e),Se.venue.mood.crowd&&s0(e)}zs(yi.text,vi,yi.good?"good":"bad"),kt&&vi&&!kt.outcome&&(kt.outcome=yi.text,kt.tone=yi.good?"good":"bad",ys()),yi=null,vi="",Ts()}}function p0(){const i=Ne.w.players[0];if(Ne.w.held===i.id)return i.charge>0?{kind:"serve",power:Math.min(1,i.charge/Un.serve.full)}:null;if(i.holding){const e=i.latched==="platform"?"pass":"set";return{kind:e,power:Math.min(1,i.charge/Un[e].full)}}return(!i.grounded||i.squat>=0)&&i.charge>0?{kind:i.swing,power:Math.min(1,i.charge/Un[i.swing].full)}:null}let ca=null;function Ow(){const i=p0(),e=Ne.w.players[0];if(i&&(ca={kind:i.kind,need:Ne.needed(i.kind)}),F("power").classList.toggle("off",!ca),F("power").classList.toggle("past",!i),!ca)return;const t=i?i.power:e.power,n=ca.need;F("pfill").style.height=`${t*100}%`,F("ppct").textContent=`${Math.round(t*100)}%`,F("pneed").hidden=n===null,n!==null&&(F("pneed").style.bottom=`${_e(n*100,1,99)}%`)}const Zd=7,m0=()=>Ai?$e.apexDefault:Pt.apex;function Fw(){const i=Ne.w.players[0],e=cp(m0()),t=i.pose==="hands"||performance.now()<o0;F("height").classList.toggle("off",!t),F("hfill").style.height=F("hread").style.bottom=`${e/Zd*100}%`,F("hval").textContent=`${e.toFixed(1)} m`,F("hnet").style.bottom=`${lt.netHeight/Zd*100}%`}const zw=document.querySelectorAll("#keys [data-k]");function Bw(){const i=Ne.w.players[0],e=Math.hypot(i.vel.x,i.vel.z),t={move:e>.3&&i.grounded,sprint:e>tt.run+.3&&i.grounded,jump:!i.grounded,pass:i.pose==="platform",block:i.pose==="block",set:i.pose==="hands",setdir:i.holding&&i.latched==="hands"&&Math.hypot(Pt.mx,Pt.mz)>.3,spike:i.pose==="swing"&&i.swing==="spike",tip:i.pose==="swing"&&i.swing==="tip"};zw.forEach(n=>n.classList.toggle("on",!!t[n.dataset.k]))}let Ss=null,Wh=0,jd=!0;const Xh=i=>Math.abs(i)<=.06?"Good jump":`Jumped ${Math.round(Math.abs(i)*1e3)} ms ${i<0?"early":"late"}`;function kw(){const i=Ne.w.players[0],e=Se.showLanding?Ne.spikeGuide():null,t=i.grounded&&i.squat<0;let n="",s=-1,r="";if(!t||!e)Se.showLanding&&Ss!==null&&Wh>0&&(n=Xh(Ss),r=Math.abs(Ss)<=.06?"good":"ok");else if(e.jumpIn===1/0)n=Math.hypot(i.pos.x-e.start.x,i.pos.z-e.start.z)<.5?"Wait here":"Get to the arrows";else{const o=up(Ne.w,_e(Math.hypot(i.vel.x,i.vel.z)/tt.sprint,0,1))??e.jumpIn,l=_e((.5-e.jumpIn)/.3,0,1),c=e.jumpIn+(o-e.jumpIn)*l;s=Math.max(0,c),n=c<=.03?c<-.2?"Too late":"Jump!":fp(i,e,V0)?"Run in":"Wait here",r=c<=.03?c<-.2?"bad":"good":""}if(F("cue").classList.toggle("off",!n),!n)return;F("cueword").textContent=n,F("cueword").className=r;const a=F("cuering");a.style.opacity=s>=0?"1":"0",a.setAttribute("r",String(20+Math.min(.75,Math.max(0,s))*50)),F("cuedot").style.opacity=s>=0?"1":"0"}const Fc=(i,e=Se.mode==="wide"?0:Jt.yaw)=>{const t=Math.sin(e),n=Math.cos(e);return{right:i.x*n+i.z*t,fwd:i.x*t-i.z*n}};function Hw(){const i=Ne.w.players[0],e=!i.grounded,t=e||i.cooldown>0?null:Ne.myspot(Jt.yaw),n=!Se.showLanding||!Ne.involved?null:e?i.pose==="swing"&&i.swung?null:Dp(Ne.w,i):t&&{x:t.x-i.pos.x,z:t.z-i.pos.z},s=!n&&Se.showLanding?gl.last:null;F("radar").classList.toggle("off",!Se.showLanding),F("radar").classList.toggle("past",!n),F("rlast").hidden=!!n,F("rball").style.display=n||s?"":"none",!n&&!s&&(F("rlast").textContent="Last contact",F("rword").textContent="None yet",F("rword").className="",F("rreach").setAttribute("r",String(i.easy?Ft.radius/jn(i)*24:Ft.radius*42)));const r=s?.help,a=r?Math.hypot(r.x,r.z):0,o=!!r&&a>=.05;if(F("rhelp").textContent=o?`Helped ${a>=1?`${a.toFixed(1)} m`:`${Math.round(a*100)} cm`}`:"",F("rghost").style.display=F("rline").style.display=o?"":"none",!n&&!s)return;const{right:l,fwd:c}=s?Fc(s,Se.mode==="wide"?0:s.yaw):Fc(n),h=Math.hypot(l,c),u=jn(i),f=u<1?24:42,d=Math.min(f,52/(h||1)),p=s?s.clean:(e?br(Ne.w,i):Jh(Ne.w,i)+.02)/u,x=s?s.reach:(e?qe.radius:i.latched==="hands"?$e.radius:Ft.radius)/u;F("rlast").textContent=s?`Last ${s.kind}${s.miss?": missed":""}`:"";const m=s?.miss?"bad":h<p?s&&s.quality<.88?"ok":"good":h<x?"ok":"bad";if(F("rreach").setAttribute("r",String(x*f)),F("rball").setAttribute("cx",String(60+l*d)),F("rball").setAttribute("cy",String(60-c*d)),F("rball").setAttribute("class",m),F("rword").className=m,o){const y=Fc({x:s.x+r.x,z:s.z+r.z},Se.mode==="wide"?0:s.yaw),E=Math.min(f,52/(Math.hypot(y.right,y.fwd)||1)),T=String(60+y.right*E),_=String(60-y.fwd*E);F("rghost").setAttribute("cx",T),F("rghost").setAttribute("cy",_),F("rline").setAttribute("d",`M${T} ${_}L${60+l*d} ${60-c*d}`)}const g=Math.abs(l)>Math.abs(c),v=s?.miss,M=h>=1?`${h.toFixed(1)} m`:`${Math.round(h*100)} cm`;v==="Never released"||v==="Ball over the net"||v==="Arms down too soon"?F("rword").textContent=v:s?F("rword").textContent=v&&s.kind==="spike"&&(h<p||v==="Early"||v==="Late")?`Swung ${v==="Late"?"late":"early"}`:h<p&&!v?m==="good"?"Well placed":s.note:`Ball ${M} ${g?l>0?"right":"left":c>0?"ahead":"behind"}`:F("rword").textContent=m==="good"?"In position":`${e?"Drift":"Step"} ${Math.abs(l)>Math.abs(c)?l>0?"right":"left":c>0?"forward":"back"}`}function Qd(i){const e=Ne.w.players[0];gl.before(Ne.w,e,Jt.yaw,i);const t=Ne.tick(i,Qn),n=Ne.w.players[0],s=n.grounded&&n.squat<0;if(Wh-=Qn,jd&&!s){const a=(Ne.spikeGuide()?.t??1/0)<1/0?up(Ne.w,n.runUp):null;Ss=a===null?null:-a,Wh=.9}jd=s,Jn.tick(Ne.w,Ne.w.players[0]);const r=gl.after(t);if(r){const a=Math.hypot(r.x,r.z);kt={kind:r.kind,lines:[r.miss==="Missed"?`Ball ${Math.round(a*100)} cm from your ${r.kind==="set"?"hands":"arms"}`:r.miss],outcome:"Missed",tone:"bad"},ys()}Uw(t)}let qh,Sa=performance.now(),ep=Sa,ha=0;function g0(i){const e=bt()?Ye.game:null,t=_e((i-Sa)/1e3,0,.1)*(e instanceof Ep?e.rate:ml&&!e?.5:1);if(Sa=Math.max(Sa,i),e&&(e.away=!Hn),Hn||e){ha+=t;const n=ha>=Qn;for(;ha>=Qn;){if(Ai){const s=Ne.demoInput();Qd(s),qh=s.hit||s.set||!Ne.w.players[0].grounded||Ne.w.players[0].latch>0?s.yaw:void 0}else Qd(Hn?Iw():{...Xt(),yaw:Jt.yaw,apex:Pt.apex});ha-=Qn}n&&Ol.clear(),Bw(),Cw(),Rw(),Ow(),Fw(),kw(),Hw()}return t}function x0(i){const e=g0(i),t=Hn||bt();Ai&&Hn&&Ne.w.live&&Jt.track(Ne.w.players[0].pos,Ne.w.ball.pos,Se.mode,e,qh);const n=p0(),s=Ne.w.players[0],r=n?Ir(n.kind,s.pos,s.team,n.kind==="set"?jh(s.pos,s.team,s.dir,n.power):Ai?qh??Jt.yaw:Jt.yaw,n.power,Ne.w.court):null;Se.pathApex=Ki?m0():null,Se.showFlight=Ki,Se.draw(Ne,Ne.seen??Ne.w,Gn?null:r,t||Gn?e:0,t?ha:0,Ne.title,Jt);const a=Hn?Se.offscreen():null,o=F("pointer");o.classList.toggle("off",!a),a&&(o.style.transform=`translate(${a.x}px, ${a.y}px) rotate(${a.angle}rad)`),F("say").classList.toggle("high",Se.showLanding);const l=Ye instanceof Za&&bt()&&Ye.silence>1.5?"Connection trouble...":Rt?.say??"";F("say").textContent!==l&&(F("say").textContent=l),Rt?.walking&&Hn&&!Ai&&(Jt.yaw*=Math.exp(-e*3),Jt.pitch+=(-.05-Jt.pitch)*(1-Math.exp(-e*3))),Rt&&F("usdot").hidden!==Rt.server>=Rt.size&&Ts(),Hn&&document.hasFocus()&&Se.watch((i-ep)/1e3)&&Ts(),ep=i,requestAnimationFrame(x0)}const v0=new ww(()=>Ye instanceof Ja?Ye:null);let $h=()=>{},Va="Online game",zc=!1;const Wa=F("name"),Mr=F("code");function _0(){const i=Ye?.lobby.seats,e=Ye?.lobby.you??0,t=s=>[i[s],i[s^1]].map(r=>r??"CPU");F("usname").textContent=bt()&&i?`You + ${i[e^1]??"CPU"}`:"You";const n=bt()&&i?t(e^2):["CPU","CPU"];F("themname").textContent=n[0]===n[1]?n[0]:n.join(" + ")}const Gw=()=>{Ye&&v0.draw(Ye,Va)};function y0(i,e){v0.reset(),Ye=i,$h=e,Va="Online game",F("lobbynote").textContent="",i.onNews=t=>{F("lobbynote").textContent=t,bt()&&zs(t,"","ok")},i.onEnd=t=>{Ye===i&&(Fu(),F("netmsg").textContent=t)},i.onChange=()=>{Ye===i&&(Gw(),i.game&&Ne!==i.game?(Gh(i.game,i.game),Gn=!1,F("home").hidden=F("lobby").hidden=!0,document.body.classList.remove("home"),Se.setHero(!1),Va="Online game",i.hosting?Hl():(Ou("The match is on","Click to play"),kr(!1)),Br()):!i.game&&!Gn&&Lr(!0),_0())},Lr(!0),i.onChange()}function Fu(){const i=Ye,e=$h;Ye=null,$h=()=>{},i?.leave(),setTimeout(e,600),history.replaceState(null,"",location.pathname+location.search),F("netmsg").textContent="",Lr(!0)}async function M0(i,e){if(zc)return;const t=Wa.value.trim();if(!t){F("netmsg").textContent="Enter your name first.",Wa.focus();return}zc=!0,Qi("name",t);const n=["host","join","play"].map(s=>F(s));n.forEach(s=>s.disabled=!0),F("netmsg").textContent=i;try{await e(t),F("netmsg").textContent=""}catch(s){F("netmsg").textContent=s instanceof Error?s.message:"Something went wrong. Try again."}zc=!1,n.forEach(s=>s.disabled=!1)}F("host").onclick=()=>M0("Setting up your game...",async i=>{let e=null;const t=await Ip(n=>e?.accept(n));e=new Ja(t.code,i,zr("cpu",pl,"normal")),e.lobby.easy=eo,y0(e,t.close)});F("join").onclick=()=>{const i=nu(Mr.value);if(Mr.value=i,i.length!==tl){F("netmsg").textContent=`Enter the ${tl}-letter code from the host.`,Mr.focus();return}M0("Connecting...",async e=>{const t=await mg(i),n=new Za(i,e,t.wire);try{await new Promise((s,r)=>{const a=setTimeout(()=>r(new Error("The host did not answer. Try again.")),8e3);n.onEnd=o=>{clearTimeout(a),r(new Error(o))},n.onChange=()=>{n.seated&&(clearTimeout(a),s())}})}catch(s){throw n.leave(),setTimeout(t.close,600),s}history.replaceState(null,"",`#join=${i}`),y0(n,t.close)})};for(const i of[Wa,Mr])i.onkeydown=e=>{e.key==="Enter"&&F(nu(Mr.value)?"join":"host").click()};F("begin").onclick=()=>{Ye instanceof Ja&&!Ye.game&&Ye.start()};F("report").onclick=async()=>{if(!(Ye instanceof Za))return;const i=`${Ye.report()}
Screen: ${Math.round(1/Se.framePace)} frames a second`,e=F("report");try{await navigator.clipboard.writeText(i),e.textContent="Copied. Paste it to the host"}catch{F("pausenote").textContent=i}setTimeout(()=>e.textContent="Copy connection report",2500)};F("leave").onclick=Fu;F("copy").onclick=async()=>{const i=`${location.origin}${location.pathname}#join=${Ye.code}`,e=F("copy");try{await navigator.clipboard.writeText(i),e.textContent="Copied"}catch{e.textContent="Copy failed. Use the code"}setTimeout(()=>e.textContent="Copy link",1800)};addEventListener("pagehide",()=>Ye?.leave());Wa.value=bw("name");function S0(){const i=nu(location.hash.startsWith("#join=")?location.hash:"");!i||Ye||(Mr.value=i,F("netmsg").textContent=`You're invited to game ${i}. ${Wa.value?"Click Join.":"Enter your name, then click Join."}`)}S0();addEventListener("hashchange",S0);const Vw=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 8)"],{type:"text/javascript"})));let tp=0;Vw.onmessage=()=>{if(!Ye)return;Ye.beat();const i=performance.now();bt()&&i-Sa>20&&g0(i),bt()&&i-tp>1e3&&(tp=i,Ts())};document.title="Volleymyballs";for(const i of Jo)Ys("views","v",i,()=>Du(i),Ul[i].title);Se.setCourt(kl.now,vl(Bl));Ji("easy");h0(kl.now);u0(c0.now);Du(zr("view",Ul,"close"));f0(eo);Lr(!0);requestAnimationFrame(x0);const ba=F("play");ba.disabled=!0;ba.textContent="Loading...";for(const i of["host","join"])F(i).disabled=!0;Se.ready.then(()=>{ba.disabled=!1,ba.textContent="Play";for(const i of["host","join"])F(i).disabled=!1},i=>{ba.textContent=`Could not load: ${i.message}`});
