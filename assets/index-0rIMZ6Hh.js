(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const qt=1/120,Zo={points:21,winBy:2},xr={sets:2,points:25,last:15,between:5},et={width:8,halfLength:8,netHeight:2.43,netDepth:1},u0={width:9,halfLength:9},To=i=>i>2?u0:et,Ue={radius:.105,mass:.27,airDensity:1.2,gravity:9.81,cdSlow:.42,cdFast:.18,crisisLo:11,crisisHi:18,maxLift:.35,floatWobble:2.4,floorBounce:.72,sandBounce:.12,netDamp:.12},Qe={run:4.2,sprint:6.2,platform:1.6,accel:30,airAccel:3,jumpSquat:.07,jumpBase:.55,jumpApproach:.32,carry:.6},Ot={radius:.58,height:.85,forward:.4,ready:.08,apex:4.6},an={spike:{full:.3,min:2.5,max:7.2},pass:{full:.8,min:1,max:9},set:{full:.8,min:.8,max:8},tip:{full:.3,min:1.5,max:4},serve:{full:1.1,min:1.5,max:8.7},float:{full:.6,min:1.5,max:9.6},jump:{full:.3,min:3,max:7.4}},Ks={clean:.08,earlyCost:.6,heldCost:.3,earlyShort:.6,heldLong:.3},Ga=.35,He={radius:.62,height:2.05,forward:.3,ready:.07,apexMin:3.6,apexMax:6.5,apexDefault:4.6},Sr={lane:1.1,back:.05,side:.25,keyGrace:.1,step:.6,stepRange:.8},Ke={radius:.62,reach:2.42,forward:.35,contactAt:.13,activeUntil:.22,duration:.42,sweet:.18,speed:22,softSpeed:13,topspin:6},rn={behind:.2,walk:2.5,hold:{up:1.15,forward:.38},toss:1.2,reach:2.35,contactAt:.49,duration:.85,softSpeed:11,speed:16.5,topspin:2},At={toss:1.9,swing:.08,clean:.03,miss:.13,long:.2,short:.3,softSpeed:11,speed:16,best:.6,most:1.7,least:.9},no={apex:5.2,gap:.15,softSpeed:15,speed:23,topspin:9,clear:.45,slip:.6},Zs={near:1.3,reach:2.42,half:.3,stuff:.45},Fn={min:.7,max:2.2,height:.42,forward:.5,radius:.55,soon:.34,speed:6.8,slide:.42,duration:.95,cost:.22,power:.3},es={ready:.2,cone:.6,step:4.5,range:1.3,dive:1.1,reach:1.5,speed:7,near:.35,soon:.5,up:2.8,far:5},Ss={dig:{ready:.12,cone:.45,step:5.2,range:1.6,reach:2.2,speed:9.8,near:.55},clean:1.5,centre:1.5,pace:.5,stretch:.5,react:.75,read:.2,shank:.5},Va={release:.6,centre:.14,pace:.5,sweet:.16},Zi={off:.4,moving:.3,range:1.7,step:3,drift:3.2,driftAccel:20,diveMin:1.5},f0=.3,yv=Object.freeze(Object.defineProperty({__proto__:null,BALL:Ue,BLOCK:Zs,BOOST:Va,COURT:et,DIG:es,DIVE:Fn,EASY:Zi,FLOAT:At,INDOOR:u0,JUMP_SERVE:no,LIBERO:Ss,LONG:xr,MATCH:Zo,MOVE:Qe,PASS:Ot,POSE_LATCH:Ga,POWER:an,RELEASE:Ks,SERVE:rn,SET:He,SET_AIM:Sr,SPIKE:Ke,TICK:qt,TOUCH_COOLDOWN:f0,courtFor:To},Symbol.toStringTag,{value:"Module"})),Ie=(i=0,e=0,t=0)=>({x:i,y:e,z:t}),bs=i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),me=(i,e,t)=>Math.min(t,Math.max(e,i)),Ir=()=>({pos:Ie(0,Ue.radius,5),vel:Ie(),spin:Ie(),wobble:0,seed:0,t:0}),ho=(i,e=0)=>i.wobble?{...i,wobble:i.wobble*e}:i,_v=i=>({...i,pos:{...i.pos},vel:{...i.vel},spin:{...i.spin}}),Mv=Math.PI*Ue.radius**2,Wd=.5*Ue.airDensity*Mv/Ue.mass,ci=new Float64Array(3);function Xd(i,e,t,n,s){const r=Math.sqrt(i*i+e*e+t*t),o=n.spin;let a=0,l=-Ue.gravity,c=0;if(r<.01){ci[0]=a,ci[1]=l,ci[2]=c;return}const h=me((r-Ue.crisisLo)/(Ue.crisisHi-Ue.crisisLo),0,1),u=Wd*(Ue.cdSlow+(Ue.cdFast-Ue.cdSlow)*h*h*(3-2*h))*r;a-=u*i,l-=u*e,c-=u*t;const f=Math.sqrt(o.x*o.x+o.y*o.y+o.z*o.z);if(f>.01){const d=Wd*Math.min(f*Ue.radius/r,Ue.maxLift)*r/f;a+=d*(o.y*t-o.z*e),l+=d*(o.z*i-o.x*t),c+=d*(o.x*e-o.y*i)}n.wobble!==0&&r>8&&(a+=n.wobble*Ue.floatWobble*Math.sin(s*5.2+n.seed),l+=Math.abs(n.wobble)*Ue.floatWobble*.5*Math.sin(s*6.7+n.seed*2.3)),ci[0]=a,ci[1]=l,ci[2]=c}function ns(i,e){const{pos:t,vel:n}=i,s=e/2;Xd(n.x,n.y,n.z,i,i.t);const r=n.x+ci[0]*s,o=n.y+ci[1]*s,a=n.z+ci[2]*s;Xd(r,o,a,i,i.t+s),t.x+=r*e,t.y+=o*e,t.z+=a*e,n.x+=ci[0]*e,n.y+=ci[1]*e,n.z+=ci[2]*e,i.t+=e}function Sv(i,e,t,n=!1,s=et.width){const o=Ue.radius,a=et.netHeight;for(let l=0;l<4;l++){const c=i.pos.z>=0?1:-1;if(ns(i,e/4),Math.abs(i.pos.x)<s/2+.5){const h=i.pos.y-a,u=Math.hypot(h,i.pos.z);if(h>0&&u<o){const f=h/u,d=i.pos.z/u,p=i.vel.y*f+i.vel.z*d;p<0&&(i.vel.y-=1.35*p*f,i.vel.z-=1.35*p*d,i.spin=Ie(),t?.("tape",-p)),i.pos.y=a+f*o,i.pos.z=d*o}else h<=0&&i.pos.y>a-et.netDepth&&(Math.abs(i.pos.z)<o||i.pos.z*c<0)&&(i.vel.z*c<0&&(t?.("net",Math.abs(i.vel.z)),i.vel.z*=-Ue.netDamp,i.vel.x*=.4,i.vel.y*=.4,i.spin=Ie()),i.pos.z=c*o)}if(i.pos.y<o&&(i.pos.y=o,i.vel.y<0)){i.vel.y<-.4&&t?.("floor",-i.vel.y),i.vel.y=i.vel.y<-.4?-i.vel.y*(n?Ue.sandBounce:Ue.floorBounce):0;const h=n?.25:.82;i.vel.x*=h,i.vel.z*=h,i.spin=Ie(),i.wobble=0}}}const d0={x:NaN,y:0,z:0,vx:0,vy:0,vz:0,sx:0,sy:0,sz:0,wobble:0,seed:0,t:0,ball:Ir(),steps:0},oi=new Float64Array(3*1024),Ol=1/120,p0=5;function bv(i){const e=d0,{pos:t,vel:n,spin:s,wobble:r,seed:o,t:a}=i;(e.x!==t.x||e.y!==t.y||e.z!==t.z||e.vx!==n.x||e.vy!==n.y||e.vz!==n.z||e.sx!==s.x||e.sy!==s.y||e.sz!==s.z||e.wobble!==r||e.seed!==o||e.t!==a)&&(e.x=t.x,e.y=t.y,e.z=t.z,e.vx=n.x,e.vy=n.y,e.vz=n.z,e.sx=s.x,e.sy=s.y,e.sz=s.z,e.wobble=r,e.seed=o,e.t=a,e.ball=_v(i),e.steps=0,oi[0]=t.x,oi[1]=t.y,oi[2]=t.z)}function Ct(i,e,t=p0){bv(i);const n=d0,s=n.ball;let r=null;for(let o=0,a=0;o<t;o+=Ol,a++){const l=a*3;a===n.steps&&(ns(s,Ol),oi[l+3]=s.pos.x,oi[l+4]=s.pos.y,oi[l+5]=s.pos.z,n.steps++);const c=oi[l+1],h=oi[l+4],u=oi[l+2],f=oi[l+5];if(u*f<0&&(r=c+(h-c)*(u/(u-f))),c>=e&&h<e){const d=oi[l],p=(c-e)/(c-h);return{t:o+Ol*p,netY:r,pos:Ie(d+(oi[l+3]-d)*p,e,u+(f-u)*p)}}if(h<0)return null}return null}function m0(i,e){const t=Ol;let n=null;for(let s=0;s<p0;s+=t){const{x:r,y:o,z:a}=i.pos;if(ns(i,t),a*i.pos.z<0&&(n=o+(i.pos.y-o)*(a/(a-i.pos.z))),o>=e&&i.pos.y<e){const l=(o-e)/(o-i.pos.y);return{t:s+t*l,netY:n,pos:Ie(r+(i.pos.x-r)*l,e,a+(i.pos.z-a)*l)}}if(i.pos.y<0)return null}return null}const g0=(i,e,t=Ie())=>({pos:{...i},vel:{...e},spin:t,wobble:0,seed:0,t:0});function Nr(i,e,t){const n=Ue.gravity;t=Math.max(t,i.y+.3,e.y+.3);const s=Ie(0,Math.sqrt(2*n*(t-i.y)),0),r=s.y/n+Math.sqrt(2*(t-e.y)/n);s.x=(e.x-i.x)/r,s.z=(e.z-i.z)/r;for(let o=0;o<8;o++){const a=m0(g0(i,s),e.y);if(!a){s.y*=1.04;continue}s.x+=(e.x-a.pos.x)/a.t,s.z+=(e.z-a.pos.z)/a.t}return s}function su(i,e,t,n){const s=n*2*Math.PI,r=Math.cos(e)*t;return{vel:Ie(i.x*r,Math.sin(e)*t,i.z*r),spin:Ie(i.z*s,0,-i.x*s)}}const x0=.65;function Vi(i,e,t,n){const s=e.x-i.x,r=e.z-i.z,o=Math.max(.01,Math.hypot(s,r)),a=Ie(s/o,0,r/o);let l=-1.3,c=x0,h=null;for(let f=0;f<18;f++){const d=(l+c)/2,p=su(a,d,t,n),x=m0(g0(i,p.vel,p.spin),e.y);h=x?x.netY:null,(x?(x.pos.x-i.x)*a.x+(x.pos.z-i.z)*a.z:0)<o?l=d:c=d}const u=(l+c)/2;return{...su(a,u,t,n),netY:h,elev:u,dir:a}}const Ut=()=>({mx:0,mz:0,sprint:!1,jump:!1,hit:!1,set:!1,yaw:0,apex:He.apexDefault}),ya=(i,e,t,n)=>({id:i,team:e,pos:Ie(t,0,n),vel:Ie(),face:Ie(0,0,e===0?-1:1),grounded:!0,squat:-1,pose:"ready",poseTime:0,swing:"spike",swung:!1,runUp:0,cooldown:0,holding:!1,charge:0,power:0,aim:0,dir:{x:0,z:0},dirIdle:0,latch:0,latched:"platform",since:0,prevJump:!1,prevHit:!1,prevSet:!1,serve:"stand",easy:!1,person:!1,libero:!1}),Wa=(i,e=et)=>({court:e,ball:Ir(),live:!1,held:null,players:i,events:[],time:0,boost:Cf()}),Cf=()=>({team:0,level:0,from:"pass"}),Xa=(i,e,t=!1)=>i.boost.team!==e.team?0:t?i.boost.level/2:Math.min(1,i.boost.level),hi=i=>i.easy?Zi.off:1,Pf=(i,e,t=e.latched==="platform")=>Ks.clean*(1+Va.release*Xa(i,e))*(e.libero&&t?Ss.clean:1),Lf=(i,e,t=e.latched==="platform")=>(.14+Va.centre*Xa(i,e))*(e.libero&&t?Ss.centre:1),uo=(i,e)=>Ke.sweet+Va.sweet*Xa(i,e,!0),v0=(i,e)=>i.live&&i.boost.from==="serve"&&i.boost.team!==e.team,Eo=(i,e)=>e.person&&i.live&&i.boost.from==="spike"&&i.boost.team!==e.team,wv={...es,...Ss.dig},tr=i=>i.libero?wv:es,_c=i=>i.person&&i.grounded&&i.holding&&i.latched==="platform"&&i.charge>=tr(i).ready;function y0(i,e,t){const n=t.x-i.pos.x,s=t.z-i.pos.z,r=Math.hypot(e.mx,e.mz);return r>.5&&e.mx*n+e.mz*s>tr(i).cone*r*Math.hypot(n,s)}const Mc=(i,e,t)=>Ie(i.pos.x+i.face.x*e,i.pos.y+t,i.pos.z+i.face.z*e),ru=i=>Mc(i,Ke.forward,Ke.reach);function bi(i,e){i.pose!==e&&(i.pose=e,i.poseTime=0)}const _0=(i,e)=>an[i].max-an[i].min+(i==="serve"||i==="float"||i==="jump"||i==="spike"?e.halfLength-et.halfLength:0),M0=(i,e,t=et)=>an[i].min+_0(i,t)*e,Jn=(i,e,t=et)=>me((e-an[i].min)/_0(i,t),0,1);function br(i,e,t,n,s,r=et){const o=Math.sin(n),a=-Math.cos(n),l=M0(i,s,r);if(i==="pass"||i==="set")return{x:e.x+o*l,z:e.z+a*l};const c=Math.max(.3,a*(t===0?-1:1)),h=Math.min(i==="spike"||i==="tip"?14:26,(l+Math.abs(e.z))/c);return{x:e.x+o*h,z:e.z+a*h}}const If=(i,e)=>{const t=Math.sin(e);return Math.abs(t)>.35?t>0?1:-1:i===0?-1:1};function Nf(i,e,t,n){if(Math.abs(t.z)>.3)return Math.atan2(t.x,-t.z);const s=M0("set",n),r=me(Sr.lane*(e===0?1:-1)-i.z,-.7*s,.7*s);return Math.atan2(Math.sign(t.x)*Math.sqrt(s*s-r*r),-r)}function S0(i){const e=i.dir.x*i.face.x+i.dir.z*i.face.z;return e>.5?"front":e<-.5?"back":"side"}const b0=2.9,w0=(i,e,t)=>{const n=br("set",i,e.team,Nf(i,e.team,e.dir,e.power),e.power);return Nr(i,Ie(n.x,b0,n.z),t)};function Tv(i,e,t,n=.05){const s=Ct(i.ball,He.height),r=Mc(e,He.forward,He.height),o=s&&Math.hypot(s.pos.x-r.x,s.pos.z-r.z)<He.radius?s.pos:r,a={...Ir(),pos:{...o},vel:w0(o,e,t)},l=[{...o}];for(let c=1;c<400;c++){if(ns(a,1/120),a.vel.y<0&&a.pos.y<=b0){l.push({...a.pos});break}c%Math.round(n*120)===0&&l.push({...a.pos})}return l}function T0(i){const e={...Ir(),pos:Ie(0,He.height,0),vel:Ie(1.8,Math.sqrt(2*Ue.gravity*(i-He.height)),0)};for(;e.vel.y>0;)ns(e,1/120);return e.pos.y}const qi=i=>i.live?i.players.find(e=>e.serve==="jump"):void 0,Ei=i=>i.live?i.players.find(e=>e.serve==="float"):void 0,Sc=i=>{const{pos:e,vel:t}=i.ball,n=Ue.gravity;return(t.y+Math.sqrt(Math.max(0,t.y*t.y+2*n*(e.y-rn.reach))))/n},bc=i=>Ke.reach+Qe.jumpBase+Qe.jumpApproach*i-.05,wc=i=>Qe.jumpSquat+Math.sqrt(2*(Qe.jumpBase+Qe.jumpApproach*i)/Ue.gravity),E0=i=>Qe.sprint*i*(Qe.carry*(wc(i)-Qe.jumpSquat)+Qe.jumpSquat);function Ev(i,e,t){const n=e.team===0?1:-1,s=me(Math.atan2(Math.sin(t-(n===1?0:Math.PI)),Math.cos(t-(n===1?0:Math.PI))),-.5,.5),r=Math.sin(s)*n,o=-Math.cos(s)*n,a=Math.max(.05,(e.pos.z*n-i.court.halfLength-no.gap)/Math.cos(s)),l=Math.min(1,Math.sqrt(2*Qe.accel*.8*a)/Qe.sprint),c=a+E0(l)+Ke.forward;e.serve="jump",e.runUp=l,e.charge=0,e.power=0,bi(e,"ready"),e.poseTime=0,i.held=null,i.live=!0,i.ball.t=0,i.ball.vel=Nr(i.ball.pos,Ie(e.pos.x+r*c,bc(l),e.pos.z+o*c),no.apex)}const qd=i=>i.elev>x0-.01;function Av(i,e,t,n,s,r,o){const a=e.team===0?1:-1;if(i.held===e.id){bi(e,"serve"),e.poseTime=0,e.swung=!1,e.holding=!1,e.latch=0,e.face=Ie(Math.sin(t.yaw),0,-Math.cos(t.yaw));const l=Math.max(1,Math.hypot(t.mx,t.mz)),c=e.charge>0?0:rn.walk/l;if(e.vel.x=t.mx*c,e.vel.z=t.mz*c,e.pos.x=me(e.pos.x+e.vel.x*o,-i.court.width/2,i.court.width/2),e.pos.z=a*me((e.pos.z+e.vel.z*o)*a,i.court.halfLength+rn.behind,i.court.halfLength+rn.behind+3),Object.assign(i.ball,Ir(),{pos:Mc(e,rn.hold.forward,rn.hold.up)}),r&&e.charge===0)return Ev(i,e,t.yaw);if(s&&!n&&e.charge===0){e.serve="float",e.power=0,e.vel=Ie(),i.held=null,i.live=!0,i.ball.vel=Ie(0,Math.sqrt(2*Ue.gravity*At.toss),0);return}e.serve="stand",t.hit&&(n||e.charge>0)?e.charge+=o:e.charge>0&&(e.power=Math.min(1,e.charge/an.serve.full),e.aim=t.yaw,e.charge=0,e.vel=Ie(),i.held=null,i.live=!0,i.ball.vel=Ie(0,Math.sqrt(2*Ue.gravity*rn.toss),0))}else{e.vel.x=e.vel.z=0;const l=rn.contactAt-At.swing;if(e.serve==="float"&&!e.swung&&e.poseTime<l)e.poseTime=Math.min(e.poseTime,l-.05),(t.hit||t.set)&&(n||s||e.charge>0)?e.charge+=o:e.charge>0&&(e.power=Math.min(1,e.charge/an.float.full),e.aim=t.yaw,e.charge=0,e.poseTime=l);else if(!e.swung&&e.serve==="float"&&e.poseTime>=rn.contactAt){e.swung=!0;const h=-Sc(i),u=Math.abs(h);if(u>At.miss){i.events.push({type:"whiff",player:e.id,note:h>0?"Swung too late":"Swung too early"});return}const f=Math.max(0,u-At.clean)/(At.miss-At.clean),d=i.ball,p=br("float",d.pos,e.team,e.aim,e.power,i.court),x=Ie(p.x,Ue.radius,p.z);let m=At.softSpeed+(At.speed-At.softSpeed)*e.power,g=Vi(d.pos,x,m,0);for(;qd(g);)g=Vi(d.pos,x,m+=.4,0);for(;(g.netY??0)<et.netHeight+.4&&m>8;)g=Vi(d.pos,x,m-=.4,0);const v=h>0?1-f*At.short:1+f*At.long;d.vel=Ie(g.vel.x*v,g.vel.y*v,g.vel.z*v),d.spin=Ie(),d.t=0,d.seed=i.time*7.31%6.28,d.wobble=(e.team===0?1:-1)*(1-f)*(At.most-(At.most-At.least)*Math.min(1,Math.abs(e.power-At.best)/.4)),e.serve="stand",_a(i,e,"serve",1-f,f===0?"Float serve":h>0?"Late float serve":"Early float serve")}else if(!e.swung&&e.poseTime>=rn.contactAt){e.swung=!0;const h=rn,u=i.ball,f=br("serve",u.pos,e.team,e.aim,e.power,i.court),d=Ie(f.x,Ue.radius,f.z);let p=h.softSpeed+(h.speed-h.softSpeed)*e.power,x=Vi(u.pos,d,p,h.topspin);for(;qd(x);)x=Vi(u.pos,d,p+=.4,h.topspin);for(;(x.netY??0)<et.netHeight+.25&&p>8;)x=Vi(u.pos,d,p-=.4,h.topspin);u.vel=x.vel,u.spin=x.spin,u.wobble=0,u.seed=i.time*7.31%6.28,u.t=0,_a(i,e,"serve",1,"Standing serve")}else e.poseTime>rn.duration&&bi(e,"ready")}}function A0(i,e,t,n,s=e.easy){const r=t.hit&&!e.prevHit,o=t.set&&!e.prevSet,a=t.jump&&!e.prevJump;e.prevHit=t.hit,e.prevSet=t.set,e.prevJump=t.jump,e.cooldown=Math.max(0,e.cooldown-n),e.poseTime+=n;const l=!e.grounded||e.squat>=0,c=i.live&&e.serve==="jump",h=t.hit||t.set&&!c;if(i.held===e.id||e.pose==="serve")return Av(i,e,t,r,o,a,n);if(e.pose==="dive"){e.poseTime>Fn.duration&&bi(e,"ready");const p=e.poseTime<.3?1:Math.max(0,1-(e.poseTime-.3)/Fn.slide)**2;return e.vel.x=e.face.x*e.runUp*p,e.vel.z=e.face.z*e.runUp*p,r?e.since=0:e.since+=n,eh(i,e,n)}if(e.pose==="swing")e.poseTime>Ke.duration&&bi(e,"ready");else if(l){const p=i.live&&e.charge===0&&Math.abs(e.pos.z)<Zs.near&&i.ball.pos.z*(e.team===0?1:-1)<0;bi(e,p?"block":"ready"),p||(h?(e.charge+=n,e.swing=t.hit?"spike":"tip"):e.charge>0&&(e.power=Math.min(1,e.charge/an[e.swing].full),e.aim=t.yaw,e.charge=0,bi(e,"swing"),e.swung=!1))}else if(c)bi(e,"ready");else{if((r||o)&&(e.holding=!0,e.charge=0,e.latched=r?"platform":"hands",r||(e.aim=If(e.team,t.yaw)*Math.PI/2,e.dirIdle=1)),e.holding){if(e.power=Math.min(1,e.charge/an[e.latched==="platform"?"pass":"set"].full),e.since=0,e.latch=Ga,e.latched==="platform")e.aim=t.yaw;else if(t.set){const p=Math.hypot(t.mx,t.mz);e.dirIdle=p>.3?0:e.dirIdle+n,p>.3?e.dir={x:t.mx/p,z:t.mz/p}:e.dirIdle>Sr.keyGrace&&(e.dir={x:Math.sign(e.aim),z:0})}(e.latched==="platform"?t.hit:t.set)?e.charge+=n:(e.holding=!1,e.charge=0)}else e.latch=Math.max(0,e.latch-n),e.since+=n;bi(e,e.holding||e.latch>0?e.latched:"ready")}if(e.pose==="platform"&&i.live&&e.cooldown<=0&&Cv(i,e,t))return eh(i,e,n);if(e.pose==="platform"){const p=i.ball.pos.x-e.pos.x,x=i.ball.pos.z-e.pos.z,m=Math.hypot(p,x);m>.3&&(e.face.x=p/m,e.face.z=x/m)}else if(!(e.grounded&&e.cooldown>0)){const p=e.pose==="swing"||e.pose==="hands"?e.aim:e.pose==="block"?e.team===0?0:Math.PI:t.yaw;e.face.x=Math.sin(p),e.face.z=-Math.cos(p)}if(e.grounded){const p=e.pose==="platform"?Qe.platform:t.sprint?Qe.sprint:Qe.run,x=Math.max(1,Math.hypot(t.mx,t.mz)),m=e.pose==="platform"&&e.cooldown<=0&&Eo(i,e)&&_c(e)?Ct(i.ball,Ot.height,es.soon):null,g=m&&y0(e,t,m.pos)?$d(i,e,s,tr(e).range,tr(e).step):e.pose==="hands"||s&&e.pose==="platform"&&Math.hypot(t.mx,t.mz)<.3?$d(i,e,s):{x:t.mx/x*p,z:t.mz/x*p},v=g.x-e.vel.x,M=g.z-e.vel.z,y=Math.hypot(v,M),b=y>0?Math.min(1,Qe.accel*n/y):0;e.squat<0&&(e.vel.x+=v*b,e.vel.z+=M*b),e.squat<0&&a?(e.squat=0,e.holding=!1,e.latch=e.charge=0,e.runUp=me(Math.hypot(e.vel.x,e.vel.z)/Qe.sprint,0,1)):e.squat>=0&&(e.squat+=n)>=Qe.jumpSquat&&(e.squat=-1,e.grounded=!1,e.vel.y=Math.sqrt(2*Ue.gravity*(Qe.jumpBase+Qe.jumpApproach*e.runUp)),e.vel.x*=Qe.carry,e.vel.z*=Qe.carry,i.events.push({type:"jump",player:e.id}))}else e.vel.x+=t.mx*Qe.airAccel*n,e.vel.z+=t.mz*Qe.airAccel*n,s&&i.live&&e.cooldown<=0&&Lv(i,e,n),e.vel.y-=Ue.gravity*n;const u=i.court.halfLength+.03,f=e.team===0?1:-1,d=e.pos.z*f>=u;eh(i,e,n),c&&e.grounded&&d&&e.pos.z*f<u&&(e.pos.z=u*f),e.pos.y<=0&&!e.grounded&&(e.pos.y=0,e.vel.y=0,e.grounded=!0,e.vel.x*=.5,e.vel.z*=.5,e.charge>0&&(e.charge=0,i.events.push({type:"unreleased",player:e.id})))}function Rv(i,e,t,n){A0({...i,events:[]},e,t,n,!1)}function eh(i,e,t){e.pos.x+=e.vel.x*t,e.pos.y+=e.vel.y*t,e.pos.z+=e.vel.z*t;const n=e.team===0?1:-1;e.pos.z*n<.35&&(e.pos.z=.35*n,e.vel.z*n<0&&(e.vel.z=0)),e.pos.z=me(e.pos.z,-i.court.halfLength-4,i.court.halfLength+4),e.pos.x=me(e.pos.x,-i.court.width/2-3,i.court.width/2+3)}function Cv(i,e,t){const n=Math.hypot(t.mx,t.mz),s=Eo(i,e)&&_c(e);if(n<.5||i.ball.vel.y>1)return!1;const r=Ct(i.ball,Fn.height,s?es.soon:Fn.soon);if(!r)return!1;const o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a),c=s&&l>es.dive&&l<tr(e).reach&&y0(e,t,r.pos);return!c&&(r.t>Fn.soon||l<(e.easy?Zi.diveMin:Fn.min)||l>Fn.max||(o*t.mx+a*t.mz)/(l*n)<.6)?!1:(bi(e,"dive"),e.power=Math.max(e.power,Fn.power),e.poseTime=0,e.holding=!1,e.face=Ie(o/l,0,a/l),e.runUp=Math.min(c?tr(e).speed:Fn.speed,Math.max(2.5,(l-Fn.forward)/Math.max(.05,r.t))),e.vel=Ie(e.face.x*e.runUp,0,e.face.z*e.runUp),!0)}function Pv(i,e){const t=i.ball,n=e.team===0?1:-1,s=e.pos.y+Zs.reach;if(t.vel.z*n<2||Math.abs(t.pos.z)>.32||t.pos.y>s+Ue.radius||t.pos.y<et.netHeight-.05||s<et.netHeight+.1)return;const r=t.pos.x+t.vel.x*.01-e.pos.x;if(Math.abs(r)>Zs.half+Ue.radius)return;const o=Math.max(Math.abs(r)/(Zs.half+Ue.radius),(t.pos.y-s+.12)/.3),a=o<Zs.stuff,l=Math.abs(t.vel.z);a?(t.pos.z=-n*.16,t.vel=Ie(t.vel.x*.3+r*4,-2.5-l*.12,-n*(1.5+l*.28))):(t.pos.z=n*.2,t.vel=Ie(t.vel.x*.35+Math.sign(r)*1.5,3.5+l*.12,n*(1.5+l*.22))),t.spin=Ie(),t.wobble=0,_a(i,e,"block",a?1:.5,a?"Stuffed":"Got a touch")}function $d(i,e,t,n=t?Zi.range:Sr.stepRange,s=t?Zi.step:Sr.step){const r=e.pose==="platform"?Ot:He,o=i.live&&e.cooldown<=0?Ct(i.ball,r.height):null;if(!o)return{x:0,z:0};const a=o.pos.x-e.face.x*r.forward-e.pos.x,l=o.pos.z-e.face.z*r.forward-e.pos.z,c=Math.hypot(a,l),h=c>n||c<.02?0:Math.min(s,c*(s>Zi.step?12:6))/c;return{x:a*h,z:l*h}}function Lv(i,e,t){if(i.ball.pos.z*(e.team===0?1:-1)<0)return;const n=e.pos.y+(e.vel.y>0?e.vel.y**2/(2*Ue.gravity):0),s=Ct(i.ball,Ke.reach+n,.9);if(!s)return;const r=s.pos.x-e.face.x*Ke.forward-e.pos.x,o=s.pos.z-e.face.z*Ke.forward-e.pos.z,a=Math.hypot(r,o);if(a>Zi.range)return;const l=Math.min(1/Math.max(s.t,.08),Zi.drift/Math.max(a,.01)),c=r*l-e.vel.x,h=o*l-e.vel.z,u=Math.hypot(c,h),f=u>0?Math.min(1,Zi.driftAccel*t/u):0;e.vel.x+=c*f,e.vel.z+=h*f}function Iv(i,e,t){const n=e.pose==="dive",s=e.pose==="platform"||n,r=n?{...Fn,ready:0}:s?Ot:He,o=i.ball;if(e.poseTime<r.ready||n&&e.poseTime>.5)return;const a=Mc(e,r.forward,r.height),l=hi(e),c=Ie((o.pos.x-a.x)*l,o.pos.y-a.y,(o.pos.z-a.z)*l),h=bs(c);if(h>r.radius||c.x*(o.vel.x-e.vel.x)+c.y*(o.vel.y-e.vel.y)+c.z*(o.vel.z-e.vel.z)<0)return;const f=s&&Eo(i,e)&&(n||e.holding&&(h<tr(e).near||t.mx*(o.pos.x-e.pos.x)+t.mz*(o.pos.z-e.pos.z)>.2)),d=Xa(i,e),p=Lf(i,e,s),x=Pf(i,e,s),m=e.libero&&s,g=bs(o.vel),v=Math.hypot(e.vel.x,e.vel.z),M=(n?Fn.cost*(m?Ss.stretch:1):0)+me((h-p)/(r.radius-p),0,1)*.6,y=n||f?0:me((v-.6)/3,0,1)*.4*(e.easy?Zi.moving:1),b=me((g-(s?14:9))/10,0,1)*(s?.3:.7)*(1-Va.pace*d)*(m?Ss.pace:1),w=n||f?0:e.holding?Ks.heldCost:me((e.since-x)/(Ga-x),0,1)*Ks.earlyCost,_=e.dir.x*e.face.x+e.dir.z*e.face.z,S=s?0:Sr.side*Math.sqrt(Math.max(0,1-_*_)),R=s?0:Sr.back*Math.max(0,-_),A=me(M+y+b+w+S+R,0,1),P=f?Nv(o.pos,e.team):br("pass",o.pos,e.team,e.aim,e.power),U=s?Nr(o.pos,Ie(P.x,He.height,P.z),Ot.apex):w0(o.pos,e,t.apex),F=n||f?1:e.holding?1+Ks.heldLong:1-Ks.earlyShort*(w/Ks.earlyCost);U.x*=F,U.z*=F,U.x+=A*(c.x*4+e.vel.x*.5+o.vel.x*.22),U.z+=A*(c.z*4+e.vel.z*.5+o.vel.z*.22),U.y*=1-.25*A,o.vel=U,o.spin=Ie(),o.wobble=0;const L=Math.max(M,y,b,w,S),V=n?"Diving save":A<.12?"Clean":f&&A<.4?"Dug it":!s&&L===S?"Set sideways":L===y?"Moving at contact":L===M?"Reaching":L===b?"Too much pace":e.holding?"Held too long":"Released early",q=n||e.holding?0:me(1.75-e.since/x,0,1)*me((.45-A)/.3,0,1);_a(i,e,s?"pass":"set",1-A,V,q,d)}function Nv(i,e){const t=es.up*(e===0?1:-1)-i.z,n=Math.hypot(i.x,t),s=Math.min(1,es.far/(n||1));return{x:i.x-i.x*s,z:i.z+t*s}}function Dv(i,e,t){if(e.swung||e.poseTime<Ke.contactAt)return;const n=i.ball,s=ru(e),r=uo(i,e),o=hi(e),a=Ie((n.pos.x-s.x)*o,(n.pos.y-s.y)*.8,(n.pos.z-s.z)*o),l=bs(a),c=a.x*e.face.x+a.z*e.face.z,h=a.x*-e.face.z+a.z*e.face.x,u=l<r?"Clean":Math.abs(a.y)>=Math.max(Math.abs(c),Math.abs(h))?a.y>0?"Early":"Late":Math.abs(h)>Math.abs(c)?"Ball too wide":c<0?"Ran under it":"Too far back";if(l>Ke.radius){e.poseTime+t>Ke.activeUntil&&(e.swung=!0,i.events.push({type:"whiff",player:e.id,note:u}));return}e.swung=!0;const f=1-me((l-r)/(Ke.radius-r),0,1),d=e.serve==="jump",p=d?no:Ke,x=br(d?"jump":e.swing,n.pos,e.team,e.aim,e.power,i.court),m=Ie(x.x,Ue.radius,x.z);if(e.swing==="tip")n.vel=Nr(n.pos,m,Math.max(n.pos.y+.5,3.4)),n.spin=Ie();else{let g=(p.softSpeed+(p.speed-p.softSpeed)*e.power)*(d?.8+.2*e.runUp:.9+.1*e.runUp),v=Vi(n.pos,m,g,p.topspin);for(;v.netY!==null&&v.netY<et.netHeight+(d?no.clear:.28)&&g>8;)v=Vi(n.pos,m,g-=.7,p.topspin);g*=.7+.3*f;const M=(1-f)*(d?no.slip:1),y=v.elev+M*(a.y*(a.y>0?2.2:1.1)-Math.min(0,c)*.5-Math.max(0,c)*.3),b=M*h*.6,w=Math.cos(b),_=Math.sin(b),S=Ie(v.dir.x*w-v.dir.z*_,0,v.dir.x*_+v.dir.z*w);Object.assign(n,su(S,y,g,p.topspin*f))}n.wobble=0,e.serve="stand",_a(i,e,d?"serve":e.swing,f,f>.92?"Clean":f>.75?`Slightly off: ${u.toLowerCase()}`:u,0,Xa(i,e,!0))}function _a(i,e,t,n,s,r=0,o=0){e.cooldown=f0,e.latch=e.charge=0,e.holding=!1,i.boost={team:e.team,level:r*(1+o),from:t},i.events.push({type:"touch",kind:t,player:e.id,quality:n,speed:bs(i.ball.vel),note:s,gave:i.boost.level,used:o})}function Df(i,e,t){if(i.time+=t,i.players.forEach((s,r)=>A0(i,s,e[r],t)),!i.live)return;const n=qi(i)??Ei(i);Sv(i.ball,t,(s,r)=>{n&&s==="floor"&&(n.serve==="float"&&(n.charge=0,bi(n,"ready")),n.serve="stand"),i.events.push({type:"surface",surface:s,speed:r,pos:{...i.ball.pos}})},i.sand,i.court.width),i.players.forEach((s,r)=>{if(s.cooldown>0||n&&(s!==n||s.serve==="float"))return;const o=-i.ball.pos.z*(s.team===0?1:-1);if(o>(s.pose==="block"?.35:.12)){s.pose==="swing"&&!s.swung&&o<2.5&&s.poseTime+t>Ke.activeUntil&&(s.swung=!0,i.events.push({type:"whiff",player:s.id,note:"Ball over the net"}));return}s.pose==="platform"||s.pose==="hands"||s.pose==="dive"?Iv(i,s,e[r]):s.pose==="swing"?Dv(i,s,t):s.pose==="block"&&Pv(i,s)})}const Pi=(i,e)=>Math.atan2(e.x-i.x,-(e.z-i.z)),ut=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z);function mn(i,e,t,n=!0){const s=t.x-i.pos.x,r=t.z-i.pos.z,o=Math.hypot(s,r);if(o>.04){const a=Math.min(1,o*3)/o;e.mx=s*a,e.mz=r*a}e.sprint=n&&o>1}function ou(i,e,t,n,s=0,r=!1){const o=Ut();o.yaw=Pi(e.pos,t),o.apex=n;const a=Ct(i.ball,He.height);if(!a)return o;const l=Math.sign(t.x-a.pos.x)||1,c=r?-l:l;mn(e,o,{x:a.pos.x-c*He.forward,z:a.pos.z}),o.yaw=c*Math.PI/2;const h=Math.max(.03,Jn("set",ut(a.pos,t))*an.set.full);return o.set=a.t>.03+s&&a.t<.03+s+h,o.set&&(o.mx=l,o.mz=0),o}function kl(i,e,t,n=0){const s=Ut();s.yaw=Pi(e.pos,t);const r=Ct(i.ball,Ot.height);if(!r)return s;const o=Math.hypot(i.ball.vel.x,i.ball.vel.z)||1,a={x:r.pos.x+i.ball.vel.x/o*Ot.forward,z:r.pos.z+i.ball.vel.z/o*Ot.forward};mn(e,s,a);const l=Math.max(.03,Jn("pass",ut(e.pos,t))*an.pass.full);return s.hit=r.t>.06+n&&r.t<.06+n+(ut(e.pos,a)<.4?l:Math.min(l,.16)),s}function Kl(i,e,t){const n=Ut(),s=i.team===0?1:-1;return n.yaw=s===1?0:Math.PI,!i.grounded||i.squat>=0||(mn(i,n,{x:e,z:s*.55},!0),n.jump=t<=wc(0)&&t>.1&&Math.abs(i.pos.z)<1.2),n}const au=i=>Math.sqrt(2*(i-He.height)/Ue.gravity)+Math.sqrt(2*(i-(Ke.reach+Qe.jumpBase+Qe.jumpApproach-.05))/Ue.gravity),Uf=1;function R0(i,e=Uf){const t=Ct(i.ball,bc(e));return t&&t.t-wc(e)}function er(i,e,t=1/0,n=e,s=Uf,r=1.6){const o=(h,u,f)=>{const d=ut(i,f)||1;return{x:h.x-(f.x-i.x)/d*u,z:h.z-(f.z-i.z)/d*u}},a=wc(s),l=o(i,Ke.forward,e),c=o(l,E0(s),n);return{start:o(c,r,n),takeoff:c,under:l,jumpIn:t-a,t}}function C0(i,e,t,n=0){const s=Ut(),r=Sc(i)-At.swing-n;return s.yaw=Pi(e.pos,t),s.set=r>0&&r<=Math.max(.03,Jn("float",Math.abs(t.z),i.court)*an.float.full),s}function Of(i,e){const t=Ct(i.ball,bc(e.runUp));if(!t)return null;const n=e.team===0?1:-1,s={x:t.pos.x+(t.pos.x-e.pos.x)*.2,z:t.pos.z-n*3},r=er(t.pos,s,t.t,s,e.runUp,0);return e.grounded&&e.squat<0?{...r,start:{x:e.pos.x,z:e.pos.z}}:r}function P0(i,e,t,n=0){const s=Ut(),r=Of(i,e);if(s.yaw=Pi(e.pos,t),!r)return s;if(!e.grounded||e.squat>=0){const o=r.t-Ke.contactAt-n;return s.hit=o>0&&o<=Math.max(.02,Jn("jump",Math.abs(t.z),i.court)*an.jump.full),s.mx=Math.sign(r.under.x-e.pos.x-e.vel.x*r.t),s.mz=Math.sign(r.under.z-e.pos.z-e.vel.z*r.t),s}if(r.jumpIn<=0)s.jump=!0;else if(Tc(e,r)){mn(e,s,r.under),s.sprint=!0;const o=Math.hypot(s.mx,s.mz)||1;s.mx/=o,s.mz/=o}return s}function Wi(i,e,t=e){const n=Ct(i.ball,bc(Uf));return n&&er(n.pos,e,n.t,t)}function Tc(i,e,t=0){const n=ut(i.pos,e.takeoff)||1,s=Qe.sprint,r=Math.min(s,(i.vel.x*(e.takeoff.x-i.pos.x)+i.vel.z*(e.takeoff.z-i.pos.z))/n);return e.jumpIn<=n/s+(s-r)**2/(2*Qe.accel*s)+t}const Uv=.225;function L0(i,e,t,n){const s=Ut(),r=er(e,t,n);if(s.yaw=Pi(i.pos,t),!i.grounded||i.squat>=0)return s;if(r.jumpIn<=0)s.jump=r.jumpIn>-.1;else if(Tc(i,r)){mn(i,s,r.under),s.sprint=!0;const o=Math.hypot(s.mx,s.mz)||1;s.mx/=o,s.mz/=o}else mn(i,s,r.start);return s}function Ec(i,e,t,n="spike",s=0,r=t){const o=Ut();o.yaw=Pi(e.pos,t);const a=Wi(i,t,r);if(!a)return o;if(!e.grounded||e.squat>=0){const l=Jn(n,Math.abs(t.z),i.court)*an[n].full,c=a.t-Ke.contactAt-s;return o[n==="spike"?"hit":"set"]=c>0&&c<=Math.max(.02,l),o.mx=Math.sign(a.under.x-e.pos.x-e.vel.x*a.t),o.mz=Math.sign(a.under.z-e.pos.z-e.vel.z*a.t),o}if(a.jumpIn<=0)o.jump=!0;else if(Tc(e,a)){mn(e,o,a.under),o.sprint=!0;const l=Math.hypot(o.mx,o.mz)||1;o.mx/=l,o.mz/=l}else mn(e,o,a.start);return o}const th={metric:"km/h and metres",imperial:"mph and feet"};let Ac=!1;const Yd=i=>{Ac=i==="imperial"},I0=i=>Ac?`${Math.round(i*2.23694)} mph`:`${Math.round(i*3.6)} km/h`,fo=i=>Ac?`${(i*3.28084).toFixed(1)} ft`:`${i.toFixed(1)} m`,jl=i=>Ac?i<.6?`${Math.round(i*39.3701)} in`:fo(i):i<1?`${Math.round(i*100)} cm`:fo(i),Ma={spike:{title:"Spike",goal:"Your setter puts it up. Run in, jump, and hit the ring."},pass:{title:"Pass",goal:"Get behind the serve, stop, and pass to the ring."},set:{title:"Set",goal:"Get under the ball, hold F, pick a side with A or D, release."},attack:{title:"Pass + Spike",goal:"Pass the serve to your setter, then attack."},serve:{title:"Serve",goal:"Hit the ring. Left click, F to toss a float, Space for a jump serve."}},Kd={stand:"Standing",float:"Float",jump:"Jump"},Us={x:1.2,z:1.3},Fl=1.1,Qa={x:1.5,z:et.halfLength+1.1};class N0{constructor(e,t=Math.random){this.name=e,this.rnd=t;const n=e==="set"?{x:1.2,z:2.4}:e==="spike"?{x:-2.2,z:4.2}:e==="serve"?Qa:{x:-1,z:5.4};this.w=Wa([ya(0,0,n.x,n.z),ya(1,0,Us.x,Us.z)]),this.nextTarget()}name;rnd;w;target={x:0,z:-5.5};attempts=0;made=0;streak=0;best=0;wait=1;touches=[];ended=!1;onResult=()=>{};get title(){return Ma[this.name].title}get goal(){return Ma[this.name].goal}get involved(){return this.name!=="serve"||!!(qi(this.w)??Ei(this.w))}kind="stand";tried={stand:[0,0],float:[0,0],jump:[0,0]};get board(){return this.name==="serve"?{big:`${this.made} / ${this.attempts}`,small:Object.keys(Kd).map(e=>`${Kd[e]} ${this.tried[e].join("/")}`).join("  ")}:{big:`${this.made} / ${this.attempts}`,small:`Streak ${this.streak}   Best ${this.best}`}}get attacking(){return this.name==="spike"||this.name==="attack"}get attackPhase(){return this.name==="spike"||this.name==="attack"&&this.touches.includes(0)}get next(){const e=this.touches.length;return!this.w.live||this.ended?null:this.name==="serve"?Ei(this.w)?"float":qi(this.w)?"spike":null:e===0?this.name==="spike"?null:this.name==="set"?"set":"pass":this.attacking&&this.touches[e-1]===1?"spike":null}myspot(e){const t=this.touches.length;return this.w.live&&!this.ended&&t===0&&this.name!=="spike"&&this.name!=="serve"?this.standSpot(e):null}standSpot(e){const t=ho(this.w.ball),n=this.touches[this.touches.length-1],s=this.touches.length,r=()=>Ct(t,Ue.radius)?.pos??null;if(this.ended||t.pos.y<.5)return null;if(this.name==="serve")return s?r():null;const o=this.name==="set"?"set":this.name==="pass"?"pass":this.name==="spike"?s===0?"botset":n===1?"spike":null:s===0?"pass":s===1&&n===0?"botset":n===1?"spike":null;if(!o||s>0&&!this.attacking)return r();const a=o==="pass"?Ot.height:o==="spike"?Ke.reach+Qe.jumpBase:He.height,l=Ct(t,a)?.pos;if(!l)return r();const c=o==="pass"?Ot.forward:o==="spike"?Ke.forward:o==="set"?He.forward:0,h=this.w.players[0],u=h.pose==="hands"?Math.sign(h.aim):If(h.team,e),f=o==="pass"?t.vel.x:o==="set"?-u:-Math.sin(e),d=o==="pass"?t.vel.z:o==="set"?0:Math.cos(e),p=Math.hypot(f,d)||1;return{x:l.x+f/p*c,z:l.z+d/p*c}}setSpot={x:-3,z:1.15};pickSetSpot(){const e=this.w.players[0].pos.x,t=Us.x,n=e<t?-1:1;this.setSpot={x:me(Math.abs(e-t)<1.6?t+n*1.6:e,-3.4,3.4),z:1.15}}spikeGuide(){if(this.name==="serve")return qi(this.w)?Of(this.w,this.w.players[0]):null;if(!this.w.live||this.ended||!this.attackPhase)return null;const e=this.touches.length;return this.touches[e-1]===1?Wi(this.w,this.target):e===(this.name==="spike"?0:1)?er(this.setSpot,this.target):null}needed(e){if(this.name==="serve")return e==="serve"||e==="float"||e==="jump"?Jn(e,-this.target.z):null;if(e==="spike"||e==="tip")return this.attacking?Jn(e,-this.target.z):null;const t=this.w.players[0].pos,n=this.name==="attack"?Us:this.target;return this.name==="spike"?null:Jn(e,Math.hypot(n.x-t.x,n.z-t.z))}range(e,t){return e+(t-e)*this.rnd()}nextTarget(){this.target=this.name==="serve"?{x:this.range(-2.7,2.7),z:this.range(-6.6,-4.4)}:this.attacking?{x:this.range(-2.8,2.8),z:this.range(-6.8,-5)}:this.name==="pass"?{...Us}:{x:this.rnd()<.5?-3:3,z:1.1}}feed(){const e=this.w,t=e.ball=Ir();if(e.boost=Cf(),this.touches=[],this.ended=!1,this.nextTarget(),this.pickSetSpot(),this.name==="serve"){const a=e.players[0];a.pos.z<et.halfLength&&(a.pos={...Ie(me(a.pos.x,-et.width/2,et.width/2),0,Qa.z)},a.vel=Ie()),a.serve="stand",e.live=!1,e.held=0;return}if(e.live=!0,this.name==="spike"||this.name==="set"){t.pos=Ie(this.range(-1,1),1.2,7.4);const a=this.name==="spike"?Us:{x:this.range(0,2),z:this.range(1.2,2.6)};t.vel=Nr(t.pos,Ie(a.x,He.height,a.z),4.6);return}const n=e.players[0].pos,s=Ie(me(n.x+this.range(-1.8,1.8),-3.3,3.3),.85,me(n.z+this.range(-1.5,1),3.8,7));t.pos=Ie(this.range(-2.5,2.5),2.7,-8.6);let r=this.range(15,17.5),o=Vi(t.pos,s,r,0);for(;(o.netY??0)<et.netHeight+.35&&r>11.5;)o=Vi(t.pos,s,r-=.4,0);t.vel=o.vel,t.wobble=1,t.seed=this.range(0,6)}finish(e,t){if(!this.ended){if(this.ended=!0,this.wait=1.5,this.attempts++,this.name==="serve"){const n=this.tried[this.kind];n[1]++,e&&n[0]++}e?(this.made++,this.streak++,this.best=Math.max(this.best,this.streak)):this.streak=0,this.onResult({good:e,text:t})}}botInput(e){const t=this.w,n=t.players[1],s=this.touches[this.touches.length-1];if(!this.ended&&(this.name==="spike"?this.touches.length===0:this.name==="attack"&&s===0&&this.touches.length===1)&&t.live)return ou(t,n,this.setSpot,e.apex);const o=Ut();return o.yaw=Pi(n.pos,t.players[0].pos),mn(n,o,this.name==="spike"||this.name==="attack"?Us:{x:-5.4,z:5},!1),o}demoServe(){const e=this.w,t=e.players[0],n=Ut(),s=["stand","float","jump"][this.attempts%3];return n.yaw=Pi(t.pos,this.target),this.held=e.held===0?this.held+qt:0,qi(e)?P0(e,t,this.target):Ei(e)?C0(e,t,this.target):(e.held!==0||(s==="jump"?n.jump=this.held>.8:s==="float"?n.set=this.held>.8&&this.held<.85:n.hit=this.held>.8&&this.held<.8+Jn("serve",-this.target.z)*an.serve.full),n)}held=0;demoInput(){if(this.name==="serve")return this.demoServe();const e=this.w.players[0],t=Ut();t.yaw=Pi(e.pos,this.target);const n=this.name==="spike"?{x:-2.2,z:4.2}:this.name==="set"?{x:1.2,z:2.4}:{x:-1,z:5.4};return!this.w.live||this.ended?(mn(e,t,n,!1),t):this.name==="set"?this.touches.length?t:ou(this.w,e,this.target,He.apexDefault):this.name!=="spike"&&!this.touches.length?kl(this.w,e,Us):this.name==="pass"?t:this.touches[this.touches.length-1]===1?Ec(this.w,e,this.target):(mn(e,t,this.spikeGuide()?.start??{x:-2.2,z:4.2}),t)}tick(e,t){const n=this.w;if(this.name==="serve"){const r=n.players[0];this.ended&&r.grounded?(e={...Ut(),yaw:e.yaw},r.pos.z<Qa.z-.1&&mn(r,e,{x:r.pos.x,z:Qa.z})):(n.held===0||qi(n)||Ei(n))&&(this.kind=r.serve)}(!n.live&&n.held===null||this.ended)&&(this.wait-=t,this.wait<=0&&this.feed()),Df(n,[e,this.botInput(e)],t);const s=n.events;n.events=[];for(const r of s)if(r.type==="touch"){if(this.touches.push(r.player),this.name==="attack"&&r.player===0&&this.touches.length===1&&this.pickSetSpot(),r.player===0&&!this.attacking&&this.name!=="serve"&&!this.ended){const o=Ct(n.ball,this.name==="pass"?He.height:2.9),a=o?Math.hypot(o.pos.x-this.target.x,o.pos.z-this.target.z):99;this.finish(a<Fl,a<Fl?"On target":a<20?`${fo(a)} off`:"Shanked")}}else if(r.type==="surface"&&r.surface==="floor"&&!this.ended){const{x:o,z:a}=r.pos,l=Ue.radius;this.touches.includes(0)?a>0?this.finish(!1,this.name==="serve"||this.attackPhase&&this.touches[this.touches.length-1]===0&&this.touches.length>1?"Into the net":"Dropped"):Math.abs(o)>et.width/2+l||a<-et.halfLength-l?this.finish(!1,"Out"):this.finish(!0,Math.hypot(o-this.target.x,a-this.target.z)<Fl?"Bullseye":"In"):this.finish(!1,this.name==="serve"?"Missed the toss":"No touch")}return s}}const jd=.8;class D0{constructor(e){this.s=e}s;get mine(){return this.s.phase==="rally"&&this.s.plan?.actor===0?this.s.plan.kind:null}get tossed(){return qi(this.s.w)?.id===0}get floating(){return Ei(this.s.w)?.id===0}get next(){return this.floating?"float":this.tossed?"spike":{pass:"pass",free:"pass",set:"set",hit:"spike",leave:null}[this.mine??"leave"]}get involved(){return this.tossed||this.floating||this.mine!==null&&this.mine!=="leave"}get close(){const{w:e}=this.s;if(!v0(e,e.players[0]))return!1;const t=Ct(ho(e.ball),Ue.radius)?.pos;return!!t&&(Math.abs(t.x)>e.court.width/2-jd||Math.abs(t.z)>e.court.halfLength-jd)}get say(){const{phase:e,server:t,plan:n,names:s,crew:r}=this.s,o=r?void 0:s?.[1];if(e==="serve")return t===0?"Your serve! Hold left click, F to toss a float, or Space for a jump serve":r?.switchTo?`After the serve, switch to the ${r.switchTo}`:"";if(this.floating)return"Hold F, and let go as it drops to your hand";if(this.tossed)return"Run in, jump, and let go as you meet it";if(r?.moved){const u=`Rotate! You're ${r.moved}`;return t===0?`${u}, and you serve`:r.moved==="at the net"?`${u}. You set and block`:r.sets?`${u}. ${r.moved.startsWith("back")?"Run in to set":"You set"}`:u}if(e!=="rally"||!n)return"";const{team:a,actor:l,kind:c}=n;if(a===1){const u=this.s.w.players[0],f=this.s.mateBlocks?"I'll block":"";return c!=="hit"||u.pos.z<2.5||!u.grounded?f&&`${f}, you cover`:_c(u)?"Ready! Press the way it goes":`${f&&`${f}. `}Get in place, then hold left click to dig`}if(c==="leave")return"Out! Let it go";const h=s?.[l];if(l!==0&&r&&h&&c!=="set")return`${h}'s ball${c!=="pass"?". Cover them":r.youSet?". You set next":". Get ready to hit"}`;if(l!==0&&r)return c==="set"?r.foil?`Set's going to ${r.foil}. Run in and jump to fake`:r.yours?"Get ready to hit":"Cover the hitter":c==="pass"?`Mine! ${r.youSet?"You set next":"Get ready to hit"}`:"Mine! Cover me";if(l===0&&c==="set"&&r?.limit==="libero")return"Yours! Bump it, or set from behind the 3 m line";if(l===0&&(c==="hit"||c==="free")){if(r?.low)return"Off your libero's set: keep it below the net's height";if(r?.limit==="libero")return"Bump it over: a libero can't spike";if(r?.over)return"You're over the 3 m line: bump it, or jump from behind it";if(r?.limit)return"Back row: jump from behind the 3 m line"}return l===0&&this.close?"Yours! In or out?":l!==0?c==="set"?"Get ready to hit":o?`${o}'s ball${c==="pass"?". You set next":""}`:c==="pass"?"Mine! You set next":"Mine!":{pass:"Yours! Pass it",set:r?"Yours! Set a hitter":o?`Set it to ${o}`:"Set it to me",hit:"Hit it!",free:"Get it over the net"}[c]}myspot(e){const t=this.mine;if(t!=="pass"&&t!=="set"&&t!=="free")return null;const n=ho(this.s.w.ball),s=Ct(n,t==="set"?He.height:Ot.height)?.pos;if(!s)return null;if(t==="set"){const o=this.s.w.players[0],a=o.pose==="hands"?Math.sign(o.aim):If(0,e);return{x:s.x-a*He.forward,z:s.z}}const r=Math.hypot(n.vel.x,n.vel.z)||1;return{x:s.x+n.vel.x/r*Ot.forward,z:s.z+n.vel.z/r*Ot.forward}}spikeGuide(){const e={x:0,z:-5.5},{w:t,phase:n,plan:s,setSpot:r,crew:o}=this.s;return this.tossed?Of(t,t.players[0]):this.mine==="hit"?Wi(t,e):n==="rally"&&s?.team===0&&s.actor!==0&&s.kind==="set"?er(o?.lane??r,e):null}needed(e){const{w:t,crew:n,setSpot:s}=this.s,r=t.players[0].pos,o=t.players[1].pos;return e==="pass"?this.mine==="free"?Jn("pass",r.z+5):Jn("pass",ut(r,n?.passTo??{x:me(o.x*.45,-1.2,1.2),z:1.7})):e==="set"?Jn("set",Math.max(1.7,Math.abs((n?s.x:o.x<r.x?-2.7:2.7)-r.x))):e==="serve"||e==="float"?Jn(e,7,t.court):null}}const ni=(i,e)=>i<e?0:1,Jd=new Map;function Bi(i,e){const t=e*2+i;let n=Jd.get(t);return n||Jd.set(t,n=Array.from({length:e},(s,r)=>i*e+r)),n}function pi(i,e,t){const n=i%t,s=e%t;return(ni(i,t)^ni(e,t))*t+(n===s?0:n===0?s:n)}const U0=(i,e,t,n)=>pi(pi(i,e,n),pi(t,e,n),n),O0=(i,e,t,n)=>pi(pi(i,pi(t,e,n),n),e,n),po={setter:{title:"Setter",short:"S"},outside:{title:"Outside",short:"OH"},middle:{title:"Middle",short:"MB"},opposite:{title:"Opposite",short:"OPP"},libero:{title:"Libero",short:"L"}},Ov=["setter","outside","middle","opposite","outside","middle"];function Zd(i="setter"){const e=["setter","outside","middle","opposite","outside","libero"],t=e.indexOf(i);return[e[0],e[t]]=[e[t],e[0]],e}function kv(i,e,t){const n=Ov[i];return n==="middle"?t.indexOf(e?"middle":"libero"):n==="outside"&&i===4?t.lastIndexOf(n):t.indexOf(n)}const Qd=()=>({kills:0,attacks:0,aces:0,serves:0,blocks:0,digs:0,assists:0,errors:0,other:0,fastest:{spike:0,serve:0},contact:{pass:{n:0,quality:0},set:{n:0,quality:0},spike:{n:0,quality:0}}}),k0=i=>i.kills+i.aces+i.blocks+i.other,el=i=>i?.kind==="spike"||i?.kind==="tip",Fv=["Double touch","Four touches","Back-row block","Back-row attack","Libero attack","Attacked a libero set","Blocked the serve","Attacked the serve","Under the net","Outside the antenna"];class F0{constructor(e){this.size=e,this.lines=Array.from({length:e*2},Qd)}size;lines;rallies=0;longest=0;given=[0,0];partial=!1;rally=null;event(e){if(e.type!=="touch"||e.fix)return;if(e.kind==="serve")this.rally=[];else if(!this.rally)return;const t=this.lines[e.player],n={player:e.player,team:ni(e.player,this.size),kind:e.kind,quality:e.quality},s=e.kind==="tip"?"spike":e.kind;this.keptUp(),this.rally.push(n),s==="spike"&&t.attacks++,s==="serve"&&t.serves++,(s==="pass"||s==="set"||s==="spike")&&(t.contact[s].n++,t.contact[s].quality+=e.quality),(e.kind==="spike"||e.kind==="serve")&&(t.fastest[e.kind]=Math.max(t.fastest[e.kind],e.speed))}facing(e){const t=this.rally,n=t[e].team;let s=e-1;for(;s>=0&&t[s].team===n&&t[s].kind==="block";)s--;return s>=0&&t[s].team!==n&&(el(t[s])||t[s].kind==="serve"||t[s].kind==="block")?t[s]:null}keptUp(){const e=this.rally,t=e.length-1;t>=0&&e[t].kind==="pass"&&el(this.facing(t)??void 0)&&this.lines[e[t].player].digs++}point({winner:e,reason:t,by:n}){const s=this.rally;if(this.rally=null,t==="Missed the serve"&&n!==void 0&&n>=0){this.rallies++,this.given[e]++,this.lines[n].errors++,this.lines[n].serves++;return}if(!s?.length)return;this.rallies++,this.longest=Math.max(this.longest,s.length),this.rally=s;const r=s.length-1,o=s[r],a=this.lines,l=(c,h)=>{const u=a[c.player];if(el(c)){u.kills++;const f=s[h-1];f&&f.team===c.team&&f.kind!=="block"&&a[f.player].assists++}else c.kind==="serve"?u.aces++:c.kind==="block"?u.blocks++:u.other++};if(o.team===e)this.keptUp(),l(o,r);else{const c=t==="Dropped"&&o.kind==="pass"&&o.quality>.6,h=Fv.includes(t)||c?null:this.facing(r);c&&this.keptUp(),h?(l(h,s.lastIndexOf(h)),o.kind!=="block"&&a[o.player].errors++):(this.given[e]++,(t!=="Dropped"||el(o)||o.kind==="serve")&&a[o.player].errors++)}this.rally=null}team(e){const t=Qd();return this.lines.forEach((n,s)=>{if(ni(s,this.size)===e)for(const r of["kills","attacks","aces","serves","blocks","digs","assists","errors","other"])t[r]+=n[r]}),t}}const zl={easy:{react:.42,timing:.07,aim:1.25,sense:.15,pace:.8,block:.3,read:[.06,.06,.06],serves:[.1,0],risk:[.16,.06]},normal:{react:.28,timing:.032,aim:.65,sense:.55,pace:.92,block:.65,read:[0,.17,.17],serves:[.45,.08],risk:[.18,.05]},hard:{react:.17,timing:.018,aim:.35,sense:.95,pace:1,block:.95,read:[0,0,.27],serves:[.4,.4],risk:[.2,.04]}},tl={slow:.2,misread:1.2,lean:.2,dodge:.7},nh={slow:.75,quick:.5},Or={inside:.7,outside:.6,off:[.06,.11]},as={any:.02,pace:.3,float:.05,slow:15,fast:19,off:[.26,.42]},zv=.12,z0={easy:{fast:0,decoy:0,back:0},normal:{fast:.35,decoy:.35,back:.2},hard:{fast:.7,decoy:.75,back:.45}},$n={run:.45,from:5.5,reach:3.6,watch:.4,near:4.2,before:.45,after:.75,hold:.7,wary:.8,sharp:.35,honest:.35,least:.1},ep={middle:3.6,side:4.05},Oi=(i,e)=>{let t=i[0],n=1/0;for(const s of i){const r=e(s);r<n&&(n=r,t=s)}return t},ih=i=>i>=0?0:1,Gt=i=>i===0?1:-1,tp=(i,e,t=0)=>Math.abs(e.x)<=i.width/2+t&&Math.abs(e.z)<=i.halfLength+t,wr={2:[[-2,5.1],[2,5.1]],3:[[2.3,5.9],[.9,2.3],[-2.3,5.9]],4:[[2.3,6.3],[2.2,2.5],[-2.2,2.7],[-2.3,6.3]],5:[[3,6],[2.2,2.5],[-2.2,2.7],[-3,6],[0,7]],6:[[3,6.1],[3,2.7],[0,2.4],[-3,2.7],[-3,6.1],[0,7.1]]},ps=3,np=(i,e)=>wr[i][e][1]<ps,Bv={front:{outside:[-3,2.4],middle:[0,1.8],opposite:[3,2.4],setter:[3,2.4],libero:[-3,6.1]},back:{libero:[-3,6.1],outside:[0,7.1],opposite:[3,6.1],setter:[3,6.1],middle:[0,1.8]}},lu=1,Hv={3:["back right","at the net","back left"],4:["back right","front right","front left","back left"],5:["back right","front right","front left","back left","back middle"],6:["back right","front right","front middle","front left","back left","back middle"]},B0=Object.keys(wr).map(Number),H0=([i,e],t)=>({x:i*Gt(t),z:e*Gt(t)});function cu(i,e,t,n=2,s=i%n){const r=H0(wr[n][s],ni(i,n));return t!=="over"&&e===i?{x:r.x*.7,z:Math.sign(r.z)*(To(n).halfLength+rn.behind+.3)}:r}const Gv=(i,e,t)=>t===2?i%2:(i-e[ni(i,t)]+2*t)%t,Vv=(i,e)=>Bi(0,i).map(t=>({id:t,x:wr[i][e[t]][0],z:wr[i][e[t]][1]}));function G0(i){return{youSet:i.setter===0,lane:i.lane??i.setSpot,passTo:{x:.9,z:1.7},moved:i.rotated?Hv[i.size][i.spot]:null,sets:i.spot===lu,switchTo:null,foil:i.hitter!==0&&i.lane?i.names?.[i.hitter]??"your teammate":null,yours:i.hitter===0}}function V0(i,e,t){const n={...Ut(),yaw:e.yaw,apex:e.apex};return mn(i,n,t),n}const sh=(i,e)=>i*e*1.15;class Ao{constructor(e,t=Math.random,n=2,s="outside",r=!1){this.level=e,this.rnd=t,this.size=n,this.long=r,this.tally=new F0(n),this.youSet=s==="setter"&&n>2&&n<6;const o=Array.from({length:n*2},(l,c)=>c),a=zl[e==="easy"||n>2&&e==="normal"?"normal":"hard"];n===6&&(this.roles=[...Zd(s),...Zd()]),this.turn=[0,n-1],this.line(),this.server=this.at(0,0),this.w=Wa(o.map(l=>{const c=this.base(l);return ya(l,ni(l,n),c.x,n===2?Math.sign(c.z)*5:c.z)}),To(n)),this.tricks=o.map(l=>z0[l<n&&e==="hard"?"normal":e]),this.skills=o.map(l=>l===0?zl.normal:l<n?a:zl[e]);for(const l of this.liberos){const c=this.skills[l];this.w.players[l].libero=!0,this.skills[l]={...c,react:c.react*Ss.react,read:c.read&&[0,0,c.read[2]+Ss.read],shank:Ss.shank}}this.used=o.map(Ut)}level;rnd;size;long;title="You vs CPU";target=null;w;score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};count=0;last=-1;lastTeam=0;lastKind="serve";netSince=!1;trail=[];wait=.6;prevZ=0;served=0;serveAim=null;read=null;skills;humans=new Set([0]);stats={touches:0,rallies:0,reasons:{}};tally;onPoint=()=>{};onFeint=()=>{};onFake=()=>{};roles=[];turn;spots=[];jumpedFrom=[];youSet;tricks;runsIn(e){return this.size===6||this.youSet&&e===0}roll(){return this.rnd()+this.rnd()+this.rnd()-1.5}spread(e){return sh(e,this.roll())}team(e){return ni(e,this.size)}mates(e){return Bi(this.team(e),this.size).filter(t=>t!==e)}get wide(){return this.w.court.width/et.width}get extra(){return this.w.court.halfLength-et.halfLength}at(e,t){const n=(this.turn[e]+t)%this.size;return e*this.size+(this.size===6?kv(n,np(6,t),this.roles.slice(e*6,e*6+6)):n)}line(){for(const e of[0,1])for(let t=0;t<this.size;t++)this.spots[this.size===2?e*2+t:this.at(e,t)]=t}atNet(e){return this.size>2&&np(this.size,this.spots[e])}limited(e){return this.size===6&&!this.atNet(e)}setterOf(e){return this.size===6?e*6+this.roles.slice(e*6,e*6+6).indexOf("setter"):this.runsIn(e)?0:this.at(e,lu)}base(e){const t=this.team(e),n=this.phase==="rally"&&!(this.lastKind==="serve"&&this.lastTeam!==t);return H0(this.size===6&&n?this.post(e):wr[this.size][this.spots[e]],t)}post(e){return Bv[this.atNet(e)?"front":"back"][this.roles[e]]}home(e){return cu(e,this.server,this.phase,this.size,this.spots[e])}get formation(){return this.size===2?null:Bi(0,this.size).map(e=>{const[t,n]=wr[this.size][this.spots[e]],[s,r]=this.size===6?this.post(e):[t,n];return{id:e,x:t,z:n,role:this.roles[e]&&po[this.roles[e]].short,then:Math.abs(s-t)>1?{x:s,z:r}:void 0}})}roleOf(e){return this.roles[e]}low=!1;sets=[0,0];ended=!1;get liberos(){return this.roles.flatMap((e,t)=>e==="libero"?[t]:[])}reaction(e){if(this.lastKind!=="spike")return e.react;const t=e.read?.[this.size===2?0:this.size<6?1:2]??0;return t&&this.rnd()<t?zv:e.react+(this.size>2?tl.slow:0)}trace=[];sight(e){const t=this.w.ball,n=this.skills[e].sense;if(!t.wobble)return t;const s=Math.min(this.trace.length-1,Math.round((nh.slow+(nh.quick-nh.slow)*n)/qt));if(s<1)return ho(t);const r=ho(this.trace[this.trace.length-1-s]),o={...r,pos:{...r.pos},vel:{...r.vel}};for(let a=0;a<s;a++)ns(o,qt);return o}watcher(e){const t=Bi(e,this.size);return t.filter(n=>!this.humans.has(n)).pop()??t[this.size-1]}think(){const e=Ct(this.w.ball,Ue.radius)?.pos,t=e&&this.w.ball.wobble?this.sight(this.watcher(ih(e.z))):this.w.ball,n=t===this.w.ball?e:Ct(t,Ue.radius)?.pos;if(!n||this.phase!=="rally"){this.plan=null;return}const s=ih(n.z),r=s!==this.lastTeam,o=r?0:this.count;if(!r&&this.lastKind==="serve"||o>=3){this.plan=null;return}const a=x=>this.skills[x],l=Ct(t,Ot.height)?.pos??n;let c;if(o===0)c=Oi(Bi(s,this.size),x=>ut(this.w.players[x].pos,l)+ut(this.base(x),l)*.35+(this.runsIn(s)&&x===this.setterOf(s)?1.2:0)),this.setter=this.pickSetter(c);else if(o===1)c=Oi(this.mates(this.last),x=>ut(this.w.players[x].pos,l)-(x===this.setter?this.size>3?3.5:2.5:0));else{const x=Wi(this.w,{x:0,z:-Gt(s)*5.5})?.takeoff??l;c=Oi(this.mates(this.last),m=>ut(this.w.players[m].pos,x)-(m===this.hitter?1.5:0)+(this.limited(m)?2:0))}const h=a(c),u=Gt(s),f=this.w.players[c],d={team:s,actor:c,kind:"pass",at:this.w.time+(r?this.reaction(h):h.react*.4),target:{x:0,z:0},shot:"spike",early:this.spread(h.timing)};if(o===0)r&&!tp(this.w.court,n,Ue.radius+.25-h.sense*.15+this.spread(.35*(1-h.sense)))&&(this.lastKind==="serve"&&this.humans.has(c)?d.out=!0:d.kind="leave"),r&&this.lastKind==="serve"&&(d.early+=this.misread(h)),d.target={x:this.passTo(c).x+this.spread(h.aim*.5),z:u*1.7+this.spread(h.aim*.4)};else if(o===1)this.pickAttack(f),d.kind="set",d.target={x:me(this.setSpot.x+this.spread(h.aim*.35),-3.7*this.wide,3.7*this.wide),z:this.setSpot.z};else{const x=this.size>2?Wi(this.w,{x:0,z:-u*5.5}):null;x&&x.t<1.15&&(d.at=this.w.time);const m=this.chooseShot(f,h),g=Wi(this.w,m.at,this.runTo(s,m.at)),v=g&&g.under,M=g?ut(f.pos,g.takeoff)/(Qe.sprint*h.pace)+.12-g.jumpIn:9,y=!this.limited(c)||!!g&&this.roles[c]!=="libero"&&g.takeoff.z*u>ps+.4,b=v&&y&&!this.low&&M<.22&&Math.abs(v.x)<4.8*this.wide&&v.z*u>.4&&v.z*u<4.2;d.kind=b?"hit":"free",d.shot=m.kind,d.target=b?{x:m.at.x+this.spread(h.aim),z:m.at.z+this.spread(h.aim)}:{x:this.spread(2.2),z:-u*(5.2+this.spread(1.2))},d.early=this.spread(h.timing)*1}this.plan=d,this.adjusted=!1;const p=1-s;(this.size===2?d.kind==="set":d.kind==="hit")?this.prepareDefense(p,this.size===2?this.hitter:c):d.kind!=="hit"&&(this.read=null)}misread(e){const t=this.w.ball,n=me((Math.hypot(t.vel.x,t.vel.y,t.vel.z)-as.slow)/(as.fast-as.slow),0,1),s=as.any+as.pace*n+as.float*Math.min(1,Math.abs(t.wobble)/At.most);return this.rnd()<s*(1.6-e.sense)*(e.shank??1)?as.off[0]+(as.off[1]-as.off[0])*this.rnd():0}pickSetter(e){const t=this.setterOf(this.team(e));return t!==e?t:Oi(this.mates(e),n=>ut(this.w.players[n].pos,{x:0,z:Gt(this.team(n))*1.7})+(this.roles[n]==="libero"||this.roles[n]==="middle"?1.5:0))}passTo(e){const t=Gt(this.team(e));return this.size>2?{x:t*.9,z:t*1.7}:{x:me(this.w.players[this.setter].pos.x*.45,-1.2,1.2),z:t*1.7}}hitters(e){const t=this.w.players,n=this.team(e),s=Gt(n),r=this.mates(e);if(this.size===6)return new Map(r.filter(a=>this.atNet(a)).map(a=>[a,Math.sign(this.post(a)[0])*s]));const o=r.sort((a,l)=>t[a].pos.z*s-t[l].pos.z*s+(this.atNet(l)?3:0)-(this.atNet(a)?3:0)).slice(0,3).sort((a,l)=>t[a].pos.x-t[l].pos.x);return new Map(o.map((a,l)=>[a,l===0?-1:l===o.length-1?1:0]))}pickAttack(e){const t=this.w.players,n=this.size===2?null:this.hitters(e.id),s=n?[...n.keys()]:this.mates(e.id),r=this.skills[e.id];this.lanes=new Map(s.map(a=>[a,this.spotFor(t[a],e,n?.get(a))])),this.hitter=s.length===1?s[0]:Oi(s,a=>{const l=this.lanes.get(a),c=Math.min(3,...t.filter(h=>h.team!==e.team&&Math.abs(h.pos.z)<2).map(h=>Math.abs(h.pos.x-l.at.x)));return(l.apex-He.apexDefault)*1.2-r.sense*c*.5-this.rnd()*1.6-(this.humans.has(a)?this.size>3?.6:.4:0)});const o=this.lanes.get(this.hitter);this.setSpot=o.at,this.setApex=o.apex,this.behind=!1,this.decoy=null,n&&this.deceive(e,n)}deceive(e,t){const n=Ct(this.w.ball,He.height),s=Gt(e.team),r=c=>t.get(c)===0?ep.middle:ep.side;if(!n||n.t<.6||ut(n.pos,{x:s*.9,z:s*1.7})>1.7)return;const o=c=>!this.humans.has(c)&&this.lanes.get(c).ready;o(this.hitter)&&this.rnd()<this.tricks[this.hitter].fast&&(this.setApex=r(this.hitter)),this.rnd()<this.tricks[e.id].back&&(this.behind=!0);const a=[...t.keys()].filter(c=>c!==this.hitter&&o(c));if(!a.length)return;const l=Oi(a,c=>Math.abs(t.get(c)));this.rnd()<this.tricks[l].decoy&&(this.decoy={id:l,at:this.lanes.get(l).at,after:au(r(l)),hit:this.w.time+n.t+au(r(l))})}behind=!1;decoy=null;bluff=null;setAt=0;lured=null;belief=new Map;threat(e){const t=Math.abs(this.w.players[e].pos.z);return this.size>2&&this.humans.has(e)&&this.roles[e]!=="libero"&&!(this.limited(e)&&t<ps)}feint(e){const t=this.w.players[e],n=this.plan,s=this.w.time;if(!(!this.threat(e)||n?.team!==this.team(e)||n.actor===e||t.runUp<$n.run||Math.abs(t.pos.z)>$n.near))if(n.kind==="set"){const r=Ct(this.w.ball,He.height);r&&r.t<$n.before&&(this.bluff={id:e,at:s})}else n.kind==="hit"&&s-this.setAt<$n.after&&this.commit(e)}lure(){const e=this.w,t=this.plan,n=this.read;if(this.size===2||this.lured||!n||t?.kind!=="hit"||e.time-this.setAt>$n.watch)return;const{hitter:s,by:r,fooled:o}=n,a=this.bluff&&e.time-this.bluff.at<$n.before+.1?this.bluff.id:-1;for(const l of this.humans){const c=e.players[l],h=Math.abs(c.pos.z),u=c.grounded&&h<$n.from&&-c.vel.z*Gt(this.team(l))>$n.run*Qe.sprint;if(this.team(l)===r||l===s||l===this.last||!this.threat(l)||!(u||l===a)||Math.abs(c.pos.x-this.setSpot.x)<1.2)continue;const f=Bi(r,this.size).filter(x=>{const m=e.players[x];return!this.humans.has(x)&&this.atNet(x)&&m.grounded&&!o.has(x)&&Math.abs(m.pos.x-c.pos.x)<$n.reach});if(!f.length)continue;const d=this.belief.get(l)??1,p=f.filter(x=>this.rnd()<(.95-.35*this.skills[x].sense)*d);p.forEach((x,m)=>o.set(x,{x:c.pos.x+(m?(Math.sign(e.players[x].pos.x-c.pos.x)||1)*.75*m:0),until:e.time+$n.hold,jump:null})),this.belief.set(l,Math.max($n.least,d*($n.wary-$n.sharp*Math.max(...f.map(x=>this.skills[x].sense))))),this.lured={id:l,ids:p,jumped:!1},l===a&&this.commit(l);return}}commit(e){const t=this.lured,n=this.read?.fooled,s=this.w.time;if(!t||t.id!==e||t.jumped||!n)return;t.jumped=!0;for(const o of t.ids){const a=n.get(o);a&&s<a.until&&n.set(o,{x:a.x,until:s+.85,jump:s+.45})}const r=this.belief.get(e)??1;e===0&&this.onFake(t.ids.length,r),this.onFeint(e,t.ids.length,r)}bite(e){const t=new Map,n=this.w.time,s=this.decoy,r=this.last>=0&&this.lastKind==="set"?this.w.players[this.last]:null;for(const o of Bi(e,this.size)){if(this.humans.has(o)||!this.atNet(o))continue;const a=this.w.players[o],l=.85-.35*this.skills[o].sense;s&&Math.abs(s.at.x-this.setSpot.x)>1.2&&Math.abs(a.pos.x-s.at.x)<2.2&&this.rnd()<l?t.set(o,{x:s.at.x+(t.size?(Math.sign(a.pos.x-s.at.x)||1)*.75*t.size:0),until:s.hit+.35,jump:s.hit}):r&&S0(r)==="back"&&this.rnd()<l&&t.set(o,{x:a.pos.x+Math.sign(r.face.x)*1.5,until:n+.75-.3*this.skills[o].sense,jump:null})}return t}prepareDefense(e,t){const n=Bi(e,this.size),s=this.w.players,r=Gt(e),o=f=>Math.abs(s[f].pos.x-this.setSpot.x),a=[],l=n.filter(f=>!this.humans.has(f)),c=n.some(f=>this.humans.has(f)&&s[f].pos.z*r<2.5);if(this.size<=3){if(l.length&&!c){const f=Oi(l,d=>o(d)+(this.size>2?s[d].pos.z*r:0));this.rnd()<this.skills[f].block&&a.push(f)}}else{const f=l.filter(p=>this.atNet(p)).sort((p,x)=>o(p)-o(x)),d=this.size===6&&Math.abs(this.setSpot.x)<1.6?3:2;f.slice(0,d-(c?1:0)).forEach((p,x)=>{o(p)<4.5&&this.rnd()<this.skills[p].block*(x?.8:1)&&a.push(p)})}const h=this.roll(),u=this.roll();this.setAt=this.w.time,this.read={by:e,hitter:t,blockers:a,eyes:new Map(n.map(f=>{const d=this.skills[this.humans.has(f)?l[0]??n[0]:f];return[f,{error:sh(3.4*(1-d.sense)+(this.size>2?tl.misread:.5),h),late:sh(d.timing*2,u),from:this.size>2?this.w.time+d.react*.6:0}]})),seen:null,fooled:this.size>2?this.bite(e):new Map},this.lured=null}expected(e){const t=this.read,n=this.plan;if(!t)return null;const s=this.w.players[t.hitter],r=n?.actor===t.hitter&&n.kind==="hit"?Wi(this.w,n.target):null,o=r?r.under:this.setSpot;let a={x:0,z:-Gt(s.team)*5.2};r&&!this.humans.has(t.hitter)?a=t.seen??={...n.target}:r&&(a=t.seen??br("spike",o,s.team,this.used[t.hitter].yaw,.75,this.w.court),(s.squat>=0||!s.grounded)&&(t.seen??=a));const{error:l}=t.eyes.get(e);a={x:me(a.x+l,-this.w.court.width/2,this.w.court.width/2),z:me(a.z+l*.4,.5-this.w.court.halfLength,this.w.court.halfLength-.5)};const c=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(a.z)||1);return{at:a,t:r?r.t:9,x:o.x+(a.x-o.x)*c}}used;adjust(e,t){const n=this.plan,s=this.read;this.adjusted=!0;const r=s?.blockers.map(h=>this.w.players[h].pos.x)??[],o=s?.blockers.length?this.w.players[s.blockers[0]]:null;if(!o||this.rnd()>(.25+t.sense*.6)*(this.size>2?tl.dodge:1))return;const a=-Gt(e.team),l=e.pos,c=[-3.1*this.wide,3.1*this.wide,0].map(h=>{const u=a*6,f=Math.abs(l.z)/(Math.abs(l.z)+6);return{x:h,z:u,clear:Math.min(...r.map(d=>Math.abs(l.x+(h-l.x)*f-d)))}}).sort((h,u)=>u.clear-h.clear)[0];c.clear>.45?(n.target={x:c.x+this.spread(t.aim),z:c.z+this.spread(t.aim)},n.shot="spike"):(n.target={x:me(o.pos.x*-.6,-2.5,2.5)+this.spread(t.aim),z:a*(3+this.spread(t.aim*.5))},n.shot="tip")}adjusted=!1;spotFor(e,t,n){const s=Gt(e.team),r=Ct(this.w.ball,He.height)?.pos??t.pos,o=n===0,a=o?r.x>0?-1:1:n??(e.pos.x<r.x?-1:1),l=3.4*this.wide,c=o?r.x+a*1.7:this.humans.has(e.id)?e.pos.x:a*2.7*this.wide;let h=(n!==void 0?(c-r.x)*a:Math.abs(c-r.x))<1.7?r.x+a*1.7:c;Math.abs(h)>l&&(h=Math.abs(r.x+a*1.2)<=3.6*this.wide?me(h,-l,l):r.x-a*1.8);const u={x:h,z:s*1.15},f=er(u,{x:h*.4,z:-s*5.5}).start,d=Ct(this.w.ball,He.height)?.t??.5,p=ut(e.pos,f)/5+(e.pose==="dive"?Fn.duration-e.poseTime:0)-d;return p>.6&&Math.abs(h-e.pos.x)>2.2&&(u.x=Math.abs(r.x-(h+e.pos.x)/2)>1.4?(h+e.pos.x)/2:h),{at:u,ready:p<.1,apex:me(He.apexDefault+Math.max(0,p)*1.8,He.apexDefault,He.apexMax)}}chooseShot(e,t){const n=-Gt(e.team),s=this.w.players.filter(l=>l.team!==e.team);let r={at:{x:0,z:n*5.5},kind:"spike"},o=-9;const a=this.w.court.halfLength/et.halfLength;for(const[l,c,h,u]of[[-3,6.5,"spike",.5],[3,6.5,"spike",.5],[0,6.7,"spike",.3],[-3,4.6,"spike",.3],[3,4.6,"spike",.3],[0,5,"spike",0],[-2.2,2.4,"tip",.9],[2.2,2.4,"tip",.9]]){const f=l*this.wide,d=h==="tip"?c:c*a,p={x:f,z:n*d},x=Math.min(...s.map(g=>ut(g.pos,p))),m=t.sense*(x-u)+(1-t.sense)*(2-Math.hypot(f,d-5)*.4)+this.rnd()*1.6;m>o&&(o=m,r={at:p,kind:h})}return r}bot(e){const t=this.w,n=t.players[e],s=Ut(),r=this.skills[e],o=this.plan,a=this.team(e);if(s.yaw=Pi(n.pos,t.ball.pos),this.phase==="dead"||this.phase==="over")return mn(n,s,this.home(e),ut(n.pos,this.home(e))>2.5),s;if(this.phase==="serve"){if(this.server!==e)return mn(n,s,this.base(e),!1),s;this.serveAim&&t.time-this.serveAim.from>1.4+this.serveAim.hold&&(this.serveAim=null),this.serveAim??=this.chooseServe(e,r);const d=this.serveAim;s.yaw=Pi(n.pos,d.at);const p=t.time-d.from-.9;return d.kind==="jump"?(Math.abs(n.pos.z)-t.court.halfLength<1.1?s.mz=Gt(a):s.jump=p>0,s):(d.kind==="float"?s.set=p>0&&p<.05:s.hit=p>0&&p<d.hold,s)}if(qi(t)===n)return P0(t,n,this.serveAim?.at??{x:0,z:-Gt(a)*5.5},this.serveAim?.early);if(Ei(t)===n)return C0(t,n,this.serveAim?.at??{x:0,z:-Gt(a)*6},this.serveAim?.early);if(n.pose==="serve")return s;const l=o?.team===a&&o.actor===e;if(o&&l&&t.time>=o.at&&o.kind!=="leave"&&!o.out)return this.slow(n,this.play(n,o),r);if(o&&l)return s;const c=this.read?.by===a?this.expected(e):null,h=this.read?.by===a?this.read.fooled.get(e):void 0;if(h&&t.time<h.until)return this.slow(n,h.jump===null?this.shuffle(n,h.x):Kl(n,h.x,h.jump-t.time),r);if(c&&this.read.blockers.includes(e)&&t.time<this.read.eyes.get(e).from)return s;const u=this.decoy;if(u?.id===e&&o?.team===a&&this.count>0&&(!n.grounded||t.time<u.hit))return this.slow(n,L0(n,u.at,this.runTo(a,u.at,u.at.x),u.hit-t.time),r);if(c&&this.read.blockers.includes(e))return this.slow(n,Kl(n,me(c.x+this.shoulder(e),-3.8*this.wide,3.8*this.wide),c.t+.03+this.read.eyes.get(e).late),r);if(this.size>2){const d=this.place(e,c);return mn(n,s,d,ut(n.pos,d)>1.5),this.size>3&&this.steer(n,s),this.slow(n,s,r)}let f=this.base(e);if(c&&this.read.blockers.length&&(f={x:me(c.x*-.45,-2.2,2.2),z:Gt(a)*5.4}),c&&c.t<.1+.35*r.sense&&(this.read.blockers.length||ut(c.at,n.pos)<ut(c.at,this.w.players[this.mates(e)[0]].pos))&&(f={x:f.x+(c.at.x-f.x)*.75,z:f.z+(c.at.z-f.z)*.75}),o&&o.team===a&&o.kind!=="leave"&&t.time>=o.at){const d=Gt(a),p=this.w.players[o.actor];o.kind==="pass"?f={x:o.target.x,z:d*2.2}:o.kind==="set"?f=er(this.setSpot,{x:this.setSpot.x*.4,z:-d*5.5}).start:f={x:me(p.pos.x*-.35,-2,2),z:d*4.4}}return mn(n,s,f,ut(n.pos,f)>1.5),this.slow(n,s,r)}shuffle(e,t){const n=Ut(),s=Gt(e.team);return n.yaw=s===1?0:Math.PI,mn(e,n,{x:me(t,-3.8*this.wide,3.8*this.wide),z:s*.8},!1),n}shoulder(e){const t=this.read.blockers.indexOf(e),n=-Math.sign(this.setSpot.x)||1;return t===0?0:(t===1?n:-n)*.75}runTo(e,t,n=this.setSpot.x){return this.size===2?t:{x:n*.4,z:-Gt(e)*5.5}}place(e,t){const n=this.w,s=n.players,r=this.team(e),o=Gt(r),a=this.plan,l=this.base(e),c=this.skills[e];let h=l;const u=(f,d)=>((f+.5)/d-.5)*n.court.width;if(a?.team===r&&a.kind!=="leave"){const f=this.mates(a.actor).sort((x,m)=>s[x].pos.x-s[m].pos.x),d=f.indexOf(e),p=x=>({x:u(x.indexOf(e),x.length)*.85,z:o*6.3});if(n.time<a.at&&!(this.runsIn(r)&&e===this.setter))h=l;else if(a.kind==="pass"){const x=e===this.setter?void 0:this.size===3?-1:this.hitters(this.setter).get(e);e===this.setter?h={x:this.passTo(a.actor).x,z:o*2.2}:x!==void 0&&(h={x:x*3*this.wide,z:o*(x?4.3:3.6)})}else if(a.kind==="set"){const x=this.lanes.get(e)?.at;h=x?er(x,this.runTo(r,x,x.x)).start:p(f.filter(m=>!this.lanes.has(m)))}else{const x=s[a.actor].pos,m=Oi(f,M=>ut(s[M].pos,x)),g=f.filter(M=>M!==m),v=Oi(g,M=>ut(s[M].pos,x));this.size>3&&e!==m?h=e===v?{x:x.x-(Math.sign(x.x)||1)*2.2,z:o*3.4}:p(g.filter(M=>M!==v)):h=e===m?{x:x.x*.55,z:o*3.3}:{x:u(d,f.length)*.5-x.x*.15,z:o*5.8}}}else if(t){const f=Bi(r,this.size).filter(x=>!this.read.blockers.includes(x)),d=this.size>3?f.filter(x=>this.atNet(x)):[],p=f.filter(x=>!d.includes(x)).sort((x,m)=>s[x].pos.x-s[m].pos.x);if(d.includes(e))return this.clearOf(e,{x:me(l.x*.9,-3.2,3.2),z:o*3.3});h={x:u(p.indexOf(e),p.length)*.95-(this.read.blockers.length?me(t.x*.25,-.8,.8):0),z:o*5.9},t.t<.1+tl.lean*c.sense&&e===Oi(p,x=>ut(s[x].pos,t.at))&&(h={x:h.x+(t.at.x-h.x)*.75,z:h.z+(t.at.z-h.z)*.75})}else this.size>3?a&&a.team!==r&&this.atNet(e)&&(h={x:l.x*.8,z:o*1}):a&&a.team!==r&&e===this.at(r,lu)&&(h={x:me(n.ball.pos.x*.35,-1.5,1.5),z:o*1});return this.clearOf(e,h)}steer(e,t){for(const s of this.mates(e.id)){const r=this.w.players[s].pos,o=e.pos.x-r.x,a=e.pos.z-r.z,l=Math.hypot(o,a);if(l>1.1||l<.01)continue;const c=(1.1-l)*1.3,h=.6*c;t.mx+=(o*c-a*h)/l,t.mz+=(a*c+o*h)/l}const n=Math.hypot(t.mx,t.mz);n>1&&(t.mx/=n,t.mz/=n)}clearOf(e,t){const n=this.w,s=n.players,r=this.team(e);for(const o of this.humans)if(o!==e&&this.team(o)===r&&ut(s[o].pos,t)<1.4){const l=Math.sign(t.x-s[o].pos.x)||Math.sign(s[e].pos.x-s[o].pos.x)||1;t={x:me(s[o].pos.x+l*1.6,-n.court.width/2,n.court.width/2),z:t.z}}return t}claim(){const e=this.plan,t=this.w;if(!(this.size===2||!e||this.phase!=="rally"||e.kind==="leave"||this.humans.has(e.actor)))for(const n of this.humans){const s=t.players[n];if(s.team!==e.team||n===this.last)continue;const r=!s.grounded||s.squat>=0,o=r?e.kind==="hit"?Wi(t,e.target)?.under:null:s.holding?Ct(t.ball,s.latched==="hands"?He.height:Ot.height)?.pos:null;if(!(!o||ut(s.pos,o)>1.3)){e.actor=n,e.kind==="pass"?this.setter=this.pickSetter(n):e.kind==="set"&&this.pickAttack(s);return}}}slow(e,t,n){return e.grounded&&!t.set&&(t.mx*=n.pace,t.mz*=n.pace),t}play(e,t){const n=this.w,s=this.skills[e.id];if(t.kind==="pass"||t.kind==="free"){const c=this.sight(e.id);return kl(c===n.ball?n:{...n,ball:c},e,t.target,t.early)}if(t.kind==="hit"&&e.squat>=0&&!this.adjusted&&this.adjust(e,s),t.kind==="hit"&&e.grounded&&e.squat<0){const c=Wi(n,t.target,this.runTo(t.team,t.target)),h=c?ut(e.pos,c.under)-Qe.sprint*.95*c.t:9;if(!c||c.jumpIn<.05&&(h>.1||ut(e.pos,c.takeoff)>1.1))return t.kind="free",t.target={x:this.spread(2),z:-Gt(this.team(e.id))*5.5},kl(n,e,t.target,t.early)}if(t.kind==="hit")return Ec(n,e,t.target,t.shot,t.early,this.runTo(t.team,t.target));const r=Ct(n.ball,He.height),o=this.humans.has(this.hitter)?Math.max(this.used[this.hitter].apex,this.setApex):this.setApex,a=r?ut(e.pos,r.pos)/(Qe.sprint*s.pace)+.25<r.t||e.pose==="hands"||ut(e.pos,r.pos)<.7&&r.t>.15:!1,l=this.roles[e.id]!=="libero"||Math.abs(r?.pos.z??0)>ps+.4;return a&&l&&Math.abs(r.pos.x-t.target.x)>.8?ou(n,e,t.target,o,t.early,this.behind):kl(n,e,t.target,t.early)}chooseServe(e,t){const n=-Gt(this.team(e)),s=this.w.players.filter(y=>y.team!==this.team(e)),r=this.size<4?s:s.sort((y,b)=>Math.abs(b.pos.z)-Math.abs(y.pos.z)).slice(0,3).sort((y,b)=>y.pos.x-b.pos.x),o=this.size>4&&this.rnd()<.5?1:0,a=this.rnd()<.5*t.sense?(r[o].pos.x+r[o+1].pos.x)/2:(this.rnd()-.5)*5.6*this.wide,[l,c]=this.humans.has(e)?[0,0]:t.serves??[0,0],h=this.rnd(),u=h<c?"jump":h<c+l?"float":"stand",f={x:a+this.spread(t.aim*.6),z:n*me(5+t.sense*1.7+this.extra+this.spread(t.aim*1.1),3,(u==="jump"?7:9)+this.extra)};let d=this.spread(t.timing);const[p,x]=this.humans.has(e)?[0,0]:t.risk??[0,0],{halfLength:m,width:g}=this.w.court,v=this.rnd()-x*(u==="jump"?2:1),M=this.rnd()<.5?-1:1;if(v<0)u==="stand"?f.z=n*(m+2):d=M*(Or.off[0]+(Or.off[1]-Or.off[0])*this.rnd());else if(v<p){const y=Or.outside-(Or.outside+Or.inside)*this.rnd();u==="jump"||this.rnd()<.5?f.x=M*(g/2+y):f.z=n*(m+y)}return{kind:u,early:d,at:f,from:this.w.time,hold:Math.max(.05,Jn("serve",Math.abs(f.z),this.w.court)*an.serve.full)}}setApex=He.apexDefault;rotated=-1;setter=1;hitter=0;lanes=new Map;get goal(){return`${{easy:"Easy",normal:"Normal",hard:"Hard"}[this.level]} opponents. ${this.long?`Best of 3 sets to ${xr.points}`:`First to ${Zo.points}, win by ${Zo.winBy}`}.`}get board(){const[e,t]=this.sets;return{big:`${this.score[0]} - ${this.score[1]}`,small:this.long?`Red ${e}     SETS     ${t} Blue`:"Red        Blue"}}get crew(){if(this.size===2)return null;const e=G0({size:this.size,spot:this.spots[0],rotated:this.rotated===0&&this.phase==="dead",setter:this.setter,hitter:this.hitter,lane:this.lanes.get(0)?.at??null,setSpot:this.setSpot,names:this.names});return{...e,sets:this.setterOf(0)===0,switchTo:this.switchTo,foil:this.roles.length?this.foil:e.foil,limit:this.roles[0]==="libero"?"libero":this.limited(0)?"back":null,over:this.attackLine==="over",low:this.low}}get foil(){return this.hitter===0||!this.lanes.has(0)||this.roles[0]==="libero"?null:`the ${po[this.roles[this.hitter]].title.toLowerCase()}`}get switchTo(){const e=this.formation?.find(n=>n.id===0),t=e?.then;return t&&(this.phase==="serve"||this.phase==="dead")?`${this.atNet(0)?"front":"back"} ${t.x<-1?"left":t.x>1?"right":"middle"}`:null}names;coach=new D0(this);get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){const e=this.coach.spikeGuide();return e&&this.limited(0)&&(this.roles[0]==="libero"||e.takeoff.z<ps)?null:e}get attackLine(){if(this.size!==6)return;const e=this.plan,t=this.w.players[0],n=this.roles[0]==="libero";return this.phase!=="rally"||!this.limited(0)||e?.team!==0||e.kind==="leave"||(n?e.kind!=="set"||e.actor!==0:e.kind==="pass")?"plain":e.actor===0&&(t.grounded?Math.abs(t.pos.z):this.jumpedFrom[0])<ps?"over":"lit"}needed(e){return this.coach.needed(e)}blocks(e){return this.read?.blockers.includes(e)??!1}get mateBlocks(){return this.mates(0).some(e=>this.blocks(e))}demoInput(){return this.bot(0)}get walking(){return this.phase==="dead"&&this.wait<1.2}award(e,t,n=this.w.ball.pos){if(this.phase!=="rally")return;this.phase="dead",this.rotated=e!==this.team(this.server)?e:-1,this.wait=2.2,this.plan=null,this.score[e]++,this.stats.rallies++,this.stats.reasons[t]=(this.stats.reasons[t]??0)+1,e!==this.team(this.server)&&(this.turn[e]=(this.turn[e]+1)%this.size,this.line(),this.server=this.at(e,0));const[s,r]=this.score,o=this.long?this.lastSet?xr.last:xr.points:Zo.points,a=Math.max(s,r)>=o&&Math.abs(s-r)>=Zo.winBy;a&&this.long&&this.sets[e]++,a&&(!this.long||this.sets[e]===xr.sets)?this.phase="over":a&&this.changeSets(),this.tally.point({winner:e,reason:t,by:this.last}),this.onPoint({winner:e,reason:t,by:this.last,path:[...this.trail,{x:n.x,z:n.z}],set:a&&this.long})}get lastSet(){return this.sets[0]+this.sets[1]===2*xr.sets-2}changeSets(){const e=this.lastSet&&this.rnd()<.5?0:1;this.ended=!0,this.wait=xr.between,this.rotated=-1,this.turn=[0,0],this.turn[1-e]=this.size-1,this.line(),this.server=this.at(e,0)}startServe(){const e=this.w;this.phase="serve",this.served=e.time,this.ended&&(this.score=[0,0]),this.ended=this.low=!1,this.serveAim=null,this.count=0,this.last=-1,this.netSince=!1,this.plan=null,this.read=null,this.decoy=null,this.bluff=this.lured=null;for(const t of e.players){t.serve="stand";const n=this.home(t.id);ut(t.pos,n)>.8&&(t.pos.x=n.x,t.pos.z=n.z),t.id===this.server&&(t.charge=0)}e.live=!1,e.held=this.server,e.boost=Cf()}rally(e){const t=this.w.ball;let n=!1;for(const s of e){if(this.phase!=="rally")return;if(s.type==="jump"&&(this.jumpedFrom[s.player]=Math.abs(this.w.players[s.player].pos.z),this.feint(s.player)),s.type==="touch"){const r=this.team(s.player),o=1-r,a=r===this.lastTeam&&this.count>0;if(this.stats.touches++,s.kind==="block"||s.kind==="pass"&&r!==this.lastTeam||s.kind==="pass"&&this.lastKind==="block"||(this.trail=[]),this.trail.push({x:t.pos.x,z:t.pos.z}),a&&s.player===this.last)return this.award(o,"Double touch");if(a&&this.count>=3)return this.award(o,"Four touches");const l=(s.kind==="spike"||s.kind==="tip")&&t.pos.y-Ue.radius>et.netHeight;if(this.size===6&&this.lastKind==="serve"&&r!==this.lastTeam){if(s.kind==="block")return this.award(o,"Blocked the serve");if(l&&Math.abs(t.pos.z)<ps)return this.award(o,"Attacked the serve")}if(this.low&&l&&a)return this.award(o,"Attacked a libero set");if(this.low=s.kind==="set"&&this.roles[s.player]==="libero"&&Math.abs(this.w.players[s.player].pos.z)<ps,this.limited(s.player)){if(s.kind==="block")return this.award(o,"Back-row block");if(l&&(this.roles[s.player]==="libero"||this.jumpedFrom[s.player]<ps))return this.award(o,this.roles[s.player]==="libero"?"Libero attack":"Back-row attack")}if(s.kind==="block"){this.count=0,this.last=-1,this.lastTeam=r,this.lastKind="block",this.netSince=!1,n=!0,this.prevZ=t.pos.z,this.read=null;continue}(s.kind==="spike"||s.kind==="tip")&&this.humans.has(s.player)&&this.belief.set(s.player,Math.min(1,(this.belief.get(s.player)??1)+$n.honest)),(s.kind==="spike"||s.kind==="tip")&&(this.read=null),s.kind==="set"&&this.decoy?this.decoy.hit=this.w.time+this.decoy.after:this.decoy&&this.team(this.decoy.id)!==r&&(this.decoy=null),this.count=a?this.count+1:1,this.last=s.player,this.lastTeam=r,this.lastKind=s.kind,this.netSince=!1,n=!0}else if(s.type==="surface"){if(s.surface!=="floor"){this.netSince=!0,n=!0;continue}const r=ih(s.pos.z),o=this.lastTeam,a=1-o,l=this.lastKind==="serve",c=(h,u)=>this.award(h,u,s.pos);return l&&this.count===0?(this.last=this.server,c(a,"Missed the serve")):tp(this.w.court,s.pos,Ue.radius)?r!==o?c(o,l?"Ace":this.lastKind==="spike"?"Kill":this.lastKind==="tip"?"Tip winner":this.lastKind==="block"?"Block":"Not returned"):c(a,l?"Serve in the net":this.netSince?"Into the net":this.lastKind==="block"?"Off the block":"Dropped"):c(a,l?"Serve out":this.lastKind==="block"?"Off the block":this.count>1||this.lastKind==="spike"||this.lastKind==="tip"?"Out":"Shanked")}}if(this.prevZ*t.pos.z<0&&this.lastKind!=="block"){const s=this.lastTeam,r=1-s;if(t.pos.y<et.netHeight-.1)return this.award(r,"Under the net");if(Math.abs(t.pos.x)>this.w.court.width/2+.05)return this.award(r,"Outside the antenna")}this.prevZ=t.pos.z,n&&this.think()}tick(e,t){return this.advance({0:e},t)}stage(e){const t=this.w;this.turn[0]=e.turn,this.line(),this.phase="rally";for(const n of t.players)Object.assign(n.pos,this.base(n.id));Object.assign(t.players[0].pos,e.you),Object.assign(t.ball,{...Ir(),pos:{...e.from},vel:{...e.vel}}),t.live=!0,this.last=e.touched,this.lastTeam=this.team(e.touched),this.lastKind=e.kind,this.count=e.kind==="serve"?0:2,this.prevZ=e.from.z,e.kind==="serve"&&(t.boost={team:this.lastTeam,level:0,from:"serve"}),this.think(),this.plan&&e.yours&&(this.plan.actor=0)}delay(e){this.wait=e}get untilServe(){return this.wait}serveLimit=1/0;advance(e,t){const n=this.w;for(const o of this.humans)this.used[o]=e[o]??Ut();for(const o of n.players)o.person=this.humans.has(o.id);this.phase==="dead"&&(this.wait-=t,this.wait<=0&&this.startServe()),this.claim(),this.lure();const s=this.phase==="serve"&&n.time-this.served>this.serveLimit;this.used=this.used.map((o,a)=>!this.humans.has(a)||s&&this.server===a?this.bot(a):this.walking?V0(n.players[a],o,this.home(a)):o),Df(n,this.used,t),n.live&&n.ball.wobble?this.trace.push({...n.ball,pos:{...n.ball.pos},vel:{...n.ball.vel}}):this.trace.length&&(this.trace=[]),this.phase==="serve"&&n.held===null&&(this.phase="rally",this.lastTeam=this.team(this.server),this.lastKind="serve",this.count=0,this.prevZ=n.ball.pos.z,this.trail=[{x:n.ball.pos.x,z:n.ball.pos.z}]);const r=n.events;if(n.events=[],this.phase==="rally"){for(const o of r)this.tally.event(o);this.rally(r)}return r}}const rh=(i,e,t=/./)=>i.some(n=>n.type==="touch"&&n.player===0&&n.kind===e&&t.test(n.note)),cr=(i,e=0)=>t=>{const n=new N0(i,t);let s=!1;return n.attempts=e,n.onResult=r=>s=r.good,{play:n,press:()=>n.demoInput(),shown:()=>s}},Os=(i,e,t=()=>null)=>n=>{const s=new Ao("normal",n,i);let r={last:null,spiked:0,decoy:!1};return{play:s,press:()=>t(s,r)??s.demoInput(),shown:(o,a)=>{s.phase==="serve"&&(r={last:null,spiked:0,decoy:!1}),s.decoy&&s.decoy.id>=i&&(r.decoy=!0);const l=e(s,o,a,r);for(const c of o)c.type==="touch"&&(r.last=c,c.kind==="spike"&&c.player>=i&&(r.spiked=s.w.time));return l}}};function Wv(i,e){const t=i.w,n=t.players[0];if(i.phase!=="rally"||n.cooldown>0)return null;const s=Eo(t,n);if(!s&&!(i.plan?.team===1&&i.plan.kind==="hit"))return null;const r=i.demoInput(),o=s&&t.time-e.spiked>.2?Ct(t.ball,.85)?.pos:null;return r.hit=!0,s&&(r.mx=r.mz=0),o&&ut(o,n.pos)>.15&&(r.mx=(o.x-n.pos.x)/ut(o,n.pos),r.mz=(o.z-n.pos.z)/ut(o,n.pos)),r}function Xv(i){const e=i.w,t=e.players[0],n=i.plan;if(i.phase!=="rally"||n?.team!==1||n.kind!=="set"&&n.kind!=="hit")return null;const s=n.kind==="hit"?Wi(e,n.target):null;return Kl(t,s?s.under.x+(n.target.x-s.under.x)*.12:i.setSpot.x,s?s.t+.03:9)}function qv(){let i=0;return e=>{const t=e.w,n=e.plan,s=e.lanes.get(0)?.at;if(e.phase!=="rally"||n?.team!==0||n.actor===0||e.hitter===0||!s)return null;if(n.kind==="set")i=t.time+(Ct(t.ball,He.height)?.t??0)+au(4.05);else if(n.kind!=="hit")return null;return t.time>i+.3?null:L0(t.players[0],s,{x:s.x*.4,z:-5.5},i-t.time)}}const ip=(i,e)=>t=>{const n=new Ao("normal",t,6),s=Ie(-1.2,0,i),r=Ie(1,He.height,1.6);return n.stage({turn:2,from:r,vel:Nr(r,Ie(s.x,He.height,s.z),5.6),touched:1,kind:"set",you:{x:-.9,z:i+3.6},yours:!0}),{play:n,press:()=>n.phase==="rally"&&n.count===2?Ec(n.w,n.w.players[0],{x:1.5,z:-6}):n.demoInput(),shown:(o,a)=>!!a&&e(a)}};function $v(i){const e=new Ao("normal",i,6),t=Ie(.4,2.4,-9.2);return e.stage({turn:0,from:t,vel:Nr(t,Ie(-.4,2.6,.2),3.9),touched:6,kind:"serve",you:{x:.6,z:1.4}}),{play:e,press:()=>{const n=e.w.ball,s=n.vel.z>0?(.2-n.pos.z)/n.vel.z:9;return e.phase==="rally"?Kl(e.w.players[0],n.pos.x+n.vel.x*s,s):e.demoInput()},shown:(n,s)=>s?.reason==="Blocked the serve"}}const Jl={rally:{label:"A rally",tip:"Pass, set, spike: three touches, by different players.",before:6,after:1,seed:20,make:Os(2,(i,e,t,n)=>t?.reason==="Kill"&&t.by===0&&n.last.used>.8)},stand:{label:"Standing",tip:"Hold for power, then let go. The hit follows by itself.",before:2.6,after:.8,seed:1,make:cr("serve",0)},float:{label:"Float",tip:"Tap F to toss. Hold as it falls, and let go as it reaches your hand.",before:3.2,after:.8,seed:1,make:cr("serve",1)},jump:{label:"Jump serve",tip:"Space to toss, run in, jump, then hold and let go as you meet it.",before:3.6,after:.8,seed:1,make:cr("serve",2)},pass:{label:"Pass",tip:"Get behind it and stop. Let go as it reaches your arms.",before:1.8,after:1.4,seed:4,make:cr("pass")},dive:{label:"Dive",tip:"Out of reach? Keep running at it while holding.",before:2,after:1.4,seed:1,make:Os(2,(i,e)=>rh(e,"pass",/Diving/))},leave:{label:"Let it go",tip:"This serve is going out, so nobody touches it.",before:2.6,after:1,seed:13,make:Os(2,(i,e,t)=>t?.reason==="Serve out"&&t.winner===0)},set:{label:"Set",tip:"Hold, pick a direction, and let go as it reaches your hands.",before:2,after:1.4,seed:1,make:cr("set")},spike:{label:"Spike",tip:"Wait, sprint in, jump, then hold and let go as it drops to your hand.",before:3.4,after:.8,seed:1,make:cr("spike")},tip:{label:"Tip",tip:"The same run and jump, but with F: a soft ball that just clears the net.",before:3,after:1,seed:1,make:i=>{const e=cr("spike")(i),{w:t}=e.play;return{...e,press:()=>e.play.next==="spike"?Ec(t,t.players[0],{x:1.5,z:-2.6},"tip"):e.play.demoInput()}}},block:{label:"Block",tip:"Line up with the hitter and jump just after they do.",before:2.6,after:1,seed:21,make:Os(2,(i,e)=>rh(e,"block",/Stuffed/),Xv)},dig:{label:"Dig",tip:"Hold before they hit it, then press the way it goes.",before:2,after:1.6,seed:7,make:Os(2,(i,e,t,n)=>rh(e,"pass",/Dug|Clean|Diving/)&&n.last?.kind==="spike",Wv)},fake:{label:"Fake",tip:"Run in and jump for a ball that goes to a teammate. A blocker goes with you.",before:1.8,after:1.8,seed:15,make:i=>{let e=!1;const t=Os(4,()=>e,qv())(i);return t.play.onFeint=(n,s)=>e=s>0,t}},trick:{label:"A decoy",tip:"Two of them run in and jump, but only one gets the ball.",before:3.4,after:1,seed:7,make:Os(4,(i,e,t,n)=>t?.winner===1&&t.reason==="Kill"&&n.decoy)},back:{label:"Legal spike",tip:"Legal: you jump from behind the 3 m line, and may land past it.",before:2.6,after:1,seed:3,make:ip(2.9,i=>i.winner===0&&i.by===0)},fault:{label:"Over the line",tip:"Not legal: the line is red, and jumping from there loses the point.",before:2.4,after:1.2,seed:1,make:ip(1.1,i=>i.reason==="Back-row attack")},wall:{label:"Serve block",tip:"Not legal: blocking a serve gives them the point.",before:1.6,after:1.2,seed:1,make:$v},rotate:{label:"Rotating",tip:"You win the serve back, and everyone moves round one spot, clockwise.",before:1.2,after:3,seed:27,make:Os(6,(i,e,t)=>!!t&&i.rotated===0)}},Yv=i=>{let e=i*7919+13;return()=>(e=e*16807%2147483647)/2147483647},Kv=i=>({...i,ball:{...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel},spin:{...i.ball.spin}},players:i.players.map(e=>({...e,pos:{...e.pos},vel:{...e.vel},face:{...e.face},dir:{...e.dir}})),boost:{...i.boost},events:[]});function jv(i){const e=Jl[i],t=Math.round(e.before/qt);let n=0;for(let s=0;s<12;s++){const{play:r,press:o,shown:a}=e.make(Yv(e.seed+s));let l=[],c=null,h=1/0;r instanceof Ao&&(r.onPoint=u=>c=u);for(let u=0;u<60;u+=qt){n+=qt;const f=o(),d=Kv(r.w),p=r.standSpot(0),x=r.spikeGuide(),{next:m,target:g,attackLine:v,board:M}=r;c=null;const y=r.tick(f,qt);if(l.push({w:d,input:f,stand:p,guide:x,next:m,target:g&&{...g},attackLine:v,board:M,events:y}),h===1/0&&a(y,c)?(h=Math.round(e.after/qt),l=l.slice(-t)):h===1/0&&l.length>t*3&&(l=l.slice(-t)),h!==1/0&&h--<=0)return{frames:l,liberos:r.liberos,searched:n}}}return null}const hu=.65,Jv=.7,Zv=20,oh=new Map;class Qv{constructor(e){this.name=e,oh.has(e)||oh.set(e,jv(e));const t=oh.get(e);if(!t)throw new Error(`nothing to show for ${e}`);this.frames=t.frames,this.liberos=t.liberos,this.title=Jl[e].label,this.tip=Jl[e].tip}name;title;goal="";involved=!1;tip;liberos;frames;n=0;spare=0;get now(){return this.frames[Math.min(this.n,this.frames.length-1)]}play(e){const t=[];for(this.spare+=e*hu;this.spare>=qt;)this.spare-=qt,this.n<this.frames.length&&t.push(...this.now.events),this.n++;const n=this.n>this.frames.length+Jv*hu/qt;return n&&(this.n=0),{events:t,again:n}}get over(){return this.n>=this.frames.length}get keys(){const e=this.over?[]:this.frames.slice(Math.max(0,this.n-Zv),this.n+1).map(s=>s.input),t=e.at(-1)??Ut(),n=this.w.players[0].grounded;return{W:n&&t.mz<-.5,A:n&&t.mx<-.5,S:n&&t.mz>.5,D:n&&t.mx>.5,Shift:t.sprint,Space:e.some(s=>s.jump),"Left click":e.slice(-8).some(s=>s.hit),F:e.slice(-8).some(s=>s.set)}}get w(){return this.now.w}get next(){return this.now.next}get target(){return this.now.target}get attackLine(){return this.now.attackLine}get board(){return this.now.board}standSpot(){return this.now.stand}myspot(){return null}spikeGuide(){return this.now.guide}needed(){return null}tick(){return[]}demoInput(){return Ut()}}const Zl={spiky:"Tousled",swept:"Swept",messy:"Shaggy",crop:"Crop",curls:"Curls",parted:"Parted",bob:"Bob",tied:"Bun",tail:"Ponytail"},kf=i=>Object.fromEntries(Object.entries(i).map(([e,[t,n]])=>[e,{title:t,color:n}])),Sa=kf({black:["Black","#26242a"],ink:["Blue-black","#2c323e"],dark:["Dark brown","#4f3527"],brown:["Brown","#7d5a3e"],auburn:["Auburn","#7e4030"],blond:["Blond","#b8945f"],sand:["Light blond","#d6bd8c"],ash:["Ash grey","#8a8d95"],teal:["Teal","#3f7276"],rose:["Rose","#b27480"]}),Rc=kf({s1:["Skin tone 1","#f6c9a6"],s2:["Skin tone 2","#f0b58c"],s3:["Skin tone 3","#e2a277"],s4:["Skin tone 4","#d0895d"],s5:["Skin tone 5","#b47449"],s6:["Skin tone 6","#9a6242"],s7:["Skin tone 7","#7f4e35"],s8:["Skin tone 8","#5f3a2b"]}),Cc=kf({brown:["Brown","#80573a"],dark:["Dark brown","#5e4030"],hazel:["Hazel","#8a7440"],green:["Green","#5c7a5c"],teal:["Teal","#4c7f84"],blue:["Blue","#54789e"],grey:["Grey","#6b7280"],violet:["Violet","#75638c"]}),Pc={soft:{title:"Soft",chin:.87,jaw:1},even:{title:"Even",chin:.93,jaw:1.02},slim:{title:"Slim",chin:.98,jaw:.94},strong:{title:"Strong",chin:.98,jaw:1.12}},Lc={bright:{title:"Bright",open:1.15,slant:.4},calm:{title:"Calm",open:.95,slant:.5},sharp:{title:"Sharp",open:.8,slant:1.15},sleepy:{title:"Sleepy",open:.7,slant:0}},Xs={name:"",number:7,skin:"s2",hair:"spiky",hairColor:"dark",eyeColor:"brown",face:"even",eyes:"calm"},ey=10,W0=i=>typeof i=="string"?i.replace(/[^\p{L}\p{N} .'-]/gu,"").replace(/\s+/g," ").trimStart().slice(0,ey):"",X0=i=>{const e=typeof i=="string"&&/^\d{1,2}$/.test(i)?+i:i;return typeof e=="number"&&Number.isInteger(e)&&e>=1&&e<=99?e:null};function vs(i){const e=i&&typeof i=="object"?i:{},t=(n,s,r)=>typeof n=="string"&&Object.hasOwn(s,n)?n:r;return{name:W0(e.name).trimEnd(),number:X0(e.number)??Xs.number,skin:t(e.skin,Rc,Xs.skin),hair:t(e.hair,Zl,Xs.hair),hairColor:t(e.hairColor,Sa,Xs.hairColor),eyeColor:t(e.eyeColor,Cc,Xs.eyeColor),face:t(e.face,Pc,Xs.face),eyes:t(e.eyes,Lc,Xs.eyes)}}function ty(i,e=Math.random){const t=n=>{const s=Object.keys(n);return s[Math.floor(e()*s.length)]};return{...i,skin:t(Rc),hair:t(Zl),hairColor:t(Sa),eyeColor:t(Cc),face:t(Pc),eyes:t(Lc)}}function ny(i){const{chin:e,jaw:t}=Pc[i.face],{open:n,slant:s}=Lc[i.eyes];return{skin:Rc[i.skin].color,hair:i.hair,hairColor:parseInt(Sa[i.hairColor].color.slice(1),16),eyes:Cc[i.eyeColor].color,head:1.01,chin:e,jaw:t,open:n,slant:s}}const q0=(()=>{let i=1;for(const e of JSON.stringify(yv))i=i*31+e.charCodeAt(0)>>>0;return`13-${i.toString(36)}`})(),sp=["ready","platform","hands","swing","serve","block","dive"],iy=["pass","set","spike","tip","serve","block"],sy=["serve","rally","dead","over"],ry=["pass","set","hit","free","leave"],Ic=4,$0=1,Y0=2;class qa{v;o=0;reading;constructor(e){this.reading=!!e,this.v=new DataView(e??new ArrayBuffer(8192))}u8(e){const t=this.o++;return this.reading||this.v.setUint8(t,e),this.v.getUint8(t)}i8(e){const t=this.o++;return this.reading||this.v.setInt8(t,me(Math.round(e),-128,127)),this.v.getInt8(t)}i16(e){const t=this.o;return this.o+=2,this.reading||this.v.setInt16(t,me(Math.round(e),-32767,32767)),this.v.getInt16(t)}u32(e){const t=this.o;return this.o+=4,this.reading||this.v.setUint32(t,e),this.v.getUint32(t)}f(e){const t=this.o;return this.o+=4,this.reading||this.v.setFloat32(t,e),this.v.getFloat32(t)}bits(...e){const t=this.u8(e.reduce((n,s,r)=>n|(s?1<<r:0),0));return e.map((n,s)=>!!(t&1<<s))}one(e,t){const n=e[this.u8(e.indexOf(t))];if(n===void 0)throw new Error("bad packet");return n}id(e,t){const n=this.u8(e);if(n>=t)throw new Error("bad packet");return n}vec(e){e.x=this.f(e.x),e.y=this.f(e.y),e.z=this.f(e.z)}json(e){if(this.reading)return JSON.parse(new TextDecoder().decode(new Uint8Array(this.v.buffer,this.o)));const t=new TextEncoder().encode(JSON.stringify(e,(n,s)=>typeof s=="number"?Math.round(s*1e3)/1e3:s));if(this.o+t.length>this.v.byteLength){const n=new Uint8Array(this.o+t.length);n.set(new Uint8Array(this.v.buffer,0,this.o)),this.v=new DataView(n.buffer)}return new Uint8Array(this.v.buffer).set(t,this.o),this.o+=t.length,e}done(){return this.v.buffer.slice(0,this.o)}}const Nc=i=>Math.atan2(Math.sin(i),Math.cos(i));function Dc(i,e){[e.sprint,e.jump,e.hit,e.set]=i.bits(e.sprint,e.jump,e.hit,e.set),e.mx=i.i8(e.mx*127)/127,e.mz=i.i8(e.mz*127)/127;const t=Math.hypot(e.mx,e.mz);t>1&&(e.mx/=t,e.mz/=t),e.yaw=i.i16(Nc(e.yaw)*1e4)/1e4,e.apex=me(i.u8((e.apex-He.apexMin)*40)/40+He.apexMin,He.apexMin,He.apexMax)}function oy(i){const e={...i};return Dc(new qa,e),e}function ay(i,e,t,n=0){const s=new qa;s.u8($0),s.u32(i),s.u32(n),s.bits(e),s.u8(t.length);for(const r of t)Dc(s,{...r});return s.done()}function ly(i){const e=new qa(i);e.u8(0);const t=e.u32(0),n=e.u32(0),[s]=e.bits(!1),r=e.u8(0);if(r>40)throw new Error("bad packet");return{newest:t,away:s,seen:n,list:Array.from({length:r},()=>{const o=Ut();return Dc(e,o),o})}}const hr=(i,e)=>i.i16(Math.min(e,4)*8e3)/8e3,uu=(i,e,t)=>{e.x=i.i16(e.x*t)/t,e.y=i.i16(e.y*t)/t,e.z=i.i16(e.z*t)/t};function cy(i,e){uu(i,e.pos,2e3),uu(i,e.vel,1500);const t=i.i16(Math.atan2(e.face.x,-e.face.z)*1e4)/1e4;i.reading&&(e.face={x:Math.sin(t),y:0,z:-Math.cos(t)}),[e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy,e.person]=i.bits(e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy,e.person);const n=i.u8(sp.indexOf(e.pose)|(e.swing==="tip"?8:0)|(e.latched==="hands"?16:0)|(e.serve==="float"?32:e.serve==="jump"?64:0)),s=sp[n&7];if(!s)throw new Error("bad packet");e.pose=s,e.swing=n&8?"tip":"spike",e.latched=n&16?"hands":"platform",e.serve=n&32?"float":n&64?"jump":"stand",e.squat=hr(i,e.squat),e.poseTime=hr(i,e.poseTime),e.cooldown=hr(i,e.cooldown),e.charge=hr(i,e.charge),e.dirIdle=hr(i,e.dirIdle),e.latch=hr(i,e.latch),e.since=hr(i,e.since),e.runUp=i.i16(e.runUp*3e3)/3e3,e.power=i.i16(e.power*3e4)/3e4,e.aim=i.i16(Nc(e.aim)*1e4)/1e4,e.dir.x=i.i16(e.dir.x*3e4)/3e4,e.dir.z=i.i16(e.dir.z*3e4)/3e4}function K0(i,e){if(i.u8(Y0),e.size=i.u8(e.size),e.size<2||e.size>Ic)throw new Error("bad packet");const t=e.size*2;i.reading&&(e.w=Wa(Array.from({length:t},(o,a)=>ya(a,a<e.size?0:1,0,0)),To(e.size)),e.used=Array.from({length:t},Ut)),e.round=i.u8(e.round),e.tick=i.u32(e.tick),e.margin=i.i8(e.margin),e.phase=i.one(sy,e.phase),e.wait=i.f(e.wait),e.server=i.id(e.server,t),e.score=[i.u8(e.score[0]),i.u8(e.score[1])];{const o=i.u8(e.blockers.reduce((a,l)=>a|1<<l,0));e.blockers=Array.from({length:t},(a,l)=>l).filter(a=>o&1<<a)}if(i.bits(!!e.plan)[0]){const o=e.plan??{team:0,actor:0,kind:"pass"};e.plan={team:i.u8(o.team)&1,actor:i.id(o.actor,t),kind:i.one(ry,o.kind)}}else e.plan=null;if(e.setSpot={x:i.f(e.setSpot.x),z:i.f(e.setSpot.z)},e.size>2){const o=e.crew??{turn:[0,0],rotated:-1,setter:0,hitter:0,lane:null},a=o.lane??{x:0,z:0},l=i.bits(!!o.lane)[0];e.crew={turn:[i.id(o.turn[0],e.size),i.id(o.turn[1],e.size)],rotated:i.i8(o.rotated),setter:i.id(o.setter,t),hitter:i.id(o.hitter,t),lane:l?{x:i.i16(a.x*2e3)/2e3,z:i.i16(a.z*2e3)/2e3}:null}}else e.crew=null;const n=e.w,s=n.ball;n.time=i.f(n.time),n.live=i.bits(n.live)[0];const r=i.i8(n.held??-1);if(n.held=r<0?null:r,r>=t)throw new Error("bad packet");i.vec(s.pos),i.vec(s.vel),uu(i,s.spin,200),s.wobble=i.f(s.wobble),s.seed=i.f(s.seed),s.t=i.f(s.t),n.boost={team:i.u8(n.boost.team)&1,level:i.f(n.boost.level),from:i.one(iy,n.boost.from)};for(const o of n.players)cy(i,o);for(const o of e.used)Dc(i,o);e.events=i.json(e.events)}const hy=i=>({...i,ball:{...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel},spin:{...i.ball.spin}},events:[],players:i.players.map(e=>({...e,pos:{...e.pos},vel:{...e.vel},face:{...e.face},dir:{...e.dir}}))});function uy(i){const e=new qa;return K0(e,{...i,w:hy(i.w),used:i.used.map(t=>({...t}))}),e.done()}function fy(i){const e={size:2,round:0,tick:0,margin:0,phase:"dead",wait:0,server:0,score:[0,0],plan:null,setSpot:{x:0,z:0},blockers:[],crew:null,w:Wa([]),used:[],events:[]};return K0(new qa(i),e),e}function j0(i,e){return e?{...i,mx:-i.mx,mz:-i.mz,yaw:Nc(i.yaw+Math.PI)}:i}function dy(i,e){if(!e)return i;const t=e>=i.size,n=i.w,s=l=>l<0?l:pi(l,e,i.size),r=l=>t?1-l:l,o=l=>{t&&(l.x=-l.x,l.z=-l.z)};[n.ball.pos,n.ball.vel,n.ball.spin,i.setSpot].forEach(o),t&&(n.ball.wobble=-n.ball.wobble),n.held!==null&&(n.held=s(n.held)),n.boost.team=r(n.boost.team);for(const l of n.players)l.id=s(l.id),l.team=r(l.team),[l.pos,l.vel,l.face,l.dir].forEach(o),t&&(l.aim=Nc(l.aim+Math.PI));const a=l=>l.map((c,h)=>l[s(h)]);if(n.players=a(n.players),i.used=a(i.used.map(l=>j0(l,t))),i.server=s(i.server),i.blockers=i.blockers.map(s),t&&(i.score=[i.score[1],i.score[0]]),i.plan&&(i.plan={...i.plan,team:r(i.plan.team),actor:s(i.plan.actor)}),i.crew){const l=i.crew,c=l.lane&&{...l.lane};c&&o(c),i.crew={...l,lane:c,rotated:l.rotated<0?-1:r(l.rotated),setter:s(l.setter),hitter:s(l.hitter)}}for(const{e:l,p:c,f:h}of i.events)h&&(h[0]=s(h[0])),l&&(l.type==="surface"?o(l.pos):l.player=s(l.player)),c&&(c.winner=r(c.winner),c.by=s(c.by),c.path.forEach(o));return i}const nl=256,py=24,rp=90,ah={ball:.1,others:.2,me:.08},my=(i,e)=>Ie(i.x-e.x,i.y-e.y,i.z-e.z);class J0{constructor(e,t,n,s=2){this.seat=e,this.round=t,this.send=n,this.size=s,this.w=Wa(Array.from({length:s*2},(r,o)=>{const a=cu(o,-1,"dead",s);return ya(o,o<s?0:1,a.x,a.z)}),To(s)),this.tally=new F0(s),this.offs=this.w.players.map(()=>Ie())}seat;round;send;size;title="Online match";goal="First to 21, win by 2.";target=null;w;score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};mateBlocks=!1;names;tally;onPoint=()=>{};onFake=()=>{};away=!1;rate=1;stats={touches:0,snaps:0,corrections:0,jumps:0,late:0};now=0;base=null;fresh=!1;wait=0;mine=[];lastMine=Ut();queue=[];shown=[];seenEvent=0;margins=[];trustFrom=0;offBall=Ie();offs;coach=new D0(this);spot(e){return Gv(pi(e,this.seat,this.size),this.base?.crew?.turn??[0,0],this.size)}get formation(){return this.base?.crew?Vv(this.size,this.w.players.map((e,t)=>this.spot(t))):null}get crew(){const e=this.base?.crew;return e?G0({...e,size:this.size,spot:this.spot(0),rotated:e.rotated===0&&this.phase==="dead",setSpot:this.setSpot,names:this.names}):null}get ready(){return this.base!==null}get lead(){return this.base?this.now-this.base.tick:0}get walking(){return this.phase==="dead"&&this.wait<1.2}get board(){return{big:`${this.score[0]} - ${this.score[1]}`,small:"Red        Blue"}}get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){return this.coach.spikeGuide()}needed(e){return this.coach.needed(e)}demoInput(){return Ut()}get seen(){const e=(n,s)=>Ie(n.x+s.x,Math.max(0,n.y+s.y),n.z+s.z),t=this.w;return{...t,ball:{...t.ball,pos:e(t.ball.pos,this.offBall)},players:t.players.map((n,s)=>({...n,pos:e(n.pos,this.offs[s])}))}}receive(e){const t=dy(fy(e),this.seat);if(!(t.round!==this.round||t.size!==this.size)){this.stats.snaps++;for(const n of t.events)n.n>this.seenEvent&&(this.seenEvent=n.n,this.queue.push(n));this.base&&t.tick<=this.base.tick||(this.base||(this.now=t.tick+10,this.tally.partial=t.score[0]+t.score[1]>0||t.phase==="rally"),this.base=t,this.fresh=!0,this.pace(t))}}pace(e){if(e.tick<this.trustFrom)return;this.margins.push(e.margin),this.margins.length>60&&this.margins.shift(),e.margin<0&&this.stats.late++;const t=[...this.margins].sort((o,a)=>o-a),n=t[Math.floor(t.length*.05)],s=t.length,r=t[Math.floor(s*.25)];if(s>=4&&r<-4||s>=20&&n>16){const o=me(this.now+4-(r<-4?r:n),e.tick+1,e.tick+rp);for(let a=this.now+1;a<=o;a++)this.mine[a%nl]=this.lastMine;this.trustFrom=Math.max(this.now,o)+6,this.now=o,this.margins=[],this.rate=1,this.stats.jumps++}else this.rate=n<2?1+me((3-n)*.012,0,.05):n>4?1-me((n-3)*.008,0,.04):1}tick(e,t){if(!this.base)return[];this.fresh&&this.replay();const n=[];if(this.now-this.base.tick<rp){this.now++,this.lastMine=this.mine[this.now%nl]=oy(e);for(const o of this.forward(this.now,t))this.isNews(this.now,o,!1)&&n.push(o)}if(this.now%2===0){const o=Math.min(py,this.now),a=Array.from({length:o},(l,c)=>j0(this.mine[(this.now-o+1+c)%nl]??this.lastMine,this.seat>=this.size));this.send(ay(this.now,this.away,a,this.seenEvent))}const s=(o,a)=>{const l=Math.exp(-t/a);o.x*=l,o.y*=l,o.z*=l};s(this.offBall,ah.ball),this.offs.forEach((o,a)=>s(o,a?ah.others:ah.me));const r=this.queue;this.queue=[];for(const{at:o,e:a,p:l,f:c}of r.sort((h,u)=>h.at-u.at||+!!h.p-+!!u.p))a&&this.tally.event(a),l&&this.tally.point(l),a&&this.isNews(o,a,!0)&&n.push(a),l&&this.onPoint(l),c?.[0]===0&&this.onFake(c[1],c[2]);return n}isNews(e,t,n){this.shown=this.shown.filter(r=>r.at>e-120);const s=this.shown.find(r=>r.sure!==n&&r.e.type===t.type&&Math.abs(r.at-e)<=(t.type==="surface"?40:28)&&(t.type==="surface"?r.e.surface===t.surface:r.e.player===t.player));if(s){if(!n)return!1;if(s.sure=!0,t.type==="touch"&&t.player===0){const r=s.e;if(r.note!==t.note||Math.abs(r.quality-t.quality)>.04)return this.stats.corrections++,t.fix=!0,!0}return!1}return t.type==="touch"&&t.player===0&&this.stats.touches++,this.shown.push({at:e,e:t,sure:n}),!0}replay(){const e=this.base,t=this.w;this.fresh=!1,this.now<e.tick&&(this.now=e.tick+4),e.w.sand=t.sand,this.w=e.w,this.phase=e.phase,this.wait=e.wait,this.server=e.server,this.score=e.score,this.plan=e.plan&&{at:0,target:{x:0,z:0},shot:"spike",early:0,...e.plan},this.setSpot=e.setSpot,this.mateBlocks=e.blockers.some(s=>s>0&&s<this.size&&!this.names?.[s]);for(let s=e.tick+1;s<=this.now;s++)this.forward(s,qt);const n=(s,r,o,a)=>{const l=my(r,o);s.x+=l.x,s.y+=l.y,s.z+=l.z,bs(s)>a&&(s.x=s.y=s.z=0)};this.w.held!==null||t.held!==null?this.offBall=Ie():n(this.offBall,t.ball.pos,this.w.ball.pos,4),this.w.players.forEach((s,r)=>n(this.offs[r],t.players[r].pos,s.pos,2.5))}forward(e,t){const n=this.w,s=this.base;this.phase==="dead"&&(this.wait-=t);const r=n.players.map((a,l)=>{const c=l===0&&!this.away?this.mine[e%nl]??this.lastMine:gy(n,a,s.used[l]);if(!this.walking)return c;const h=cu(pi(l,this.seat,this.size),pi(this.server,this.seat,this.size),this.phase,this.size,this.spot(l)),u=this.seat>=this.size?-1:1;return V0(a,c,{x:h.x*u,z:h.z*u})});Df(n,r,t),this.phase==="serve"&&n.held===null&&(this.phase="rally");const o=n.events;return n.events=[],o.some(a=>a.type==="touch")&&(this.plan=null),o}}function gy(i,e,t){if(!(t.hit||t.set)||!e.grounded||i.held===e.id||!i.live)return t;const n=e.latched==="platform"?Ot:He,s=i.ball,r=Math.hypot(s.pos.x-e.pos.x-e.face.x*n.forward,s.pos.y-n.height,s.pos.z-e.pos.z-e.face.z*n.forward);return e.cooldown>0||e.latch>0&&e.latch<Ga&&!e.holding||e.holding&&r<n.radius+bs(s.vel)*.04?{...t,hit:!1,set:!1}:t}const xy=2,vy=i=>Math.max(400,i*130),yy=1.2;class _y{constructor(e,t,n,s=Math.random,r=2){this.round=t,this.clock=n,this.size=r,this.seats=Array(r*2).fill(null),this.m=new Ao("normal",s,r),this.m.skills=e.map(o=>zl[o]),this.m.tricks=e.map(o=>z0[o]),this.m.serveLimit=12,this.m.onPoint=o=>{this.tell({at:this.tickNo,p:{...o}}),this.onPoint(o)},this.m.onFake=(o,a)=>this.onFake(o,a),this.m.onFeint=(o,a,l)=>{o&&this.tell({at:this.tickNo,f:[o,a,l]})},this.m.delay(3)}round;clock;size;title="Online match";goal="First to 21, win by 2.";target=null;m;tickNo=0;away=!1;easy=[];onPoint=()=>{};onFake=()=>{};log=[];count=0;seats;lastSent=-9;buttons="";get w(){return this.m.w}get board(){return this.m.board}get score(){return this.m.score}get phase(){return this.m.phase}get server(){return this.m.server}get say(){return this.m.say}get tally(){return this.m.tally}get walking(){return this.m.walking}get involved(){return this.m.involved}get next(){return this.m.next}get formation(){return this.m.formation}myspot(e){return this.m.myspot(e)}standSpot(e){return this.m.standSpot(e)}spikeGuide(){return this.m.spikeGuide()}needed(e){return this.m.needed(e)}demoInput(){return Ut()}seat(e,t){this.seats[e]=t&&{feed:t,inputs:new Map,newest:0,last:Ut(),away:!0,heard:-9,margin:0,since:this.count}}present(e){const t=this.seats[e];return e===0?!this.away:!!t&&!t.away&&this.clock()-t.heard<yy}receive(e,t){const n=this.seats[e];if(!n)return;const{newest:s,away:r,list:o,seen:a}=ly(t);a<=this.count&&(n.since=Math.max(n.since,a)),!(s>this.tickNo+600)&&(o.forEach((l,c)=>{const h=s-o.length+1+c;h>this.tickNo&&n.inputs.set(h,l)}),s>=n.newest&&(n.newest=s,n.away=r),n.heard=this.clock())}tell(e){this.log.push({n:++this.count,...e}),this.log.length>60&&this.log.shift()}tick(e,t){const n=this.tickNo+1,s={0:e};this.m.humans.clear();for(let l=0;l<this.seats.length;l++){const c=this.seats[l],h=this.present(l);if(h&&this.m.humans.add(l),this.m.w.players[l].easy=h&&!!this.easy[l],!c)continue;const u=c.inputs.get(n);u&&(c.last=u),c.inputs.delete(n),s[l]=c.last,c.margin=Math.min(c.margin,c.newest-n)}this.tickNo=n;const r=this.m.advance(s,t);for(const l of r)this.tell({at:n,e:l});const o=this.m.used.map(l=>+l.hit+2*+l.set+4*+l.jump).join(""),a=r.length>0||o!==this.buttons;return(n-this.lastSent>=xy||a&&n-this.lastSent>=2)&&(this.lastSent=n,this.buttons=o,this.broadcast()),r}broadcast(){const e=this.m,t=this.seats.flatMap((n,s)=>e.blocks(s)?[s]:[]);for(const[n,s]of this.seats.entries()){if(!s||s.feed.backlog()>vy(this.size))continue;const r={size:this.size,round:this.round,tick:this.tickNo,margin:s.margin,phase:e.phase,wait:e.untilServe,server:e.server,score:e.score,plan:e.plan,setSpot:e.setSpot,blockers:t,crew:this.size>2?{turn:e.turn,rotated:e.rotated,setter:e.setter,hitter:e.hitter,lane:e.lanes.get(n)?.at??null}:null,w:e.w,used:e.used,events:this.log.filter(o=>o.n>s.since)};s.feed.send(uy(r)),s.margin=127}}}const fu=10,My=["easy","normal","hard"],Ql=i=>(typeof i=="string"?i.replace(/[\p{C}\s]+/gu," ").trim().slice(0,12).trim():"")||"Player",Mi=i=>Array(i*2).fill(null),Z0=()=>performance.now()/1e3,du=i=>{try{const e=JSON.parse(i);return e&&typeof e=="object"?e:null}catch{return null}};class $a{constructor(e,t,n,s=Z0,r){this.code=e,this.usual=n,this.clock=s,this.lobby={size:2,seats:[Ql(t),null,null,null],players:[vs(r),null,null,null],you:0,host:0,pings:Mi(2),free:!0,easy:Array(4).fill(!1),levels:Array(4).fill(n),playing:!1,round:0}}code;usual;clock;hosting=!0;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby;wires=Mi(2);heard=[0,0,0,0];n=0;accept(e){let t=!1;const n=s=>{this.to(e,{t:"no",why:s}),setTimeout(()=>e.close(),500)};e.onData=s=>{if(t)return this.hear(e,s);const r=typeof s=="string"?du(s):null;if(r?.t!=="hi")return;if(r.v!==q0)return n("One of you has an older version of the game. Both refresh the page, then try again.");const o=this.wires.map((a,l)=>this.spot(l)).slice(1).find(a=>!this.wires[a]);if(o===void 0)return n("That game is full.");t=!0,this.wires[o]=e,this.heard[o]=this.clock(),this.lobby.seats[o]=Ql(r.name),this.lobby.players[o]=vs(r.player),this.lobby.easy[o]=r.easy===!0,this.plug(o),this.news(`${this.lobby.seats[o]} joined`,o),this.changed()},e.onClose=()=>{const s=this.wires.indexOf(e);s>=0&&this.drop(s)}}hear(e,t){const n=this.wires.indexOf(e);if(n<0)return;if(this.heard[n]=this.clock(),typeof t!="string"){try{this.game&&new Uint8Array(t,0,1)[0]===$0&&this.game.receive(this.spot(n),t)}catch{}return}const s=du(t);if(s){if(s.t==="ping"){e.send(JSON.stringify({t:"pong",at:Number(s.at)}));const r=this.lobby,o=r.pings[n],a=typeof s.ms=="number"&&s.ms>=0?Math.min(9999,Math.round(s.ms/10)*10):null;a!==null&&(o===null||Math.abs(o-a)>=20)&&(r.pings[n]=a,r.playing||this.changed())}s.t==="bye"&&(this.drop(n),e.close()),s.t==="dress"&&(this.lobby.players[n]=vs(s.player),this.changed()),s.t==="ease"&&this.easeAt(n,s.on===!0),s.t==="move"&&this.lobby.free&&this.arrange(n,s.seat)}}drop(e){const t=this.lobby.seats[e];this.wires[e]=null,this.lobby.seats[e]=this.lobby.players[e]=this.lobby.pings[e]=null,this.lobby.easy[e]=!1,this.plug(e),this.news(`${t} left${this.lobby.playing?". CPU takes over":""}`,e),this.changed()}news(e,t){this.wires.forEach((n,s)=>{n&&s!==t&&this.to(n,{t:"news",text:e})}),this.onNews(e)}plug(e){const t=this.wires[e],n=this.lobby,s=this.wires.map((r,o)=>n.seats[this.spot(o)]??void 0);this.game&&(this.game.seat(this.spot(e),t&&{send:r=>t.send(r),backlog:()=>t.backlog()}),this.game.m.names=s,this.game.easy=this.bySeat(n.easy))}spot(e){return pi(e,this.lobby.host,this.lobby.size)}bySeat(e){return e.map((t,n)=>e[this.spot(n)])}to(e,t){e.send(JSON.stringify(t))}changed(){this.n++,this.wires.forEach((e,t)=>{e&&this.to(e,{t:"lobby",n:this.n,lobby:{...this.lobby,you:t}})}),this.onChange()}arrange(e,t){const n=this.lobby;if(!(n.playing||e===t||![e,t].every(s=>Number.isInteger(s)&&s>=0&&s<n.size*2)||!n.seats[e])){for(const s of[this.wires,n.seats,n.players,n.pings,n.easy,n.levels,this.heard])[s[e],s[t]]=[s[t],s[e]];n.host===e?n.host=t:n.host===t&&(n.host=e),n.you=n.host,this.changed()}}move(e){this.arrange(this.lobby.host,e)}dress(e){this.lobby.players[this.lobby.host]=vs(e),this.changed()}ease(e){this.easeAt(this.lobby.host,e)}easeAt(e,t){this.lobby.easy[e]=t,this.game&&(this.game.easy=this.bySeat(this.lobby.easy)),this.changed()}shuffle(e=Math.random){if(this.lobby.playing)return;const t=this.people().map(n=>({p:n,k:e()})).sort((n,s)=>n.k-s.k);this.place(this.lobby.size,t.map(({p:n},s)=>[n,s%2*this.lobby.size+(s>>1)]))}setSize(e){const t=this.lobby,n=this.people();if(t.playing||e===t.size||e<2||e>Ic||n.length>e*2)return;const s=[[],[]];for(const r of n)s[ni(r.spot,t.size)].push(r);for(const r of[0,1])for(;s[r].length>e;)s[1-r].push(s[r].pop());this.place(e,s.flatMap((r,o)=>r.map((a,l)=>[a,o*e+l])))}people(){const e=this.lobby;return e.seats.flatMap((t,n)=>t?[{spot:n,name:t,player:e.players[n],wire:this.wires[n],heard:this.heard[n],ping:e.pings[n],easy:e.easy[n],host:n===e.host}]:[])}place(e,t){const n=this.lobby,s=n.levels.flatMap((o,a)=>n.seats[a]?[]:[{level:o,team:ni(a,n.size)}]),r=[...Mi(e).keys()].filter(o=>t.every(([,a])=>a!==o));n.levels=Array(e*2).fill(this.usual);for(const o of[!0,!1])for(const a of[...r]){const l=s.findIndex(c=>!o||c.team===ni(a,e));l<0||(n.levels[a]=s.splice(l,1)[0].level,r.splice(r.indexOf(a),1))}n.size=e,n.easy=Array(e*2).fill(!1),n.seats=Mi(e),n.players=Mi(e),n.pings=Mi(e),this.wires=Mi(e),this.heard=Array(e*2).fill(0);for(const[o,a]of t)n.seats[a]=o.name,n.players[a]=o.player,this.wires[a]=o.wire,n.pings[a]=o.ping,n.easy[a]=o.easy,this.heard[a]=o.heard,o.host&&(n.host=n.you=a);this.changed()}setFree(e){this.lobby.free=e,this.changed()}setLevel(e,t){const{playing:n,levels:s}=this.lobby;n||(t===void 0?(this.usual=e,s.fill(e)):t in s&&(s[t]=e),this.changed())}start(e){this.lobby.round=(this.lobby.round+1)%256,this.lobby.playing=!0,this.game=new _y(this.bySeat(this.lobby.levels),this.lobby.round,this.clock,e,this.lobby.size),this.game.easy=this.bySeat(this.lobby.easy);for(const t of this.wires.keys())t!==this.lobby.host&&this.plug(t);this.changed()}finish(){this.lobby.playing&&(this.lobby.playing=!1,this.game=null,this.changed())}beat(){this.wires.forEach((e,t)=>{e&&this.clock()-this.heard[t]>fu&&(this.drop(t),e.close())})}leave(){for(const e of this.wires)e&&(this.to(e,{t:"bye"}),setTimeout(()=>e.close(),300));this.wires.fill(null),this.game=null}}class Ya{constructor(e,t,n,s=Z0,r,o=!1){this.code=e,this.wire=n,this.clock=s,this.heard=s(),n.onData=a=>this.hear(a),n.onClose=()=>this.end("Lost the connection to the host."),this.to({t:"hi",v:q0,name:Ql(t),player:vs(r),easy:o})}code;wire;clock;hosting=!1;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby={size:2,seats:Mi(2),players:Mi(2),you:-1,host:0,pings:Mi(2),free:!0,easy:[],levels:[],playing:!1,round:0};n=0;heard;pinged=0;over=!1;get seated(){return this.lobby.you>=0}to(e){this.over||this.wire.send(JSON.stringify(e))}end(e){this.over||(this.over=!0,this.game=null,this.wire.close(),this.onEnd(e))}health={from:0,last:0,updates:0,gaps:0,worst:0,worstPing:0,lastGap:-99};time(e){const t=this.health,n=e-t.last;t.last&&n<fu?(t.worst=Math.max(t.worst,n),n>.15&&(t.gaps++,t.lastGap=e)):t.from||=e,t.last=e,t.updates++}get unsteady(){return this.clock()-this.health.lastGap<5}report(){const e=this.health,t=this.game?.stats,n=e.last-e.from;return!t||n<5?"Play for a few seconds first.":["Volleymyballs connection report",`Ping: ${this.ping??"?"} ms, worst ${e.worstPing} ms`,`Updates: ${(e.updates/n).toFixed(0)} a second for ${Math.round(n)} s`,`Pauses over 150 ms: ${e.gaps}, longest ${Math.round(e.worst*1e3)} ms`,`Presses that arrived late: ${(100*t.late/Math.max(1,t.snaps)).toFixed(1)}%`,`Touches corrected by the host: ${t.corrections} of ${t.touches}`,`Clock jumps: ${t.jumps}`].join(`
`)}hear(e){if(this.over)return;if(this.heard=this.clock(),typeof e!="string"){try{this.game&&new Uint8Array(e,0,1)[0]===Y0&&(this.game.receive(e),this.time(this.heard))}catch{}return}const t=du(e);if(t){if(t.t==="no"&&this.end(String(t.why)),t.t==="bye"&&this.end("The host ended the game."),t.t==="news"&&this.onNews(String(t.text)),t.t==="pong"){const n=(this.clock()-t.at)*1e3;this.ping=Math.round(this.ping===null?n:this.ping*.7+n*.3),this.health.worstPing=Math.max(this.health.worstPing,Math.round(n))}if(t.t==="lobby"&&t.n>this.n&&Array.isArray(t.lobby?.seats)){this.n=t.n;const n=t.lobby,s=Number.isInteger(n.size)&&n.size>=2&&n.size<=Ic?n.size:2,r=[...Mi(s).keys()],o=a=>{const l=Number(a);return Number.isInteger(l)&&l>=0&&l<s*2?l:0};if(this.lobby={size:s,seats:r.map(a=>n.seats[a]?Ql(n.seats[a]):null),players:r.map(a=>n.seats[a]?vs(n.players?.[a]):null),you:o(n.you),host:o(n.host),pings:r.map(a=>typeof n.pings?.[a]=="number"?n.pings[a]:null),free:!!n.free,easy:r.map(a=>n.easy?.[a]===!0),levels:r.map(a=>My.includes(n.levels?.[a])?n.levels[a]:"normal"),playing:!!n.playing,round:Number(n.round)||0},n.playing?this.game?.round!==this.lobby.round&&(this.game=new J0(pi(this.lobby.you,this.lobby.host,s),this.lobby.round,a=>{!this.over&&this.wire.backlog()<400&&this.wire.send(a)},s)):(this.game=null,this.health.last=0),this.game){const a=[],l=this.lobby;l.seats.forEach((c,h)=>{a[U0(h,l.host,l.you,s)]=c??void 0}),this.game.names=a}this.onChange()}}}move(e){this.to({t:"move",seat:e})}dress(e){this.to({t:"dress",player:vs(e)})}ease(e){this.to({t:"ease",on:e})}beat(){const e=this.clock();this.over||(e-this.pinged>1&&(this.pinged=e,this.wire.send(JSON.stringify({t:"ping",at:e,ms:this.ping}))),e-this.heard>fu&&this.end("Lost the connection to the host."))}get silence(){return this.clock()-this.heard}leave(){this.over||(this.to({t:"bye"}),this.over=!0,this.game=null,setTimeout(()=>this.wire.close(),300))}}const Sy="modulepreload",by=function(i,e){return new URL(i,e).href},op={},wy=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(h=>{if(h=by(h,n),h in op)return;op[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const x=o[p];if(x.href===h&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Sy,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((p,x)=>{d.addEventListener("load",p),d.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},ap="ABCDEFGHJKMNPQRSTVWXYZ",Q0="vb2v2-",ec=5,Ty=()=>Array.from(crypto.getRandomValues(new Uint32Array(ec)),i=>ap[i%ap.length]).join(""),Ff=i=>(i.includes("#")?i.slice(i.lastIndexOf("=")+1):i).toUpperCase().replace(/[^A-Z]/g,"").slice(0,ec),eg={debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]}},tg=async()=>(await wy(async()=>{const{Peer:i}=await import("./bundler-DFDDU4u8.js");return{Peer:i}},[],import.meta.url)).Peer,ng=i=>{const e={send:s=>{i.open&&i.send(s)},close:()=>i.close(),backlog:()=>i.dataChannel?.bufferedAmount??0,onData:()=>{},onClose:()=>{}};let t=!1;const n=()=>{t||(t=!0,e.onClose())};return i.on("data",s=>e.onData(s)),i.on("close",n),i.on("error",n),e},io="Could not reach the matchmaking service. Check your internet connection and try again.";async function ig(i,e=4){const t=await tg().catch(()=>{throw new Error(io)}),n=Ty(),s=new t(Q0+n,eg);try{await new Promise((o,a)=>{const l=setTimeout(()=>a(new Error(io)),12e3);s.on("open",()=>{clearTimeout(l),o()}),s.on("error",c=>{clearTimeout(l),a(c)})})}catch(o){if(s.destroy(),o.type==="unavailable-id"&&e>1)return ig(i,e-1);throw new Error(io)}s.on("connection",o=>o.on("open",()=>i(ng(o))));let r=!1;return s.on("disconnected",()=>{const o=()=>{if(!r&&!s.destroyed&&s.disconnected){try{s.reconnect()}catch{}setTimeout(o,5e3)}};setTimeout(o,1e3)}),{code:n,close:()=>{r=!0,s.destroy()}}}async function Ey(i){const e=await tg().catch(()=>{throw new Error(io)}),t=new e(eg);try{const n=await new Promise((s,r)=>{let o=!1;const a=setTimeout(()=>r(new Error(o?"Found the game, but could not connect to it. One of your networks may be blocking direct connections. Try another network, such as a phone hotspot.":io)),2e4),l=c=>{clearTimeout(a),r(new Error(c))};t.on("open",()=>{o=!0;const c=t.connect(Q0+i,{reliable:!1,serialization:"raw"});c.on("open",()=>{clearTimeout(a),s(c)}),c.on("error",()=>l("Could not connect to that game. Try again."))}),t.on("error",c=>l(c.type==="peer-unavailable"?`No game found with the code ${i}. Check it with the host.`:io))});return{wire:ng(n),close:()=>t.destroy()}}catch(n){throw t.destroy(),n}}const sg=.8,Ay=Ke.radius/sg;function zf(i,e){const t={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},n=1/240;let s=e.pos.y,r=e.vel.y,o=e.squat>=0?Qe.jumpSquat-e.squat:0;o>0&&(r=0);let a=t.pos.y-(s+Ke.reach);if(a<=0){const l=r-t.vel.y;return l>.5?{t:a/l,closing:l}:null}for(let l=0;l<1.3;l+=n){if(o>0)o-=n,o<=0&&(r=Math.sqrt(2*Ue.gravity*(Qe.jumpBase+Qe.jumpApproach*e.runUp)));else if(r-=Ue.gravity*n,s+=r*n,s<0)return null;ns(t,n);const c=t.pos.y-(s+Ke.reach);if(c<=0){const h=(a-c)/n;return{t:l+n*a/(a-c),closing:h}}a=c}return null}function rg(i,e){const t=i.live&&!e.grounded?zf(i,e):null;if(!t)return null;const n={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}};for(let s=0;s<t.t;s+=1/240)ns(n,1/240);return{x:n.pos.x-e.pos.x-e.vel.x*t.t-e.face.x*Ke.forward,z:n.pos.z-e.pos.z-e.vel.z*t.t-e.face.z*Ke.forward}}function og(i,e){const t=e.latched==="platform",n=t?Ot:He,s={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},r=1/240;let o=1/0;for(let a=0;a<1.5;a+=r){let l=e.face.x,c=e.face.z;if(t){const f=s.pos.x-e.pos.x,d=s.pos.z-e.pos.z,p=Math.hypot(f,d);p>.3&&(l=f/p,c=d/p)}const h=hi(e),u=Math.hypot((s.pos.x-e.pos.x-l*n.forward)*h,s.pos.y-n.height,(s.pos.z-e.pos.z-c*n.forward)*h);if(u>o&&o<n.radius)return Math.max(0,a-r);if(o=u,ns(s,r),s.pos.y<0)return null}return null}class Ry{toIdeal=null;clean=.04;reach=.13;result=null;jumpedEarly=!1;digging=!1;idealAt=null;wasSwing=!1;wasHolding=!1;reset(){this.toIdeal=this.idealAt=this.result=null,this.wasSwing=this.wasHolding=this.jumpedEarly=!1}tick(e,t){if(Ei(e)===t&&!t.swung)return this.float(e,t);const n=!t.grounded||t.squat>=0,s=t.pose==="swing";if(!n)return this.wasSwing=!1,this.ground(e,t);if(this.wasHolding&&(this.wasHolding=!1,this.idealAt=null),n&&!s&&this.wasSwing===!1&&e.live&&t.cooldown<=0){const o=zf(e,t);o?(this.result=null,this.jumpedEarly=!1,this.idealAt=e.time+o.t-Ke.contactAt,this.clean=uo(e,t)/sg/o.closing,this.reach=Ay/o.closing):e.ball.pos.y>t.pos.y+Ke.reach&&(this.idealAt=null)}let r=null;return s&&!this.wasSwing&&(this.wasSwing=!0,this.idealAt!==null?r=this.result=this.read(e.time-this.idealAt):e.live&&e.ball.pos.y>t.pos.y+Ke.reach&&(this.result=null,this.jumpedEarly=!0)),this.toIdeal=s||this.idealAt===null?null:this.idealAt-e.time,r}float(e,t){if(t.poseTime>=rn.contactAt-At.swing){if(this.toIdeal=null,this.idealAt===null)return null;const n=this.result=this.read(e.time-this.idealAt);return this.idealAt=null,n}return this.result=null,this.jumpedEarly=!1,this.clean=At.clean,this.reach=At.miss,this.toIdeal=Sc(e)-At.swing,this.idealAt=e.time+this.toIdeal,null}ground(e,t){let n=null;if(t.holding&&e.live){const s=og(e,t);this.clean=Pf(e,t),this.reach=Ga,this.digging=t.latched==="platform"&&Eo(e,t),this.idealAt=s===null?null:e.time+s,this.result=null,this.jumpedEarly=!1}else this.wasHolding&&(t.pose==="dive"||this.digging&&t.cooldown>0)?this.result=null:this.wasHolding&&t.cooldown>0?n=this.result={error:0,percent:Math.round(100*(1-Ks.heldCost)),clean:!1,held:!0}:this.wasHolding&&this.idealAt!==null&&(n=this.result=this.read(Math.min(0,e.time-this.idealAt))),this.idealAt=null,this.digging=!1;return this.wasHolding=t.holding,this.toIdeal=this.idealAt===null||this.digging?null:this.idealAt-e.time,n}read(e){const t=Math.abs(e),n=t<=this.clean?100-10*(t/this.clean):90*Math.max(0,1-(t-this.clean)/(this.reach-this.clean));return{error:e,percent:Math.round(n),clean:t<=this.clean}}}const Cy=2;function Py(i,e,t){if(!i.live)return null;const n={...ho(i.ball),pos:{...i.ball.pos},vel:{...i.ball.vel}},s=1/120,r=[],o=t==="float"?t:t&&t!=="spike"&&e.pose==="hands"?"set":t&&t!=="spike"&&e.pose==="platform"?"pass":t,a=!e.grounded||e.squat>=0,l=o==="spike"&&a?zf(i,e):null,c=o==="spike"?Ke.reach+Qe.jumpBase+Qe.jumpApproach-.05:o==="set"?He.height:Ot.height;let h=o==="float"?Sc(i):l?l.t:o&&o!=="spike"&&e.holding?og(i,e):null,u=l?.closing??0;const f=Math.round(i.time*120);for(let m=1;m<420;m++){const g=n.pos.y,v=n.pos.z;if(ns(n,s),n.pos.y<Ue.radius||v*n.pos.z<0&&n.pos.y<et.netHeight||(h===null&&o&&!(o==="spike"&&a)&&g>=c&&n.pos.y<c&&(h=m*s,u=-n.vel.y),r.push({n:f+m,t:m*s,at:{...n.pos}}),v0(i,e)&&n.vel.y<0&&n.pos.y<Ot.height))break}if(!r.length)return null;let d=null;if(h!==null)if(o==="float")d=[h-At.swing-At.clean,h-At.swing+At.clean];else if(o==="spike"){const m=uo(i,e),g=a?rg(i,e):null,v=g?Math.hypot(g.x,g.z)*hi(e):0,M=Math.max(m*.35,Math.sqrt(Math.max(0,m*m-v*v)))/.8/Math.max(1,u)-s;d=[h-Ke.contactAt-M,h-Ke.contactAt+M]}else d=[h-Pf(i,e,o==="pass"),h];const p=h===null?null:r.reduce((m,g)=>Math.abs(g.t-h)<Math.abs(m.t-h)?g:m);return{points:r.map(m=>({n:m.n,at:m.at,now:!!d&&m.t>=d[0]&&m.t<=d[1],after:h!==null&&m.t>h})).filter(m=>m.now||m.n%Cy===0),meet:p&&p.at,window:d}}const Bf="187",Ly=0,lp=1,Iy=2,ca=1,Ny=2,Qo=3,Cs=0,Dn=1,ln=2,Yn=0,ha=1,pu=2,cp=3,hp=4,ag=5,$i=100,Dy=101,Uy=102,Oy=103,ky=104,ea=200,Fy=201,zy=202,By=203,lg=204,cg=205,mu=206,Hy=207,gu=208,Gy=209,Vy=210,Wy=211,Xy=212,qy=213,$y=214,xu=0,vu=1,yu=2,ba=3,_u=4,Mu=5,Su=6,bu=7,Hf=0,Yy=1,Ky=2,ws=0,hg=1,ug=2,fg=3,dg=4,pg=5,mg=6,Gf=7,up="attached",jy="detached",gg=300,mo=301,wa=302,lh=303,ch=304,Wn=1e3,Ki=1001,tc=1002,Qt=1003,xg=1004,ta=1005,Mn=1006,Bl=1007,ji=1008,jn=1009,vg=1010,yg=1011,Ta=1012,Vf=1013,ts=1014,fi=1015,bn=1016,Wf=1017,Xf=1018,Tr=1020,_g=35902,Mg=35899,Sg=1021,bg=1022,di=1023,nr=1026,ys=1027,qf=1028,$f=1029,Er=1030,Yf=1031,Kf=1033,Hl=33776,Gl=33777,Vl=33778,Wl=33779,wu=35840,Tu=35841,Eu=35842,Au=35843,Ru=36196,Cu=37492,Pu=37496,Lu=37488,Iu=37489,nc=37490,Nu=37491,Du=37808,Uu=37809,Ou=37810,ku=37811,Fu=37812,zu=37813,Bu=37814,Hu=37815,Gu=37816,Vu=37817,Wu=37818,Xu=37819,qu=37820,$u=37821,Yu=36492,Ku=36494,ju=36495,Ju=36283,Zu=36284,ic=36285,Qu=36286,Ea=2300,Aa=2301,hh=2302,fp=2303,dp=2400,pp=2401,mp=2402,Jy=2500,Zy=0,wg=1,ef=2,Qy=3200,Ra=0,e_=1,js="",Xt="srgb",ii="srgb-linear",sc="linear",vt="srgb",uh=7680,t_=519,n_=512,i_=513,s_=514,Tg=515,r_=516,o_=517,Eg=518,Ag=519,Rg=35044,gp=35048,xp="300 es",Ai=2e3,Ca=2001;function a_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c_(){const i=Pa("canvas");return i.style.display="block",i}const vp={};function rc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cg(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Cg(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Cg(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function so(...i){const e=i.join(" ");e in vp||(vp[e]=!0,Le(...i))}function h_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const u_={[xu]:xu,[yu]:Su,[_u]:_u,[ba]:Mu,[vu]:vu,[Su]:yu,[bu]:bu,[Mu]:ba};class Dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yp=1234567;const ua=Math.PI/180,go=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function jf(i,e){return(i%e+e)%e}function f_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function d_(i,e,t){return i!==e?(t-i)/(e-i):0}function fa(i,e,t){return(1-t)*i+t*e}function p_(i,e,t,n){return fa(i,e,1-Math.exp(-t*n))}function m_(i,e=1){return e-Math.abs(jf(i,e*2)-e)}function g_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function x_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function y_(i,e){return i+Math.random()*(e-i)}function __(i){return i*(.5-Math.random())}function M_(i){i!==void 0&&(yp=i);let e=yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S_(i){return i*ua}function b_(i){return i*go}function w_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function T_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E_(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,e){if(e.constructor===Float32Array)return i;const t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zf(i,e){if(e.constructor===Float32Array)return i;const t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Kn={DEG2RAD:ua,RAD2DEG:go,generateUUID:Ni,clamp:tt,euclideanModulo:jf,mapLinear:f_,inverseLerp:d_,lerp:fa,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:x_,randInt:v_,randFloat:y_,randFloatSpread:__,seededRandom:M_,degToRad:S_,radToDeg:b_,isPowerOfTwo:w_,ceilPowerOfTwo:T_,floorPowerOfTwo:Pg,setQuaternionFromProperEuler:E_,normalize:Zf,denormalize:Jf},Cd=class Cd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cd.prototype.isVector2=!0;let ae=Cd;class mi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pd=class Pd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;let I=Pd;const fh=new I,_p=new mi,Ld=class Ld{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],b=s[2],w=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*M+l*w,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+u*b,r[4]=c*m+h*M+u*w,r[7]=c*g+h*y+u*_,r[2]=f*x+d*v+p*b,r[5]=f*m+d*M+p*w,r[8]=f*g+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return so("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return so("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return so("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;let Xe=Ld;const dh=new Xe,Mp=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A_(){const i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?sc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:e,whitePoint:n,transfer:sc,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const st=A_();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let kr;class R_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=Pa("canvas")),kr.width=e.width,kr.height=e.height;const s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C_=0;class Qf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?R_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let P_=0;const mh=new I;class en extends Dr{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=Ki,s=Ki,r=Mn,o=ji,a=di,l=jn,c=en.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ni(),this.name="",this.source=new Qf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=gg;en.DEFAULT_ANISOTROPY=1;const Id=class Id{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(d+1)/2,b=(g+1)/2,w=(h+f)/4,_=(u+x)/4,S=(p+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;let bt=Id;class L_ extends Dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qf(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends L_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lg extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I_ extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yc=class yc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N_,e,D_)}lookAt(e,t,n){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ks.crossVectors(n,Qn),ks.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ks.crossVectors(n,Qn)),ks.normalize(),il.crossVectors(Qn,ks),s[0]=ks.x,s[4]=il.x,s[8]=Qn.x,s[1]=ks.y,s[5]=il.y,s[9]=Qn.y,s[2]=ks.z,s[6]=il.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],b=n[15],w=s[0],_=s[4],S=s[8],R=s[12],A=s[1],P=s[5],U=s[9],F=s[13],L=s[2],V=s[6],q=s[10],G=s[14],ee=s[3],W=s[7],Q=s[11],te=s[15];return r[0]=o*w+a*A+l*L+c*ee,r[4]=o*_+a*P+l*V+c*W,r[8]=o*S+a*U+l*q+c*Q,r[12]=o*R+a*F+l*G+c*te,r[1]=h*w+u*A+f*L+d*ee,r[5]=h*_+u*P+f*V+d*W,r[9]=h*S+u*U+f*q+d*Q,r[13]=h*R+u*F+f*G+d*te,r[2]=p*w+x*A+m*L+g*ee,r[6]=p*_+x*P+m*V+g*W,r[10]=p*S+x*U+m*q+g*Q,r[14]=p*R+x*F+m*G+g*te,r[3]=v*w+M*A+y*L+b*ee,r[7]=v*_+M*P+y*V+b*W,r[11]=v*S+M*U+y*q+b*Q,r[15]=v*R+M*F+y*G+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*f,M=a*d-c*u,y=a*f-l*u,b=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(x*v-m*M+g*y)-n*(p*v-m*b+g*w)+s*(p*M-x*b+g*_)-r*(p*y-x*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,b=n*l-s*a,w=n*c-r*a,_=s*c-r*l,S=h*x-u*p,R=h*m-f*p,A=h*g-d*p,P=u*m-f*x,U=u*g-d*x,F=f*g-d*m,L=v*F-M*U+y*P+b*A-w*R+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(a*F-l*U+c*P)*V,e[1]=(s*U-n*F-r*P)*V,e[2]=(x*_-m*w+g*b)*V,e[3]=(f*w-u*_-d*b)*V,e[4]=(l*A-o*F-c*R)*V,e[5]=(t*F-s*A+r*R)*V,e[6]=(m*y-p*_-g*M)*V,e[7]=(h*_-f*y+d*M)*V,e[8]=(o*U-a*A+c*S)*V,e[9]=(n*A-t*U-r*S)*V,e[10]=(p*w-x*y+g*v)*V,e[11]=(u*y-h*w-d*v)*V,e[12]=(a*R-o*P-l*S)*V,e[13]=(t*P-n*R+s*S)*V,e[14]=(x*M-p*b-m*v)*V,e[15]=(h*b-u*M+f*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,M=l*h,y=l*u,b=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+y)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length();const a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);const c=1/o,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ai,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ai)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ca)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ai)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ca)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yc.prototype.isMatrix4=!0;let Be=yc;const Fr=new I,vi=new Be,N_=new I(0,0,0),D_=new I(1,1,1),ks=new I,il=new I,Qn=new I,bp=new Be,wp=new mi;class Ps{constructor(e=0,t=0,n=0,s=Ps.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ps.DEFAULT_ORDER="XYZ";class Ig{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U_=0;const Tp=new I,zr=new mi,ls=new Be,sl=new I,Fo=new I,O_=new I,k_=new mi,Ep=new I(1,0,0),Ap=new I(0,1,0),Rp=new I(0,0,1),Cp={type:"added"},F_={type:"removed"},Br={type:"childadded",child:null},gh={type:"childremoved",child:null};class wt extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new I,t=new Ps,n=new mi,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ig,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Rp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Fo,sl,this.up):ls.lookAt(sl,Fo,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(ls),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),Br.child=e,this.dispatchEvent(Br),Br.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F_),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,O_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,k_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new I(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z_={type:"move"};class xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},rl={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=jf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=Ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return st.workingToColorSpace(Nn.copy(this),e),Math.round(tt(Nn.r*255,0,255))*65536+Math.round(tt(Nn.g*255,0,255))*256+Math.round(tt(Nn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Nn.copy(this),t);const n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Xt){st.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,n=Nn.g,s=Nn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(rl);const n=fa(Fs.h,rl.h,t),s=fa(Fs.s,rl.s,t),r=fa(Fs.l,rl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Se;Se.NAMES=Ng;class ed{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new ed(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class B_ extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new I,cs=new I,yh=new I,hs=new I,Hr=new I,Gr=new I,Pp=new I,_h=new I,Mh=new I,Sh=new I,bh=new bt,wh=new bt,Th=new bt;class Ti{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),cs.subVectors(n,t),yh.subVectors(e,t);const o=yi.dot(yi),a=yi.dot(cs),l=yi.dot(yh),c=cs.dot(cs),h=cs.dot(yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(o,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return bh.setScalar(0),wh.setScalar(0),Th.setScalar(0),bh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(wh,r.y),o.addScaledVector(Th,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),cs.subVectors(e,t),yi.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),yi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ti.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Hr.subVectors(s,n),Gr.subVectors(r,n),_h.subVectors(e,n);const l=Hr.dot(_h),c=Gr.dot(_h);if(l<=0&&c<=0)return t.copy(n);Mh.subVectors(e,s);const h=Hr.dot(Mh),u=Gr.dot(Mh);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Hr,o);Sh.subVectors(e,r);const d=Hr.dot(Sh),p=Gr.dot(Sh);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Gr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Pp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Pp,a);const g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Is{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),al.subVectors(this.max,zo),Vr.subVectors(e.a,zo),Wr.subVectors(e.b,zo),Xr.subVectors(e.c,zo),zs.subVectors(Wr,Vr),Bs.subVectors(Xr,Wr),ur.subVectors(Vr,Xr);let t=[0,-zs.z,zs.y,0,-Bs.z,Bs.y,0,-ur.z,ur.y,zs.z,0,-zs.x,Bs.z,0,-Bs.x,ur.z,0,-ur.x,-zs.y,zs.x,0,-Bs.y,Bs.x,0,-ur.y,ur.x,0];return!Eh(t,Vr,Wr,Xr,al)||(t=[1,0,0,0,1,0,0,0,1],!Eh(t,Vr,Wr,Xr,al))?!1:(ll.crossVectors(zs,Bs),t=[ll.x,ll.y,ll.z],Eh(t,Vr,Wr,Xr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const us=[new I,new I,new I,new I,new I,new I,new I,new I],_i=new I,ol=new Is,Vr=new I,Wr=new I,Xr=new I,zs=new I,Bs=new I,ur=new I,zo=new I,al=new I,ll=new I,fr=new I;function Eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fr.fromArray(i,r);const a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const nn=new I,cl=new ae;let H_=0;class kt extends Dr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rg,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zf(e,this.array)}}class Dg extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ug extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const G_=new Is,Bo=new I,Ah=new I;class is{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):G_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);const t=Bo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Ah)),this.expandByPoint(Bo.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let V_=0;const si=new Be,Rh=new wt,qr=new I,ei=new Is,Ho=new Is,pn=new I;class Pt extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a_(e)?Ug:Dg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ei.min,Ho.min),ei.expandByPoint(pn),pn.addVectors(ei.max,Ho.max),ei.expandByPoint(pn)):(ei.expandByPoint(Ho.min),ei.expandByPoint(Ho.max))}ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),pn.add(qr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;const h=new I,u=new I,f=new I,d=new ae,p=new ae,x=new ae,m=new I,g=new I;function v(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[R].add(m),a[A].add(m),a[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,A=M.length;R<A;++R){const P=M[R],U=P.start,F=P.count;for(let L=U,V=U+F;L<V;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new I,b=new I,w=new I,_=new I;function S(R){w.fromBufferAttribute(s,R),_.copy(w);const A=a[R];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(_,A);const U=b.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class W_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rg,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const On=new I;class td{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){rc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new td(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zf(e,this.data.array)}}const Ch=new I,X_=new I,q_=new Xe;class qs{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ch.subVectors(n,t).cross(X_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||q_.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $_=0;class gi extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=ha,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lg,this.blendDst=cg,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uh,this.stencilZFail=uh,this.stencilZPass=uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fs=new I,Ph=new I,hl=new I,ul=new I;class Oc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(Ph);const r=e.distanceTo(t)*.5,o=-this.direction.dot(hl),a=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(hl,f),d}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);const n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let _,S,R,A,P,U,F,L,V,q,G,ee;if(y>=b&&y>=w?(R=l,U=u,V=p,ee=g,l>=0?(_=c,S=h,A=f,P=d,F=x,L=m,q=v,G=M):(_=h,S=c,A=d,P=f,F=m,L=x,q=M,G=v)):b>=w?(R=c,U=f,V=x,ee=v,c>=0?(_=h,S=l,A=d,P=u,F=m,L=p,q=M,G=g):(_=l,S=h,A=u,P=d,F=p,L=m,q=g,G=M)):(R=h,U=d,V=m,ee=M,h>=0?(_=l,S=c,A=u,P=f,F=p,L=x,q=g,G=v):(_=c,S=l,A=f,P=u,F=x,L=p,q=v,G=g)),R===0)return null;const W=_/R,Q=S/R,te=1/R,be=A-W*U,Ge=P-Q*U,j=F-W*V,xe=L-Q*V,we=q-W*ee,Ce=G-Q*ee,de=we*xe-Ce*j,ke=be*Ce-Ge*we,gt=j*Ge-xe*be;if(s){if(de<0||ke<0||gt<0)return null}else if((de<0||ke<0||gt<0)&&(de>0||ke>0||gt>0))return null;const Fe=de+ke+gt;if(Fe===0)return null;const ct=te*(de*U+ke*V+gt*ee);return(Fe>0?ct<0:ct>0)?null:this.at(ct/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ip=new Be,dr=new Oc,fl=new is,Np=new I,dl=new I,pl=new I,ml=new I,Lh=new I,gl=new I,Dp=new I,xl=new I;class Te extends wt{constructor(e=new Pt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Lh.fromBufferAttribute(u,e),o?gl.addScaledVector(Lh,h):gl.addScaledVector(Lh.sub(t),h))}t.add(gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(fl.containsPoint(dr.origin)===!1&&(dr.intersectSphere(fl,Np)===null||dr.origin.distanceToSquared(Np)>(e.far-e.near)**2))&&(Ip.copy(r).invert(),dr.copy(e.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){const w=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=vl(this,g,e,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=vl(this,o,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){const w=y,_=y+1,S=y+2;s=vl(this,g,e,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,M=m+1,y=m+2;s=vl(this,o,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Y_(i,e,t,n,s,r,o,a){let l;if(e.side===Dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Cs,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:i}}function vl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,dl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);const h=Y_(i,e,t,n,dl,pl,ml,Dp);if(h){const u=new I;Ti.getBarycoord(Dp,dl,pl,ml,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,u,new ae)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,u,new ae)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Ti.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=u}return h}const Go=new bt,Up=new bt,Op=new bt,K_=new bt,kp=new Be,yl=new I,Ih=new is,Fp=new Be,Nh=new Oc;class Og extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=up,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Is),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new is),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(s),e.ray.intersectsSphere(Ih)!==!1&&(Fp.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Fp),!(this.boundingBox!==null&&Nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===up?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jy?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,e),Op.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Go.copy(t),t.set(0,0,0,0)):(Go.set(t.x,t.y,t.z,1),t.set(0,0,0)),Go.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Op.getComponent(r);if(o!==0){const a=Up.getComponent(r);kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(K_.copy(Go).applyMatrix4(kp),o)}}return t.isVector4&&(t.w=Go.w),t.applyMatrix4(this.bindMatrixInverse)}}class kg extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ka extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qt,h=Qt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zp=new Be,j_=new Be;class kc{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:j_;zp.multiplyMatrices(a,t[r]),zp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new kc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ka(t,e,e,di,fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new kg),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class oc extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new Be,Bp=new Be,_l=[],Hp=new Is,J_=new Be,Vo=new Te,Wo=new is;class ir extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Hp.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Hp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Wo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Bp.multiplyMatrices(n,$r),Vo.matrixWorld=Bp,Vo.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){const l=_l[o];l.instanceId=r,l.object=this,t.push(l)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,qf,fi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pr=new is,Z_=new ae(.5,.5),Ml=new I;class La{constructor(e=new qs,t=new qs,n=new qs,s=new qs,r=new qs,o=new qs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-p,b-v).normalize(),s[1].setComponents(c+o,d+h,g+p,b+v).normalize(),s[2].setComponents(c+a,d+u,g+x,b+M).normalize(),s[3].setComponents(c-a,d-u,g-x,b-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,b-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-y).normalize(),t===Ai)s[5].setComponents(c+l,d+f,g+m,b+y).normalize();else if(t===Ca)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);const t=Z_.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ml.x=s.normal.x>0?e.max.x:e.min.x,Ml.y=s.normal.y>0?e.max.y:e.min.y,Ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gp=new Be;class nd{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new La),n[s].setFromProjectionMatrix(Gp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new La),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new nd().copy(this)}}class Fg extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new I,lc=new I,Vp=new Be,Xo=new Oc,Sl=new is,Dh=new I,Wp=new I;let id=class extends wt{constructor(e=new Pt,t=new Fg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);e.setAttribute("lineDistance",new at(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;Vp.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Vp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=h.getX(x),v=h.getX(x+1),M=bl(this,e,Xo,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=bl(this,e,Xo,l,x,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=bl(this,e,Xo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=bl(this,e,Xo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ac.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),t.distanceSqToSegment(ac,lc,Dh,Wp)>n)return;Dh.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Dh);if(!(c<e.near||c>e.far))return{distance:c,point:Wp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xp=new I,qp=new I;class Q_ extends id{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xp.fromBufferAttribute(t,s),qp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xp.distanceTo(qp);e.setAttribute("lineDistance",new at(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eM extends id{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class sd extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $p=new Be,tf=new Oc,wl=new is,Tl=new I;class zg extends wt{constructor(e=new Pt,t=new sd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;$p.copy(s).invert(),tf.copy(e.ray).applyMatrix4($p);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const m=c.getX(p);Tl.fromBufferAttribute(u,m),Yp(Tl,m,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Tl.fromBufferAttribute(u,p),Yp(Tl,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yp(i,e,t,n,s,r,o){const a=tf.distanceSqToPoint(i);if(a<t){const l=new I;tf.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Bg extends en{constructor(e=[],t=mo,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ro extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ar extends en{constructor(e,t,n=ts,s,r,o,a=Qt,l=Qt,c,h=nr,u=1){if(h!==nr&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hg extends Ar{constructor(e,t=ts,n=mo,s,r,o=Qt,a=Qt,l,c=nr){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gg extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pt extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(x,m,g,v,M,y,b,w,_,S,R){const A=y/_,P=b/S,U=y/2,F=b/2,L=w/2,V=_+1,q=S+1;let G=0,ee=0;const W=new I;for(let Q=0;Q<q;Q++){const te=Q*P-F;for(let be=0;be<V;be++){const Ge=be*A-U;W[x]=Ge*v,W[m]=te*M,W[g]=L,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(be/_),u.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let te=0;te<_;te++){const be=f+te+V*Q,Ge=f+te+V*(Q+1),j=f+(te+1)+V*(Q+1),xe=f+(te+1)+V*Q;l.push(be,Ge,xe),l.push(Ge,j,xe),ee+=6}a.addGroup(d,ee,R),d+=ee,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class da extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new I,g=new I;for(let v=0;v<=p;v++){let M=0,y=0,b=0,w=0;if(v<=n){const R=v/n,A=R*Math.PI/2;y=-h-e*Math.cos(A),b=e*Math.sin(A),w=-e*Math.cos(A),M=R*u}else if(v<=n+r){const R=(v-n)/r;y=-h+R*t,b=e,w=0,M=u+R*f}else{const R=(v-n-r)/n,A=R*Math.PI/2;y=h+e*Math.sin(A),b=e*Math.cos(A),w=e*Math.sin(A),M=u+f+R*u}const _=Math.max(0,Math.min(1,M/d));let S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let R=0;R<=s;R++){const A=R/s,P=A*Math.PI*2,U=Math.sin(P),F=Math.cos(P);g.x=-b*F,g.y=y,g.z=b*U,a.push(g.x,g.y,g.z),m.set(-b*F,w,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,_)}if(v>0){const R=(v-1)*x;for(let A=0;A<s;A++){const P=R+A,U=R+A+1,F=v*x+A,L=v*x+A+1;o.push(P,U,F),o.push(U,L,F)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class cc extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new I,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Sn extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(){const y=new I,b=new I;let w=0;const _=(t-e)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,P=A*(t-e)+e;for(let U=0;U<=s;U++){const F=U/s,L=F*l+a,V=Math.sin(L),q=Math.cos(L);b.x=P*V,b.y=-A*n+m,b.z=P*q,u.push(b.x,b.y,b.z),y.set(V,_,q).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-A),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=x[R][S],P=x[R+1][S],U=x[R+1][S+1],F=x[R][S+1];(e>0||R!==0)&&(h.push(A,P,F),w+=3),(t>0||R!==r-1)&&(h.push(P,U,F),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){const b=p,w=new ae,_=new I;let S=0;const R=y===!0?e:t,A=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const P=p;for(let U=0;U<=s;U++){const L=U/s*l+a,V=Math.cos(L),q=Math.sin(L);_.x=R*q,_.y=m*A,_.z=R*V,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=V*.5+.5,w.y=q*.5*A+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){const F=b+U,L=P+U;y===!0?h.push(L,L+1,F):h.push(L+1,L,F),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rd extends Sn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new rd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class od extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new I,y=new I,b=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],b),l(M,y,b,v)}function l(v,M,y,b){const w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const R=v.clone().lerp(y,S/w),A=M.clone().lerp(y,S/w),P=w-S;for(let U=0;U<=P;U++)U===0&&S===w?_[S][U]=R:_[S][U]=R.clone().lerp(A,U/P)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const A=Math.floor(R/2);R%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function c(v){const M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const v=new I;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],y=o[v+2],b=o[v+4],w=Math.max(M,y,b),_=Math.min(M,y,b);w>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){const v=new I,M=new I,y=new I,b=new I,w=new ae,_=new ae,S=new ae;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(v).add(M).add(y).divideScalar(3);const P=m(b);x(w,A+0,v,P),x(_,A+2,M,P),x(S,A+4,y,P)}}function x(v,M,y,b){b<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new od(e.vertices,e.indices,e.radius,e.detail)}}class ss{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new Be;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ad extends ss{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tM extends ad{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ld(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Kp=new I,jp=new I,Uh=new ld,Oh=new ld,kh=new ld;class nM extends ss{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jp.subVectors(s[0],s[1]).add(s[0]),c=jp);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Uh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Oh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),kh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Uh.calc(l),Oh.calc(l),kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jp(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function iM(i,e){const t=1-i;return t*t*e}function sM(i,e){return 2*(1-i)*i*e}function rM(i,e){return i*i*e}function pa(i,e,t,n){return iM(i,e)+sM(i,t)+rM(i,n)}function oM(i,e){const t=1-i;return t*t*t*e}function aM(i,e){const t=1-i;return 3*t*t*i*e}function lM(i,e){return 3*(1-i)*i*i*e}function cM(i,e){return i*i*i*e}function ma(i,e,t,n,s){return oM(i,e)+aM(i,t)+lM(i,n)+cM(i,s)}class Vg extends ss{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hM extends ss{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y),ma(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wg extends ss{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uM extends ss{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xg extends ss{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fM extends ss{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y),pa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qg extends ss{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jp(a,l.x,c.x,h.x,u.x),Jp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ae().fromArray(s))}return this}}var Zp=Object.freeze({__proto__:null,ArcCurve:tM,CatmullRomCurve3:nM,CubicBezierCurve:Vg,CubicBezierCurve3:hM,EllipseCurve:ad,LineCurve:Wg,LineCurve3:uM,QuadraticBezierCurve:Xg,QuadraticBezierCurve3:fM,SplineCurve:qg});class dM extends ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zp[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Zp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Qp extends dM{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Wg(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Xg(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Vg(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qg(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new ad(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class oo extends Qp{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Qp().fromJSON(s))}return this}}function pM(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=$g(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=yM(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ia(r,o,t,a,l,c,0),o}function $g(i,e,t,n,s){let r;if(s===PM(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=em(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=em(o/n|0,i[o],i[o+1],r);return r&&xo(r,r.next)&&(Da(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xo(t,t.next)||$t(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wM(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?gM(i,n,s,r):mM(i)){e.push(l.i,i.i,c.i),Da(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xM(Rr(i),e),Ia(i,e,t,n,s,r,2)):o===2&&vM(i,e,t,n,s,r):Ia(Rr(i),e,t,n,s,r,1);break}}}function mM(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&na(s,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gM(i,e,t,n){const s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=nf(d,p,e,t,n),v=nf(x,m,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&na(a,h,l,u,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&na(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&na(a,h,l,u,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&na(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xM(i,e){let t=i;do{const n=t.prev,s=t.next.next;!xo(n,s)&&Kg(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Da(t),Da(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function vM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&AM(o,a)){let l=jg(o,a);o=Rr(o,o.next),l=Rr(l,l.next),Ia(o,e,t,n,s,r,0),Ia(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yM(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=$g(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(EM(c))}s.sort(_M);for(let r=0;r<s.length;r++)t=MM(s[r],t);return t}function _M(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function MM(i,e){const t=SM(i,e);if(!t)return e;const n=jg(t,i);return Rr(n,n.next),Rr(t,t.next)}function SM(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(xo(i,t))return t;do{if(xo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&bM(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function bM(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function wM(i,e,t,n){let s=i;do s.z===0&&(s.z=nf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,TM(s)}function TM(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function nf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function EM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function na(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Yg(i,e,t,n,s,r,o,a)}function AM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!RM(i,e)&&(Na(i,e)&&Na(e,i)&&CM(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||xo(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xo(i,e){return i.x===e.x&&i.y===e.y}function Kg(i,e,t,n){const s=Al($t(i,e,t)),r=Al($t(i,e,n)),o=Al($t(t,n,i)),a=Al($t(t,n,e));return!!(s!==r&&o!==a||s===0&&El(i,t,e)||r===0&&El(i,n,e)||o===0&&El(t,i,n)||a===0&&El(t,e,n))}function El(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Al(i){return i>0?1:i<0?-1:0}function RM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function CM(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jg(i,e){const t=sf(i.i,i.x,i.y),n=sf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function em(i,e,t,n){const s=sf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function PM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class LM{static triangulate(e,t,n=2){return pM(e,t,n)}}class ga{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ga.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];tm(e),nm(n,e);let o=e.length;t.forEach(tm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,nm(n,t[l]);const a=LM.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function tm(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class cd extends od{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cd(e.radius,e.detail)}}class Ht extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let M=0;M<c;M++){const y=M*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;d.push(M,y,w),d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.widthSegments,e.heightSegments)}}class vo extends Pt{constructor(e=new oo([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;ga.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];ga.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=ga.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],M=v[0]+u,y=v[1]+u,b=v[2]+u;n.push(M,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return IM(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new vo(n,e.curveSegments)}}function IM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ri extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],M=g/n,y=o+M*a,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b);let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=s+R*r;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const M=h[g][v+1],y=h[g][v],b=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function yo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(im(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(im(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){const e={};for(let t=0;t<i.length;t++){const n=yo(i[t]);for(const s in n)e[s]=n[s]}return e}function im(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function NM(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jg(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Js={clone:yo,merge:kn};var DM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DM,this.fragmentShader=UM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=NM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class OM extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rr extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Di extends rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return so('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){so('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class kM extends gi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class ui extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Hf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class FM extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zM extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function BM(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sm(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function HM(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Co{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class GM extends Co{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dp,endingEnd:dp}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pp:r=e,a=2*t-n;break;case mp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pp:o=e,l=2*n-t;break;case mp:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[c+b]+M*o[l+b]+y*o[u+b];return r}}class VM extends Co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class WM extends Co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class XM extends Co{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const x=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],M=u[g+1],y=e*f+p*2,b=h[y],w=h[y+1],_=$M(n,t,v,b,s);r[p]=Zg(_,x,M,w,m)}return r}}function Zg(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qM(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $M(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=Zg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const l=qM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Ui{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new WM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new VM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new GM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new XM(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case hh:t=this.InterpolantFactoryMethodSmooth;break;case fp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return hh;case this.InterpolantFactoryMethodBezier:return fp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&l_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hh,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Aa;class Po extends Ui{constructor(e,t,n){super(e,t,n)}}Po.prototype.ValueTypeName="bool";Po.prototype.ValueBufferType=Array;Po.prototype.DefaultInterpolation=Ea;Po.prototype.InterpolantFactoryMethodLinear=void 0;Po.prototype.InterpolantFactoryMethodSmooth=void 0;class Qg extends Ui{constructor(e,t,n,s){super(e,t,n,s)}}Qg.prototype.ValueTypeName="color";class Ua extends Ui{constructor(e,t,n,s){super(e,t,n,s)}}Ua.prototype.ValueTypeName="number";class YM extends Co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Oa extends Ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new YM(this.times,this.values,this.getValueSize(),e)}}Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;class Lo extends Ui{constructor(e,t,n){super(e,t,n)}}Lo.prototype.ValueTypeName="string";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=Ea;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class hc extends Ui{constructor(e,t,n,s){super(e,t,n,s)}}hc.prototype.ValueTypeName="vector";class KM{constructor(e="",t=-1,n=[],s=Jy){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(JM(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ui.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=BM(l);l=sm(l,1,h),c=sm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ua(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function jM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ua;case"vector":case"vector2":case"vector3":case"vector4":return hc;case"color":return Qg;case"quaternion":return Oa;case"bool":case"boolean":return Po;case"string":return Lo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function JM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jM(i.type);if(i.times===void 0){const n=[],s=[];HM(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ia(i.settings)&&(t.settings={inTangents:$s(i.settings.inTangents,Float32Array),outTangents:$s(i.settings.outTangents,Float32Array)}),t}const _s={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(am(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!am(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function am(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ZM{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const QM=new ZM;class Io{constructor(e){this.manager=e!==void 0?e:QM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Io.DEFAULT_MATERIAL_NAME="__DEFAULT";const ds={};class e1 extends Error{constructor(e,t){super(e),this.response=t}}class ex extends Io{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=_s.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:s});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ds[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let x=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,_=h.length;w<_;w++){const S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new e1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{_s.add(`file:${e}`,c);const h=ds[e];delete ds[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete ds[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Yr=new WeakMap;class t1 extends Io{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=_s.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Yr.get(o);u===void 0&&(u=[],Yr.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=Pa("img");function l(){h(),t&&t(this);const u=Yr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),_s.remove(`image:${e}`);const f=Yr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_s.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class n1 extends Io{constructor(e){super(e)}load(e,t,n,s){const r=new en,o=new t1(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Fc extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class i1 extends Fc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fh=new Be,lm=new I,cm=new I;class hd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ca||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Rl=new I,Cl=new mi,ki=new I;class tx extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rl,Cl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Rl,Cl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new I,hm=new ae,um=new ae;class zn extends tx{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,hm,um),t.subVectors(um,hm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class s1 extends hd{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class r1 extends Fc{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new s1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class o1 extends hd{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class a1 extends Fc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new o1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class zc extends tx{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class l1 extends hd{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xl extends Fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new l1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class xa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const zh=new WeakMap;class c1 extends Io{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=_s.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{zh.has(o)===!0?(s&&s(zh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _s.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zh.set(l,c),_s.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_s.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Kr=-90,jr=1;class rf extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(Kr,jr,e,t);s.layers=this.layers,this.add(s);const r=new zn(Kr,jr,e,t);r.layers=this.layers,this.add(r);const o=new zn(Kr,jr,e,t);o.layers=this.layers,this.add(o);const a=new zn(Kr,jr,e,t);a.layers=this.layers,this.add(a);const l=new zn(Kr,jr,e,t);l.layers=this.layers,this.add(l);const c=new zn(Kr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class h1 extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ud="\\[\\]\\.:\\/",u1=new RegExp("["+ud+"]","g"),fd="[^"+ud+"]",f1="[^"+ud.replace("\\.","")+"]",d1=/((?:WC+[\/:])*)/.source.replace("WC",fd),p1=/(WCOD+)?/.source.replace("WCOD",f1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),x1=new RegExp("^"+d1+p1+m1+g1+"$"),v1=["material","materials","bones","map"];class y1{constructor(e,t,n){const s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u1,"")}static parseTrackName(e){const t=x1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=y1;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function fm(i,e,t,n){const s=_1(n);switch(t){case Sg:return i*e;case qf:return i*e/s.components*s.byteLength;case $f:return i*e/s.components*s.byteLength;case Er:return i*e*2/s.components*s.byteLength;case Yf:return i*e*2/s.components*s.byteLength;case bg:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case Kf:return i*e*4/s.components*s.byteLength;case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Au:return Math.max(i,16)*Math.max(e,8)/4;case wu:case Eu:return Math.max(i,8)*Math.max(e,8)/2;case Ru:case Cu:case Lu:case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pu:case nc:case Nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yu:case Ku:case ju:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ju:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ic:case Qu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _1(i){switch(i){case jn:case vg:return{byteLength:1,components:1};case Ta:case yg:case bn:return{byteLength:2,components:1};case Wf:case Xf:return{byteLength:2,components:4};case ts:case Vf:case fi:return{byteLength:4,components:1};case _g:case Mg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bf}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bf);function nx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function M1(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,C1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U1=`#ifdef USE_IRIDESCENCE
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
#endif`,O1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,q1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dS=`#ifdef USE_ENVMAP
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
#endif`,pS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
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
#endif`,yS=`uniform sampler2D dfgLUT;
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
}`,_S=`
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ES=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LS=`#if defined( USE_POINTS_UV )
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
#endif`,IS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,US=`#if defined( USE_MORPHCOLORS )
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
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`#ifdef USE_MORPHTARGETS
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
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WS=`#ifdef USE_NORMALMAP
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
#endif`,XS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ob=`float getShadowMask() {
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
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sb=`uniform sampler2D t2D;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform float backgroundBlurriness;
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`#include <common>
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
}`,Rb=`#if DEPTH_PACKING == 3200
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
}`,Cb=`#define DISTANCE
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
}`,Pb=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Ob=`uniform vec3 diffuse;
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
}`,kb=`#define LAMBERT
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
}`,Fb=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,Bb=`#define MATCAP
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
}`,Hb=`#define NORMAL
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
}`,Gb=`#define NORMAL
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
}`,Vb=`#define PHONG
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
}`,Wb=`#define PHONG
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
}`,Xb=`#define STANDARD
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
}`,qb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Yb=`#define TOON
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
}`,Kb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,Qb=`uniform float rotation;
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
}`,ew=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:S1,alphahash_pars_fragment:b1,alphamap_fragment:w1,alphamap_pars_fragment:T1,alphatest_fragment:E1,alphatest_pars_fragment:A1,aomap_fragment:R1,aomap_pars_fragment:C1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:I1,beginnormal_vertex:N1,bsdfs:D1,iridescence_fragment:U1,bumpmap_pars_fragment:O1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:B1,color_fragment:H1,color_pars_fragment:G1,color_pars_vertex:V1,color_vertex:W1,common:X1,defaultnormal_vertex:q1,displacementmap_pars_vertex:$1,displacementmap_vertex:Y1,emissivemap_fragment:K1,emissivemap_pars_fragment:j1,colorspace_fragment:J1,colorspace_pars_fragment:Z1,envmap_fragment:Q1,envmap_common_pars_fragment:eS,envmap_pars_fragment:tS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:dS,envmap_vertex:iS,fog_vertex:sS,fog_pars_vertex:rS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:hS,lights_lambert_pars_fragment:uS,lights_pars_begin:fS,lights_toon_fragment:pS,lights_toon_pars_fragment:mS,lights_phong_fragment:gS,lights_phong_pars_fragment:xS,lights_physical_fragment:vS,lights_physical_pars_fragment:yS,lights_fragment_begin:_S,lights_fragment_maps:MS,lights_fragment_end:SS,lightprobes_pars_fragment:bS,logdepthbuf_fragment:wS,logdepthbuf_pars_fragment:TS,logdepthbuf_pars_vertex:ES,logdepthbuf_vertex:AS,map_fragment:RS,map_pars_fragment:CS,map_particle_fragment:PS,map_particle_pars_fragment:LS,metalnessmap_fragment:IS,metalnessmap_pars_fragment:NS,morphinstance_vertex:DS,morphcolor_vertex:US,morphnormal_vertex:OS,morphtarget_pars_vertex:kS,morphtarget_vertex:FS,normal_fragment_begin:zS,normal_fragment_maps:BS,normal_pars_fragment:HS,normal_pars_vertex:GS,normal_vertex:VS,normalmap_pars_fragment:WS,clearcoat_normal_fragment_begin:XS,clearcoat_normal_fragment_maps:qS,clearcoat_pars_fragment:$S,iridescence_pars_fragment:YS,opaque_fragment:KS,packing:jS,premultiplied_alpha_fragment:JS,project_vertex:ZS,dithering_fragment:QS,dithering_pars_fragment:eb,roughnessmap_fragment:tb,roughnessmap_pars_fragment:nb,shadowmap_pars_fragment:ib,shadowmap_pars_vertex:sb,shadowmap_vertex:rb,shadowmask_pars_fragment:ob,skinbase_vertex:ab,skinning_pars_vertex:lb,skinning_vertex:cb,skinnormal_vertex:hb,specularmap_fragment:ub,specularmap_pars_fragment:fb,tonemapping_fragment:db,tonemapping_pars_fragment:pb,transmission_fragment:mb,transmission_pars_fragment:gb,uv_pars_fragment:xb,uv_pars_vertex:vb,uv_vertex:yb,worldpos_vertex:_b,background_vert:Mb,background_frag:Sb,backgroundCube_vert:bb,backgroundCube_frag:wb,cube_vert:Tb,cube_frag:Eb,depth_vert:Ab,depth_frag:Rb,distance_vert:Cb,distance_frag:Pb,equirect_vert:Lb,equirect_frag:Ib,linedashed_vert:Nb,linedashed_frag:Db,meshbasic_vert:Ub,meshbasic_frag:Ob,meshlambert_vert:kb,meshlambert_frag:Fb,meshmatcap_vert:zb,meshmatcap_frag:Bb,meshnormal_vert:Hb,meshnormal_frag:Gb,meshphong_vert:Vb,meshphong_frag:Wb,meshphysical_vert:Xb,meshphysical_frag:qb,meshtoon_vert:$b,meshtoon_frag:Yb,points_vert:Kb,points_frag:jb,shadow_vert:Jb,shadow_frag:Zb,sprite_vert:Qb,sprite_frag:ew},ye={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:kn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:kn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:kn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:kn([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:kn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:kn([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:kn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:kn([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:kn([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:kn([ye.lights,ye.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Pl={r:0,b:0,g:0},tw=new Be,ix=new Xe;ix.set(-1,0,0,0,1,0,0,0,1);function nw(i,e,t,n,s,r){const o=new Se(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1;const y=d(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Te(new pt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:yo(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tw.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ix),c.material.toneMapped=st.getTransfer(y.colorSpace)!==vt,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Te(new Ht(2,2),new xn({name:"BackgroundMaterial",uniforms:yo(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Pl,Jg(i)),t.buffers.color.setClear(Pl.r,Pl.g,Pl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function iw(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(P,U,F,L,V){let q=!1;const G=u(P,L,F,U);r!==G&&(r=G,c(r.object)),q=d(P,L,F,V),q&&p(P,L,F,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(P,U,F,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,U,F,L){const V=L.wireframe===!0;let q=n[U.id];q===void 0&&(q={},n[U.id]=q);const G=P.isInstancedMesh===!0?P.id:0;let ee=q[G];ee===void 0&&(ee={},q[G]=ee);let W=ee[F.id];W===void 0&&(W={},ee[F.id]=W);let Q=W[V];return Q===void 0&&(Q=f(l()),W[V]=Q),Q}function f(P){const U=[],F=[],L=[];for(let V=0;V<t;V++)U[V]=0,F[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,U,F,L){const V=r.attributes,q=U.attributes;let G=0;const ee=F.getAttributes();for(const W in ee)if(ee[W].location>=0){const te=V[W];let be=q[W];if(be===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(P,U,F,L){const V={},q=U.attributes;let G=0;const ee=F.getAttributes();for(const W in ee)if(ee[W].location>=0){let te=q[W];te===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));const be={};be.attribute=te,te&&te.data&&(be.data=te.data),V[W]=be,G++}r.attributes=V,r.attributesNum=G,r.index=L}function x(){const P=r.newAttributes;for(let U=0,F=P.length;U<F;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){const F=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;F[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),V[P]!==U&&(i.vertexAttribDivisor(P,U),V[P]=U)}function v(){const P=r.newAttributes,U=r.enabledAttributes;for(let F=0,L=U.length;F<L;F++)U[F]!==P[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function M(P,U,F,L,V,q,G){G===!0?i.vertexAttribIPointer(P,U,F,V,q):i.vertexAttribPointer(P,U,F,L,V,q)}function y(P,U,F,L){x();const V=L.attributes,q=F.getAttributes(),G=U.defaultAttributeValues;for(const ee in q){const W=q[ee];if(W.location>=0){let Q=V[ee];if(Q===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){const te=Q.normalized,be=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;const j=Ge.buffer,xe=Ge.type,we=Ge.bytesPerElement,Ce=xe===i.INT||xe===i.UNSIGNED_INT||Q.gpuType===Vf;if(Q.isInterleavedBufferAttribute){const de=Q.data,ke=de.isInterleavedBuffer===!0?de.stride:de.itemSize,gt=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)g(W.location+Fe,de.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Fe=0;Fe<W.locationSize;Fe++)M(W.location+Fe,be/W.locationSize,xe,te,ke*we,(gt+be/W.locationSize*Fe)*we,Ce)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)g(W.location+de,Q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<W.locationSize;de++)m(W.location+de);i.bindBuffer(i.ARRAY_BUFFER,j);for(let de=0;de<W.locationSize;de++)M(W.location+de,be/W.locationSize,xe,te,be*we,be/W.locationSize*de*we,Ce)}}else if(G!==void 0){const te=G[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}v()}function b(){R();for(const P in n){const U=n[P];for(const F in U){const L=U[F];for(const V in L){const q=L[V];for(const G in q)h(q[G].object),delete q[G];delete L[V]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const F in U){const L=U[F];for(const V in L){const q=L[V];for(const G in q)h(q[G].object),delete q[G];delete L[V]}}delete n[P.id]}function _(P){for(const U in n){const F=n[U];for(const L in F){const V=F[L];if(V[P.id]===void 0)continue;const q=V[P.id];for(const G in q)h(q[G].object),delete q[G];delete V[P.id]}}}function S(P){for(const U in n){const F=n[U],L=P.isInstancedMesh===!0?P.id:0,V=F[L];if(V!==void 0){for(const q in V){const G=V[q];for(const ee in G)h(G[ee].object),delete G[ee];delete V[q]}delete F[L],Object.keys(F).length===0&&delete n[U]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function sw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==fi&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function ow(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new qs,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,M=v*4;let y=g.clippingState||null;l.value=y,y=h(p,f,M,d);for(let b=0;b!==M;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class dd extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bg(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Yn});r.uniforms.tEquirect.value=t;const o=new Te(s,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=Mn),new rf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const dm=256,aw=3,lw=20,sx=256,rx=16,cw=3,hw=new I,uw=new Se;class ka{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rf(1,10,null),this._boxMesh=new Te(new pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=hw}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(uw));const m=new rf(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dm,Pg(e))}_fromTexture(e,t){e.mapping===mo||e.mapping===wa?this._setSize(e.image.length===0?dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-aw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mo||e.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fw(),this._integrationMaterial=dw());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rx);for(let o=0;o<=n;o++){const a=ka.lodToRoughness(o,n);if(o>n-cw)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(sx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pw());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function pm(i,e,t){return new dd(i,{minFilter:ji,generateMipmaps:e,type:bn,colorSpace:ii,depthBuffer:t})}function ja(i,e,t){return new xn({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Dn,blending:Yn,depthTest:!1,depthWrite:!1})}function fw(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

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
	`)}function dw(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rx}},`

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
	`)}function pw(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lw}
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
	`)}function mm(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===lh||d===ch)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new dd(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===lh||d===ch,x=d===mo||d===wa;if(p||x){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ka(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ka(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===lh?f.mapping=mo:d===ch&&(f.mapping=wa),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function gw(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&so("WebGLRenderer: "+n+" extension not supported."),s}}}function xw(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ug:Dg,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){const _=x.array;g=x.version;for(let S=0,R=0;S<v;S+=3){const A=_[S+0],P=_[S+1],U=_[S+2];b[R++]=A,b[R++]=P,b[R++]=P,b[R++]=U,b[R++]=U,b[R++]=A}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){const R=_+0,A=_+1,P=_+2;b[S++]=R,b[S++]=A,b[S++]=A,b[S++]=P,b[S++]=P,b[S++]=R}}y.version=g;const w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function vw(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yw(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _w(i,e,t){const n=new WeakMap,s=new bt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*b*4*u),_=new Lg(w,y,b,u);_.type=fi,_.needsUpdate=!0;const S=M*4;for(let A=0;A<u;A++){const P=m[A],U=g[A],F=v[A],L=y*b*4*A;for(let V=0;V<P.count;V++){const q=V*S;d===!0&&(s.fromBufferAttribute(P,V),w[L+q+0]=s.x,w[L+q+1]=s.y,w[L+q+2]=s.z,w[L+q+3]=0),p===!0&&(s.fromBufferAttribute(U,V),w[L+q+4]=s.x,w[L+q+5]=s.y,w[L+q+6]=s.z,w[L+q+7]=0),x===!0&&(s.fromBufferAttribute(F,V),w[L+q+8]=s.x,w[L+q+9]=s.y,w[L+q+10]=s.z,w[L+q+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ae(y,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mw(i,e,t,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const Sw={[hg]:"LINEAR_TONE_MAPPING",[ug]:"REINHARD_TONE_MAPPING",[fg]:"CINEON_TONE_MAPPING",[dg]:"ACES_FILMIC_TONE_MAPPING",[mg]:"AGX_TONE_MAPPING",[Gf]:"NEUTRAL_TONE_MAPPING",[pg]:"CUSTOM_TONE_MAPPING"};function bw(i,e,t,n,s,r){const o=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Pt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));const u=new OM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new zc(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;const w=o.width,_=o.height;M.length>0&&a===null&&(a=new wn(w,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(w,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ar(w,_),r===!0&&(c.format=ys,c.type=Tr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){const A=M[R];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===ws&&M.length===0)return!1;if(v=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ws,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=g,m=!0;let _=o,S=a;for(let R=0;R<M.length;R++){const A=M[R];A.enabled!==!1&&(A.render(b,S,_,w),A.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},st.getTransfer(p)===vt&&(u.defines.SRGB_TRANSFER="");const R=Sw[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const ox=new en,ax=new Ar(1,1),lx=new Hg(1),cx=new Lg,hx=new I_,ux=new Bg,xm=[],vm=[],ym=new Float32Array(16),_m=new Float32Array(9),Mm=new Float32Array(4);function No(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=vm[e];t===void 0&&(t=new Int32Array(e),vm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ww(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Ew(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Aw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Rw(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Mm.set(n),i.uniformMatrix2fv(this.addr,!1,Mm),hn(t,n)}}function Cw(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;_m.set(n),i.uniformMatrix3fv(this.addr,!1,_m),hn(t,n)}}function Pw(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),hn(t,n)}}function Lw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function Nw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Dw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function Uw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ow(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function kw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Fw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Hc(i){return i.version===0&&(i.compareFunction=Ag,i.needsUpdate=!0),i}function zw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(ax):r=ox,t.setTexture2D(e||r,s)}function Bw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hx,s)}function Hw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(lx):r=ux,t.setTextureCube(e||r,s)}function Gw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cx,s)}function Vw(i){switch(i){case 5126:return ww;case 35664:return Tw;case 35665:return Ew;case 35666:return Aw;case 35674:return Rw;case 35675:return Cw;case 35676:return Pw;case 5124:case 35670:return Lw;case 35667:case 35671:return Iw;case 35668:case 35672:return Nw;case 35669:case 35673:return Dw;case 5125:return Uw;case 36294:return Ow;case 36295:return kw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return zw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return Hw;case 36289:case 36303:case 36311:case 36292:return Gw}}function Ww(i,e){i.uniform1fv(this.addr,e)}function Xw(i,e){const t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function qw(i,e){const t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function $w(i,e){const t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function Yw(i,e){const t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kw(i,e){const t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jw(i,e){const t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jw(i,e){i.uniform1iv(this.addr,e)}function Zw(i,e){i.uniform2iv(this.addr,e)}function Qw(i,e){i.uniform3iv(this.addr,e)}function eT(i,e){i.uniform4iv(this.addr,e)}function tT(i,e){i.uniform1uiv(this.addr,e)}function nT(i,e){i.uniform2uiv(this.addr,e)}function iT(i,e){i.uniform3uiv(this.addr,e)}function sT(i,e){i.uniform4uiv(this.addr,e)}function rT(i,e,t){const n=this.cache,s=e.length,r=Bc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hc(ax):o=ox;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function oT(i,e,t){const n=this.cache,s=e.length,r=Bc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hx,r[o])}function aT(i,e,t){const n=this.cache,s=e.length,r=Bc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hc(lx):o=ux;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function lT(i,e,t){const n=this.cache,s=e.length,r=Bc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cx,r[o])}function cT(i){switch(i){case 5126:return Ww;case 35664:return Xw;case 35665:return qw;case 35666:return $w;case 35674:return Yw;case 35675:return Kw;case 35676:return jw;case 5124:case 35670:return Jw;case 35667:case 35671:return Zw;case 35668:case 35672:return Qw;case 35669:case 35673:return eT;case 5125:return tT;case 36294:return nT;case 36295:return iT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return oT;case 35680:case 36300:case 36308:case 36293:return aT;case 36289:case 36303:case 36311:case 36292:return lT}}class hT{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vw(t.type)}}class uT{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cT(t.type)}}class fT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Bh=/(\w+)(\])?(\[|\.)?/g;function Sm(i,e){i.seq.push(e),i.map[e.id]=e}function dT(i,e,t){const n=i.name,s=n.length;for(Bh.lastIndex=0;;){const r=Bh.exec(n),o=Bh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sm(t,c===void 0?new hT(a,i,e):new uT(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fT(a),Sm(t,u)),t=u}}}class ql{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);dT(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function bm(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const pT=37297;let mT=0;function gT(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const wm=new Xe;function xT(i){st._getMatrix(wm,st.workingColorSpace,i);const e=`mat3( ${wm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case sc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tm(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+gT(i.getShaderSource(e),a)}else return r}function vT(i,e){const t=xT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yT={[hg]:"Linear",[ug]:"Reinhard",[fg]:"Cineon",[dg]:"ACESFilmic",[mg]:"AgX",[Gf]:"Neutral",[pg]:"Custom"};function _T(i,e){const t=yT[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ll=new I;function MT(){st.getLuminanceCoefficients(Ll);const i=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ST(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function bT(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wT(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function Em(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TT=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(TT,ET)}function ET(i,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return of(t)}const AT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(AT,RT)}function RT(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const CT={[ca]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function PT(i){return CT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const LT={[wa]:"ENVMAP_MODE_REFRACTION"};function IT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":LT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const NT={[Hf]:"ENVMAP_BLENDING_MULTIPLY",[Yy]:"ENVMAP_BLENDING_MIX",[Ky]:"ENVMAP_BLENDING_ADD"};function DT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":NT[i.combine]||"ENVMAP_BLENDING_NONE"}function UT(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=PT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IT(t),u=DT(t),f=ST(t),d=bT(r),p=s.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(x=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ws?_T("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,vT("linearToOutputTexel",t.outputColorSpace),MT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=of(o),o=Em(o,t),o=Am(o,t),a=of(a),a=Em(a,t),a=Am(a,t),o=Rm(o),a=Rm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+o,M=g+m+a,y=bm(s,s.VERTEX_SHADER,v),b=bm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(b)||"",L=P.trim(),V=U.trim(),q=F.trim();let G=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{const W=Tm(s,y,"vertex"),Q=Tm(s,b,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(V===""||q==="")&&(ee=!1);ee&&(A.diagnostics={runnable:G,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new ql(s,p),S=wT(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,pT)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}let OT=0;class kT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new FT(e),t.set(e,n)),n}}class FT{constructor(e){this.id=OT++,this.code=e,this.usedTimes=0}}function zT(i){return i===Er||i===nc||i===ic}function BT(i,e,t,n,s,r){const o=new Ig,a=new kT,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,A,P,U){const F=A.fog,L=P.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||V,q),ee=f[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Le("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0;let be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let Ge,j,xe,we;if(ee){const ve=Xi[ee];Ge=ve.vertexShader,j=ve.fragmentShader}else{Ge=_.vertexShader,j=_.fragmentShader;const ve=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,ve,xt),xe=ve.id,we=xt.id}const Ce=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,Fe=!!_.map,ct=!!_.matcap,ft=!!G,je=ft&&G.isPMREMTexture===!0,Zt=!!_.aoMap,Vt=!!_.lightMap,un=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,qn=!!_.displacementMap,jt=!!_.emissiveMap,En=!!_.metalnessMap,An=!!_.roughnessMap,Rn=_.anisotropy>0,k=_.clearcoat>0,Cn=_.diffuseRoughness>0,_t=_.dispersion>0,Mt=_.retroreflectivity>0,he=_.iridescence>0,Ft=_.sheen>0,Ne=_.transmission>0,ze=Rn&&!!_.anisotropyMap,C=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,z=k&&!!_.clearcoatRoughnessMap,ne=Cn&&!!_.diffuseRoughnessMap,Z=he&&!!_.iridescenceMap,se=he&&!!_.iridescenceThicknessMap,le=Ft&&!!_.sheenColorMap,$=Ft&&!!_.sheenRoughnessMap,K=!!_.specularMap,re=!!_.specularColorMap,N=!!_.specularIntensityMap,J=Ne&&!!_.transmissionMap,Y=Ne&&!!_.thicknessMap,fe=!!_.gradientMap,oe=!!_.alphaMap,ue=_.alphaTest>0,De=!!_.alphaHash,Je=!!_.extensions;let ie=ws;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Oe=je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:j,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:ct,envMap:ft,envMapMode:ft&&G.mapping,envMapPMREM:je,envMapMaxLod:je?Oe.length-1:null,envMapSize:je?Oe[0].width:null,aoMap:Zt,lightMap:Vt,bumpMap:un,normalMap:Tt,displacementMap:qn,emissiveMap:jt,normalMapObjectSpace:Tt&&_.normalMapType===e_,normalMapTangentSpace:Tt&&_.normalMapType===Ra,packedNormalMap:Tt&&_.normalMapType===Ra&&zT(_.normalMap.format),metalnessMap:En,roughnessMap:An,anisotropy:Rn,anisotropyMap:ze,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Cn,diffuseRoughnessMap:ne,dispersion:_t,retroreflection:Mt,iridescence:he,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:Ft,sheenColorMap:le,sheenRoughnessMap:$,specularMap:K,specularColorMap:re,specularIntensityMap:N,transmission:Ne,transmissionMap:J,thicknessMap:Y,gradientMap:fe,opaque:_.transparent===!1&&_.blending===ha&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:De,combine:_.combine,mapUv:Fe&&d(_.map.channel),aoMapUv:Zt&&d(_.aoMap.channel),lightMapUv:Vt&&d(_.lightMap.channel),bumpMapUv:un&&d(_.bumpMap.channel),normalMapUv:Tt&&d(_.normalMap.channel),displacementMapUv:qn&&d(_.displacementMap.channel),emissiveMapUv:jt&&d(_.emissiveMap.channel),metalnessMapUv:En&&d(_.metalnessMap.channel),roughnessMapUv:An&&d(_.roughnessMap.channel),anisotropyMapUv:ze&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:re&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:J&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:oe&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Tt||Rn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Fe||oe),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:jt&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===Dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const S=f[_.type];let R;if(S){const A=Xi[S];R=Js.clone(A.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new UT(i,S,_,s),c.push(R),h.set(S,R)),R}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function HT(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function GT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lm(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,m,g){const v=a(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||GT),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm)}function u(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function VT(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lm,i.set(n,[o])):s>=r.length?(o=new Lm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function WT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Se};break;case"SpotLight":t={position:new I,direction:new I,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function XT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qT=0;function $T(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function YT(i){const e=new WT,t=XT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Be,o=new Be;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,b=0,w=0,_=0,S=0,R=0,A=0;c.sort($T);for(let U=0,F=c.length;U<F;U++){const L=c[U],V=L.color,q=L.intensity,G=L.distance;let ee=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Er?ee=L.shadow.map.texture:ee=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*q,u+=V.g*q,f+=V.b*q;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],q);A++}else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ee;const be=Q.getViewportCount();for(let Ge=0;Ge<be;Ge++)n.sunShadowMatrix[x+Ge]=Q.getMatrix(Ge),n.sunShadowCascade[x+Ge]=Q._cascadeData[Ge];x+=be,p++}n.sun[d]=W,d++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=W,m++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(V).multiplyScalar(q),W.distance=G,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const Q=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=Q.matrix,L.castShadow){const te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ee,_++}v++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(V).multiplyScalar(q),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=W,M++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(q),W.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=A,n.version=qT++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Im(i){const e=new YT(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function KT(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Im(i),e.set(s,[a])):r>=o.length?(a=new Im(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const jT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JT=`uniform sampler2D shadow_pass;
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
}`,ZT=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],QT=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Nm=new Be,qo=new I,Hh=new I;function eE(i,e,t){let n=new La;const s=new ae,r=new ae,o=new bt,a=new FM,l=new zM,c={},h=t.maxTextureSize,u={[Cs]:Dn,[Dn]:Cs,[ln]:ln},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:jT,fragmentShader:JT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Pt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let g=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ny&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Yn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=g!==this.type;F&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=w.length;L<V;L++){const q=w[L],G=q.shadow;if(G===void 0){Le("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qo){if(q.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wn(s.x,s.y,{format:Er,type:bn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ar(s.x,s.y,fi),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=nr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else q.isPointLight?(G.map=new dd(s.x),G.map.depthTexture=new Hg(s.x,ts)):(G.map=new wn(s.x,s.y),G.map.depthTexture=new Ar(s.x,s.y,ts)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=nr,this.type===ca?(G.map.depthTexture.compareFunction=W?Eg:Tg,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);const te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let be=0;be<Q;be++){const Ge=G.getCamera(be);if(q.isPointLight){const j=G.camera,xe=G.matrix,we=q.distance||j.far;we!==j.far&&(j.far=we,j.updateProjectionMatrix()),qo.setFromMatrixPosition(q.matrixWorld),j.position.copy(qo),Hh.copy(j.position),Hh.add(ZT[be]),j.up.copy(QT[be]),j.lookAt(Hh),j.updateMatrixWorld(),xe.makeTranslation(-qo.x,-qo.y,-qo.z),Nm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Nm,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,be),i.clear();else{be===0&&(i.setRenderTarget(G.map),i.clear());const j=G.getViewport(be);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(o)}n=G.getFrustum(be),y(_,S,Ge,q,te,this.type)}G.isPointLightShadow!==!0&&this.type===Qo&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,P)};function v(w,_){const S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new wn(s.x,s.y,{format:Er,type:bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function M(w,_,S,R){let A=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=A.uuid,F=_.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let V=L[F];V===void 0&&(V=A.clone(),L[F]=V,_.addEventListener("dispose",b)),A=V}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Qo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=i.properties.get(A);U.light=S}return A}function y(w,_,S,R,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Qo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),V=w.material;if(Array.isArray(V)){const q=L.groups;for(let G=0,ee=q.length;G<ee;G++){const W=q[G],Q=V[W.materialIndex];if(Q&&Q.visible){const te=M(w,Q,R,P);w.onBeforeShadow(i,w,_,S,L,te,W),i.renderBufferDirect(S,null,L,te,w,W),w.onAfterShadow(i,w,_,S,L,te,W)}}}else if(V.visible){const q=M(w,V,R,P);w.onBeforeShadow(i,w,_,S,L,q,null),i.renderBufferDirect(S,null,L,q,w,null),w.onAfterShadow(i,w,_,S,L,q,null)}}const F=w.children;for(let L=0,V=F.length;L<V;L++)y(F[L],_,S,R,A,P)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const R=c[S],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function tE(i,e){function t(){let N=!1;const J=new bt;let Y=null;const fe=new bt(0,0,0,0);return{setMask:function(oe){Y!==oe&&!N&&(i.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){N=oe},setClear:function(oe,ue,De,Je,ie){ie===!0&&(oe*=Je,ue*=Je,De*=Je),J.set(oe,ue,De,Je),fe.equals(J)===!1&&(i.clearColor(oe,ue,De,Je),fe.copy(J))},reset:function(){N=!1,Y=null,fe.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,Y=null,fe=null,oe=null;return{setReversed:function(ue){if(J!==ue){const De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),J=ue;const Je=oe;oe=null,this.setClear(Je)}},getReversed:function(){return J},setTest:function(ue){ue?de(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!N&&(i.depthMask(ue),Y=ue)},setFunc:function(ue){if(J&&(ue=u_[ue]),fe!==ue){switch(ue){case xu:i.depthFunc(i.NEVER);break;case vu:i.depthFunc(i.ALWAYS);break;case yu:i.depthFunc(i.LESS);break;case ba:i.depthFunc(i.LEQUAL);break;case _u:i.depthFunc(i.EQUAL);break;case Mu:i.depthFunc(i.GEQUAL);break;case Su:i.depthFunc(i.GREATER);break;case bu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){N=ue},setClear:function(ue){oe!==ue&&(oe=ue,J&&(ue=1-ue),i.clearDepth(ue))},reset:function(){N=!1,Y=null,fe=null,oe=null,J=!1}}}function s(){let N=!1,J=null,Y=null,fe=null,oe=null,ue=null,De=null,Je=null,ie=null;return{setTest:function(Oe){N||(Oe?de(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Oe){J!==Oe&&!N&&(i.stencilMask(Oe),J=Oe)},setFunc:function(Oe,Ye,ve){(Y!==Oe||fe!==Ye||oe!==ve)&&(i.stencilFunc(Oe,Ye,ve),Y=Oe,fe=Ye,oe=ve)},setOp:function(Oe,Ye,ve){(ue!==Oe||De!==Ye||Je!==ve)&&(i.stencilOp(Oe,Ye,ve),ue=Oe,De=Ye,Je=ve)},setLocked:function(Oe){N=Oe},setClear:function(Oe){ie!==Oe&&(i.clearStencil(Oe),ie=Oe)},reset:function(){N=!1,J=null,Y=null,fe=null,oe=null,ue=null,De=null,Je=null,ie=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,_=null,S=new Se(0,0,0),R=0,A=!1,P=null,U=null,F=null,L=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ee>=2);let Q=null,te={};const be=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),j=new bt().fromArray(be),xe=new bt().fromArray(Ge);function we(N,J,Y,fe){const oe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Y;De++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(J+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ue}const Ce={};Ce[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(ba),un(!1),Tt(lp),de(i.CULL_FACE),Zt(Yn);function de(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,J){return f[N]!==J?(i.bindFramebuffer(N,J),f[N]=J,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Fe(N,J){let Y=p,fe=!1;if(N){Y=d.get(J),Y===void 0&&(Y=[],d.set(J,Y));const oe=N.textures;if(Y.length!==oe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,De=oe.length;ue<De;ue++)Y[ue]=i.COLOR_ATTACHMENT0+ue;Y.length=oe.length,fe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,fe=!0);fe&&i.drawBuffers(Y)}function ct(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const ft={[$i]:i.FUNC_ADD,[Dy]:i.FUNC_SUBTRACT,[Uy]:i.FUNC_REVERSE_SUBTRACT};ft[Oy]=i.MIN,ft[ky]=i.MAX;const je={[ea]:i.ZERO,[Fy]:i.ONE,[zy]:i.SRC_COLOR,[lg]:i.SRC_ALPHA,[Vy]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[By]:i.ONE_MINUS_SRC_COLOR,[cg]:i.ONE_MINUS_SRC_ALPHA,[Gy]:i.ONE_MINUS_DST_COLOR,[Hy]:i.ONE_MINUS_DST_ALPHA,[Wy]:i.CONSTANT_COLOR,[Xy]:i.ONE_MINUS_CONSTANT_COLOR,[qy]:i.CONSTANT_ALPHA,[$y]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(N,J,Y,fe,oe,ue,De,Je,ie,Oe){if(N===Yn){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),N!==ag){if(N!==g||Oe!==A){if((v!==$i||b!==$i)&&(i.blendEquation(i.FUNC_ADD),v=$i,b=$i),Oe)switch(N){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pu:i.blendFunc(i.ONE,i.ONE);break;case cp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cp:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hp:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}M=null,y=null,w=null,_=null,S.set(0,0,0),R=0,g=N,A=Oe}return}oe=oe||J,ue=ue||Y,De=De||fe,(J!==v||oe!==b)&&(i.blendEquationSeparate(ft[J],ft[oe]),v=J,b=oe),(Y!==M||fe!==y||ue!==w||De!==_)&&(i.blendFuncSeparate(je[Y],je[fe],je[ue],je[De]),M=Y,y=fe,w=ue,_=De),(Je.equals(S)===!1||ie!==R)&&(i.blendColor(Je.r,Je.g,Je.b,ie),S.copy(Je),R=ie),g=N,A=!1}function Vt(N,J){N.side===ln?ke(i.CULL_FACE):de(i.CULL_FACE);let Y=N.side===Dn;J&&(Y=!Y),un(Y),N.blending===ha&&N.transparent===!1?Zt(Yn):Zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const fe=N.stencilWrite;a.setTest(fe),fe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),jt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function un(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Tt(N){N!==Ly?(de(i.CULL_FACE),N!==U&&(N===lp?i.cullFace(i.BACK):N===Iy?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),U=N}function qn(N){N!==F&&(G&&i.lineWidth(N),F=N)}function jt(N,J,Y){N?(de(i.POLYGON_OFFSET_FILL),(L!==J||V!==Y)&&(L=J,V=Y,o.getReversed()&&(J=-J,Y=-Y),i.polygonOffset(J,Y))):ke(i.POLYGON_OFFSET_FILL)}function En(N){N?de(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function An(N){N===void 0&&(N=i.TEXTURE0+q-1),Q!==N&&(i.activeTexture(N),Q=N)}function Rn(N,J,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+q-1:Y=Q);let fe=te[Y];fe===void 0&&(fe={type:void 0,texture:void 0},te[Y]=fe),(fe.type!==N||fe.texture!==J)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(N,J||Ce[N]),fe.type=N,fe.texture=J)}function k(){const N=te[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Cn(){try{i.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function he(){try{i.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ze(){try{i.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function T(){try{i.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function z(){try{i.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Z(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function se(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function le(N){xe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xe.copy(N))}function $(N,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let fe=Y.get(N);fe===void 0&&(fe=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,fe,fe),Y.set(N,fe))}function K(N,J,Y){const oe=c.get(J).get(N);l[oe]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Y),l[oe]=Y)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,_=null,S=new Se(0,0,0),R=0,A=!1,P=null,U=null,F=null,L=null,V=null,j.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:ke,bindFramebuffer:gt,drawBuffers:Fe,useProgram:ct,setBlending:Zt,setMaterial:Vt,setFlipSided:un,setCullFace:Tt,setLineWidth:qn,setPolygonOffset:jt,setScissorTest:En,activeTexture:An,bindTexture:Rn,unbindTexture:k,compressedTexImage2D:Cn,compressedTexImage3D:_t,texImage2D:T,texImage3D:z,pixelStorei:Z,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:ze,texStorage3D:C,texSubImage2D:Mt,texSubImage3D:he,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ne,scissor:se,viewport:le,reset:re}}function nE(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Pa("canvas")}function v(C,T,z){let ne=1;const Z=ze(C);if((Z.width>z||Z.height>z)&&(ne=z/Math.max(Z.width,Z.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const se=Math.floor(ne*Z.width),le=Math.floor(ne*Z.height);f===void 0&&(f=g(se,le));const $=T?g(se,le):f;return $.width=se,$.height=le,$.getContext("2d").drawImage(C,0,0,se,le),Le("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+le+")."),$}else return"data"in C&&Le("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,T,z,ne,Z,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le;ne&&(le=e.get("EXT_texture_norm16"),le||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&le&&($=le.R16_EXT),z===i.SHORT&&le&&($=le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),T===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&le&&($=le.RG16_EXT),z===i.SHORT&&le&&($=le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&le&&($=le.RGB16_EXT),z===i.SHORT&&le&&($=le.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),T===i.RGBA){const K=se?sc:st.getTransfer(Z);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=K===vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&le&&($=le.RGBA16_EXT),z===i.SHORT&&le&&($=le.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(C,T){let z;return C?T===null||T===ts||T===Tr?z=i.DEPTH24_STENCIL8:T===fi?z=i.DEPTH32F_STENCIL8:T===Ta&&(z=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===Tr?z=i.DEPTH_COMPONENT24:T===fi?z=i.DEPTH_COMPONENT32F:T===Ta&&(z=i.DEPTH_COMPONENT16),z}function S(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){const T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function P(C){F(C.target)}function U(C){L(C.target)}function F(C){C.removeEventListener("dispose",P),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",U),A(C),ee(C)}function V(){for(const C of p){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):F(T))}p.clear(),u.clear()}function q(C){const T=n.get(C);if(T.__webglInit===void 0)return;const z=C.source,ne=d.get(z);if(ne){const Z=ne[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&G(C),Object.keys(ne).length===0&&d.delete(z)}n.remove(C)}function G(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const z=C.source,ne=d.get(z);delete ne[T.__cacheKey],o.memory.textures--}function ee(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const z=C.depthTexture;if(z&&z.renderTarget===C&&F(z),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let se=0;se<T.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ne=C.textures;for(let Z=0,se=ne.length;Z<se;Z++){const le=n.get(ne[Z]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ne[Z])}n.remove(C)}let W=0;function Q(){W=0}function te(){return W}function be(C){W=C}function Ge(){const C=W;return C>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function j(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function xe(C,T){const z=n.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const ne=C.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function we(C,T){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Vt(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Ce(C,T){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Vt(z,C,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function de(C,T){const z=n.get(C);if(C.version>0&&z.__version!==C.version){un(z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}const ke={[Wn]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},gt={[Qt]:i.NEAREST,[xg]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Fe={[n_]:i.NEVER,[Ag]:i.ALWAYS,[i_]:i.LESS,[Tg]:i.LEQUAL,[s_]:i.EQUAL,[Eg]:i.GEQUAL,[r_]:i.GREATER,[o_]:i.NOTEQUAL};function ct(C,T){if(T.type===fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Bl||T.magFilter===ta||T.magFilter===ji||T.minFilter===Mn||T.minFilter===Bl||T.minFilter===ta||T.minFilter===ji)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ke[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ke[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ke[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==ta&&T.minFilter!==ji||T.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));const ne=T.source;let Z=d.get(ne);Z===void 0&&(Z={},d.set(ne,Z));const se=j(T);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Z[se].usedTimes++;const le=Z[C.__cacheKey];le!==void 0&&(Z[C.__cacheKey].usedTimes--,le.usedTimes===0&&G(T)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return z}function je(C,T,z){return Math.floor(Math.floor(C/z)/T)}function Zt(C,T,z,ne){const se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,ne,T.data);else{se.sort((N,J)=>N.start-J.start);let le=0;for(let N=1;N<se.length;N++){const J=se[le],Y=se[N],fe=J.start+J.count,oe=je(Y.start,T.width,4),ue=je(J.start,T.width,4);Y.start<=fe+1&&oe===ue&&je(Y.start+Y.count-1,T.width,4)===oe?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++le,se[le]=Y)}se.length=le+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let N=0,J=se.length;N<J;N++){const Y=se[N],fe=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ue=fe%T.width,De=Math.floor(fe/T.width),Je=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,ue,De,Je,ie,z,ne,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function Vt(C,T,z){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);const Z=ft(C,T),se=T.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+z);const le=n.get(se);if(se.version!==le.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ie=st.getPrimaries(st.workingColorSpace),Oe=T.colorSpace===js?null:st.getPrimaries(T.colorSpace),Ye=T.colorSpace===js||ie===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=Ne(T,K);const re=r.convert(T.format,T.colorSpace),N=r.convert(T.type);let J=w(T.internalFormat,re,N,T.normalized,T.colorSpace,T.isVideoTexture);ct(ne,T);let Y;const fe=T.mipmaps,oe=T.isVideoTexture!==!0,ue=le.__version===void 0||Z===!0,De=se.dataReady,Je=S(T,K);if(T.isDepthTexture)J=_(T.format===ys,T.type),ue&&(oe?t.texStorage2D(i.TEXTURE_2D,1,J,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,re,N,null));else if(T.isDataTexture)if(fe.length>0){oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Je,J,fe[0].width,fe[0].height);for(let ie=0,Oe=fe.length;ie<Oe;ie++)Y=fe[ie],oe?De&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,N,Y.data):t.texImage2D(i.TEXTURE_2D,ie,J,Y.width,Y.height,0,re,N,Y.data);T.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(i.TEXTURE_2D,Je,J,K.width,K.height),De&&Zt(T,K,re,N)):t.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,re,N,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,J,fe[0].width,fe[0].height,K.depth);for(let ie=0,Oe=fe.length;ie<Oe;ie++)if(Y=fe[ie],T.format!==di)if(re!==null)if(oe){if(De)if(T.layerUpdates.size>0){const Ye=fm(Y.width,Y.height,T.format,T.type);for(const ve of T.layerUpdates){const xt=Y.data.subarray(ve*Ye/Y.data.BYTES_PER_ELEMENT,(ve+1)*Ye/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ve,Y.width,Y.height,1,re,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,J,Y.width,Y.height,K.depth,0,Y.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,N,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,J,Y.width,Y.height,K.depth,0,re,N,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Je,J,fe[0].width,fe[0].height);for(let ie=0,Oe=fe.length;ie<Oe;ie++)Y=fe[ie],T.format!==di?re!==null?oe?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,J,Y.width,Y.height,0,Y.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?De&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,N,Y.data):t.texImage2D(i.TEXTURE_2D,ie,J,Y.width,Y.height,0,re,N,Y.data)}else if(T.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,J,K.width,K.height,K.depth),De)if(T.layerUpdates.size>0){const ie=fm(K.width,K.height,T.format,T.type);for(const Oe of T.layerUpdates){const Ye=K.data.subarray(Oe*ie/K.data.BYTES_PER_ELEMENT,(Oe+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,K.width,K.height,1,re,N,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,N,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,re,N,K.data);else if(T.isData3DTexture)oe?(ue&&t.texStorage3D(i.TEXTURE_3D,Je,J,K.width,K.height,K.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,N,K.data)):t.texImage3D(i.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,re,N,K.data);else if(T.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(i.TEXTURE_2D,Je,J,K.width,K.height);else{let ie=K.width,Oe=K.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,J,ie,Oe,0,re,N,null),ie>>=1,Oe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(T),ie.onpaint=Oe=>{const Ye=Oe.changedElements;for(const ve of u)Ye.includes(ve.image)&&(ve.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{const Ye=i.RGBA,ve=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,ve,xt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&ue){const ie=ze(fe[0]);t.texStorage2D(i.TEXTURE_2D,Je,J,ie.width,ie.height)}for(let ie=0,Oe=fe.length;ie<Oe;ie++)Y=fe[ie],oe?De&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,re,N,Y):t.texImage2D(i.TEXTURE_2D,ie,J,re,N,Y);T.generateMipmaps=!1}else if(oe){if(ue){const ie=ze(K);t.texStorage2D(i.TEXTURE_2D,Je,J,ie.width,ie.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,N,K)}else t.texImage2D(i.TEXTURE_2D,0,J,re,N,K);M(T)&&T.mipmapsAutoUpdate===!0&&y(ne),le.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function un(C,T,z){if(T.image.length!==6)return;const ne=ft(C,T),Z=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const se=n.get(Z);if(Z.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);const le=st.getPrimaries(st.workingColorSpace),$=T.colorSpace===js?null:st.getPrimaries(T.colorSpace),K=T.colorSpace===js||le===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,J=[];for(let ve=0;ve<6;ve++)!re&&!N?J[ve]=v(T.image[ve],!0,s.maxCubemapSize):J[ve]=N?T.image[ve].image:T.image[ve],J[ve]=Ne(T,J[ve]);const Y=J[0],fe=r.convert(T.format,T.colorSpace),oe=r.convert(T.type);let ue=w(T.internalFormat,fe,oe,T.normalized,T.colorSpace);const De=T.isVideoTexture!==!0,Je=se.__version===void 0||ne===!0,ie=Z.dataReady;let Oe=S(T,Y);ct(i.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(ue=_(T.format===ys,T.type),Je)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,Y.width,Y.height,0,fe,oe,null)}else if(re){De&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ue,Y.width,Y.height);for(let ve=0;ve<6;ve++){Ye=J[ve].mipmaps;for(let xt=0;xt<Ye.length;xt++){const fn=Ye[xt];T.format!==di?fe!==null?De?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt,0,0,fn.width,fn.height,fe,fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt,ue,fn.width,fn.height,0,fn.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt,0,0,fn.width,fn.height,fe,oe,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt,ue,fn.width,fn.height,0,fe,oe,fn.data)}}}else{if(Ye=T.mipmaps,De&&Je){Ye.length>0&&Oe++;const ve=ze(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(N){De?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,J[ve].width,J[ve].height,fe,oe,J[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,J[ve].width,J[ve].height,0,fe,oe,J[ve].data);for(let xt=0;xt<Ye.length;xt++){const Ns=Ye[xt].image[ve].image;De?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt+1,0,0,Ns.width,Ns.height,fe,oe,Ns.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt+1,ue,Ns.width,Ns.height,0,fe,oe,Ns.data)}}else{De?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe,oe,J[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,fe,oe,J[ve]);for(let xt=0;xt<Ye.length;xt++){const fn=Ye[xt];De?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt+1,0,0,fe,oe,fn.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xt+1,ue,fe,oe,fn.image[ve])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),se.__version=Z.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Tt(C,T,z,ne,Z,se){const le=r.convert(z.format,z.colorSpace),$=r.convert(z.type),K=w(z.internalFormat,le,$,z.normalized,z.colorSpace),re=n.get(T),N=n.get(z);if(N.__renderTarget=T,!re.__hasExternalTextures){const J=Math.max(1,T.width>>se),Y=Math.max(1,T.height>>se);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,K,J,Y,T.depth,0,le,$,null):t.texImage2D(Z,se,K,J,Y,0,le,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Z,N.__webglTexture,0,Mt(T)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Z,N.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(C,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const ne=T.depthTexture,Z=ne&&ne.isDepthTexture?ne.type:null,se=_(T.stencilBuffer,Z),le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),se,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}else{const ne=T.textures;for(let Z=0;Z<ne.length;Z++){const se=ne[Z],le=r.convert(se.format,se.colorSpace),$=r.convert(se.type),K=w(se.internalFormat,le,$,se.normalized,se.colorSpace);he(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),K,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(C,T,z){const ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(T.depthTexture);Z.__renderTarget=T;const se=ne?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),ne?de(T.depthTexture,0):xe(T.depthTexture,0);const le=Z.__webglTexture,$=Mt(T),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,re=T.depthTexture.format===ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===nr)he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else if(T.depthTexture.format===ys)he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(C){const T=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",Z)};ne.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)jt(T.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?jt(T.__webglFramebuffer[0],C,0):jt(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),qn(T.__webglDepthbuffer[ne],C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),qn(T.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function An(C,T,z){const ne=n.get(C);T!==void 0&&Tt(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&En(C)}function Rn(C){const T=C.texture,z=n.get(C),ne=n.get(T);C.addEventListener("dispose",U),R(C);const Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),se){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<T.mipmaps.length;K++)z.__webglFramebuffer[$][K]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(le)for(let $=0,K=Z.length;$<K;$++){const re=n.get(Z[$]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){const K=Z[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const re=r.convert(K.format,K.colorSpace),N=r.convert(K.type),J=w(K.internalFormat,re,N,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Y=Mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,J,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Tt(z.__webglFramebuffer[$][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Tt(z.__webglFramebuffer[$],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(le){for(let $=0,K=Z.length;$<K;$++){const re=Z[$],N=n.get(re);let J=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,N.__webglTexture),ct(J,re),Tt(z.__webglFramebuffer,C,re,i.COLOR_ATTACHMENT0+$,J,0),M(re)&&y(J)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),ct($,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Tt(z.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,$,K);else Tt(z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,$,0);M(T)?y($):T.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&En(C)}function k(C){const T=C.textures;for(let z=0,ne=T.length;z<ne;z++){const Z=T[z];if(M(Z)&&Z.mipmapsAutoUpdate===!0){const se=b(C),le=n.get(Z).__webglTexture;t.bindTexture(se,le),y(se),t.unbindTexture()}}}const Cn=[];function _t(C){if(C.samples>0){if(he(C)===!1){const T=C.textures,z=C.width,ne=C.height;let Z=i.COLOR_BUFFER_BIT;const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(C),$=T.length>1;if($)for(let re=0;re<T.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<T.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const N=n.get(T[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,z,ne,0,0,z,ne,Z,i.NEAREST),l===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Cn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<T.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const N=n.get(T[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function he(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ne(C,T){const z=C.colorSpace,ne=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==ii&&z!==js&&(st.getTransfer(z)===vt?(ne!==di||Z!==jn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",z)),T}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=be,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Ce,this.setTextureCube=de,this.rebindTextures=An,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=he,this.dispose=V}function iE(i,e){function t(n,s=js){let r;const o=st.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Wf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_g)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vg)return i.BYTE;if(n===yg)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Vf)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Sg)return i.ALPHA;if(n===bg)return i.RGB;if(n===di)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===qf)return i.RED;if(n===$f)return i.RED_INTEGER;if(n===Er)return i.RG;if(n===Yf)return i.RG_INTEGER;if(n===Kf)return i.RGBA_INTEGER;if(n===Hl||n===Gl||n===Vl||n===Wl)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wu||n===Tu||n===Eu||n===Au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ru||n===Cu||n===Pu||n===Lu||n===Iu||n===nc||n===Nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ru||n===Cu)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lu)return r.COMPRESSED_R11_EAC;if(n===Iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===Nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Du||n===Uu||n===Ou||n===ku||n===Fu||n===zu||n===Bu||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===$u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ou)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ku)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yu||n===Ku||n===ju)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yu)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ju)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===Zu||n===ic||n===Qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ju)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const sE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rE=`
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

}`;class oE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xn({vertexShader:sE,fragmentShader:rE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aE extends Dr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new oE,g={},v=t.getContextAttributes();let M=null,y=null;const b=[],w=[],_=new ae;let S=null,R=null;const A=new zn;A.viewport=new bt;const P=new zn;P.viewport=new bt;const U=[A,P],F=new h1;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xe=b[j];return xe===void 0&&(xe=new xh,b[j]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(j){let xe=b[j];return xe===void 0&&(xe=new xh,b[j]=xe),xe.getGripSpace()},this.getHand=function(j){let xe=b[j];return xe===void 0&&(xe=new xh,b[j]=xe),xe.getHandSpace()};function q(j){const xe=w.indexOf(j.inputSource);if(xe===-1)return;const we=b[xe];we!==void 0&&(we.update(j.inputSource,j.frame,c||o),we.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<b.length;j++){const xe=w[j];xe!==null&&(w[j]=null,b[j].disconnect(xe))}L=null,V=null,m.reset();for(const j in g)delete g[j];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ce=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?ys:nr,Ce=v.stencil?Tr:ts);const ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:di,type:jn,depthTexture:new Ar(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:di,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(j){for(let xe=0;xe<j.removed.length;xe++){const we=j.removed[xe],Ce=w.indexOf(we);Ce>=0&&(w[Ce]=null,b[Ce].disconnect(we))}for(let xe=0;xe<j.added.length;xe++){const we=j.added[xe];let Ce=w.indexOf(we);if(Ce===-1){for(let ke=0;ke<b.length;ke++)if(ke>=w.length){w.push(we),Ce=ke;break}else if(w[ke]===null){w[ke]=we,Ce=ke;break}if(Ce===-1)break}const de=b[Ce];de&&de.connect(we)}}function W(j,xe){xe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xe=j.near,we=j.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),F.near=P.near=A.near=xe,F.far=P.far=A.far=we,(L!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,V=F.far),F.layers.mask=j.layers.mask|6,A.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;const Ce=j.parent,de=F.cameras;W(F,Ce);for(let ke=0;ke<de.length;ke++)W(de[ke],Ce);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,F,Ce)};function Q(j,xe,we){we===null?j.matrix.copy(xe.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(xe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xe.projectionMatrix),j.projectionMatrixInverse.copy(xe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=go*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(j){return g[j]};let te=null;function be(j,xe){if(h=xe.getViewerPose(c||o),p=xe,h!==null){const we=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;we.length!==F.cameras.length&&(F.cameras.length=0,Ce=!0);for(let Fe=0;Fe<we.length;Fe++){const ct=we[Fe];let ft=null;if(d!==null)ft=d.getViewport(ct);else{const Zt=u.getViewSubImage(f,ct);ft=Zt.viewport,Fe===0&&(e.setRenderTargetTextures(y,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(y))}let je=U[Fe];je===void 0&&(je=new zn,je.layers.enable(Fe),je.viewport=new bt,U[Fe]=je),je.matrix.fromArray(ct.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(ct.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Fe===0&&(F.matrix.copy(je.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ce===!0&&F.cameras.push(je)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Fe=u.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<we.length;Fe++){const ct=we[Fe].camera;if(ct){let ft=g[ct];ft||(ft=new Gg,g[ct]=ft);const je=u.getCameraImage(ct);ft.sourceTexture=je}}}}for(let we=0;we<b.length;we++){const Ce=w[we],de=b[we];Ce!==null&&de!==void 0&&de.update(Ce,xe,c||o)}te&&te(j,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}const Ge=new nx;Ge.setAnimationLoop(be),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}}const lE=new Be,fx=new Xe;fx.set(-1,0,0,0,1,0,0,0,1);function cE(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jg(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(lE.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hE(i,e,t,n){let s={},r={};function o(v,M){const y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(v,b);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,_=y.length;w<_;w++){const S=y[w];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],w,R,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,b){if(f(v,M,y,b)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const A=_[R],P=x(A,!0);u(A,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,b){const w=v.value,_=M+"_"+y;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);const S=b[_];let R=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(R=!0);return R}return d(w,b,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const b=16;for(let _=0,S=M.length;_<S;_++){const R=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,P=R.length;A<P;A++){const U=R[A],F=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(M[_])||Array.isArray(U.value);let V=y;for(let G=0,ee=F.length;G<ee;G++){const W=F[G],Q=x(W,L),te=y%b,be=te%Q.boundary,Ge=te+be;y+=be,Ge!==0&&b-Ge<Q.storage&&(y+=b-Ge),G===0&&(V=y),y+=Q.storage}const q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}const w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}const uE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function fE(){return Fi===null&&(Fi=new Ka(uE,16,16,Er,bn),Fi.name="DFG_LUT",Fi.minFilter=Mn,Fi.magFilter=Mn,Fi.wrapS=Ki,Fi.wrapT=Ki,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class dE{constructor(e={}){const{canvas:t=c_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=d,m=new Set([Kf,Yf,$f]),g=new Set([jn,ts,Ta,Tr,Wf,Xf]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const _=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,U=null,F=null,L=null,V=null;this._outputColorSpace=Xt;let q=0,G=0,ee=null,W=-1,Q=null;const te=new bt,be=new bt;let Ge=null;const j=new Se(0);let xe=0,we=t.width,Ce=t.height,de=1,ke=null,gt=null;const Fe=new bt(0,0,we,Ce),ct=new bt(0,0,we,Ce);let ft=!1;const je=new La,Zt=new nd;let Vt=!1,un=!1;const Tt=new Be,qn=new I,jt=new bt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let An=!1;function Rn(){return ee===null?de:1}let k=n;function Cn(E,O){return t.getContext(E,O)}let _t,Mt,he,Ft,Ne,ze,C,T,z,ne,Z,se,le,$,K,re,N,J,Y,fe,oe,ue,De;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bf}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){const O="webgl2";if(k=Cn(O,E),k===null)throw Cn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),We("WebGLRenderer: "+E.message),E}function Je(){_t=new gw(k),_t.init(),oe=new iE(k,_t),Mt=new rw(k,_t,e,oe),he=new tE(k,_t),Mt.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),F=k.createFramebuffer(),L=k.createFramebuffer(),V=k.createFramebuffer(),Ft=new yw(k),Ne=new HT,ze=new nE(k,_t,he,Ne,Mt,oe,Ft),C=new mw(A),T=new M1(k),ue=new iw(k,T),z=new xw(k,T,Ft,ue),ne=new Mw(k,z,T,ue,Ft),J=new _w(k,Mt,ze),K=new ow(Ne),Z=new BT(A,C,_t,Mt,ue,K),se=new cE(A,Ne),le=new VT,$=new KT(_t),N=new nw(A,C,he,ne,p,l),re=new eE(A,ne,Mt),De=new hE(k,Ft,Mt,he),Y=new sw(k,_t,Ft),fe=new vw(k,_t,Ft),Ft.programs=Z.programs,A.capabilities=Mt,A.extensions=_t,A.properties=Ne,A.renderLists=le,A.shadowMap=re,A.state=he,A.info=Ft}x!==jn&&(R=new bw(x,t.width,t.height,a,s,r));const ie=new aE(A,k);this.xr=ie,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=_t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=_t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(E){E!==void 0&&(de=E,this.setSize(we,Ce,!1))},this.getSize=function(E){return E.set(we,Ce)},this.setSize=function(E,O,X=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ce=O,t.width=Math.floor(E*de),t.height=Math.floor(O*de),X===!0&&(t.style.width=E+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(we*de,Ce*de).floor()},this.setDrawingBufferSize=function(E,O,X){we=E,Ce=O,de=X,t.width=Math.floor(E*X),t.height=Math.floor(O*X),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===jn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,O,X,B){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,O,X,B),he.viewport(te.copy(Fe).multiplyScalar(Rn()).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,O,X,B){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,O,X,B),he.scissor(be.copy(ct).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){he.setScissorTest(ft=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,X=!0){let B=0;if(E){let H=!1;if(ee!==null){const ge=ee.texture.format;H=m.has(ge)}if(H){const ge=ee.texture.type,Ee=g.has(ge),pe=N.getClearColor(),_e=N.getClearAlpha(),Pe=pe.r,qe=pe.g,rt=pe.b;Ee?(v[0]=Pe,v[1]=qe,v[2]=rt,v[3]=_e,k.clearBufferuiv(k.COLOR,0,v)):(M[0]=Pe,M[1]=qe,M[2]=rt,M[3]=_e,k.clearBufferiv(k.COLOR,0,M))}else B|=k.COLOR_BUFFER_BIT}O&&(B|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&k.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),N.dispose(),le.dispose(),$.dispose(),ze.dispose(),Ne.dispose(),C.dispose(),ne.dispose(),z.dispose(),ue.dispose(),De.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Dd),ie.removeEventListener("sessionend",Ud),or.stop()};function Oe(E){E.preventDefault(),rc("WebGLRenderer: Context Lost."),P=!0}function Ye(){rc("WebGLRenderer: Context Restored."),P=!1;const E=Ft.autoReset,O=re.enabled,X=re.autoUpdate,B=re.needsUpdate,H=re.type;Je(),Ft.autoReset=E,re.enabled=O,re.autoUpdate=X,re.needsUpdate=B,re.type=H}function ve(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xt(E){const O=E.target;O.removeEventListener("dispose",xt),fn(O)}function fn(E){Ns(E),Ne.remove(E)}function Ns(E){const O=Ne.get(E).programs;O!==void 0&&(O.forEach(function(X){Z.releaseProgram(X)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,X,B,H,ge){O===null&&(O=En);const Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=gv(E,O,X,B,H);he.setMaterial(B,Ee);let _e=X.index,Pe=1;if(B.wireframe===!0){if(_e=z.getWireframeAttribute(X),_e===void 0)return;Pe=2}const qe=X.drawRange,rt=X.attributes.position;let Ae=qe.start*Pe,ot=(qe.start+qe.count)*Pe;ge!==null&&(Ae=Math.max(Ae,ge.start*Pe),ot=Math.min(ot,(ge.start+ge.count)*Pe)),_e!==null?(Ae=Math.max(Ae,0),ot=Math.min(ot,_e.count)):rt!=null&&(Ae=Math.max(Ae,0),ot=Math.min(ot,rt.count));const tn=ot-Ae;if(tn<0||tn===1/0)return;ue.setup(H,B,pe,X,_e);let Lt,Et=Y;if(_e!==null&&(Lt=T.get(_e),Et=fe,Et.setIndex(Lt)),H.isMesh)B.wireframe===!0?(he.setLineWidth(B.wireframeLinewidth*Rn()),Et.setMode(k.LINES)):Et.setMode(k.TRIANGLES);else if(H.isLine){let Pn=B.linewidth;Pn===void 0&&(Pn=1),he.setLineWidth(Pn*Rn()),H.isLineSegments?Et.setMode(k.LINES):H.isLineLoop?Et.setMode(k.LINE_LOOP):Et.setMode(k.LINE_STRIP)}else H.isPoints?Et.setMode(k.POINTS):H.isSprite&&Et.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Pn=H._multiDrawStarts,Re=H._multiDrawCounts,Un=H._multiDrawCount,dt=_e?T.get(_e).bytesPerElement:1,ar=Ne.get(B).currentProgram.getUniforms();for(let Ln=0;Ln<Un;Ln++)ar.setValue(k,"_gl_DrawID",Ln),Et.render(Pn[Ln]/dt,Re[Ln])}else if(H.isInstancedMesh)Et.renderInstances(Ae,tn,H.count);else if(X.isInstancedBufferGeometry){const Pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Pn);Et.renderInstances(Ae,tn,Re)}else Et.render(Ae,tn)};function Nd(E,O,X,B){U!==null&&E.isNodeMaterial&&U.setObject(B,E),Vt===!0&&K.setState(E,X,!1),E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,ko(E,O,B),E.side=Cs,E.needsUpdate=!0,ko(E,O,B),E.side=ln):ko(E,O,B)}this.compile=function(E,O,X=null){X===null&&(X=E),U!==null&&U.renderStart(E,O,X),w=$.get(X),w.init(O),S.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),un=this.localClippingEnabled,Vt=K.init(this.clippingPlanes,un),Vt===!0&&K.setGlobalState(this.clippingPlanes,O),U!==null&&re.render(w.state.shadowsArray,X,O);const B=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ge=H.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){const pe=ge[Ee];Nd(pe,X,O,H),B.add(pe)}else Nd(ge,X,O,H),B.add(ge)}),w=S.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(E,O,X=null){const B=this.compile(E,O,X);return new Promise(H=>{function ge(){if(B.forEach(function(Ee){const _e=Ne.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&B.delete(Ee)}),B.size===0){H(E);return}setTimeout(ge,10)}_t.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Zc=null;function pv(E){Zc&&Zc(E)}function Dd(){or.stop()}function Ud(){or.start()}const or=new nx;or.setAnimationLoop(pv),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(E){Zc=E,ie.setAnimationLoop(E),E===null?or.stop():or.start()},ie.addEventListener("sessionstart",Dd),ie.addEventListener("sessionend",Ud),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,O);const X=ie.enabled===!0&&ie.isPresenting===!0,B=R!==null&&(ee===null||X)&&R.begin(A,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,ee),w=$.get(E,S.length),w.init(O),w.state.textureUnits=ze.getTextureUnits(),S.push(w),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Zt.setFromArrayCamera(O):je.setFromProjectionMatrix(Tt,Ai,O.reversedDepth),un=this.localClippingEnabled,Vt=K.init(this.clippingPlanes,un),b=le.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ee=A.xr.getDepthSensingMesh();Ee!==null&&Qc(Ee,O,-1/0,A.sortObjects)}Qc(E,O,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(ke,gt),An=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,An&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&K.beginShadows();const H=w.state.shadowsArray;if(re.render(H,E,O),Vt===!0&&K.endShadows(),(B&&R.hasRenderPass())===!1){const Ee=b.opaque,pe=b.transmissive;if(w.setupLights(),O.isArrayCamera){const _e=O.cameras;if(pe.length>0)for(let Pe=0,qe=_e.length;Pe<qe;Pe++){const rt=_e[Pe];kd(Ee,pe,E,rt)}An&&N.render(E);for(let Pe=0,qe=_e.length;Pe<qe;Pe++){const rt=_e[Pe];Od(b,E,rt,rt.viewport)}}else pe.length>0&&kd(Ee,pe,E,O),An&&N.render(E),Od(b,E,O)}ee!==null&&G===0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee)),B&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),ue.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(w=S[S.length-1],ze.setTextureUnits(w.state.textureUnits),Vt===!0&&K.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,U!==null&&U.renderEnd()};function Qc(E,O,X,B){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Ee=O.isArrayCamera?Zt:je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){B&&jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);const pe=ne.update(E),_e=E.material;_e.visible&&b.push(E,pe,_e,X,jt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Ee=O.isArrayCamera?Zt:je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){const pe=ne.update(E),_e=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),jt.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),jt.copy(pe.boundingSphere.center)),jt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(_e)){const Pe=pe.groups;for(let qe=0,rt=Pe.length;qe<rt;qe++){const Ae=Pe[qe],ot=_e[Ae.materialIndex];ot&&ot.visible&&b.push(E,pe,ot,X,jt.z,Ae,O)}}else _e.visible&&b.push(E,pe,_e,X,jt.z,null,O)}}}const ge=E.children;for(let Ee=0,pe=ge.length;Ee<pe;Ee++)Qc(ge[Ee],O,X,B)}function Od(E,O,X,B){const{opaque:H,transmissive:ge,transparent:Ee}=E;w.setupLightsView(X),Vt===!0&&K.setGlobalState(A.clippingPlanes,X),B&&he.viewport(te.copy(B)),H.length>0&&Ja(H,O,X),ge.length>0&&Ja(ge,O,X),Ee.length>0&&Ja(Ee,O,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function kd(E,O,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){const Ae=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new wn(1,1,{generateMipmaps:!0,type:Ae?bn:jn,minFilter:ji,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const ge=w.state.transmissionRenderTarget[B.id],Ee=B.viewport||te;ge.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);const pe=A.getRenderTarget(),_e=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(j),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),An&&N.render(X);const qe=A.toneMapping;A.toneMapping=ws;const rt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Vt===!0&&K.setGlobalState(A.clippingPlanes,B),Ja(E,X,B),ze.updateMultisampleRenderTarget(ge),ze.updateRenderTargetMipmap(ge),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ot=0,tn=O.length;ot<tn;ot++){const Lt=O[ot],{object:Et,geometry:Pn,material:Re,group:Un}=Lt;if(Re.side===ln&&Et.layers.test(B.layers)){const dt=Re.side;Re.side=Dn,Re.needsUpdate=!0,Fd(Et,X,B,Pn,Re,Un),Re.side=dt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(ze.updateMultisampleRenderTarget(ge),ze.updateRenderTargetMipmap(ge))}A.setRenderTarget(pe,_e,Pe),A.setClearColor(j,xe),rt!==void 0&&(B.viewport=rt),A.toneMapping=qe}function Ja(E,O,X){const B=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ge=E.length;H<ge;H++){const Ee=E[H],{object:pe,geometry:_e,group:Pe}=Ee;let qe=Ee.material;qe.allowOverride===!0&&B!==null&&(qe=B),pe.layers.test(X.layers)&&Fd(pe,O,X,_e,qe,Pe)}}function Fd(E,O,X,B,H,ge){U!==null&&H.isNodeMaterial&&U.setObject(E,H),E.onBeforeRender(A,O,X,B,H,ge),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(A,O,X,B,E,ge),H.transparent===!0&&H.side===ln&&H.forceSinglePass===!1?(H.side=Dn,H.needsUpdate=!0,A.renderBufferDirect(X,O,B,H,E,ge),H.side=Cs,H.needsUpdate=!0,A.renderBufferDirect(X,O,B,H,E,ge),H.side=ln):A.renderBufferDirect(X,O,B,H,E,ge),E.onAfterRender(A,O,X,B,H,ge)}function zd(E){let O=0;for(const X of E)X.texture!==null&&O++;return O}function ko(E,O,X){O.isScene!==!0&&(O=En);const B=Ne.get(E),H=w.state.lights,ge=w.state.shadowsArray,Ee=H.state.version,pe=Z.getParameters(E,H.state,ge,O,X,w.state.lightProbeGridArray),_e=Z.getProgramCacheKey(pe);let Pe=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,B.fog=O.fog;const qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=C.get(E.envMap||B.environment,qe),B.envMapRotation=B.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",xt),Pe=new Map,B.programs=Pe,B.programVariants=new Map);let rt=Pe.get(_e);if(rt!==void 0){if(B.currentProgram===rt&&B.lightsStateVersion===Ee)return Hd(E,pe),rt}else pe.uniforms=Z.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,X,pe),E.onBeforeCompile(pe,A),rt=Z.acquireProgram(pe,_e),Pe.set(_e,rt),B.uniforms=pe.uniforms;const Ae=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=K.uniform),Hd(E,pe),B.needsLights=vv(E),B.lightsStateVersion=Ee,B.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=zd(w.state.lightProbeGridArray),B.currentProgram=rt,B.uniformsList=null,rt}function mv(E,O,X,B,H){const ge=Ne.get(E),Ee=ge.currentProgram.id+","+B+","+H;let pe=ge.programVariants.get(Ee);return pe===void 0?(pe=ko(E,O,X),ge.programVariants.set(Ee,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=B,ge.toneMapping=H),pe}function Bd(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=ql.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Hd(E,O){const X=Ne.get(E);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function gv(E,O,X,B,H){O.isScene!==!0&&(O=En),ze.resetTextureUnits();const ge=O.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?O.environment:null,pe=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:st.workingColorSpace,_e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pe=C.get(B.envMap||Ee,_e),qe=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,rt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ae=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,tn=!!X.morphAttributes.color;let Lt=ws;B.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=A.toneMapping);const Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pn=Et!==void 0?Et.length:0,Re=Ne.get(B),Un=w.state.lights;if(Vt===!0&&(un===!0||E!==Q)){const Wt=E===Q&&B.id===W;K.setState(B,E,Wt)}let dt=!1,ar=!1;B.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Un.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Pe||B.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==K.numPlanes||Re.numIntersection!==K.numIntersection)||Re.vertexAlphas!==qe||Re.vertexTangents!==rt||Re.morphTargets!==Ae||Re.morphNormals!==ot||Re.morphColors!==tn||Re.morphTargetsCount!==Pn||Re.numLightProbeGrids!==zd(w.state.lightProbeGridArray)?dt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==Lt)&&(ar=!0):(dt=!0,Re.__version=B.version);let Ln=Re.currentProgram;(dt===!0||ar===!0)&&(Ln=ar===!0?mv(B,O,H,pe,Lt):ko(B,O,H),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Ln,Re));let Za=!1,Ds=!1,lr=!1;const ht=Ln.getUniforms(),yn=Re.uniforms;if(he.useProgram(Ln.program)&&(Za=!0,Ds=!0,lr=!0),B.id!==W&&(W=B.id,Ds=!0),Za||Q!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(k,"projectionMatrix",E.projectionMatrix),ht.setValue(k,"viewMatrix",E.matrixWorldInverse);const dn=ht.map.cameraPosition;dn!==void 0&&dn.setValue(k,qn.setFromMatrixPosition(E.matrixWorld)),Mt.logarithmicDepthBuffer&&ht.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ht.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Ds=!0,lr=!0)}if(Re.needsLights&&(Un.state.sunShadowMap.length>0&&ht.setValue(k,"sunShadowMap",Un.state.sunShadowMap,ze),Un.state.directionalShadowMap.length>0&&ht.setValue(k,"directionalShadowMap",Un.state.directionalShadowMap,ze),Un.state.spotShadowMap.length>0&&ht.setValue(k,"spotShadowMap",Un.state.spotShadowMap,ze),Un.state.pointShadowMap.length>0&&ht.setValue(k,"pointShadowMap",Un.state.pointShadowMap,ze)),H.isSkinnedMesh){ht.setOptional(k,H,"bindMatrix"),ht.setOptional(k,H,"bindMatrixInverse");const Wt=H.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),ht.setValue(k,"boneTexture",Wt.boneTexture,ze))}H.isBatchedMesh&&(ht.setOptional(k,H,"batchingTexture"),ht.setValue(k,"batchingTexture",H._matricesTexture,ze),ht.setOptional(k,H,"batchingIdTexture"),ht.setValue(k,"batchingIdTexture",H._indirectTexture,ze),ht.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&ht.setValue(k,"batchingColorTexture",H._colorsTexture,ze));const xi=X.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&J.update(H,X,Ln),(Ds||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,ht.setValue(k,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=fE()),Ds){if(ht.setValue(k,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&xv(yn,lr),ge&&B.fog===!0&&se.refreshFogUniforms(yn,ge),se.refreshMaterialUniforms(yn,B,de,Ce,w.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){const Wt=y;let dn=0;for(const os of w.state.lightProbeGridArray)os.texture!==null&&(Wt.textures[dn]=os.texture,Wt.min[dn]=os.boundingBox.min,Wt.max[dn]=os.boundingBox.max,Wt.resolution[dn]=os.resolution,dn++);for(const os in Wt)Wt[os].length=dn;yn.probesSH.value=Wt.textures,yn.probesMin.value=Wt.min,yn.probesMax.value=Wt.max,yn.probesResolution.value=Wt.resolution}ql.upload(k,Bd(Re),yn,ze)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ql.upload(k,Bd(Re),yn,ze),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ht.setValue(k,"center",H.center),ht.setValue(k,"modelViewMatrix",H.modelViewMatrix),ht.setValue(k,"normalMatrix",H.normalMatrix),ht.setValue(k,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const Wt=B.uniformsGroups;for(let dn=0,os=Wt.length;dn<os;dn++){const Vd=Wt[dn];De.update(Vd,Ln),De.bind(Vd,Ln)}}return Ln}function xv(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function vv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,O,X){const B=Ne.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ne.get(E.texture).__webglTexture=O,Ne.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const X=Ne.get(E);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,X=0){ee=E,q=O,G=X;let B=null,H=!1,ge=!1;if(E){const pe=Ne.get(E);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(k.FRAMEBUFFER,pe.__webglFramebuffer),te.copy(E.viewport),be.copy(E.scissor),Ge=E.scissorTest,he.viewport(te),he.scissor(be),he.setScissorTest(Ge),W=-1;return}else if(pe.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(pe.__hasExternalTextures)ze.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qe=E.depthTexture;if(pe.__boundDepthTexture!==qe){if(qe!==null&&Ne.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}const _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ge=!0);const Pe=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?B=Pe[O][X]:B=Pe[O],H=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?B=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[X]:B=Pe,te.copy(E.viewport),be.copy(E.scissor),Ge=E.scissorTest}else te.copy(Fe).multiplyScalar(de).floor(),be.copy(ct).multiplyScalar(de).floor(),Ge=ft;if(X!==0&&(B=F),he.bindFramebuffer(k.FRAMEBUFFER,B)&&he.drawBuffers(E,B),he.viewport(te),he.scissor(be),he.setScissorTest(Ge),H){const pe=Ne.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,X)}else if(ge){const pe=O;for(let _e=0;_e<E.textures.length;_e++){const Pe=Ne.get(E.textures[_e]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_e,Pe.__webglTexture,X,pe)}}else if(E!==null&&X!==0){const pe=Ne.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,X)}W=-1};function Gd(E){const O=Ne.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Mt.textureFormatReadable(E.format),O.__typeReadable=Mt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,X,B,H,ge,Ee,pe=0){if(!(E&&E.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e){he.bindFramebuffer(k.FRAMEBUFFER,_e);try{const Pe=E.textures[pe],qe=Pe.format,rt=Pe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe);const Ae=Gd(Pe);if(Ae.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-B&&X>=0&&X<=E.height-H&&k.readPixels(O,X,B,H,oe.convert(qe),oe.convert(rt),ge)}finally{const Pe=ee!==null?Ne.get(ee).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,O,X,B,H,ge,Ee,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e)if(O>=0&&O<=E.width-B&&X>=0&&X<=E.height-H){he.bindFramebuffer(k.FRAMEBUFFER,_e);const Pe=E.textures[pe],qe=Pe.format,rt=Pe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe);const Ae=Gd(Pe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(O,X,B,H,oe.convert(qe),oe.convert(rt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const tn=ee!==null?Ne.get(ee).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,tn);const Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await h_(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ot),k.deleteSync(Lt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,X=0){const B=Math.pow(2,-X),H=Math.floor(E.image.width*B),ge=Math.floor(E.image.height*B),Ee=O!==null?O.x:0,pe=O!==null?O.y:0;ze.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Ee,pe,H,ge),he.unbindTexture()},this.copyTextureToTexture=function(E,O,X=null,B=null,H=0,ge=0){let Ee,pe,_e,Pe,qe,rt,Ae,ot,tn;const Lt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(X!==null)Ee=X.max.x-X.min.x,pe=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,qe=X.min.y,rt=X.isBox3?X.min.z:0;else{const ht=Math.pow(2,-H);Ee=Math.floor(Lt.width*ht),pe=Math.floor(Lt.height*ht),E.isDataArrayTexture?_e=Lt.depth:E.isData3DTexture?_e=Math.floor(Lt.depth*ht):_e=1,Pe=0,qe=0,rt=0}B!==null?(Ae=B.x,ot=B.y,tn=B.z):(Ae=0,ot=0,tn=0);const Et=oe.convert(O.format),Pn=oe.convert(O.type);let Re;O.isData3DTexture?(ze.setTexture3D(O,0),Re=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),Re=k.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),Re=k.TEXTURE_2D),he.activeTexture(k.TEXTURE0),he.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const Un=he.getParameter(k.UNPACK_ROW_LENGTH),dt=he.getParameter(k.UNPACK_IMAGE_HEIGHT),ar=he.getParameter(k.UNPACK_SKIP_PIXELS),Ln=he.getParameter(k.UNPACK_SKIP_ROWS),Za=he.getParameter(k.UNPACK_SKIP_IMAGES);he.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),he.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),he.pixelStorei(k.UNPACK_SKIP_ROWS,qe),he.pixelStorei(k.UNPACK_SKIP_IMAGES,rt);const Ds=E.isDataArrayTexture||E.isData3DTexture,lr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const ht=Ne.get(E),yn=Ne.get(O),xi=Ne.get(ht.__renderTarget),Wt=Ne.get(yn.__renderTarget);he.bindFramebuffer(k.READ_FRAMEBUFFER,xi.__webglFramebuffer),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let dn=0;dn<_e;dn++)Ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,H,rt+dn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,ge,tn+dn)),k.blitFramebuffer(Pe,qe,Pe+Ee,qe+pe,Ae,ot,Ae+Ee,ot+pe,k.DEPTH_BUFFER_BIT,k.NEAREST);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ne.has(E)){const ht=Ne.get(E),yn=Ne.get(O);he.bindFramebuffer(k.READ_FRAMEBUFFER,L),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let xi=0;xi<_e;xi++)Ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ht.__webglTexture,H,rt+xi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,H),lr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yn.__webglTexture,ge,tn+xi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yn.__webglTexture,ge),H!==0?k.blitFramebuffer(Pe,qe,Pe+Ee,qe+pe,Ae,ot,Ae+Ee,ot+pe,k.COLOR_BUFFER_BIT,k.NEAREST):lr?k.copyTexSubImage3D(Re,ge,Ae,ot,tn+xi,Pe,qe,Ee,pe):k.copyTexSubImage2D(Re,ge,Ae,ot,Pe,qe,Ee,pe);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else lr?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Re,ge,Ae,ot,tn,Ee,pe,_e,Et,Pn,Lt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Re,ge,Ae,ot,tn,Ee,pe,_e,Et,Lt.data):k.texSubImage3D(Re,ge,Ae,ot,tn,Ee,pe,_e,Et,Pn,Lt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ge,Ae,ot,Ee,pe,Et,Pn,Lt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ge,Ae,ot,Lt.width,Lt.height,Et,Lt.data):k.texSubImage2D(k.TEXTURE_2D,ge,Ae,ot,Ee,pe,Et,Pn,Lt);he.pixelStorei(k.UNPACK_ROW_LENGTH,Un),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),he.pixelStorei(k.UNPACK_SKIP_PIXELS,ar),he.pixelStorei(k.UNPACK_SKIP_ROWS,Ln),he.pixelStorei(k.UNPACK_SKIP_IMAGES,Za),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Re),he.unbindTexture()},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){q=0,G=0,ee=null,he.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class dx{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pE=new zc(-1,1,1,-1,0,1);class mE extends Pt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const gE=new mE;class Gc{constructor(e){this._mesh=new Te(gE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Il={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Be},cameraProjectionMatrixInverse:{value:new Be},cameraWorldMatrix:{value:new Be},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},Nl={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Gh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function xE(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=vE(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Ka(s,e,e);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}function vE(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Dl={defines:{SAMPLES:16,SAMPLE_VECTORS:px(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraProjectionMatrixInverse:{value:new Be},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function px(i,e,t){const n=yE(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function yE(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}const ao={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _E{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,x=t-d;let m,g;p>x?(m=1,g=0):(m=0,g=1);const v=p-m+h,M=x-g+h,y=p-1+2*h,b=x-1+2*h,w=l&255,_=c&255,S=this.perm[w+this.perm[_]]%12,R=this.perm[w+m+this.perm[_+g]]%12,A=this.perm[w+1+this.perm[_+1]]%12;let P=.5-p*p-x*x;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[S],p,x));let U=.5-v*v-M*M;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[R],v,M));let F=.5-y*y-b*b;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[A],y,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,x=h-p,m=u-p,g=f-p,v=e-x,M=t-m,y=n-g;let b,w,_,S,R,A;v>=M?M>=y?(b=1,w=0,_=0,S=1,R=1,A=0):v>=y?(b=1,w=0,_=0,S=1,R=0,A=1):(b=0,w=0,_=1,S=1,R=0,A=1):M<y?(b=0,w=0,_=1,S=0,R=1,A=1):v<y?(b=0,w=1,_=0,S=0,R=1,A=1):(b=0,w=1,_=0,S=1,R=1,A=0);const P=v-b+d,U=M-w+d,F=y-_+d,L=v-S+2*d,V=M-R+2*d,q=y-A+2*d,G=v-1+3*d,ee=M-1+3*d,W=y-1+3*d,Q=h&255,te=u&255,be=f&255,Ge=this.perm[Q+this.perm[te+this.perm[be]]]%12,j=this.perm[Q+b+this.perm[te+w+this.perm[be+_]]]%12,xe=this.perm[Q+S+this.perm[te+R+this.perm[be+A]]]%12,we=this.perm[Q+1+this.perm[te+1+this.perm[be+1]]]%12;let Ce=.6-v*v-M*M-y*y;Ce<0?s=0:(Ce*=Ce,s=Ce*Ce*this._dot3(this.grad3[Ge],v,M,y));let de=.6-P*P-U*U-F*F;de<0?r=0:(de*=de,r=de*de*this._dot3(this.grad3[j],P,U,F));let ke=.6-L*L-V*V-q*q;ke<0?o=0:(ke*=ke,o=ke*ke*this._dot3(this.grad3[xe],L,V,q));let gt=.6-G*G-ee*ee-W*W;return gt<0?a=0:(gt*=gt,a=gt*gt*this._dot3(this.grad3[we],G,ee,W)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,p;const x=(e+t+n+s)*l,m=Math.floor(e+x),g=Math.floor(t+x),v=Math.floor(n+x),M=Math.floor(s+x),y=(m+g+v+M)*c,b=m-y,w=g-y,_=v-y,S=M-y,R=e-b,A=t-w,P=n-_,U=s-S,F=R>A?32:0,L=R>P?16:0,V=A>P?8:0,q=R>U?4:0,G=A>U?2:0,ee=P>U?1:0,W=F+L+V+q+G+ee,Q=o[W][0]>=3?1:0,te=o[W][1]>=3?1:0,be=o[W][2]>=3?1:0,Ge=o[W][3]>=3?1:0,j=o[W][0]>=2?1:0,xe=o[W][1]>=2?1:0,we=o[W][2]>=2?1:0,Ce=o[W][3]>=2?1:0,de=o[W][0]>=1?1:0,ke=o[W][1]>=1?1:0,gt=o[W][2]>=1?1:0,Fe=o[W][3]>=1?1:0,ct=R-Q+c,ft=A-te+c,je=P-be+c,Zt=U-Ge+c,Vt=R-j+2*c,un=A-xe+2*c,Tt=P-we+2*c,qn=U-Ce+2*c,jt=R-de+3*c,En=A-ke+3*c,An=P-gt+3*c,Rn=U-Fe+3*c,k=R-1+4*c,Cn=A-1+4*c,_t=P-1+4*c,Mt=U-1+4*c,he=m&255,Ft=g&255,Ne=v&255,ze=M&255,C=a[he+a[Ft+a[Ne+a[ze]]]]%32,T=a[he+Q+a[Ft+te+a[Ne+be+a[ze+Ge]]]]%32,z=a[he+j+a[Ft+xe+a[Ne+we+a[ze+Ce]]]]%32,ne=a[he+de+a[Ft+ke+a[Ne+gt+a[ze+Fe]]]]%32,Z=a[he+1+a[Ft+1+a[Ne+1+a[ze+1]]]]%32;let se=.6-R*R-A*A-P*P-U*U;se<0?h=0:(se*=se,h=se*se*this._dot4(r[C],R,A,P,U));let le=.6-ct*ct-ft*ft-je*je-Zt*Zt;le<0?u=0:(le*=le,u=le*le*this._dot4(r[T],ct,ft,je,Zt));let $=.6-Vt*Vt-un*un-Tt*Tt-qn*qn;$<0?f=0:($*=$,f=$*$*this._dot4(r[z],Vt,un,Tt,qn));let K=.6-jt*jt-En*En-An*An-Rn*Rn;K<0?d=0:(K*=K,d=K*K*this._dot4(r[ne],jt,En,An,Rn));let re=.6-k*k-Cn*Cn-_t*_t-Mt*Mt;return re<0?p=0:(re*=re,p=re*re*this._dot4(r[Z],k,Cn,_t,Mt)),27*(h+u+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Si extends dx{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=xE(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new wn(this.width,this.height,{type:bn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new xn({defines:Object.assign({},Il.defines),uniforms:Js.clone(Il.uniforms),vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader,blending:Yn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new kM,this.normalMaterial.blending=Yn,this.pdMaterial=new xn({defines:Object.assign({},Dl.defines),uniforms:Js.clone(Dl.uniforms),vertexShader:Dl.vertexShader,fragmentShader:Dl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new xn({defines:Object.assign({},Nl.defines),uniforms:Js.clone(Nl.uniforms),vertexShader:Nl.vertexShader,fragmentShader:Nl.fragmentShader,blending:Yn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new xn({uniforms:Js.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:gu,blendDst:ea,blendEquation:$i,blendSrcAlpha:mu,blendDstAlpha:ea,blendEquationAlpha:$i}),this.blendMaterial=new xn({uniforms:Js.clone(Gh.uniforms),vertexShader:Gh.vertexShader,fragmentShader:Gh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ag,blendSrc:gu,blendDst:ea,blendEquation:$i,blendSrcAlpha:mu,blendDstAlpha:ea,blendEquationAlpha:$i}),this._fsQuad=new Gc(null),this._originalClearColor=new Se,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Ar;s.format=ys,s.type=Tr,this.normalRenderTarget=new wn(this.width,this.height,{minFilter:Qt,magFilter:Qt,type:bn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=px(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Si.OUTPUT.Off:break;case Si.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Si.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Si.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Si.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Si.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Si.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new _E,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Ka(s,e,e,di,jn);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}}Si.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ME={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _o extends dx{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new wn(r,o,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new wn(r,o,{type:bn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=ME;this.highPassUniforms=Js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Js.clone(ao.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,premultipliedAlpha:!0,blending:pu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new Bt,this._fsQuad=new Gc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}_o.BlurDirectionX=new ae(1,0);_o.BlurDirectionY=new ae(0,1);class SE extends Si{constructor(e,t,n){super(e,t,4,4),this.skip=n,this.output=Si.OUTPUT.Off,this.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1,scale:1.25,samples:8}),this.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,samples:8});const s=this,r=s._overrideVisibility.bind(s);s._overrideVisibility=()=>{r();for(const o of this.skip())o.visible&&(o.visible=!1,s._visibilityCache.push(o))}}skip;get result(){return this.pdRenderTarget.texture}}const bE=new ae(1,0),wE=new ae(0,1);class TE extends _o{constructor(){super(new ae(4,4),.16,.35,1.5),this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius}quad=new Gc;draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}from(e,t){const n=this.materialHighPassFilter;n.uniforms.tDiffuse.value=t,n.uniforms.luminosityThreshold.value=this.threshold,this.draw(e,n,this.renderTargetBright);let s=this.renderTargetBright;this.separableBlurMaterials.forEach((r,o)=>{r.uniforms.colorTexture.value=s.texture,r.uniforms.direction.value=bE,this.draw(e,r,this.renderTargetsHorizontal[o]),r.uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,r.uniforms.direction.value=wE,this.draw(e,r,this.renderTargetsVertical[o]),s=this.renderTargetsVertical[o]}),this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}get result(){return this.renderTargetsHorizontal[0].texture}}const EE=()=>new xn({uniforms:{picture:{value:null},shade:{value:null},glow:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D picture, shade, glow; varying vec2 u;
    void main(){
      gl_FragColor = vec4(texture2D(picture, u).rgb, 1.0);
      #ifdef FULL
        gl_FragColor.rgb = gl_FragColor.rgb * texture2D(shade, u).rgb + texture2D(glow, u).rgb;
      #endif
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb; float d = length((u - 0.5) * vec2(1.0, 0.85)); // slightly darker corners, and shadows that lean blue rather than grey
      c *= 1.0 - smoothstep(0.45, 0.95, d) * 0.14; float l = dot(c, vec3(0.3, 0.59, 0.11)); c += vec3(0.0, 0.004, 0.02) * (1.0 - l) * (1.0 - l); gl_FragColor.rgb = c; }`});class AE{constructor(e,t,n,s){this.gl=e,this.scene=t,this.cam=n,this.shading=new SE(t,n,s),this.setFull(!0)}gl;scene;cam;rt=new wn(4,4,{type:bn,samples:4});shading;glow=new TE;quad=new Gc(EE());full=!0;setFull(e){this.full=e;const t=this.quad.material;t.defines=e?{FULL:1}:{},t.needsUpdate=!0}setSize(e,t){this.rt.setSize(e,t),this.shading.setSize(e>>1,t>>1),this.glow.setSize(e>>2,t>>2)}render(){const{gl:e,rt:t}=this,n=this.quad.material.uniforms;e.setRenderTarget(t),e.clear(),e.render(this.scene,this.cam),n.picture.value=t.texture,this.full&&(this.shading.render(e,t,t,0,!1),this.glow.from(e,t.texture),n.shade.value=this.shading.result,n.glow.value=this.glow.result),e.setRenderTarget(null),this.quad.render(e)}}function Dt(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const p=Dm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new kt(o,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function RE(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=e*.5,d=Math.log10(1/e),p=Math.pow(10,d),x=f*p;for(let g=0;g<r;g++){const v=n?n.getX(g):g;let M="";for(let y=0,b=a.length;y<b;y++){const w=a[y],_=i.getAttribute(w),S=_.itemSize;for(let R=0;R<S;R++)M+=`${Math.trunc(_[u[R]](v)*p+x)},`}M in t?h.push(t[M]):(l.push(v),t[M]=o,h.push(o),o++)}const m=i.clone();for(const g in i.attributes)m.setAttribute(g,Om(i.attributes[g],l,c));for(const g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(v=>Om(v,l,c));return m.setIndex(h),m}function Um(i,e){if(e===Zy)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ef||e===wg){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ef)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Om(i,e,t=new Map){const n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize;let o=n?t.get(s):void 0;if(o===void 0){const l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}const a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}const mx="float low = min(outgoingLight.r, min(outgoingLight.g, outgoingLight.b)); outgoingLight += low < 0.04 ? sqrt(low / 6.25) - low : 0.04;";function Ji(i){const e=new ui({color:i.color??16777215,map:i.map??null,vertexColors:!!i.vertexColors,side:i.doubleSided?ln:Cs});return e.defines={...i.face&&{FACE:1},...i.gloss&&{GLOSS:1}},e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <envmap_fragment>",`
      vec3 ink = diffuseColor.rgb, eye = normalize(vViewPosition);
      #ifdef FACE
        float lit = smoothstep(-0.38, -0.22, dot(normal, normalize(vec3(-0.5, 0.45, 0.6))));
      #else
        float lit = smoothstep(0.02, 0.2, dot(normal, normalize(vec3(-0.5, 0.62, 0.55))));
      #endif
      vec3 dark = ink * vec3(0.63, 0.55, 0.66);
      outgoingLight = mix(dark, ink, lit);
      #ifdef GLOSS
        outgoingLight += (ink * 0.35 + 0.012) * lit * smoothstep(0.9, 0.925, dot(normal, normalize(eye + vec3(-0.25, 0.75, 0.1))));
      #endif
      outgoingLight += (ink * 0.45 + 0.03) * smoothstep(0.7, 0.74, 1.0 - abs(dot(normal, eye))) * smoothstep(0.1, 0.4, normal.y);
      ${mx}`)},e.customProgramCacheKey=()=>"toon",e}const af=(()=>{const i=new Bt({color:2497574,side:Dn});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * clamp(-(modelViewMatrix * vec4(position, 1.0)).z * 0.0006, 0.0014, 0.009);`)},i})();function pd(i){const e=new Pt;e.setAttribute("position",i.geometry.attributes.position),i.geometry.index&&e.setIndex(i.geometry.index);const t=RE(e,1e-4);t.computeVertexNormals();const n=new Te(t,af);return n.name="line",i.add(n),i}function gx(i,e,t,n,s){const r=new ui;return r.onBeforeCompile=o=>{Object.assign(o.uniforms,t,{air:{value:new Se(i)},fade:{value:e}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${n}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 air; uniform float fade;`).replace("#include <envmap_fragment>","outgoingLight = mix(diffuseColor.rgb * mix(vec3(0.66, 0.62, 0.74), vec3(1.0), smoothstep(0.0, 0.25, dot(normal, normalize(vec3(-0.5, 0.62, 0.55))))), air, fade); "+mx)},r.customProgramCacheKey=()=>`distant${s.length}`,r}const _n=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],km=(i,e)=>{const t=i.map(_n),n=e?_n(e):null;return s=>n&&s.strip===1?n:t[s.face%t.length]},Jr=_n("#f3f1ea"),Mo={classic:{title:"Classic",panels:!0,color:i=>i.strip===1?[240,238,230]:(i.face+(i.up?0:1))%2?[28,62,128]:[238,190,48]},neon:{title:"Neon",panels:!0,color:km(["#d8f51d"],"#c3e60f")},blaze:{title:"Blaze",panels:!0,color:i=>i.strip===1?_n("#ffd23f"):(i.face+(i.up?0:1))%2?_n("#e8361e"):_n("#ff7a1a")},retro:{title:"Retro",panels:!0,color:km(["#f1ead8","#ece3cd","#f6f0e2"])},beach:{title:"Beach",panels:!1,color:i=>{if(Math.abs(i.d[1])>.955)return Jr;const e=Math.floor((Math.atan2(i.d[2],i.d[0])/Math.PI+1)/2*6)%6;return[Jr,_n("#e5352b"),Jr,_n("#ffc81f"),Jr,_n("#1f8fd6")][e]}},galaxy:{title:"Galaxy",panels:!0,color:i=>i.strip===1?_n("#f4e9ff"):(i.face+(i.up?0:1))%2?_n("#7a3ff2"):_n("#19c7c1")},stars:{title:"Stars",panels:!0,color:i=>{if(i.face!==1&&i.strip!==1)return i.strip===0?_n("#d42a30"):Jr;if(i.face!==1)return _n("#2350a8");const e=Math.atan2(i.v,i.u),t=Math.hypot(i.u,i.v),n=(e/(Math.PI*2)*5%1+1)%1;return t<.34+.44*Math.abs(n*2-1)**1.6?Jr:_n("#2350a8")}},melon:{title:"Melon",panels:!1,color:i=>{const e=Math.atan2(i.d[2],i.d[0]);return Math.sin(e*9+Math.sin(i.d[1]*14)*.5+Math.sin(i.d[1]*31+e*3)*.25)>.25?_n("#2f8f3e"):_n("#b9ec6a")}}};function CE(i){const e=i.map(Math.abs),t=e[0]>=e[1]&&e[0]>=e[2]?0:e[1]>=e[2]?1:2,n=Math.atan(i[(t+1)%3]/e[t])/(Math.PI/4),s=Math.atan(i[(t+2)%3]/e[t])/(Math.PI/4),r=(n+1)*1.5%1;return{d:i,face:t,up:i[t]>0,strip:Math.min(2,Math.floor((n+1)*1.5)),u:n,v:s,edge:Math.min(Math.min(r,1-r)/1.5,1-Math.abs(s),1-Math.abs(n))}}const xx=(i,e)=>{const t=CE(e),n=i.panels?Math.min(1,t.edge/.035):1;return{c:i.color(t),seam:n}},Vh=new Map;function uc(i="classic"){if(Vh.has(i))return Vh.get(i);const e=1024,t=512,n=document.createElement("canvas");n.width=e,n.height=t;const s=n.getContext("2d"),r=s.createImageData(e,t),o=Mo[i];for(let c=0;c<t;c++)for(let h=0;h<e;h++){const u=h/e*Math.PI*2,f=(c+.5)/t*Math.PI,d=(c*e+h)*4,{c:p,seam:x}=xx(o,[-Math.cos(u)*Math.sin(f),Math.cos(f),Math.sin(u)*Math.sin(f)]),m=.5+.5*Math.min(1,x*1.6);for(let g=0;g<3;g++)r.data[d+g]=p[g]*m;r.data[d+3]=255}s.putImageData(r,0,0);const a=new Ro(n);a.colorSpace=Xt,a.anisotropy=16;const l=Ji({map:a});return Vh.set(i,l),l}function vx(i,e){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),s=n.createImageData(e,e),r=e/2-1,[o,a,l,c]=[Math.cos(.5),Math.sin(.5),Math.cos(-.45),Math.sin(-.45)];for(let h=0;h<e;h++)for(let u=0;u<e;u++){const f=(u+.5-e/2)/r,d=-(h+.5-e/2)/r,p=Math.hypot(f,d);if(p>1.02)continue;const x=Math.sqrt(Math.max(0,1-p*p)),m=d*o-x*a,g=d*a+x*o,v=[f*l+g*c,m,-f*c+g*l],M=Math.hypot(...v)||1,{c:y,seam:b}=xx(Mo[i],v.map(R=>R/M)),w=.42+.68*Math.max(0,f*-.35+d*.7+x*.62),_=60*Math.max(0,f*-.3+d*.55+x*.78)**40,S=(h*e+u)*4;for(let R=0;R<3;R++)s.data[S+R]=Math.min(255,y[R]*(.6+.4*b)*w+_);s.data[S+3]=255*Math.min(1,Math.max(0,(1.02-p)*r*.8))}return n.putImageData(s,0,0),t}const It={x:19,front:24,back:23,y:12.5},Yi=(i,e=.8,t=0)=>new rr({color:i,roughness:e,metalness:t});let Fm=42;const zt=()=>(Fm=Fm*16807%2147483647)/2147483647;function Hn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Bn(i){const e=new Ro(i);return e.colorSpace=Xt,e.anisotropy=16,e}const Cr='"Helvetica Neue", Arial, sans-serif';function Vc(i,e,t,n,s){i.save(),i.translate(e,t),i.strokeStyle=s,i.lineWidth=n*.09,i.lineCap="round",i.beginPath(),i.arc(0,0,n,0,Math.PI*2),i.stroke(),i.clip();for(let r=0;r<3;r++){i.rotate(Math.PI*2/3);for(const o of[0,.34,.68])i.beginPath(),i.moveTo(o*n*.5,-o*n*.85),i.quadraticCurveTo(n*(.35+o*.5),-n*(.55+o*.4),n*1.05,-n*(.25+o)),i.stroke()}i.restore()}const fc={w:26,d:32};function PE(i){const[t,n]=Hn(fc.w*96,fc.d*96),s=t.width,r=t.height,o=.12*96,a=["#dcae78","#d8a870","#e0b47f"],l=i.width*96,c=i.halfLength*2*96,h=(s-l)/2,u=(r-c)/2;for(let d=0;d<s;d+=o)for(let p=-zt()*2.34*96;p<r;){const x=(1.4+zt()*2)*96;n.fillStyle=a[Math.floor(zt()*3)],n.fillRect(d,p,o+1,x),n.fillStyle="rgba(140,88,48,.32)",n.fillRect(d,p,o,.0117*96),n.fillRect(d,p,.0094*96,x),p+=x}n.fillStyle="rgba(66,112,124,.94)",n.beginPath(),n.rect(0,0,s,r),n.rect(h,u,l,c),n.fill("evenodd"),n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(235,243,250,.8)",n.font=`800 ${.95*96}px ${Cr}`;for(const d of[u-2.1*96,u+c+2.1*96])n.fillText("VOLLEYMYBALLS",s/2,d,l*.98);for(const d of[h-2.1*96,h+l+2.1*96])Vc(n,d,r/2,.95*96,"rgba(235,243,250,.75)");const f=.05*96;return n.strokeStyle="#f6f6f2",n.lineWidth=f,n.strokeRect(h+f/2,u+f/2,l-f,c-f),n.fillStyle="#f6f6f2",n.fillRect(h,r/2-f/2,l,f),Bn(t)}class LE{mesh;target=new wn(4,4,{type:bn,samples:0});cam=new zn;matrix=new Be;strength={value:1};constructor(e){const t=new rr({map:PE(e),roughness:.8,envMapIntensity:.5});t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tMirror:{value:this.target.texture},mMirror:{value:this.matrix},uMirror:this.strength}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mMirror; varying vec4 vMirror;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMirror = mMirror * modelMatrix * vec4(position, 1.0);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMirror; uniform float uMirror; varying vec4 vMirror;`).replace("#include <opaque_fragment>",`
          if (uMirror > 0.0) { vec2 mu = vMirror.xy / vMirror.w; vec3 mir = vec3(0.0); float mw = 0.0;
          for (int i = -1; i <= 1; i++) for (int j = -2; j <= 2; j++) { // varnish blurs more up-down than sideways
            float w = exp(-float(i * i) * 0.95 - float(j * j) * 0.45);
            mir += min(texture2D(tMirror, mu + vec2(float(i) * 0.0021, float(j) * 0.006)).rgb, vec3(6.0)) * w; mw += w; }
          float fr = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0);
          outgoingLight += mir / mw * (0.05 + 0.34 * fr) * uMirror; }
          #include <opaque_fragment>`)},this.mesh=new Te(new Ht(fc.w,fc.d).rotateX(-Math.PI/2),t),this.mesh.receiveShadow=!0}resize(e,t){this.target.setSize(Math.max(4,Math.round(e/3)),Math.max(4,Math.round(t/3)))}render(e,t,n,s,r){if(this.strength.value=r?1:0,!r)return;n.updateMatrixWorld();const o=n.matrixWorld.elements,a=this.cam;a.position.set(o[12],-o[13],o[14]),a.up.set(o[4],-o[5],o[6]),a.lookAt(o[12]-o[8],-o[13]+o[9],o[14]-o[10]),a.updateMatrixWorld(),a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrix.elements[8]*=-1,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);const l=s.map(h=>h.visible);s.forEach(h=>h.visible=!1),this.mesh.visible=!1;const c=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.target),e.clear(),e.render(t,a),e.setRenderTarget(null),e.shadowMap.autoUpdate=c,this.mesh.visible=!0,s.forEach((h,u)=>h.visible=l[u])}}class md{group=new gn;sheet;geo;hits=[];still=!0;constructor(e,t={tape:15987695,mesh:1711392,pad:1520986}){const n=e.width+1,s=et.netDepth,[r,o]=Hn(64,64);o.strokeStyle="#fff",o.lineWidth=5,o.strokeRect(0,0,64,64);const a=Bn(r);a.wrapS=a.wrapT=Wn,a.repeat.set(n*10,s*10),this.geo=new Ht(n,s,60,8);const l=new Te(this.geo,new rr({map:a,color:t.mesh,transparent:!0,side:ln,depthWrite:!1,roughness:.9}));l.position.y=et.netHeight-s/2,l.renderOrder=2,this.group.add(l),this.sheet=l;const c=(f,d,p)=>{const x=pd(new Te(Dt(f),Ji({color:d})));return x.castShadow=p,this.group.add(x),x},h=f=>[f(-1),f(1)],u=f=>f*(n/2+.12);c([[et.netHeight-.035,.07],[et.netHeight-s,.05]].map(([f,d])=>new pt(n,d,.012).translate(0,f,0)),t.tape,!0),c(h(f=>new pt(.05,s,.014).translate(f*e.width/2,et.netHeight-s/2,0)),t.tape,!1);for(const f of[0,1])c([-1,1].flatMap(d=>Array.from({length:9},(p,x)=>new Sn(.008,.008,.1,8).translate(d*e.width/2,et.netHeight-.95+(x*2+1-f)*.1,.01))),f?13642274:16119285,!1);for(const f of[c(h(d=>new Sn(.045,.045,2.62,20).translate(u(d),1.31,0)),11450562,!0),c(h(d=>new Sn(.13,.13,1.9,24).translate(u(d),.95,0)),t.pad,!0),c(h(d=>new Sn(.2,.24,.05,24).translate(u(d),.025,0)),3817544,!0)])f.receiveShadow=!0}hit(e,t,n){this.hits.push({x:e,y:t-et.netHeight+et.netDepth/2,t:0,a:Math.min(.3,n*.016)}),this.still=!1}update(e){if(this.still)return;this.hits.forEach(s=>s.t+=e),this.hits=this.hits.filter(s=>s.t<1.6);const t=this.geo.attributes.position,n=et.netDepth/2;for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s);let a=0;for(const l of this.hits){const c=Math.hypot(r-l.x,(o-l.y)*1.4);a-=l.a*Math.exp(-l.t*3.2-c*1.5)*Math.cos(l.t*15-c*4)*Math.min(1,l.t*18)*(1-(o/n)**4*.8)}t.setZ(s,a)}t.needsUpdate=!0,this.geo.computeVertexNormals(),this.still=this.hits.length===0}}const yx=i=>({x:-i.width/2-1.35,y:1.05}),$o=new wt,_x=(i,e,t,n)=>{$o.position.set(t.x,t.y,t.z),$o.rotation.y=t.r,$o.scale.setScalar(n),$o.updateMatrix(),i.setMatrixAt(e,$o.matrix)};function Mx(i,e,t,n=4874096,s=.3){const r=[],o=(M,y)=>M.setAttribute("arm",new kt(new Float32Array(M.attributes.position.count).fill(y),1)),a=M=>[-1,1].map(M),l=Dt([o(new Sn(.17,.135,.46,8,1,!0).scale(1.05,1,.66).translate(0,.3,0),0),...a(M=>o(new Ri(.075,6,4).scale(1.5,.8,1).translate(M*.125,.515,0),0)),...a(M=>o(new da(.047,.22,1,5).rotateX(.3).rotateZ(M*.12).translate(M*.215,.37,.03),1)),...a(M=>o(new Sn(.036,.042,.25,5,1,!0).rotateX(1.25).rotateY(-M*.3).translate(M*.2,.23,.15),1))]),c=Dt([...a(M=>o(new da(.08,.32,1,5).rotateX(1.5).translate(M*.1,.07,.22),0)),...a(M=>o(new Sn(.062,.052,.4,5,1,!0).translate(M*.11,-.16,.43),0))]),h=Dt([o(new Ri(.108,10,8).scale(.92,1.14,.98).translate(0,.735,.022),0),o(new Sn(.045,.055,.12,5,1,!0).translate(0,.59,0),0),...a(M=>o(new Ri(.036,5,3).scale(.9,.8,1.3).translate(M*.16,.19,.28),1))]),u=Dt(a(M=>o(new pt(.022,.03,.012).translate(M*.036,.735,.122),0))),f=()=>new Ri(.128,9,5,0,Math.PI*2,0,1.8).scale(.95,1.1,1.02).rotateX(-.42).translate(0,.762,-.004),d=o(f(),0),p=Dt([o(f(),0),o(new da(.1,.14,1,7).scale(1.1,1,.6).translate(0,.65,-.065),0)]),x={shirt:[14209992,6055539,9412782,11573874,8032126,5599372,9795718,13222064,4541528,8094605,12947306],legs:[4148322,3554117,6707534,5070712,8619916],skin:[15318426,13802614,10513482,7622715,15780266],hair:[3090216,4403755,7032118,10123858,2763315,8815231]},m=i.map(M=>{const y=zt()<.34?M.side<0||M.side===0&&M.x<0?11883340:5209522:null,b=.94+zt()*.08;return{q:M,fan:y,dim:b,size:.92+zt()*.16,long:zt()<.42}}),g=(M,y,b)=>{const w=gx(n,s,{uT:e,uE:t},"uniform float uT, uE; attribute float arm;",`
            float id = instanceMatrix[3].x * 7.13 + instanceMatrix[3].z * 3.71 + instanceMatrix[3].y * 5.3;
            float up = smoothstep(0.08, 0.45, uE) * step(0.3, fract(id * 1.7)), beat = sin(uT * (7.0 + fract(id) * 3.0) + id);
            if (arm > 0.5) {
              float a = -up * (2.35 + 0.3 * beat), ca = cos(a), sa = sin(a);
              vec2 q = transformed.yz - vec2(0.5, 0.0);
              transformed.yz = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca) + vec2(0.5, 0.0);
            }
            transformed.y += max(0.0, beat) * 0.2 * uE * step(0.3, fract(id * 1.7));
            transformed.x += sin(uT * (0.5 + fract(id * 2.3) * 0.5) + id) * 0.025 * position.y;`),_=new ir(M,w,y.length);_.frustumCulled=!1,r.push(_),y.forEach((S,R)=>{_x(_,R,S.q,S.size),_.setColorAt(R,new Se(b(S)).multiplyScalar(S.dim))})},v=M=>M[Math.floor(zt()*M.length)];return g(l,m,M=>M.fan??v(x.shirt)),g(c,m,()=>v(x.legs)),g(h,m,()=>v(x.skin)),g(u,m,()=>4862502),g(d,m.filter(M=>!M.long),()=>v(x.hair)),g(p,m.filter(M=>M.long),()=>v(x.hair)),r}function Sx(){const[i,e]=Hn(4096,128);e.fillStyle="#27435f",e.fillRect(0,0,4096,128);for(let t=0;t<4;t++){const n=t*1024;t%2===1&&(e.fillStyle="#a34a42",e.fillRect(n,0,1024,128)),e.fillStyle="#f2b84b";for(let r=0;r<4;r++){const o=n+30+r*34;e.beginPath(),e.moveTo(o,20),e.lineTo(o+20,20),e.lineTo(o+48,64),e.lineTo(o+20,108),e.lineTo(o,108),e.lineTo(o+28,64),e.fill()}e.fillStyle="#f4f7fa",e.font=`800 82px ${Cr}`,e.textAlign="left",e.textBaseline="middle",e.fillText("VOLLEYMYBALLS",n+200,69,690),Vc(e,n+955,64,42,"#f4f7fa")}return i}function bx(i,e,t){const n=yx(i),s=(o,a,l,c,h,u)=>new pt(o,a,l).translate(c,h,u),r=n.x;t.push(s(.62,.06,.6,r,n.y-.03,0),s(.1,.9,.56,r+.33,.62,0));for(const o of[-1,1])for(const a of[-1,1])e.push(s(.045,a<0||o<0?n.y+.95:n.y,.045,r+o*.29,(a<0||o<0?n.y+.95:n.y)/2,a*.28));e.push(s(.6,.04,.04,r,n.y+.93,-.28),s(.04,.04,.56,r-.29,n.y+.93,0));for(const o of[.3,.62,.94])e.push(s(.5,.04,.08,r,o,.3))}class wx{group=new gn;board;constructor(){const[e,t]=Hn(1536,576),n=Bn(e);this.board={g:t,t:n,last:""};const s=new Te(new Ht(9.6,3.6),new Bt({map:n,color:14211288}));s.position.z=.22;const r=new Te(new pt(10,4,.4),Yi(1185565,.4,.4));this.group.add(r,s)}show(e,t,n){const s=e+t+n,{g:r,t:o}=this.board;if(s===this.board.last)return;this.board.last=s,r.fillStyle="#22354b",r.fillRect(0,0,1536,576),r.textAlign="center",r.textBaseline="middle";const a=(c,h,u,f,d,p=1400)=>{r.fillStyle=d,r.font=`800 ${f}px ${Cr}`,r.fillText(c,h,u,p)};r.fillStyle="#f2b84b",r.fillRect(0,0,1536,112),a(e.toUpperCase(),768,60,78,"#0b1a2e");const l=/^(\d+) - (\d+)$/.exec(t);if(l)for(const[c,h]of["#b5312e","#3a72b4"].entries()){const u=60+c*728;r.fillStyle=h,r.fillRect(u,150,688,320),a(l[c+1],u+344,320,300,"#fff")}else a(t,768,310,270,"#fff");a(n,768,526,56,"#b9cbdc"),o.needsUpdate=!0}}class IE{constructor(e){this.court=e,this.floor=new LE(e),this.net=new md(e);const t=this.group;t.add(this.floor.mesh,this.net.group);const n=new Te(new Ht(It.x*2,60).rotateX(-Math.PI/2),Yi(4020840,.9));n.position.y=-.02,n.receiveShadow=!0,t.add(n),this.shell(),this.roof(),this.stands(),this.board.group.position.set(0,8.5,-24+.4),t.add(this.board.group),this.far=t.children.filter(s=>s!==this.floor.mesh&&s!==this.net.group&&s!==n),this.boards(),this.courtside(),t.traverse(s=>{s.updateMatrix(),s.matrixAutoUpdate=!1})}court;mood={sky:3360602,fog:[5993606,30,110],exposure:.92,env:.6,key:{color:16773338,power:2.3,at:[.8,14,1.5]},fills:[[-12,9,10,1.1,15134463],[9,9,-12,1.2,16773080]],hemi:[15003384,11569762,.9],marks:{main:16777215,guide:8381338},officials:4,sand:!1,crowd:!0};group=new gn;floor;net;time={value:0};excite={value:0};crowd=[];far=[];scroll=[];board=new wx;cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}update(e){this.time.value+=e;for(const t of this.scroll)t.offset.x=(t.offset.x+e*.012*t.repeat.x)%1;this.excite.value*=Math.exp(-e*.9),this.net.update(e)}shell(){const e=this.group,t=It.y+1,n=It.front+It.back,s=(f,d)=>{const p=1024/t,x=2048,m=x/f,[g,v]=Hn(x,1024),M=b=>1024-b*p,y=v.createLinearGradient(0,M(t),0,M(5.6));y.addColorStop(0,"#4c6676"),y.addColorStop(1,"#678594"),v.fillStyle=y,v.fillRect(0,0,x,1024),v.fillStyle="#5f5355",v.fillRect(0,M(5.6),x,1024),v.fillStyle="rgba(40,30,40,.22)";for(let b=0;b<f;b+=.9)v.fillRect(b*m,M(5.5),3,1024);v.fillStyle="#d9b98a",v.fillRect(0,M(5.72),x,.16*p),v.fillStyle="rgba(40,56,72,.35)";for(let b=5;b<f;b+=5)v.fillRect(b*m-3,0,6,M(5.72));if(d)for(let b=1.05;b<f-3.5;b+=5){v.fillStyle="#3d5363",v.fillRect((b-.12)*m,M(11.9+.12),(2.9+.24)*m,(11.9-9.9+.24)*p);const R=v.createLinearGradient(0,M(11.9),0,M(9.9));R.addColorStop(0,"#a9cbdc"),R.addColorStop(1,"#f3dcb4"),v.fillStyle=R,v.fillRect(b*m,M(11.9),2.9*m,(11.9-9.9)*p),v.fillStyle="#3d5363";for(const A of[1,2])v.fillRect((b+2.9*A/3-.05)*m,M(11.9),.1*m,(11.9-9.9)*p);v.fillRect(b*m,M(10.95),2.9*m,.08*p)}return new Bt({map:Bn(g)})},r=(f,d,p,x,m)=>{const g=new Te(new Ht(f,t),s(f,m));g.position.set(d,t/2,p),g.rotation.y=x,e.add(g)};r(It.x*2,0,-24,0,!1),r(It.x*2,0,It.back,Math.PI,!1),r(n,-19,-.5,Math.PI/2,!0),r(n,It.x,-.5,-Math.PI/2,!0);const[o,a]=Hn(512,384);a.fillStyle="#0c131c",a.fillRect(0,0,512,384);for(const f of[26,262]){const d=a.createLinearGradient(0,70,0,384);d.addColorStop(0,"#5a6f86"),d.addColorStop(1,"#33424f"),a.fillStyle=d,a.fillRect(f,78,224,306),a.fillStyle="#b9d2e6",a.fillRect(f+72,116,80,110),a.fillStyle="#c9d0d6",a.fillRect(f+20,262,184,12)}a.fillStyle="#0f8a4b",a.fillRect(186,12,140,52),a.fillStyle="#eafff2",a.font=`800 40px ${Cr}`,a.textAlign="center",a.textBaseline="middle",a.fillText("EXIT",256,40);const l=new Bt({map:Bn(o),color:11579568});for(const[f,d,p]of[[-9,It.back-.05,Math.PI],[9,It.back-.05,Math.PI],[-15,-24+.05,0],[15,-24+.05,0]]){const x=new Te(new Ht(3.2,2.4),l);x.position.set(f,1.2,d),x.rotation.y=p,e.add(x)}const[c,h]=Hn(2048,256);h.fillStyle="#e9eff5",h.font=`800 210px ${Cr}`,h.textAlign="center",h.textBaseline="middle",h.fillText("VOLLEYMYBALLS",1024,136,2e3);const u=new Te(new Ht(18,2.25),new ui({map:Bn(c),transparent:!0}));u.position.set(0,7.8,It.back-.06),u.rotation.y=Math.PI,e.add(u)}roof(){const e=this.group,t=It.front+It.back,[n,s]=Hn(64,8),r=s.createLinearGradient(0,0,64,0);[["0","#4b6070"],[".48","#4b6070"],[".52","#40535f"],[".96","#40535f"],["1","#4b6070"]].forEach(([x,m])=>r.addColorStop(+x,m)),s.fillStyle=r,s.fillRect(0,0,64,8);const o=Bn(n);o.wrapS=o.wrapT=Wn,o.repeat.set(76,1);const a=new Te(new Ht(It.x*2,t).rotateX(Math.PI/2),new Bt({map:o}));a.position.set(0,It.y+.85,-.5),e.add(a);const l=[],c=[];for(let x=-20;x<=20;x+=5){for(const m of[It.y+.1,It.y-1])for(const g of[-.16,.16])l.push(new pt(It.x*2,.09,.09).translate(0,m,x+g));for(let m=0,g=-19;g<It.x;g+=1.4,m++)l.push(new pt(.055,1.5,.055).rotateZ(m%2?.82:-.82).translate(g+.7,It.y-.45,x))}for(let x=-15;x<=15;x+=5)l.push(new pt(.07,.07,t).translate(x,It.y+.2,-.5));for(const x of[-1,1]){c.push(new Sn(.5,.5,t,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,It.y-.4,-.5));for(let m=-21;m<22;m+=1.75)c.push(new Sn(.53,.53,.07,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,It.y-.4,m))}e.add(new Te(Dt(l),new Bt({color:8229793})),new Te(Dt(c),Ji({color:9413550})));const h=[],u=[];for(const x of[-10,-5,0,5,10])for(const m of[-7.5,-2.5,2.5,7.5]){for(const g of[-.45,.45])h.push(new pt(.8,.05,.62).translate(m+g,It.y-1.24,x));u.push(new pt(1.95,.2,.84).translate(m,It.y-1.1,x))}e.add(new Te(Dt(h),new Bt({color:new Se(1.9,1.8,1.6)})),new Te(Dt(u),new Bt({color:3820633})));const f=[["#a34a42","#f0d9ae"],["#3f688f","#e6e9ea"],["#cfa865","#3a4657"]].map(([x,m])=>{const[g,v]=Hn(256,512);return v.fillStyle=x,v.fillRect(0,0,256,512),v.fillStyle=m,v.fillRect(0,0,256,14),v.beginPath(),v.moveTo(0,400),v.lineTo(256,320),v.lineTo(256,360),v.lineTo(0,440),v.fill(),v.beginPath(),v.moveTo(0,460),v.lineTo(256,380),v.lineTo(256,396),v.lineTo(0,476),v.fill(),Vc(v,128,170,82,m),new Bt({map:Bn(g),side:ln})}),d=[[],[],[]];let p=0;for(const x of[-1,1])for(let m=-17.5;m<=17.5;m+=5)d[p++%3].push(new Ht(1.5,3).rotateY(-x*Math.PI/2).translate(x*(It.x-.5),8.3,m));for(const x of[-13.5,-10.5,10.5,13.5])d[p++%3].push(new Ht(1.5,3).translate(x,8.3,-24+.5));d.forEach((x,m)=>e.add(new Te(Dt(x),f[m])))}boards(){const e=this.group,t=Sx(),n=[],s=(r,o,a,l)=>{const c=Bn(t);c.wrapS=Wn,c.repeat.x=r/26,this.scroll.push(c);const h=new Te(new Ht(r,.76),new Bt({map:c}));h.position.set(o,.44,a),h.rotation.y=l,h.translateZ(.07),e.add(h),n.push(new pt(r+.06,.86,.12).rotateY(l).translate(o,.43,a))};s(16.4,0,-this.court.halfLength-5,0);for(const r of[-1,1])s(26,r*(this.court.width/2+4.6),0,-r*Math.PI/2);e.add(new Te(Dt(n),Ji({color:2898763})))}stands(){const e=[],t=[],n=[],s=[],r=[],o=[],h=new I(0,1,0),u=.95,f=(v,M,y,b)=>{const w=(S,R,A,P,U,F,L)=>S.push(new pt(R,A,P).translate(U,F,L).rotateY(y)),_=[];for(let S=-v/2+3.75;S<v/2;S+=7.5)_.push(S);w(e,v,u,.3,0,u/2,-(M-.95)),w(e,v,.1,.7,0,u-.05,-(M-.6));for(const S of[.42,.85])w(s,v,.035,.035,0,u+S,-(M-.95));for(let S=-v/2;S<=v/2+.01;S+=v/Math.round(v/1.9))w(s,.035,.87,.035,S,u+.43,-(M-.95));for(let S=0;S<9;S++){const R=u+.46*(S+1)-.3,A=-(M+S*.82);w(e,v,R,.82,0,R/2,A),w(t,v,.05,.03,0,R-.02,A+.82/2+.01);for(const P of _)w(n,.95,.46/2,.82/2,P,R+.46/4,A-.82/4),w(n,.95,.02,.82/2,P,R+.01,A+.82/4);for(let P=-v/2+.4;P<v/2-.3;P+=.6){if(_.some(F=>Math.abs(P-F)<.72))continue;const U=(F,L,V,q)=>{const G=new I(P+F,R+L,A+V).applyAxisAngle(h,y);return{x:G.x,y:G.y,z:G.z,r:y+q,row:S,side:b}};r.push(U(0,0,-.08,0)),zt()>.13&&o.push(U((zt()-.5)*.1,.4,-.08,(zt()-.5)*.5))}}};f(22,this.court.halfLength+6.6,0,0),f(34,this.court.width/2+6.2,Math.PI/2,-1),f(34,this.court.width/2+6.2,-Math.PI/2,1);const d=(v,M)=>this.group.add(new Te(Dt(v),M)),p=v=>Ji({color:v});d(e,p(5927040)),d(t,p(9413550)),d(n,p(9675948)),d(s,p(12832210));const x=Dt([new pt(.48,.05,.42).translate(0,.38,.06),new pt(.48,.44,.05).rotateX(-.16).translate(0,.62,-.19),new pt(.07,.38,.2).translate(0,.19,-.05)]),m=new ir(x,gx(4874096,.3,{},"",""),r.length);m.frustumCulled=!1,this.crowd.push(m),this.group.add(m),r.forEach((v,M)=>{_x(m,M,v,1),m.setColorAt(M,new Se(4876934).multiplyScalar(.94+zt()*.08))});const g=Mx(o,this.time,this.excite);this.crowd.push(...g),this.group.add(...g)}courtside(){const e=this.group,t=this.court.width/2,n=(p,x)=>{const m=pd(new Te(Dt(p),Ji({color:x})));m.castShadow=!0,e.add(m)},s=(p,x,m,g,v,M)=>new pt(p,x,m).translate(g,v,M),r=[],o=[],a=[],l=[];bx(this.court,r,o);const c=t+3.95;o.push(s(.6,.72,2.6,c,.37,0)),l.push(s(.7,.04,2.7,c,.75,0)),a.push(s(.03,.24,.36,c-.05,.9,-.55),s(.24,.02,.36,c+.1,.78,-.55),s(.1,.2,.5,c-.1,.87,.5));for(const p of[-1,1])for(let x=0;x<4;x++){const m=p*(3.6+x*.62);(p>0?a:o).push(s(.44,.05,.46,c,.45,m),s(.05,.42,.46,c+.22,.7,m));for(const g of[-.18,.18])for(const v of[-.19,.19])r.push(s(.03,.44,.03,c+g,.22,m+v));x%2&&l.push(new Sn(.035,.035,.2,10).translate(c-.3,.1,m))}const h=-t-3.7,u=-6.4;for(const p of[-.38,.38])for(const x of[-.3,.3])r.push(s(.03,.95,.03,h+p,.52,u+x));for(const p of[.45,.95]){for(const x of[-.3,.3])r.push(s(.78,.03,.03,h,p,u+x));for(const x of[-.38,.38])r.push(s(.03,.03,.62,h+x,p,u))}o.push(s(.76,.03,.6,h,.44,u));const f=new ir(new Ri(.105,20,14),uc(),11),d=new wt;for(let p=0;p<11;p++){const x=p<6?0:1,m=p-x*6;d.position.set(h-.24+m%3*.23,.57+x*.18,u-.12+Math.floor(m/3)*.23+x*.05),d.rotation.set(p,p*2,p*3),d.updateMatrix(),f.setMatrixAt(p,d.matrix)}e.add(f),n(r,11845574),n(o,3496316),n(a,3817290),n(l,15330282)}}const zm=-34,Wh=12375780;function Gs(i){const e=Array.from({length:i*i},zt),t=(s,r)=>e[(r%i+i)%i*i+(s%i+i)%i],n=s=>s*s*(3-2*s);return(s,r)=>{const o=Math.floor(s),a=Math.floor(r),l=n(s-o),c=n(r-a);return(t(o,a)*(1-l)+t(o+1,a)*l)*(1-c)+(t(o,a+1)*(1-l)+t(o+1,a+1)*l)*c}}class vr{static N=160;points;pos=new Float32Array(vr.N*3);vel=new Float32Array(vr.N*3);left=new Float32Array(vr.N);next=0;busy=!1;constructor(){this.pos.fill(-50);const e=new Pt;e.setAttribute("position",new kt(this.pos,3)),this.points=new zg(e,new sd({color:14467216,size:.05,transparent:!0,opacity:.85,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3}add(e,t,n){for(let s=0,r=Math.round(10+n*34);s<r;s++){const o=this.next++%vr.N,a=Math.random()*Math.PI*2,l=Math.random()*1.5*(.4+n);this.pos.set([e+Math.cos(a)*.1,.02,t+Math.sin(a)*.1],o*3),this.vel.set([Math.cos(a)*l,(.6+Math.random()*1.9)*(.5+n),Math.sin(a)*l],o*3),this.left[o]=1}this.busy=!0}update(e){if(!(!this.busy||e<=0)){this.busy=!1;for(let t=0;t<vr.N;t++)if(!(this.left[t]<=0)){this.busy=!0,this.left[t]-=e,this.vel[t*3+1]-=9.8*e;for(let n=0;n<3;n++)this.pos[t*3+n]+=this.vel[t*3+n]*e;this.pos[t*3+1]<0&&(this.left[t]=0,this.pos[t*3+1]=-50)}this.points.geometry.attributes.position.needsUpdate=!0}}}class gd{constructor(e){this.size=e,this.net=new md(e,gd.LOOK);const t=this.group;t.add(this.net.group),this.skyAndSea(),this.sand(),this.palms(),this.shoreLife(),this.stands(),this.far=t.children.filter(n=>n!==this.net.group),this.court(),t.add(this.spray.points),this.far.push(this.spray.points)}size;group=new gn;net;static LOOK={tape:15909424,mesh:2106924,pad:1462412};floor=null;crowd=[];far=[];mood={sky:5216207,fog:[Wh,60,420],exposure:.86,env:.62,key:{color:16773590,power:3.5,at:[2.6,14,3.2]},fills:[[-10,8,12,.55,13624575],[6,6,-14,.6,15003903]],hemi:[12573951,14860428,.75],marks:{main:864087,guide:686666},officials:2,sand:!0,crowd:!0};time={value:0};excite={value:0};board=new wx;spray=new vr;update(e){this.time.value+=e,this.excite.value*=Math.exp(-e*.9),this.net.update(e),this.spray.update(e)}cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}puff(e,t,n){this.spray.add(e,t,n)}skyAndSea(){const[e,t]=Hn(2048,1024),n=t.createLinearGradient(0,0,0,512);[[0,"#1d64ad"],[.45,"#3f8cc9"],[.8,"#86bde0"],[1,"#cfe5ef"]].forEach(([f,d])=>n.addColorStop(f,d)),t.fillStyle=n,t.fillRect(0,0,2048,1024);const s=t.getImageData(0,300,2048,212),r=Gs(16),o=Gs(32),a=Gs(64),l=Gs(128);for(let f=0;f<212;f++)for(let d=0;d<2048;d++){const p=d/128,x=f/128*2.6,m=r(p,x)*.52+o(p*2,x*2)*.26+a(p*4,x*4)*.14+l(p*8,x*8)*.08,g=Kn.smoothstep(f,40,130)*(1-Kn.smoothstep(f,188,212)),v=Kn.smoothstep(m,.54,.7)*g*.85,M=(f*2048+d)*4;for(let y=0;y<3;y++)s.data[M+y]+=([250,251,252][y]-(1-Kn.smoothstep(m,.56,.78))*14-s.data[M+y])*v}t.putImageData(s,0,300);const c=new Te(new Ri(640,48,24),new Bt({map:Bn(e),side:Dn,fog:!1}));this.group.add(c);const h=new Te(new Ht(1300,640).rotateX(-Math.PI/2).translate(0,0,zm-316),new xn({transparent:!0,uniforms:{uT:this.time,haze:{value:new Se(Wh)}},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`varying vec3 vP; uniform float uT; uniform vec3 haze;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec3 v = cameraPosition - vP; float dist = length(v); v /= dist; float d = ${zm.toFixed(1)} - vP.z, calm = 1.0 / (1.0 + dist * 0.018);
          vec2 q = vP.xz, w = vec2(0.0);
          w += vec2(0.35, 1.0) * cos(dot(q, vec2(0.35, 1.0)) * 0.9 + uT * 1.3) * 0.07; w += vec2(-0.6, 0.8) * cos(dot(q, vec2(-0.6, 0.8)) * 1.9 + uT * 1.9) * 0.06;
          w += (vec2(n(q * 1.7 + uT * 0.6), n(q * 1.7 - uT * 0.5 + 9.0)) - 0.5) * 0.35; w += (vec2(n(q * 5.0 + uT), n(q * 5.0 - uT + 5.0)) - 0.5) * 0.3;
          vec3 N = normalize(vec3(-w.x * calm, 1.0, -w.y * calm)); float fr = 0.03 + 0.97 * pow(1.0 - max(dot(N, v), 0.0), 5.0); vec3 r = reflect(-v, N);
          vec3 body = mix(vec3(0.10, 0.42, 0.42), vec3(0.012, 0.13, 0.24), smoothstep(0.0, 46.0, d + 7.0 * n(q * 0.08)));
          vec3 col = mix(body, mix(vec3(0.55, 0.75, 0.86), vec3(0.09, 0.27, 0.55), clamp(r.y * 1.6, 0.0, 1.0)), fr * 0.75);
          col += vec3(1.0, 0.95, 0.8) * pow(max(dot(r, normalize(vec3(0.25, 0.6, -0.75))), 0.0), 220.0) * 1.2;
          float edge = d + sin(uT * 0.55 + q.x * 0.07) * 1.3 + (n(vec2(q.x * 0.35, uT * 0.15)) - 0.5) * 2.4;
          float foam = smoothstep(1.5, 0.1, edge) * smoothstep(-0.2, 0.3, edge) * (0.55 + 0.6 * n(q * 3.0));
          for (int k = 0; k < 2; k++) {
            float at = 15.0 - mod(uT * 0.8 + float(k) * 7.5, 15.0), wob = d - at - 2.2 * n(vec2(q.x * 0.12, float(k) * 7.0));
            float patches = smoothstep(0.35, 0.75, n(vec2(q.x * 0.25 + float(k) * 3.0, q.y * 1.4)));
            foam += smoothstep(1.0, 0.0, abs(wob)) * patches * smoothstep(15.0, 9.0, at) * 0.8;
          }
          col = mix(col, vec3(0.93, 0.96, 0.96), clamp(foam, 0.0, 1.0)); col = mix(col, haze, smoothstep(70.0, 400.0, dist) * 0.75);
          gl_FragColor = vec4(col, smoothstep(-0.1, 0.8, edge)); }`}));h.position.y=-.34,h.renderOrder=-1,this.group.add(h);const u=(f,d,p,x,m)=>{const g=new oo;g.moveTo(-p,-2);for(let M=0;M<=24;M++){const y=M/24;g.lineTo(-p+2*p*y,x*Math.sin(Math.PI*y)**.7*(.75+.25*Math.sin(y*17+f))-1)}g.lineTo(p,-2);const v=new Te(new vo(g),new Bt({color:m,fog:!1}));v.position.set(f,0,d),this.group.add(v)};u(-190,-330,130,26,8826559),u(-250,-300,90,17,7182757),u(230,-340,120,19,9418181);for(const[f,d,p]of[[-62,-170,1],[38,-230,1.2],[96,-190,.9]]){const x=new oo([[0,1],[0,11],[5.4,1.4]].map(([M,y])=>new ae(M*p,y*p))),m=new oo([[-.4,1.4],[-.4,9.4],[-3.8,1.4]].map(([M,y])=>new ae(M*p,y*p))),g=new Te(new vo([x,m]),new Bt({color:15988212,side:ln})),v=new Te(new pt(7*p,1.1*p,1.6*p),new Bt({color:3493994}));g.position.set(f,-.3,d),v.position.set(f,0,d),this.group.add(g,v)}}sand(){const[t,n]=Hn(512,512),[s,r]=Hn(512,512),o=n.createImageData(512,512),a=r.createImageData(512,512),l=Gs(6),c=Gs(24),h=Gs(128);for(let v=0;v<512;v++)for(let M=0;M<512;M++){const y=M/512,b=v/512,w=l(y*6,b*6),_=c(y*24,b*24),S=h(y*128,b*128),R=(v*512+M)*4,A=.8+.09*w+.09*_+.05*S+.05*zt();o.data.set([232*A,203*A,156*A,255],R);const P=255*(.3*w+.5*_+.2*S);a.data.set([P,P,P,255],R)}n.putImageData(o,0,0),r.putImageData(a,0,0);const u=Bn(t),f=new Ro(s);for(const v of[u,f])v.wrapS=v.wrapT=Wn,v.repeat.set(60,45);const d=new Ht(320,180,128,96).rotateX(-Math.PI/2).translate(0,0,40),p=d.attributes.position,x=new Float32Array(p.count*3),m=Gs(9);for(let v=0;v<p.count;v++){const M=p.getX(v),y=p.getZ(v),b=Kn.smoothstep(Math.max(Math.abs(M)-15,y-17,0),0,26),w=Kn.smoothstep(-y,25,46);p.setY(v,b*(1-w)*m(M*.07+20,y*.07+20)*(2.4+Math.max(0,y-25)*.05)-w*1.5);const _=1-.42*Kn.smoothstep(-y,30.5,34);x.set([_,_*.98,_*.95],v*3)}d.setAttribute("color",new kt(x,3)),d.computeVertexNormals();const g=new Te(d,new rr({map:u,bumpMap:f,bumpScale:5,roughness:1,vertexColors:!0,envMapIntensity:.6}));g.receiveShadow=!0,this.group.add(g)}court(){const e=this.size.width/2,t=this.size.halfLength,n=[],s=(l,c,h,u)=>n.push(new pt(l,.012,c).translate(h,.008,u));for(const l of[-1,1])s(.06,t*2,l*(e-.03),0),s(e*2,.06,0,l*(t-.03));const r=new Te(Dt(n),Yi(1397408,.7));r.receiveShadow=!0,this.group.add(r),this.far.push(r);const o=[],a=[];bx(this.size,o,a);for(const[l,c]of[[o,Yi(15265007,.5,.2)],[a,Yi(1727132,.6)]]){const h=new Te(Dt(l),c);h.castShadow=h.receiveShadow=!0,this.group.add(h)}}palms(){const e=[],t=[],s=u=>1.1*u*u;for(let u=0;u<12;u++){const f=u/12,d=new Sn(.17-.07*(f+1/12),.21-.07*f,7.2/12+.02,9);d.rotateZ(-Math.atan((s(f+1/12)-s(f))/(7.2/12))).translate((s(f)+s(f+1/12))/2,7.2*(f+1/24),0),e.push(d)}const r=new I(s(1),7.2,0);for(let u=0;u<15;u++){const f=u/15*Math.PI*2+zt()*.3,d=.15+zt()*.75,p=2.9+zt()*.7,x=g=>new I(r.x+Math.cos(f)*p*g,r.y+d*g*1.7-2.7*g*g,Math.sin(f)*p*g),m=new I(-Math.sin(f),0,Math.cos(f));for(let g=1;g<34;g++){const v=g/34,M=x(v),y=x(v+.02),b=.8*Math.sin(Math.PI*Math.min(1,v*.86+.13));for(const w of[-1,1]){const _=y.clone().addScaledVector(m,w*b*.85);_.x+=Math.cos(f)*.42,_.z+=Math.sin(f)*.42,_.y-=b*(.6+zt()*.35),t.push(M.x,M.y,M.z,y.x,y.y,y.z,_.x,_.y,_.z)}}}const o=new Pt;o.setAttribute("position",new at(t,3)),o.computeVertexNormals();const a=[[-17,-19,1],[-20,-8,1.15],[-18.5,3,.95],[-21,12,1.1],[17.5,-20,1.05],[19,-10,.92],[21,1,1.12],[18,11,1],[-26,-15,1.2],[27,-16,1.15],[-29,4,1.1],[30,7,1.2],[-9,27,1.1],[3,30,1.2],[13,26,1],[-22,24,1.15],[25,24,1.1]],l=new wt,c=new ir(Dt(e),new ui({color:9203534}),a.length),h=new ir(o,new ui({color:5929532,emissive:1054730,side:ln}),a.length);a.forEach(([u,f,d],p)=>{l.position.set(u,-.1,f),l.rotation.y=zt()*6.3,l.scale.setScalar(d),l.updateMatrix(),c.setMatrixAt(p,l.matrix),h.setMatrixAt(p,l.matrix)}),c.frustumCulled=h.frustumCulled=!1,this.group.add(c,h)}shoreLife(){const e=(h,u)=>{const f=new Se(u),d=h.attributes.position.count,p=new Float32Array(d*3);for(let x=0;x<d;x++)p.set([f.r,f.g,f.b],x*3);return h.setAttribute("color",new kt(p,3)),h},t=[],n=(h,u,f,d,p,x,m)=>t.push(e(new pt(h,u,f).translate(d,p,x),m)),s=[14176319,3111095,15184700,3906703];[[-13.5,-21],[-7.5,-24.5],[8.5,-23],[14,-25.5],[-22,-25],[23,-24],[1.5,-27]].forEach(([h,u],f)=>{const d=s[f%4];t.push(e(new Sn(.03,.03,2.3,6).translate(h,1.15,u),15328472));for(let p=0;p<8;p++)t.push(e(new rd(1.35,.55,2,1,!0,p*Math.PI/4,Math.PI/4).translate(h,2.25,u),p%2?16052454:d));n(.75,.03,1.8,h-.6,.04,u+.4,s[(f+1)%4]),n(.75,.03,1.8,h+.55,.04,u+.5,15789280)});const r=-14.5,o=-29;for(const h of[-1,1])for(const u of[-1,1])n(.16,2.2,.16,r+h*1.1,.9,o+u*.9,15262160);n(3,.12,2.6,r,2,o,14273972),n(2.1,1.7,1.7,r,2.9,o-.2,14176319),n(1.5,.7,.05,r,3.1,o+.67,2376271),n(2.7,.12,2.5,r,3.85,o,16052454);for(const h of[-1,1])n(.06,.8,.06,r+h*1.45,2.45,o+1.25,16052454);n(3,.06,.06,r,2.85,o+1.25,16052454),this.group.add(new Te(Dt(t.map(h=>h.index?h.toNonIndexed():h)),new ui({vertexColors:!0,side:ln})));const a=Sx(),l=(h,u,f,d)=>{const p=Bn(a);p.wrapS=Wn,p.repeat.x=h/26;const x=new Te(new Ht(h,.72),new ui({map:p}));x.position.set(u,.38,f),x.rotation.y=d,this.group.add(x)};l(16.4,0,-13,0);for(const h of[-1,1])l(22,h*8.6,-2,-h*Math.PI/2);this.board.group.scale.setScalar(.5),this.board.group.position.set(-11.6,3.3,-16),this.board.group.rotation.y=.35,this.group.add(this.board.group);const c=new Te(Dt([-1,1].map(h=>new pt(.1,2.3,.1).translate(-11.6+h*1.7*Math.cos(.35),1.1,-16.1-h*1.7*Math.sin(.35)))),Yi(15265007,.5));this.group.add(c);for(const[h,u]of[[-7.6,14176319],[6.9,3111095]]){const[f,d]=Hn(128,512);d.fillStyle=`#${u.toString(16)}`,d.fillRect(0,0,128,512),d.save(),d.translate(64,256),d.rotate(-Math.PI/2),d.fillStyle="#fff",d.font=`800 58px ${Cr}`,d.textAlign="center",d.textBaseline="middle",d.fillText("VOLLEYMYBALLS",0,4,470),d.restore();const p=new Te(new Ht(.7,2.8),new ui({map:Bn(f),side:ln}));p.position.set(h+.37,2,-14.2);const x=new Te(new Sn(.03,.03,3.5,8),Yi(15265007));x.position.set(h,1.75,-14.2),this.group.add(p,x)}}stands(){const e=[],t=[];for(const n of[-1,1])for(const s of[-5.5,4.5])for(let r=0;r<4;r++){const o=n*(10.4+r*.8),a=.45+r*.42;e.push(new pt(.42,.06,8.6).translate(o,a,s),new pt(.42,.05,8.6).translate(o-n*.42,a-.4,s));for(const l of[-4,0,4])e.push(new pt(.08,a,.08).translate(o,a/2,s+l));for(let l=-4;l<=4;l+=.62)zt()>.2&&t.push({x:o+n*.04,y:a+.03,z:s+l+(zt()-.5)*.12,r:-n*Math.PI/2+(zt()-.5)*.6,row:r,side:n})}this.group.add(new Te(Dt(e),new ui({color:13218956}))),this.crowd=Mx(t,this.time,this.excite,Wh,.12),this.group.add(...this.crowd)}}const sn={x:12,front:18,back:17,y:10};class xd{constructor(e){this.court=e,this.net=new md(e,xd.LOOK);const t=this.group;t.add(this.net.group),this.room(),this.far=t.children.filter(n=>n!==this.net.group),this.kit()}court;group=new gn;net;static LOOK={tape:15987695,mesh:1316892,pad:2765629};floor=null;crowd=[];far=[];mood={sky:2765885,fog:[2765885,60,160],exposure:1.05,env:.7,key:{color:16777215,power:1.9,at:[.3,14,.6]},fills:[[-10,5,9,.9,16777215],[10,5,-9,.9,16777215]],hemi:[16777215,14673644,1.15],marks:{main:16777215,guide:9306032},officials:0,sand:!1,crowd:!1};update(e){this.net.update(e)}cheer(){}scoreboard(){}room(){const e=this.group,t=sn.front+sn.back,n=(sn.back-sn.front)/2,s=96,r=sn.x*2*s,o=t*s,[a,l]=Hn(r,o),c=r/2,h=sn.front*s,u=this.court.width*s,f=this.court.halfLength*s;l.fillStyle="#39454f",l.fillRect(0,0,r,o),l.fillStyle="#566673",l.fillRect(c-u/2,h-f,u,f*2);for(let v=0;v<26e3;v++)l.fillStyle=zt()<.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.05)",l.fillRect(zt()*r,zt()*o,2,2);l.strokeStyle="#eef2f4",l.lineWidth=.05*s,l.strokeRect(c-u/2+2.4,h-f+2.4,u-4.8,f*2-4.8),l.fillStyle="#eef2f4",l.fillRect(c-u/2,h-2.4,u,4.8);const d=new Te(new Ht(sn.x*2,t).rotateX(-Math.PI/2),new rr({map:Bn(a),roughness:.85,envMapIntensity:.5}));d.position.z=n,d.receiveShadow=!0,e.add(d);const p=(v,M,y,b,w)=>{const[_,S]=Hn(2048,1024),R=U=>1024*(1-U/sn.y),A=2048/v;S.fillStyle="#46535f",S.fillRect(0,0,2048,1024),S.fillStyle="#33404b",S.fillRect(0,R(2),2048,1024),S.fillStyle="rgba(0,0,0,.35)";for(let U=0;U<v;U+=1.2)S.fillRect(U*A,R(2),3,1024);S.fillStyle="#61717f",S.fillRect(0,R(2.06),2048,7),w&&(Vc(S,1024-4.05*A,R(1.1),.42*102,"#8c9baa"),S.fillStyle="#8c9baa",S.font=`800 ${.62*102}px ${Cr}`,S.textAlign="left",S.textBaseline="middle",S.fillText("VOLLEYMYBALLS TRAINING",1024-3.3*A,R(1.08),7.6*A));const P=new Te(new Ht(v,sn.y),new ui({map:Bn(_)}));P.position.set(M,sn.y/2,y),P.rotation.y=b,e.add(P)};p(sn.x*2,0,-18,0,!0),p(sn.x*2,0,sn.back,Math.PI,!1),p(t,-12,n,Math.PI/2,!1),p(t,sn.x,n,-Math.PI/2,!1);const x=new Te(new Ht(sn.x*2,t).rotateX(Math.PI/2),new ui({color:3819090,emissive:1120028}));x.position.set(0,sn.y,n),e.add(x);const m=[],g=[];for(let v=-15;v<=15;v+=5)m.push(new pt(sn.x*2,.35,.18).translate(0,sn.y-.18,v));for(const v of[-1,1])for(let M=-15;M<=14;M+=3.6)g.push(new pt(.3,.06,2.8).translate(v*(sn.x-.9),sn.y-.5,M));e.add(new Te(Dt(m),new ui({color:4872035})),new Te(Dt(g),new Bt({color:new Se(1.5,1.52,1.55)})))}kit(){const e=this.group,t=[],n=[],s=[],r=(c,h,u,f,d,p)=>new pt(c,h,u).translate(f,d,p),o=[];for(const[c,h]of[[-10.8,-8],[-10.8,6.5],[10.8,-3]]){for(const u of[-.45,.45])for(const f of[-.32,.32])t.push(r(.035,.95,.035,c+u,.52,h+f));for(const u of[.45,.72,.98]){for(const f of[-.32,.32])t.push(r(.93,.025,.025,c,u,h+f));for(const f of[-.45,.45])t.push(r(.025,.025,.64,c+f,u,h))}n.push(r(.9,.03,.64,c,.44,h));for(let u=0;u<20;u++){const f=u<12?0:1,d=u-f*12;o.push([c-.32+d%4*.21,.57+f*.18,h-.2+Math.floor(d/4)*.2+f*.08])}}for(const c of[0,2.4])n.push(r(.42,.07,1.9,11.2,.45,c),r(.3,.42,.08,11.2,.21,c-.7),r(.3,.42,.08,11.2,.21,c+.7));for(let c=0;c<5;c++)s.push(r(1.3,.1,2.2,-11,.06+c*.11,-1+c%2*.05));for(let c=0;c<3;c++)n.push(r(.9-c*.12,.3,.7,11,.15+c*.3,7));const a=new ir(new Ri(.105,18,12),uc("retro"),o.length),l=new wt;o.forEach((c,h)=>{l.position.set(...c),l.rotation.set(h,h*2,h*3),l.updateMatrix(),a.setMatrixAt(h,l.matrix)}),e.add(a);for(const[c,h]of[[t,Yi(10134958,.4,.6)],[n,Yi(2041389,.7)],[s,Yi(3231851,.8)]]){const u=new Te(Dt(c),h);u.receiveShadow=!0,e.add(u)}}}const Mr={gym:{title:"Arena",note:"Crowd and officials",best:"Retro or Neon",make:i=>new IE(i)},beach:{title:"Beach",note:"Sand, sea and sun",best:"Blaze or Neon",make:i=>new gd(i)},training:{title:"Training",note:"Easiest to see the ball",best:"Retro or Beach",make:i=>new xd(i)}};function Tx(i){const e=new Map,t=new Map,n=i.clone();return Ex(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ex(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ex(i.children[n],e.children[n],t)}class NE extends Io{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new FE(t)}),this.register(function(t){return new zE(t)}),this.register(function(t){return new BE(t)}),this.register(function(t){return new KE(t)}),this.register(function(t){return new jE(t)}),this.register(function(t){return new JE(t)}),this.register(function(t){return new GE(t)}),this.register(function(t){return new VE(t)}),this.register(function(t){return new WE(t)}),this.register(function(t){return new XE(t)}),this.register(function(t){return new kE(t)}),this.register(function(t){return new qE(t)}),this.register(function(t){return new HE(t)}),this.register(function(t){return new YE(t)}),this.register(function(t){return new $E(t)}),this.register(function(t){return new UE(t)}),this.register(function(t){return new Bm(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bm(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ZE(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=xa.extractUrlBase(e);o=xa.resolveURL(c,this.path)}else o=xa.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ex(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ax){try{o[nt.KHR_BINARY_GLTF]=new QE(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new f2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new OE;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new e2(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new t2;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new n2;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function DE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class UE{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ii);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new a1(h),c.distance=u;break;case"spot":c=new r1(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class OE{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){const s=[];e.color=new Se(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ii),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}}class kE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class FE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}}class zE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class BE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class HE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class GE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ii)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class VE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class WE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(r[0],r[1],r[2],ii),Promise.all(s)}}class XE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class qE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(r[0],r[1],r[2],ii),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}}class $E{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class YE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Di:null}extendMaterialParams(e,t){const n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class KE{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class jE{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class JE{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class Bm{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class ZE{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const x=new Be,m=new I,g=new mi,v=new I(1,1,1),M=new ir(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,x.compose(m,g,v));let y=null;for(const b in l)if(b==="_COLOR_0"){const w=l[b];M.instanceColor=new oc(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){const _=M.geometry;y=new Pt,y.name=_.name;for(const S in _.attributes)y.setAttribute(S,_.attributes[S]);for(const S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}const w=l[b];y.setAttribute(b,new oc(w.array,w.itemSize,w.normalized))}wt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Ax="glTF",Yo=12,Hm={JSON:1313821514,BIN:5130562};class QE{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ax)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Yo,r=new DataView(e,Yo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Hm.JSON){const c=new Uint8Array(e,Yo+o,a);this.content=n.decode(c)}else if(l===Hm.BIN){const c=Yo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class e2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=lf[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=lf[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=lo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},a,c,ii,f)})})}}class t2{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class n2{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Rx extends Co{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,M=g-f+u;for(let y=0;y!==a;y++){const b=o[x+y+a],w=o[x+y+l]*h,_=o[p+y+a],S=o[p+y]*h;r[y]=v*b+M*w+m*_+g*S}return r}}const i2=new mi;class s2 extends Rx{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return i2.fromArray(r).normalize().toArray(r),r}}const ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:Qt,9729:Mn,9984:xg,9985:Bl,9986:ta,9987:ji},Vm={33071:Ki,33648:tc,10497:Wn},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r2={CUBICSPLINE:void 0,LINEAR:Aa,STEP:Ea},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cs})),i.DefaultMaterial}function mr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function l2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c2(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$h(t.attributes):e=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$h(i.targets[n]);return e}function $h(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const u2=new Be;class f2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new n1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new c1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ex(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return mr(r,a,s),Hi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(xa.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Xh[s.type],a=lo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Xh[s.type],c=lo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(v);M||(x=new c(a,g*d,s.count*d/h),M=new W_(x,d/h),t.cache.add(v,M)),m=new td(M,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new kt(x,l,p);if(s.sparse!==void 0){const g=Xh.SCALAR,v=lo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new v(o[1],M,s.sparse.count*g),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=b.length;_<S;_++){const R=b[_];if(m.setX(R,w[_*l]),l>=2&&m.setY(R,w[_*l+1]),l>=3&&m.setZ(R,w[_*l+2]),l>=4&&m.setW(R,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gm[f.magFilter]||Mn,h.minFilter=Gm[f.minFilter]||ji,h.wrapS=Vm[f.wrapS]||Wn,h.wrapT=Vm[f.wrapT]||Wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){const g=new en(m);g.needsUpdate=!0,d(g)}),t.load(xa.resolveURL(f,r.path),x,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Hi(f,o),f.userData.mimeType=o.mimeType||h2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new sd,gi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Fg,gi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rr}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ii),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);const h=r.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){const u=r.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],ii)}return r.emissiveTexture!==void 0&&o!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&mr(s,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Wm(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Wm(new Pt,c,t),c.mode===ai.TRIANGLE_STRIP?f=f.then(d=>Um(d,wg)):c.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>Um(d,ef))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?o2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],m=o[d];let g;const v=c[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Og(x,v):new Te(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ai.LINES)g=new Q_(x,v);else if(m.mode===ai.LINE_STRIP)g=new id(x,v);else if(m.mode===ai.LINE_LOOP)g=new eM(x,v);else if(m.mode===ai.POINTS)g=new zg(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&l2(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Hi(g,r),m.extensions&&mr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&mr(s,u[0],r),u[0];const f=new gn;r.extensions&&mr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zn(Kn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Be;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kc(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,y=f.length;M<y;M++){const b=f[M],w=d[M],_=p[M],S=x[M],R=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=n._createAnimationTracks(b,w,_,S,R);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}const v=new KM(r,void 0,g);return Hi(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,u2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new kg:c.length>1?h=new gn:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Hi(h,r),r.extensions&&mr(n,h,r),r.matrix!==void 0){const u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new gn;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&mr(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(Tx(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof gi||f instanceof en)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Vs[r.path]===Vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Vs[r.path]){case Vs.weights:h=Ua;break;case Vs.rotation:h=Oa;break;case Vs.translation:case Vs.scale:h=hc;break;default:n.itemSize===1?h=Ua:h=hc;break}const u=s.interpolation!==void 0?r2[s.interpolation]:Aa,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const x=new h(l[d]+"."+Vs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=cf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Oa?s2:Rx;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function d2(i,e,t){const n=e.attributes,s=new Is;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=cf(lo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const x=cf(lo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new is;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wm(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==ii&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Hi(i,e),d2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?a2(i,e.targets,t):i})}const Ci=(i=0,e=0,t=0)=>new I(i,e,t),Xm=.05,p2=.86,m2=.9,Cx=.26;function g2(i){const e=[];i.traverse(u=>{u.isSkinnedMesh&&e.push(u)});const t=e[0].skeleton.bones,n=new Map(t.map(u=>{const f=Ci();for(let d=u;d?.isBone;d=d.parent)f.add(d.position);return[u.name,f]})),s=n.get("root").y,r=n.get("neck01").y,o=(r-s-Xm)/(r-s),a=new Map;for(const u of t){const f=u.position.clone(),d=u.name,p=u.parent;d==="root"?f.y+=Xm:/^(spine|neck|clavicle)/.test(d)&&(f.y*=o),/^upperarm/.test(d)&&(f.x*=p2);const x=p.isBone?a.get(p.name).clone().add(f):f;d.startsWith("lowerleg")&&(x.y+=(a.get("root").y-s)*-.5),d.startsWith("foot")&&x.copy(n.get(d)),a.set(d,x),u.position.copy(p.isBone?x.clone().sub(a.get(p.name)):x)}const l=t.map(u=>{const f=n.get(u.name),d=a.get(u.name),p=new Be,x={upperleg01:["lowerleg01",.92],lowerleg01:["foot",.9],upperarm01:["lowerarm01",.94],lowerarm01:["wrist",.94]}[u.name.slice(0,-2)];if(x){const m=x[0]+u.name.slice(-2),g=n.get(m).clone().sub(f),v=a.get(m).distanceTo(d)/g.length(),M=x[1];g.normalize();const[y,b,w]=g.toArray(),_=v-M;p.set(M+_*y*y,_*y*b,_*y*w,0,_*y*b,M+_*b*b,_*b*w,0,_*y*w,_*b*w,M+_*w*w,0,0,0,0,1)}else u.name.startsWith("neck")?p.makeScale(.8,1,.84):/^(root|spine|clavicle)/.test(u.name)?p.makeScale(u.name==="root"?.95:m2,o,.9):u.name.startsWith("wrist")&&p.makeScale(1.04,1.04,1.04);return new Be().makeTranslation(d).multiply(p).multiply(new Be().makeTranslation(f.clone().negate()))});e[0].skeleton.boneInverses.forEach((u,f)=>u.makeTranslation(a.get(t[f].name).clone().negate()));const c=(u,f)=>u==="jersey"?.006+.009*ms(-f,-1.4,-1.22):u==="shorts"?.014*ms(-f,-1.1,-.95):0,h=t.findIndex(u=>u.name==="head");for(const u of e){u.skeleton.boneInverses=e[0].skeleton.boneInverses;const f=u.geometry,d=f.attributes.position,p=f.attributes.normal,x=f.attributes.skinIndex,m=f.attributes.skinWeight,g=new Float32Array(d.count*3),v=Ci(),M=Ci(),y=Ci(),b=new Uint8Array(d.count);for(let w=0;w<d.count;w++){y.set(0,0,0);let _=0;v.fromBufferAttribute(d,w);for(let S=0;S<4;S++){const R=m.getComponent(w,S),A=x.getComponent(w,S);R&&(_+=R,y.addScaledVector(M.copy(v).applyMatrix4(l[A]),R),A===h&&R>.5&&(b[w]=1))}y.divideScalar(_||1).addScaledVector(M.fromBufferAttribute(p,w),c(u.name,v.y)).toArray(g,w*3)}if(u.name==="shoes"||u.name==="shorts"){const w=new Float32Array(d.count*2);for(let _=0;_<d.count;_++)w.set(u.name==="shoes"?[.5,(d.getY(_)+.02)/Cx]:[.5,(d.getY(_)-.76)/.4],_*2);f.setAttribute("uv",new kt(w,2))}if(f.setAttribute("position",new kt(g,3)),f.boundingBox=null,u.name==="jersey"&&x2(f),u.name==="skin"){const w=f.index,_=[];for(let S=0;S<w.count;S+=3){const R=[w.getX(S),w.getX(S+1),w.getX(S+2)];R.every(A=>b[A])||_.push(...R)}f.setIndex(_)}}for(const u of e)["hair","brows","eyes"].includes(u.name)&&u.removeFromParent()}function x2(i){const e=[...i.index.array],t=i.attributes.uv1,n=[...Array(t.count).keys()],s=n.map(a=>t.getX(a)>.5),r=new Map;for(let a=0;a<e.length;a+=3){const l=[0,1,2].filter(c=>s[e[a+c]]).length>1;for(let c=0;c<3;c++){const h=e[a+c];if(s[h]===l)continue;let u=r.get(h);u===void 0&&(r.set(h,u=n.length),n.push(h)),e[a+c]=u}}const o=t.count;for(const[a,l]of Object.entries(i.attributes)){const c=new l.array.constructor(n.length*l.itemSize),h=new kt(c,l.itemSize,l.normalized);n.forEach((u,f)=>{for(let d=0;d<l.itemSize;d++)h.setComponent(f,d,a==="uv1"&&d===0&&f>=o?1-l.getComponent(u,d):l.getComponent(u,d))}),i.setAttribute(a,h)}i.setIndex(e)}function v2(i,e){const t=i.clone(),n=t.attributes.position,s=t.attributes.normal,r=new Float32Array(n.count*3),o=new Se(e),a=new Se(1909812);for(let l=0;l<n.count;l++){const c=n.getY(l)<1.06&&Math.abs(n.getX(l))<.32&&n.getZ(l)<.2;(c?a:o).toArray(r,l*3),c&&n.setXYZ(l,n.getX(l)+s.getX(l)*.022,n.getY(l),n.getZ(l)+s.getZ(l)*.022)}return t.setAttribute("color",new kt(r,3)),t}const Ws=[[-.1,.004,.106,.094],[-.096,.024,.117,.07],[-.078,.046,.12,.018],[-.05,.0625,.118,-.035],[-.015,.0725,.116,-.066],[.02,.08,.116,-.084],[.055,.0845,.118,-.094],[.09,.084,.114,-.094],[.12,.074,.1,-.082],[.145,.054,.075,-.056],[.16,.029,.045,-.024],[.165,5e-4,.013,.012]],Px=.165,qm=-.1;function y2(i){let e=1;for(;e<Ws.length-2&&Ws[e+1][0]<i;)e++;i<Ws[1][0]&&(e=0);const t=Ws[e],n=Ws[e+1],s=Kn.clamp((i-t[0])/(n[0]-t[0]),0,1),r=(o,a)=>{const l=Ws[Math.max(0,o-1)],c=Ws[Math.min(Ws.length-1,o+1)];return(c[a]-l[a])/(c[0]-l[0])*(n[0]-t[0])};return[1,2,3].map(o=>{const a=s*s,l=a*s;return(2*l-3*a+1)*t[o]+(l-2*a+s)*r(e,o)+(3*a-2*l)*n[o]+(l-a)*r(e+1,o)})}function Lx(i,e,t=0){const[n,s,r]=y2(e),o=(s+r)/2,a=Math.sin(i),l=Math.cos(i),c=Ci(Math.sign(a)*Math.abs(a)**.9*n,e,o+l*(s-o));return t&&c.add(c.clone().sub(Ci(0,.045,.012)).normalize().multiplyScalar(t)),c}function vd(i,e,t){const n=[],s=[],r=e+1;for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)n.push(...t(c/e,l/i).toArray());for(let l=0;l<i;l++)for(let c=0;c<e;c++){const h=l*r+c;s.push(h,h+1,h+r,h+1,h+r+1,h+r)}const o=new Pt;o.setAttribute("position",new at(n,3)),o.setIndex(s),o.computeVertexNormals();const a=o.attributes.normal;for(let l=0;l<=i;l++){const c=l*r,h=c+e,u=Ci().fromBufferAttribute(a,c).add(Ci().fromBufferAttribute(a,h)).normalize();a.setXYZ(c,u.x,u.y,u.z),a.setXYZ(h,u.x,u.y,u.z)}return o}const hf=.2,Ix=-.11;function _2(i){const e=a=>(a-.5)*Math.PI*2,t=vd(36,48,(a,l)=>{const c=qm+(Px-qm)*(.5-.5*Math.cos(Math.PI*l)),h=Lx(e(a),c),u=ms(-c,0,.06);return h.z>.05&&(h.z+=.015*Math.exp(-((h.x/.009)**2))*Math.exp(-(((c+.024)/(c>-.024?.022:.008))**2))),h.x*=1+(i.jaw-1)*u,h.y=c<0?c*i.chin:c,h}),n=t.attributes.position,s=new Float32Array(n.count*2),r=.012;for(let a=0;a<n.count;a++){const l=n.getZ(a)>r;s[a*2]=l?.5+n.getX(a)/hf:.01,s[a*2+1]=l?(n.getY(a)-Ix)/hf:.01}t.setAttribute("uv",new kt(s,2));const o=(i.hair==="bob"?[]:[-1,1]).map(a=>{const l=new Ri(1,12,10).scale(.009,.027,.017).rotateX(-.15).rotateY(a*.35).translate(a*.083,.002,.005),c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,.01,.01);return l});return Dt([t,...o])}function M2(i){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d"),n=512/hf,s=d=>256+d*n,r=d=>512-(d-Ix)*n,o="#2a1d22",a="#"+new Se(i.hairColor).multiplyScalar(.6).getHexString(),l="#"+new Se(i.skin).multiply(new Se(.55,.4,.4)).getHexString(),c=17*i.open,h=9*i.slant;t.fillStyle=i.skin,t.fillRect(0,0,512,512),t.lineCap=t.lineJoin="round";for(const d of[-1,1]){t.save(),t.translate(s(d*.034),r(.01)),t.scale(d*1.1,1.1);const p=()=>{t.beginPath(),t.moveTo(-36,7),t.quadraticCurveTo(-20,-c,4,-c-1),t.quadraticCurveTo(30,-c,40,-h)};p(),t.quadraticCurveTo(30,c*.75,4,c*.78),t.quadraticCurveTo(-24,c*.75,-36,7),t.closePath(),t.fillStyle="#f6f4f5",t.fill(),t.save(),t.clip(),t.fillStyle=o,t.beginPath(),t.ellipse(2,-2,13.5,17,0,0,7),t.fill(),t.fillStyle=i.eyes,t.beginPath(),t.ellipse(2,0,10.5,14,0,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.ellipse(2,-2,5.5,7.5,0,0,7),t.fill(),t.fillStyle="rgba(42,29,34,.35)",t.fillRect(-50,-c-4,100,9),t.restore(),t.fillStyle="#fff",t.beginPath(),t.arc(2-d*5,-6,3,0,7),t.fill(),t.strokeStyle=o,t.lineWidth=6.5,p(),t.stroke(),t.strokeStyle=l,t.lineWidth=3,t.beginPath(),t.moveTo(-6,c*.8+1),t.quadraticCurveTo(16,c*.8+1,30,c*.42),t.stroke(),t.fillStyle=a,t.beginPath(),t.moveTo(-36,-c-15),t.quadraticCurveTo(8,-c-31-h,52,-c-18-h),t.quadraticCurveTo(8,-c-19-h,-35,-c-4),t.closePath(),t.fill(),t.restore()}const u=-.058*i.chin;t.strokeStyle=l,t.lineWidth=4,t.beginPath(),t.moveTo(s(-.004),r(-.034)),t.lineTo(s(.006),r(-.034)),t.stroke(),t.strokeStyle=o,t.lineWidth=4.5,t.beginPath(),t.moveTo(s(-.015),r(u)),t.quadraticCurveTo(s(0),r(u-.0025),s(.015),r(u)),t.stroke();const f=new Ro(e);return f.colorSpace=Xt,f.anisotropy=8,f}const ms=Kn.smoothstep,Yh=Kn.lerp,S2={spiky:{front:.07,side:.012,back:-.05,thick:.015,lift:.006,clumps:11,points:.026,lean:.12,flare:.026,layers:[.22,.5,.74]},swept:{front:.05,side:.004,back:-.055,thick:.017,lift:.008,clumps:10,points:.028,lean:.55,flare:.006,layers:[.4]},messy:{front:.042,side:-.016,back:-.068,thick:.021,lift:.006,clumps:12,points:.03,lean:-.18,flare:.015,layers:[.25,.55]},crop:{front:.082,side:.02,back:-.04,thick:.007,lift:.002,clumps:16,points:.006,lean:0,flare:0,layers:[]},curls:{front:.078,side:.012,back:-.045,thick:.027,lift:.012,clumps:15,points:.008,lean:0,curl:.011,flare:0,layers:[]},parted:{front:.036,side:-.004,back:-.06,thick:.018,lift:.006,clumps:10,points:.024,lean:0,part:.22,flare:.005,layers:[.35]},tied:{front:.084,side:.016,back:-.035,thick:.009,lift:.004,clumps:14,points:.005,lean:0,bun:!0,flare:0,layers:[]},bob:{front:.046,side:-.062,back:-.085,thick:.017,lift:.005,clumps:13,points:.022,lean:.3,part:-.35,flare:.007,layers:[.24,.52]},tail:{front:.08,side:.006,back:-.04,thick:.011,lift:.005,clumps:13,points:.008,lean:0,tail:!0,flare:0,layers:[]}};function $m(i,e,t=0){const n=Math.PI*2,s=Array.from({length:i.clumps},()=>1+e(.35)),r=s.reduce((a,l)=>a+l),o=[0];for(const a of s)o.push(o[o.length-1]+a/r);return vd(18,144,(a,l)=>{const c=(a-.5)*n,h=Math.abs(c);let u=0;for(;u<i.clumps-1&&o[u+1]<a;)u++;const f=Math.abs((a-o[u])/(o[u+1]-o[u])*2-1);let d=Yh(Yh(i.front,i.side,ms(h,.85,1.4)),i.back,ms(h,1.6,2.3))+i.points*(f**1.4-.4)*(h<1.7?1:.7);i.part!==void 0&&(d+=.052*Math.exp(-(((c-i.part)/.3)**2))),t&&(d=Yh(d,.15,t)+i.points*(f**1.4-.4)*.8),d=Math.max(d,-.085);const p=d+(Px-d)*Math.sin(l*Math.PI/2),x=1-l;let m=.004+i.thick*(.3+.7*ms(l,0,.4))+i.lift*ms(p,.08,.15)-.0055*(i.thick/.017)*f**5*x**.6;t&&(m=i.thick+i.lift*ms(p,.08,.15)+.0025+t*.002-.004*f**4*x+i.flare*x**2.2*(1-f*f)*(.65+.35*Math.cos(c-.5))),i.curl&&(m+=i.curl*Math.abs(Math.sin(c*6.5+Math.sin(p*60))*Math.cos(p*85+Math.sin(c*5)*.8))*ms(p,d-.01,d+.02)*Math.min(1,x*4));const g=Lx(c+i.lean*x**1.6*(h<1.9?1:.4),Math.max(p,h>1.5?-.025:-1),m);return h>1.5&&p<-.025&&(g.y+=p+.025),g})}const Ym=new Map;function b2(i){const e=Ym.get(i);if(e)return e;let t=11;const n=(a=1)=>((t=t*16807%2147483647)/2147483647-.5)*2*a,s=S2[i],r=[$m(s,n),...s.layers.map(a=>$m(s,n,a))];s.bun&&r.push(w2(new cd(.03,3).scale(1,.9,.9).translate(0,.095,-.118))),s.tail&&r.push(vd(16,18,(a,l)=>{const c=1-l,h=(a-.5)*Math.PI*2,u=.004+.03*Math.sin(Math.PI*Math.min(1,c*.8+.12))**.8*(1-c**5);return Ci(0,.092-.02*c-.2*c*c,-.098-.075*Math.sin(Math.PI*Math.min(1,c*.75))).add(Ci(Math.sin(h)*u,Math.cos(h)*u*.35,Math.cos(h)*u*.8))}));const o=Dt(r);return Ym.set(i,o),o}function w2(i){i.setIndex([...Array(i.attributes.position.count).keys()]),i.deleteAttribute("uv");const e=i.attributes.position;i.computeBoundingSphere();const t=i.boundingSphere.center,n=Ci();for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s).sub(t).normalize(),i.attributes.normal.setXYZ(s,n.x,n.y,n.z);return i}const mt=(i=0,e=0,t=0)=>new I(i,e,t),Ko=mt(1),Kh=mt(0,1),jh=mt(0,0,1),ri=(i,e,t)=>{const n=me((t-i)/(e-i),0,1);return n*n*(3-2*n)},lt=Kn.lerp,Km=i=>new Se(i.shirt).getHSL({h:0,s:0,l:0},Xt).l>.75?i.trim:"#f4f2ee";function T2(i){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.fillStyle=i.shirt,t.fillRect(0,0,1024,512);for(const s of[0,512]){if(!i.number){t.fillStyle=i.trim,t.beginPath(),t.moveTo(s+218,30),t.lineTo(s+256,s?62:108),t.lineTo(s+294,30),t.lineTo(s+294,0),t.lineTo(s+218,0),t.fill();continue}const r=s>0;for(const a of[-1,1])for(const[l,c]of[[0,"#f4f2ee"],[9,i.trim]]){const h=(u,f)=>t.lineTo(s+256+a*u,f);t.fillStyle=c,t.beginPath(),h(34+l,0),h(40+l,60),h(72+l*.8,150),h(90,240),h(256,300),h(256,0),t.fill()}for(const[a,l]of[[0,"#f4f2ee"],[9,i.trim]])t.fillStyle=l,t.beginPath(),t.moveTo(s+208,0),t.lineTo(s+216,56-a),t.lineTo(s+256,(r?74:122)-a*1.6),t.lineTo(s+296,56-a),t.lineTo(s+304,0),t.fill();t.fillStyle=i.trim,t.fillRect(s,452,512,60);const o=r&&!!i.name;if(o){const a=i.name.toLocaleUpperCase();t.save(),t.translate(s+256,166),t.scale(.76,1),t.fillStyle=Km(i),t.textAlign="center",t.textBaseline="middle";let l=46;const c=()=>t.font=`700 ${l}px "Avenir Next Condensed", "Helvetica Neue", Arial, sans-serif`;for(c();l>20&&t.measureText(a).width>186;)l-=2,c();t.fillText(a,0,0,190),t.restore()}t.save(),t.translate(s+256,r?o?288:262:232),t.scale(.76,1),t.fillStyle=Km(i),t.textAlign="center",t.textBaseline="middle",t.font=`700 ${r?o?178:196:92}px "Avenir Next Condensed", "Helvetica Neue", Arial, sans-serif`,t.fillText(String(i.number),0,0),t.restore()}const n=new Ro(e);return n.flipY=!1,n.channel=1,n.colorSpace=Xt,n.anisotropy=8,n}function Nx(i){const t=document.createElement("canvas");t.width=4,t.height=256;const n=t.getContext("2d");for(const[r,o]of i)n.fillStyle=o,n.fillRect(0,0,4,256-r*256);const s=new Ro(t);return s.colorSpace=Xt,s}const gr=i=>(i+.02)/Cx,E2=i=>Nx([[0,i.trim],[gr(.012),"#eeedea"],[gr(.034),i.trim],[gr(.043),"#eeedea"],[gr(.195),i.trim],[gr(.204),"#eeedea"],[gr(.213),i.trim],[gr(.222),"#eeedea"]]),A2=i=>Nx(i.number?[[0,i.shirt],[.065,"#f4f2ee"],[.085,i.shorts]]:[[0,i.shorts]]),jm=()=>({pelvis:mt(),pitch:0,spine:0,twist:0,hl:mt(.3,.95,.1),hr:mt(-.3,.95,.1),pl:mt(.5,-.3,-.8),pr:mt(-.5,-.3,-.8),fl:mt(.17,0,0),fr:mt(-.17,0,0),tl:0,tr:0,wrist:0}),Jh=new en;let R2;const C2=()=>R2??=new NE().loadAsync("./models/player-a.glb").then(i=>(g2(i.scene),i.scene),()=>{throw new Error("player model is missing")});class dc{root=new gn;lines=[];b={};g=jm();phase=0;gait=0;yaw=null;land=0;wasGrounded=!0;follow=0;followKind="pass";clock=Math.random()*9;sole=0;rest=new Map;static async load(e){const t=new dc;t.official=!e.number;const n=Tx(await C2()),s=[];t.root.add(n),n.traverse(r=>{r.isBone&&(t.b[r.name]=r),r.isSkinnedMesh&&s.push(r)}),t.skeleton=s[0].skeleton,t.skeleton.update=()=>{};for(const r of s){r.skeleton=t.skeleton,r.castShadow=!t.official,r.receiveShadow=!0,r.frustumCulled=!1,r.name==="kneepads"?(r.material=Ji({color:2303535,doubleSided:!0}),r.visible=!t.official):r.material=Ji({map:r.name==="skin"?void 0:Jh,doubleSided:r.name==="jersey"||r.name==="shorts",vertexColors:r.name==="skin"&&t.official}),r.name==="shoes"&&(r.geometry.computeBoundingBox(),t.sole=-r.geometry.boundingBox.min.y),r.name==="skin"&&t.official&&(r.geometry=v2(r.geometry,e.skin));const o=new Og(r.geometry,af);o.name=`${r.name} line`,o.bind(t.skeleton,r.bindMatrix),o.frustumCulled=!1,o.visible=r.visible,r.parent.add(o),t.lines.push(o),t.parts[r.name]=[r,o]}for(const r of["head","hair"]){const o=new Te(new Pt,Ji(r==="head"?{map:Jh,face:!0}:{gloss:!0,doubleSided:!0})),a=new Te(o.geometry,af);o.castShadow=!t.official,o.frustumCulled=a.frustumCulled=!1,t.b.head.add(o,a),t.lines.push(a),t.parts[r]=[o,a]}return t.wear(e),t.restLimb("upperarm01_L","lowerarm01_L","wrist_L"),t.restLimb("upperarm01_R","lowerarm01_R","wrist_R"),t.restLimb("upperleg01_L","lowerleg01_L","foot_L",jh),t.restLimb("upperleg01_R","lowerleg01_R","foot_R",jh),t}parts={};kit=null;made={};wear(e){if(e===this.kit)return;this.kit=e;const t=r=>this.parts[r][0].material,n=(r,...o)=>{const a=JSON.stringify(o);return this.made[r]===a?!1:(this.made[r]=a,!0)},s=(r,o)=>{const a=t(r);a.map!==Jh&&a.map?.dispose(),a.map=o};if(n("jersey",e.shirt,e.trim,e.number,e.name)&&s("jersey",T2(e)),n("team",e.shirt,e.trim,e.shorts)&&(s("shorts",A2(e)),s("shoes",E2(e))),this.official||t("skin").color.set(e.skin),t("hair").color.set(e.hairColor),n("face",e.skin,e.hairColor,e.eyes,e.chin,e.open,e.slant)&&s("head",M2(e)),n("head",e.chin,e.jaw,e.hair==="bob")){const r=_2(e);this.parts.head[0].geometry.dispose();for(const o of this.parts.head)o.geometry=r}if(n("hair",e.hair))for(const r of this.parts.hair)r.geometry=b2(e.hair);for(const r of[...this.parts.head,...this.parts.hair])r.scale.setScalar(e.head)}dress(e){this.root.traverse(t=>{const n=t;n.name==="shoes"&&n.material.color.set(e?3817808:16777215),n.name.startsWith("kneepads")&&!this.official&&(n.visible=!e)})}official=!1;basis(e,t){const n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new mi().setFromRotationMatrix(new Be().makeBasis(e,n,e.clone().cross(n)))}restLimb(e,t,n,s){const r=this.b[t].position.clone().normalize(),o=this.b[n].position.clone().normalize(),a=s?s.clone().cross(r.clone().add(o)).normalize():r.clone().cross(o).normalize();this.rest.set(e,{q1:this.basis(r,a).invert(),q2:this.basis(o,a).invert(),h:a})}reach(e,t,n,s,r){const[o,a,l]=n.map(_=>this.b[_]),c=this.rest.get(n[0]),h=o.position.clone().applyQuaternion(e).add(t),u=a.position.length(),f=l.position.length(),d=s.clone().sub(h),p=me(d.length(),Math.abs(u-f)+.03,(u+f)*.997);d.normalize();const x=r.clone().addScaledVector(d,-r.dot(d));x.lengthSq()<1e-6&&x.set(0,0,1),x.normalize();const m=me((u*u+p*p-f*f)/(2*u*p),-1,1),g=Math.sqrt(1-m*m),v=h.clone().addScaledVector(d,u*m).addScaledVector(x,u*g),M=h.clone().addScaledVector(d,p),y=x.clone().cross(d),b=this.basis(v.clone().sub(h).normalize(),y).multiply(c.q1),w=this.basis(M.sub(v).normalize(),y).multiply(c.q2);return o.quaternion.copy(e).invert().multiply(b),a.quaternion.copy(b).invert().multiply(w),w}headAt(e){return this.root.updateMatrixWorld(!0),this.b.head.getWorldPosition(e)}skeleton;send(e){const t=this.skeleton;t&&(t.boneTexture||t.computeBoneTexture(),this.root.updateMatrixWorld(),kc.prototype.update.call(t),e.initTexture(t.boneTexture))}showHead(e){this.b.neck01.scale.setScalar(e?1:.001)}touch(e){this.follow=.32,this.followKind=e}update(e,t,n,s){const r=Math.atan2(e.face.x,e.face.z);this.yaw??=r,this.yaw+=Math.atan2(Math.sin(r-this.yaw),Math.cos(r-this.yaw))*(1-Math.exp(-s*14)),this.root.position.set(e.pos.x,e.pos.y+this.sole,e.pos.z),this.root.rotation.y=this.yaw,this.clock+=s,this.follow=Math.max(0,this.follow-s),e.grounded&&!this.wasGrounded&&(this.land=1),this.wasGrounded=e.grounded,this.land*=Math.exp(-s*7);const o=(m,g=!1)=>{const v=m.x-(g?0:e.pos.x),M=m.z-(g?0:e.pos.z),y=Math.cos(this.yaw),b=Math.sin(this.yaw);return mt(v*y-M*b,m.y-(g?0:e.pos.y),v*b+M*y)},a=o(t),l=o(e.vel,!0);l.y=0;const c=l.length(),h=jm();let u=13;const f=Math.sin(this.clock*1.7)*.006;if(e.pose==="platform"){u=22,h.pelvis.set(0,-.27,-.12),h.pitch=.28,h.spine=.42;const m=mt(0,Ot.height,Ot.forward+.12),g=1-ri(.35,.9,a.distanceTo(m)),v=mt(me(a.x,-.35,.35)*g,lt(.8,me(a.y-.13,.55,1.15),g),lt(.62,me(a.z+.1,.45,.72),g));h.hl.copy(v).add(mt(.035)),h.hr.copy(v).add(mt(-.035)),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.fl.set(.34,0,.08),h.fr.set(-.34,0,-.06),h.wrist=.25}else if(e.pose==="hands"){const m=Math.max(0,-o({x:e.dir.x,y:0,z:e.dir.z},!0).z);u=24,h.pelvis.set(0,-.13,-.03+.07*m),h.pitch=.03,h.spine=-.08-.26*m;const g=mt(0,He.height,He.forward),v=1-ri(.3,.8,a.distanceTo(g)),M=mt(me(a.x,-.3,.3)*v,lt(1.86,me(a.y-.2,1.7,2.12),v),lt(He.forward+.04,me(a.z-.02,.05,.5),v));h.hl.copy(M).add(mt(.13)),h.hr.copy(M).add(mt(-.13)),h.pl.set(1,-.35,.45),h.pr.set(-1,-.35,.45),h.fl.set(.2,0,.1),h.fr.set(-.2,0,-.1),h.wrist=-.35}else if(e.pose==="serve"){const m=e.poseTime/rn.contactAt;if(h.pelvis.set(0,-.05,0),h.fl.set(.14,0,.18),h.fr.set(-.16,0,-.16),h.pr.set(-1,.1,-.5),u=16,m<=0){const g=Math.min(1,e.charge*4);h.hl.set(.07,1,.36),h.pl.set(.5,-1,-.2),h.twist=-.45*g,h.spine=.06-.14*g,h.hr.set(lt(-.12,-.4,g),lt(1.08,1.72,g),lt(.36,-.2,g))}else m<.72?(u=22,h.hl.set(.1,lt(1.2,2.05,m/.72),.4),h.hr.set(-.42,1.78,-.24),h.twist=-.5,h.spine=-.16):m<1.1?(u=46,h.hr.copy(a.distanceTo(mt(0,rn.reach,rn.hold.forward))<.6?a.clone().add(mt(0,-.08,-.13)):mt(-.05,rn.reach-.08,.3)),h.hl.set(.3,1.25,.2),h.twist=.3,h.wrist=.2):(u=15,h.hr.set(.02,1.05,.46),h.hl.set(.34,1.05,.05),h.twist=.4,h.spine=.3,h.pelvis.z=.08)}else if(e.pose==="dive"){const m=ri(.55,.95,e.poseTime);u=e.poseTime<.3?26:12,h.pelvis.set(0,lt(-.72,-.3,m),lt(.05,-.05,m)),h.pitch=lt(1.32,.4,m),h.spine=lt(-.12,.35,m),h.hl.set(.06,lt(.34,.8,m),lt(.98,.5,m)),h.hr.set(-.06,lt(.34,.8,m),lt(.98,.5,m)),h.pl.set(.6,-.4,.2),h.pr.set(-.6,-.4,.2),h.fl.set(.16,lt(.16,0,m),lt(-.84,.05,m)),h.fr.set(-.14,lt(.26,0,m),lt(-.72,-.1,m)),h.tl=h.tr=lt(1.2,0,m)}else if(e.pose==="block")u=26,h.hl.set(.17,Zs.reach-.08,.3),h.hr.set(-.17,Zs.reach-.08,.3),h.pl.set(1,0,.2),h.pr.set(-1,0,.2),h.spine=.08,h.wrist=.25,h.fl.set(.13,.1,-.12),h.fr.set(-.13,.1,-.12),h.tl=h.tr=.7;else if(e.squat>=0)u=34,h.pelvis.set(0,-.32,-.12),h.pitch=.35,h.spine=.4,h.hl.set(.38,.95,-.42),h.hr.set(-.38,.95,-.42),h.fl.set(.2,0,.12),h.fr.set(-.2,0,-.1),h.tl=h.tr=.25;else if(e.grounded)if(e.serve==="jump"&&n&&e.poseTime<.4){const m=ri(0,.22,e.poseTime);u=24,h.hl.set(.08,lt(1.1,2.1,m),.4),h.pl.set(.5,-1,-.2),h.hr.set(-.3,.95,-.15),h.spine=lt(.15,-.14,m),h.fl.set(.14,0,.18),h.fr.set(-.16,0,-.16)}else n?(h.pelvis.set(0,-.15+f,-.07),h.pitch=.16,h.spine=.26+f,h.hl.set(.25,1,.36),h.hr.set(-.25,1,.36),h.fl.set(.25,0,.05),h.fr.set(-.25,0,-.04)):(h.pelvis.set(.02,-.02,0),h.spine=.05+f*1.5,h.hl.set(.3,.86,.09),h.hr.set(-.3,.86,.09));else{const m=e.pose==="swing"?e.poseTime/Ke.contactAt:-1;if(h.fl.set(.13,.2,-.32),h.fr.set(-.15,.3,-.42),h.tl=h.tr=.75,m<.3)u=15,h.spine=-.28,h.pitch=-.08,h.twist=-.6,h.hr.set(-.42,1.78,-.2),h.pr.set(-.8,.5,-.5),h.hl.set(.12,2.02,.4),h.pl.set(.8,-.5,0),e.vel.y<-2.4&&m<0&&(h.spine=.1,h.twist=0,h.hl.set(.4,1.35,.25),h.hr.set(-.4,1.35,.25),h.fl.set(.17,.06,0),h.fr.set(-.17,.06,0),h.tl=h.tr=.4);else if(m<1.12){u=48;const g=mt(-.06,Ke.reach,Ke.forward),v=a.distanceTo(g)<Ke.radius+.15?a.clone():g;h.hr.copy(v).add(mt(0,-.1,-.13)),h.pr.set(-.9,.2,-.2),h.spine=.05,h.pitch=.05,h.twist=.32,h.hl.set(.32,1.25,.18),h.wrist=.2}else u=19,h.spine=.5,h.pitch=.1,h.twist=.5,h.hr.set(.1,1,.42),h.pr.set(-.8,.1,.3),h.hl.set(.4,1.05,-.15),h.fl.set(.15,.1,-.02),h.fr.set(-.16,.12,.02),h.tl=h.tr=.45,h.wrist=.5}if(this.follow>0&&e.pose!=="swing"&&e.pose!=="serve"&&e.pose!=="dive"&&e.grounded){const m=ri(0,.1,this.follow);u=20;const g=o({x:e.dir.x,y:0,z:e.dir.z},!0),v=Math.max(0,-g.z);if(this.followKind==="set"){h.hl.set(.15,lt(1.7,2.14,m),.24),h.hr.set(-.15,lt(1.7,2.14,m),.24),h.pl.set(1,-.3,.3),h.pr.set(-1,-.3,.3),h.pelvis.set(0,.03*m,.02),h.spine=-.05-.3*v*m,h.tl=h.tr=.45*m;for(const M of[h.hl,h.hr])M.x+=g.x*.16,M.z=.24-.16*Math.abs(g.x)-.36*v}this.followKind==="pass"&&(h.hl.set(.035,1.05,.66),h.hr.set(-.035,1.05,.66),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.pelvis.y=-.14,h.spine=.3)}if(this.gait+=((e.grounded&&e.squat<0&&e.pose!=="dive"?ri(.25,1.2,c):0)-this.gait)*(1-Math.exp(-s*14)),this.gait>.01&&c>.05){const m=1.25+c*.11,g=lt(.6,.34,ri(1,5.5,c));this.phase=(this.phase+s*m)%1;const v=l.clone().normalize(),M=Math.abs(v.x),y=Math.min(c*g/m,M>.6?.62:1.15),b=ri(2,5,c),w=(U,F)=>{const L=(this.phase+U)%1;let V,q=0,G=0;if(L<g){const ee=L/g;V=.5-ee,G=ri(.55,1,ee)*.6,q=G*.12}else{const ee=(L-g)/(1-g);V=-.5+ri(0,1,ee),q=Math.sin(Math.PI*ee)*lt(.1,.3,b)*(1-ee*.4)+.07*(1-ee),G=lt(.9,-.2,ri(0,.8,ee))}return{v:mt(F*lt(.17,.1,b)+v.x*V*y,q,v.z*V*y-.03),toe:G}},_=w(0,1),S=w(.5,-1),R=this.gait;h.fl.lerp(_.v,R),h.fr.lerp(S.v,R),h.tl=lt(h.tl,_.toe,R),h.tr=lt(h.tr,S.toe,R);const A=Math.cos(this.phase*2*Math.PI),P=Math.cos(this.phase*4*Math.PI)*.025;if(e.pose==="ready"&&this.follow<=0){h.pelvis.lerp(mt(0,-.09-.03*b+P,0),R),h.pitch=lt(h.pitch,.06+.1*b*Math.max(0,v.z),R),h.spine=lt(h.spine,.14,R),h.twist=-A*.16*R;const U=(F,L)=>mt(F*(.27-.07*Math.max(0,L)),1.1+.16*L*b,.14+.32*L*lt(.5,1,b));h.hl.lerp(U(1,-A),R),h.hr.lerp(U(-1,A),R)}else h.pelvis.y+=P*.5;u=Math.max(u,24)}h.pelvis.y-=this.land*.2,h.spine+=this.land*.3;const d=1-Math.exp(-s*u),p=this.g,x=Math.max(d,1-Math.exp(-s*40)*(this.gait>.5?1:0)-(this.gait>.5?0:1));for(const m of["pelvis","hl","hr","pl","pr"])p[m].lerp(h[m],d);for(const m of["pitch","spine","twist","wrist"])p[m]+=(h[m]-p[m])*d;p.fl.lerp(h.fl,x),p.fr.lerp(h.fr,x),p.tl+=(h.tl-p.tl)*x,p.tr+=(h.tr-p.tr)*x,this.solve(p,a)}solve(e,t){const n=this.b,s=()=>new mi,r=n.root.userData.rest??=n.root.position.clone();n.root.position.copy(r).add(e.pelvis);const o=s().setFromAxisAngle(Kh,e.twist*.3).multiply(s().setFromAxisAngle(Ko,e.pitch));n.root.quaternion.copy(o);const a=s().setFromAxisAngle(Kh,e.twist*.35).multiply(s().setFromAxisAngle(Ko,e.spine*.5));n.spine04.quaternion.copy(a),n.spine02.quaternion.copy(a);const l=n.spine04.position.clone().applyQuaternion(o).add(n.root.position),c=o.clone().multiply(a),h=n.spine02.position.clone().applyQuaternion(c).add(l),u=c.clone().multiply(a);for(const[g,v,M,y]of[["L",1,e.hl,e.pl],["R",-1,e.hr,e.pr]]){const b=n[`clavicle_${g}`],w=b.position.clone().applyQuaternion(u).add(h);b.quaternion.setFromAxisAngle(jh,v*.55*ri(1.35,2.25,M.y));const _=u.clone().multiply(b.quaternion);this.reach(_,w,[`upperarm01_${g}`,`lowerarm01_${g}`,`wrist_${g}`],M,y),n[`wrist_${g}`].quaternion.setFromAxisAngle(this.rest.get(`upperarm01_${g}`).h,e.wrist)}for(const[g,v,M,y]of[["L",1,e.fl,e.tl],["R",-1,e.fr,e.tr]]){const b=mt(M.x,M.y+.079+Math.max(0,y)*.1,M.z+.01),w=this.reach(o,n.root.position,[`upperleg01_${g}`,`lowerleg01_${g}`,`foot_${g}`],b,mt(v*.22,0,1));n[`foot_${g}`].quaternion.copy(w).invert().multiply(s().setFromAxisAngle(Ko,y)),n[`toe1-1_${g}`]?.quaternion.setFromAxisAngle(Ko,-Math.max(0,y)*(M.y<.12?.8:0))}const f=mt(0,1.72,.05).add(e.pelvis),d=t.clone().sub(f),p=me(Math.atan2(d.x,Math.max(.05,d.z)),-1.1,1.1),x=me(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-.75,.6),m=u.clone().invert().multiply(s().setFromAxisAngle(Kh,p).multiply(s().setFromAxisAngle(Ko,x*.85)));this.look.slerp(m,.18),n.neck01.quaternion.identity().slerp(this.look,.4),n.head.quaternion.copy(n.neck01.quaternion).invert().multiply(this.look)}look=new mi}const uf=6,P2=5,ra="#f0b58c",oa="#d8956a",ff="#9a6242",df="#6b4230",Zr={shirt:"#b5312e",trim:"#2b2431",shorts:"#2b2431"},Qr={shirt:"#3a72b4",trim:"#1c3357",shorts:"#e4e6ea"},pf=[{...Zr,number:7,skin:ra,hair:"spiky",hairColor:5190951,eyes:"#80573a",head:1.02,chin:.9,jaw:1,open:1.05,slant:.7},{...Zr,number:11,skin:df,hair:"curls",hairColor:2498080,eyes:"#5e4030",head:1,chin:.94,jaw:1.06,open:.95,slant:.4},{...Zr,number:5,skin:oa,hair:"swept",hairColor:2828852,eyes:"#505a6c",head:.99,chin:.98,jaw:.95,open:.8,slant:1.1},{...Zr,number:14,skin:ff,hair:"crop",hairColor:2760477,eyes:"#5f4630",head:1.03,chin:.96,jaw:1.12,open:.85,slant:.5},{...Zr,number:3,skin:ra,hair:"parted",hairColor:11044442,eyes:"#5c7a68",head:1,chin:.88,jaw:.96,open:1,slant:.2},{...Zr,shirt:"#e4e1db",trim:"#b5312e",number:1,skin:oa,hair:"messy",hairColor:6175278,eyes:"#73523a",head:1.04,chin:.86,jaw:1,open:1.15,slant:.4},{...Qr,number:4,skin:ra,hair:"swept",hairColor:2896442,eyes:"#666472",head:1,chin:.97,jaw:.96,open:.82,slant:1},{...Qr,number:9,skin:oa,hair:"messy",hairColor:8215102,eyes:"#62704f",head:1.03,chin:.88,jaw:1.02,open:1.05,slant:.4},{...Qr,number:2,skin:df,hair:"crop",hairColor:2235423,eyes:"#5e4030",head:1,chin:1,jaw:1.1,open:.85,slant:.6},{...Qr,number:12,skin:ra,hair:"tied",hairColor:7764611,eyes:"#5c6a7c",head:.98,chin:.95,jaw:.94,open:.75,slant:.9},{...Qr,number:8,skin:oa,hair:"spiky",hairColor:3155754,eyes:"#80573a",head:1.02,chin:.92,jaw:1.06,open:.95,slant:.8},{...Qr,shirt:"#3f9c90",trim:"#1c3357",number:1,skin:ff,hair:"curls",hairColor:3285791,eyes:"#5e4030",head:1.04,chin:.88,jaw:1,open:1.1,slant:.3}],L2=[[df,"crop",1841179],[oa,"parted",2828852],[ra,"tied",5914672],[ff,"crop",2759706]].map(([i,e,t])=>({skin:i,hair:e,hairColor:t,eyes:"#5a4030",head:1,chin:.94,jaw:1,open:.9,slant:.3,shirt:"#dfe2e6",trim:"#24364f",shorts:"#1d2434",number:0})),mf=(i,e,t=n=>n)=>new Map(i.flatMap((n,s)=>n?[[t(s),{who:n,rank:s===e?-1:s}]]:[]));function Dx(i,e=[],t=new Map){const n=[0,uf],s=i.map((r,o)=>{const a=e.includes(o)?r*uf+P2:n[r]++,l=t.get(o);return{slot:a,kit:l?{...pf[a],...ny(l.who),number:l.who.number,name:l.who.name}:{...pf[a]}}});for(const r of[0,1]){const o=i.map((h,u)=>u).filter(h=>i[h]===r),a=o.filter(h=>t.has(h)).sort((h,u)=>t.get(h).rank-t.get(u).rank),l=o.filter(h=>!t.has(h)),c=new Set;for(const h of[...a,...l]){const u=s[h].kit,f=u.number,d=p=>c.has(p)||p!==f&&l.some(x=>x!==h&&s[x].kit.number===p);for(;d(u.number);)u.number=u.number%99+1;c.add(u.number)}}return s}const to=(i,e)=>new Bt({color:i,transparent:!0,opacity:e,depthWrite:!1});function I2(i,e=96){const t=[],n=[],s=[],r=e+1;i.forEach(([a,l],c)=>{for(let h=0;h<=e;h++){const u=h/e*Math.PI*2;if(t.push(Math.cos(u)*a,Math.sin(u)*a,0),n.push(1,1,1,l),c&&h){const f=c*r+h;s.push(f-r-1,f-1,f,f-r-1,f,f-r)}}});const o=new Pt;return o.setAttribute("position",new at(t,3)),o.setAttribute("color",new at(n,4)),o.setIndex(s),o}const gf=(i,e,t=0)=>I2([...t?[[i*.35,0],[i-e*2,t]]:[[i-e*2,0]],[i-e*1.4,1],[i-e*.6,1],[i,0]]);function pc(i,e){const t=to(i,e);return t.vertexColors=!0,t}function jo(i,e,t,n,s=0){const r=new Te(gf(i,e,s).rotateX(-Math.PI/2),pc(t,n));return r.position.y=.015,r.renderOrder=3,r}class Jm{constructor(e,t){this.most=e,this.pos=new Float32Array(e*12),this.col=new Float32Array(e*16);const n=new Pt,s=[];n.setAttribute("position",new kt(this.pos,3).setUsage(gp)),n.setAttribute("color",new kt(this.col,4).setUsage(gp));for(let o=0;o<e-1;o++)for(let a=0;a<3;a++){const l=o*4+a;s.push(l,l+1,l+4,l+1,l+5,l+4)}n.setIndex(s);const r=pc(16777215,1);r.side=ln,r.depthTest=!1,this.mesh=new Te(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t}most;mesh;pos;col;a=new I;b=new I;side=new I;last=new I;draw(e,t,n){const s=Math.min(e.length,this.most),r=2*Math.tan(Kn.degToRad(t.fov/2))/n,o=t.position;this.mesh.geometry.setDrawRange(0,Math.max(0,s-1)*18),this.last.setFromMatrixColumn(t.matrixWorld,0);for(let a=0;a<s;a++){const l=e[a],c=l.at,h=e[Math.max(0,a-1)].at,u=e[Math.min(s-1,a+1)].at;this.a.set(u.x-h.x,u.y-h.y,u.z-h.z),this.b.set(o.x-c.x,o.y-c.y,o.z-c.z);const f=this.b.length(),d=this.a.length()*f;this.side.crossVectors(this.a,this.b),this.side.length()>d*.004&&this.last.copy(this.side.normalize());const p=l.width/2*r*f,x=p+1.1*r*f,m=l.alpha*me((f-.25)/.35,0,1);[x,p,-p,-x].forEach((g,v)=>{const M=(a*4+v)*3,y=(a*4+v)*4;this.pos[M]=c.x+this.last.x*g,this.pos[M+1]=c.y+this.last.y*g,this.pos[M+2]=c.z+this.last.z*g,this.col[y]=l.color.r,this.col[y+1]=l.color.g,this.col[y+2]=l.color.b,this.col[y+3]=v===0||v===3?0:m})}for(const a of["position","color"])this.mesh.geometry.attributes[a].needsUpdate=!0}}const Wc={close:{title:"Close",fov:50},first:{title:"First person",fov:74},wide:{title:"Wide",fov:62}},Zm=1.75,Qm=2.3,e0=.75,Ux=.0022;class Ox{yaw=0;pitch=-.05;sensitivity=Ux;up=0;away=1;reset(){this.yaw=0,this.pitch=-.05}turn(e,t){this.yaw=Math.atan2(Math.sin(this.yaw+e*this.sensitivity),Math.cos(this.yaw+e*this.sensitivity)),this.pitch=me(this.pitch-t*this.sensitivity,-1.35,1.4)}track(e,t,n,s,r){const o=this.camera(e,n),a=t.x-o.x,l=t.z-o.z,c=1-Math.exp(-s*10),h=(r??Math.atan2(a,-l))-this.yaw;this.yaw+=Math.atan2(Math.sin(h),Math.cos(h))*c,this.pitch+=(me(Math.atan2(t.y-o.y,Math.hypot(a,l))+(n==="close"?this.tilt:0),-.6,1.1)-this.pitch)*c}get dir(){const e=Math.cos(this.pitch);return{x:Math.sin(this.yaw)*e,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*e}}get tilt(){return Math.atan(this.up/9)}move(e,t,n=this.yaw){const s=Math.sin(n),r=Math.cos(n);return{mx:e*r+t*s,mz:e*s-t*r}}camera(e,t){if(t==="first")return{x:e.x,y:e.y+Zm,z:e.z};const n=this.dir,s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Qm*this.away*Math.max(.8,Math.cos(this.pitch));return{x:e.x-s*o+r*e0,y:e.y+Zm+.25+this.up-n.y*Qm*(n.y>0?.5:.7),z:e.z+r*o+s*e0}}}class Ys{static N=12;mesh;pts=[];pos=new Float32Array(Ys.N*6);col=new Float32Array(Ys.N*8);amount=0;hot=0;constructor(){const e=new Pt,t=[];e.setAttribute("position",new kt(this.pos,3)),e.setAttribute("color",new kt(this.col,4));for(let n=0;n<Ys.N-1;n++)t.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);e.setIndex(t),this.mesh=new Te(e,new Bt({vertexColors:!0,transparent:!0,depthWrite:!1,side:ln})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}clear(){this.pts=[],this.amount=0}update(e,t,n,s,r){if((!s||this.pts[0]&&this.pts[0].distanceTo(e)>3)&&(this.pts=[]),r>0&&(this.pts.unshift(e.clone()),this.pts.length=Math.min(this.pts.length,Ys.N)),this.amount+=(me((t-11)/10,0,1)-this.amount)*Math.min(1,r*12),this.mesh.visible=this.pts.length>2&&this.amount>.02,!!this.mesh.visible){for(let o=0;o<Ys.N;o++){const a=this.pts[Math.min(o,this.pts.length-1)],l=this.pts[Math.min(o+1,this.pts.length-1)],c=1-o/(Ys.N-1),h=a.clone().sub(o+1<this.pts.length?l:this.pts[this.pts.length-2]).cross(n.clone().sub(a)).normalize().multiplyScalar(Ue.radius*.85*c);o+1>=this.pts.length&&h.set(0,0,0),this.pos.set([a.x+h.x,a.y+h.y,a.z+h.z,a.x-h.x,a.y-h.y,a.z-h.z],o*6);const u=c*c*.42*this.amount*me((a.distanceTo(n)-1.5)/3,0,1),f=this.hot,d=[1,.97-.38*f,.88-.78*f,u*(1+f*.7)];this.col.set([...d,...d],o*8)}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.color.needsUpdate=!0}}}const N2=.16,D2=i=>{const e=yx(i),t=i.width/2+1.6,n=-i.halfLength-1.4;return[[e.x,e.y,0,Math.PI/2],[-e.x,0,0,-Math.PI/2],[-t,0,n,.6],[t,0,n,-.6]].map(([s,r,o,a])=>({x:s,y:r,z:o,yaw:a}))},t0=i=>({pos:{x:i.x,y:i.y,z:i.z},vel:{x:0,y:0,z:0},face:{x:Math.sin(i.yaw),y:0,z:Math.cos(i.yaw)},dir:{x:0,y:0,z:1},grounded:!0,pose:"ready",poseTime:0,squat:-1,charge:0});function U2(i){i.floor?.target.dispose(),i.group.traverse(e=>{const t=e;t.geometry?.dispose();for(const n of[t.material??[]].flat()){for(const s of Object.values(n))s instanceof en&&s.dispose();n.dispose()}e instanceof ir&&e.dispose()})}class mc{scene=new B_;cam=new zn(62,1,.1,90);gl;showLanding=!0;high=!0;ready;venue;court=et;built=new Map;key;fills;hemi=new i1;overlays;hero=!1;studio=null;frame={near:0,turn:0};drift=0;grounded=[];athletes=[];asked=new Map;bodies=[];officials=[];stage=new gn;beat=0;post;ball;blob;landing=jo(.34,.022,16777215,.95,.14);target=jo(Fl,.06,16738842,1,.34);aim=new gn;aimMat=new Bt({color:16777215,transparent:!0,opacity:.95,depthTest:!1});showFlight=!1;flight=new Jm(300,4);meet=new Te(gf(Ue.radius*1.3,Ue.radius*.1,.12),pc(8381338,1));tint={path:new Se,now:new Se};pathApex=null;path=new Jm(100,4);pathEnd=new Te(gf(Ue.radius*1.1,Ue.radius*.1,.12),pc(16766586,1));gold=new Se(16766586);cover=jo(es.reach,.022,16766586,.85);lines=new gn;lit=new Te(new Ht(1,.09).rotateX(-Math.PI/2),to(16777215,.95));runway=new gn;takeoff=jo(.36,.03,8381338,1,.2);closing=jo(1,.022,16777215,.9);steps=[];arrow=new gn;streak=new Ys;look=new I(0,2,-2);shake=0;slowFrames=0;constructor(){const e=this.gl=new dE({antialias:!1,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=ca,e.toneMapping=Gf,document.body.prepend(e.domElement);const t=this.scene;t.add(this.stage);const n=this.key=new Xl;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=5,n.shadow.normalBias=.025,n.shadow.bias=-2e-4,Object.assign(n.shadow.camera,{left:-9,right:9,top:14,bottom:-14,near:1,far:18}),t.add(n),this.fills=[new Xl,new Xl],t.add(...this.fills,this.hemi),this.ball=new Te(new Ri(Ue.radius,48,32),uc()),pd(this.ball),this.ball.castShadow=!0,t.add(this.ball),this.blob=new Te(new cc(1,40).rotateX(-Math.PI/2),to(0,.45)),this.blob.position.y=.012,this.blob.renderOrder=3,t.add(this.blob),t.add(this.landing,this.target,this.streak.mesh,this.cover);for(const c of[-1,1]){const h=new Te(new Ht(1,.05).rotateX(-Math.PI/2),to(16185074,.9));h.position.set(0,.008,3*c),this.lines.add(h)}this.lit.position.set(0,.01,3),this.lit.renderOrder=2,this.lines.add(this.lit),t.add(this.lines);const s=(c,h,u,f)=>{const d=new Te(new Ht(c,h).rotateX(-Math.PI/2),this.aimMat);d.position.set(u,0,f),d.renderOrder=5,this.aim.add(d)};for(const c of[-1,1])s(.2,.028,c*.25,0),s(.028,.2,0,c*.25);const r=new Te(new cc(.035,20).rotateX(-Math.PI/2),this.aimMat);r.renderOrder=5,this.aim.add(r),this.aim.position.y=.03,t.add(this.aim);const o=new oo([[-.02,.5],[.02,.5],[.02,1.55],[.11,1.55],[0,1.8],[-.11,1.55],[-.02,1.55]].map(([c,h])=>new ae(c,h))),a=new Te(new vo(o).rotateX(-Math.PI/2),to(16777215,.75));a.renderOrder=3,this.arrow.add(a),t.add(this.arrow);const l=new vo(new oo([[-.18,-.08],[0,.1],[.18,-.08],[.18,-.03],[0,.15],[-.18,-.03]].map(([c,h])=>new ae(c,h)))).rotateX(-Math.PI/2);for(let c=0;c<4;c++){const h=new Te(l,to(8381338,.35+c*.15));h.renderOrder=3,this.steps.push(h),this.runway.add(h)}this.runway.add(this.takeoff,this.closing),t.add(this.runway);for(const c of[this.meet,this.pathEnd])c.material.depthTest=!1,c.renderOrder=5;t.add(this.path.mesh,this.flight.mesh,this.meet,this.pathEnd),this.cam.position.set(0,3,10),this.overlays=[this.landing,this.target,this.aim,this.arrow,this.path.mesh,this.pathEnd,this.flight.mesh,this.meet,this.runway,this.cover,this.lines],this.post=new AE(e,t,this.cam,()=>[...this.venue.crowd,...this.venue.far,this.venue.net.sheet,this.stage,this.blob,this.streak.mesh,...this.athletes.flatMap(c=>c.lines),...this.overlays]),this.ready=this.need(2).then(()=>Promise.all(L2.map(c=>dc.load(c)))).then(c=>{this.officials=c,c.forEach(h=>{this.stage.add(h.root),h.send(e)}),this.dress()}),addEventListener("resize",()=>this.resize())}need(e){const t=n=>{let s=this.asked.get(n);return s||this.asked.set(n,s=dc.load(pf[n]).then(r=>{this.athletes[n]=r,r.root.visible=!1,r.dress(this.venue?.mood.sand??!1),this.scene.add(r.root)})),s};return Promise.all([0,uf].flatMap(n=>Array.from({length:e},(s,r)=>t(n+r)))).then(()=>{})}inset=0;mode="close";head=new I;cut=!0;restart(){this.cut=!0,this.streak.clear()}setMode(e){this.mode=e,this.cut=!0,this.cam.fov=Wc[e].fov,this.cam.near=e==="first"?.05:.1,this.resize()}sharp=1.35;resize(){const e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,this.high?this.sharp:1);this.gl.setPixelRatio(n),this.gl.setSize(e,t),this.post.setSize(Math.floor(e*n),Math.floor(t*n)),this.venue.floor?.resize(e*n,t*n),this.cam.aspect=e/t,this.cam.setViewOffset(e,t,-this.inset/2,0,e,t),this.cam.updateProjectionMatrix()}setQuality(e){this.high=e,e&&(this.sharp=1.35),this.slowFrames=0,this.post.setFull(e),this.resize()}setCourt(e,t=this.court){const n=this.scene;if(this.venue&&n.remove(this.venue.group),t!==this.court){for(const a of this.built.values())U2(a.venue),a.env.dispose();this.built.clear(),this.court=t}let s=this.built.get(e);const r=s?.venue??Mr[e].make(t),o=r.mood;this.venue=r,n.add(r.group),n.background=new Se(o.sky),n.fog=new ed(...o.fog),this.gl.toneMappingExposure=o.exposure,this.key.color.set(o.key.color),this.key.intensity=o.key.power,this.key.position.set(...o.key.at),o.fills.forEach(([a,l,c,h,u],f)=>{this.fills[f].position.set(a,l,c),this.fills[f].intensity=h,this.fills[f].color.set(u)}),this.hemi.color.set(o.hemi[0]),this.hemi.groundColor.set(o.hemi[1]),this.hemi.intensity=o.hemi[2];for(const a of[this.landing,this.closing,this.arrow.children[0]])a.material.color.set(o.marks.main);this.aimMat.color.set(o.marks.main);for(const a of this.lines.children)a!==this.lit&&a.material.color.set(o.sand?1397408:16185074);this.tint.path.set(o.marks.main),this.tint.now.set(o.sand?o.marks.guide:1032778),this.meet.material.color.copy(this.tint.now);for(const a of[this.takeoff,...this.steps])a.material.color.set(o.marks.guide);if(this.steps.forEach((a,l)=>a.material.opacity=o.sand?.75+l*.08:.55+l*.15),this.blob.material.opacity=o.sand?.6:.45,!s){const a=[this.ball,this.blob,this.stage,this.streak.mesh,...this.overlays,...this.athletes.filter(Boolean).map(h=>h.root)],l=a.map(h=>h.visible);a.forEach(h=>h.visible=!1),n.environment=null;const c=new ka(this.gl);s={venue:r,env:c.fromScene(n,.03,.1,600,{position:new I(0,2.2,2)}).texture},c.dispose(),a.forEach((h,u)=>h.visible=l[u]),this.built.set(e,s)}n.environment=s.env,n.environmentIntensity=o.env,this.cam.far=o.sand?700:90,this.dress(),this.resize()}dress(){const e=this.venue.mood;this.athletes.forEach(t=>t.dress(e.sand)),this.officials.forEach((t,n)=>t.root.visible=n<e.officials)}setBall(e){this.ball.material=uc(e)}bump(e){this.shake=Math.max(this.shake,e)}onEvent(e){e.type==="touch"&&(this.bodies[e.player]?.touch(e.kind),this.streak.clear(),this.streak.hot=e.kind==="spike"?e.used:0),e.type==="surface"&&e.surface==="net"&&this.venue.net.hit(e.pos.x,e.pos.y,e.speed),e.type==="surface"&&e.surface==="floor"&&this.venue.puff?.(e.pos.x,e.pos.z,Math.min(1,e.speed/14))}cheer(e){this.venue.cheer(e)}draw(e,t,n,s,r,o,a){const l=t.ball,c=t.players[0],h={x:l.pos.x+l.vel.x*r,y:Math.max(Ue.radius,l.pos.y+l.vel.y*r),z:l.pos.z+l.vel.z*r},u=t.live||t.held!==null;this.ball.visible=this.blob.visible=u,this.ball.position.set(h.x,h.y,h.z);const f=bs(l.spin),d=f>.1?new I(l.spin.x/f,l.spin.y/f,l.spin.z/f):new I(1,0,0);this.ball.rotateOnWorldAxis(d,(f>.1?f:1.2)*s),this.blob.position.x=h.x,this.blob.position.z=h.z,this.blob.scale.setScalar(.11+h.y*.02);const p=t.live&&this.showLanding?e.standSpot(a.yaw):null,x=this.showLanding&&c.grounded?e.spikeGuide():null;if(this.runway.visible=!!x,x){const y=-Math.atan2(x.takeoff.x-x.start.x,-(x.takeoff.z-x.start.z));this.steps.forEach((b,w)=>{const _=w/4;b.position.set(x.start.x+(x.takeoff.x-x.start.x)*_,.016,x.start.z+(x.takeoff.z-x.start.z)*_),b.rotation.y=y});for(const b of[this.takeoff,this.closing])b.position.x=x.takeoff.x,b.position.z=x.takeoff.z;this.closing.visible=x.jumpIn>0&&x.jumpIn<2,this.closing.visible&&this.closing.scale.set(.36+x.jumpIn*1.6,1,.36+x.jumpIn*1.6)}if(this.landing.visible=!!p&&!x,p){this.landing.position.x=p.x,this.landing.position.z=p.z;const y=l.wobble?Ct(l,Ot.height)?.t??0:0;this.landing.scale.setScalar(1+Math.min(1.6,y*1.4)*Math.min(1.5,Math.abs(l.wobble)))}this.lines.visible=!!e.attackLine,this.lines.scale.x=t.court.width,this.lit.visible=e.attackLine==="lit"||e.attackLine==="over",this.lit.material.color.setHex(e.attackLine==="over"?16734789:1616127),this.target.visible=!!e.target,e.target&&(this.target.position.x=e.target.x,this.target.position.z=e.target.z),this.cover.visible=t.live&&h.z<0&&_c(c),this.cover.scale.setScalar(tr(c).reach/es.reach),this.cover.position.x=c.pos.x,this.cover.position.z=c.pos.z,this.aim.visible=!!n,n&&(this.aim.position.x=n.x,this.aim.position.z=n.z,this.aim.scale.setScalar(n.loose?1.8:1)),this.arrow.visible=this.mode==="wide",this.arrow.position.set(c.pos.x,.02,c.pos.z),this.arrow.rotation.y=-(c.pose==="hands"?Nf(c.pos,c.team,c.dir,c.power):a.yaw);const m=this.cast(t.players.map(y=>y.team),e.liberos);this.bodies=m.map(y=>this.athletes[y.slot]),this.bodies.forEach((y,b)=>y?.wear(m[b].kit));const g=this.studio&&this.bodies[0];this.athletes.forEach(y=>y.root.visible=g?y===g:this.bodies.includes(y)),this.stage.visible=!g,this.bodies.forEach((y,b)=>{const w=t.players[b];y&&(!g||y===g)&&(g?this.pose(y,s):y.update(w,u?h:{x:0,y:1.6,z:-3},t.live,s),y.send(this.gl))});const v=this.beat++%Math.max(1,this.officials.length),M=this.officials[v];M&&(M.update(t0(D2(this.court)[v]),u?h:{x:0,y:1.5,z:0},!1,this.beat<=8?1:s*this.officials.length),M.send(this.gl)),t.players.forEach((y,b)=>{y.grounded&&this.grounded[b]===!1&&this.venue.puff?.(y.pos.x,y.pos.z,.3),y.pose==="dive"&&y.poseTime<.5&&y.grounded&&this.beat%5===0&&this.venue.puff?.(y.pos.x+y.face.x*.5,y.pos.z+y.face.z*.5,.25),this.grounded[b]=y.grounded}),this.venue.update(s),this.venue.scoreboard(o,e.board.big,e.board.small),this.mode==="wide"?this.wideCamera(t,h,a,s):this.lookCamera(c,a,s),this.debug&&(this.cam.position.set(...this.debug.from),this.cam.lookAt(...this.debug.to)),this.drawPath(t,c),this.drawFlight(t,c,e.next,h),this.studio?this.portrait():this.hero?this.showcase(s):this.ball.castShadow=!this.venue.mood.sand,this.streak.update(this.ball.position,bs(l.vel),this.cam.position,t.live,s),this.venue.floor?.render(this.gl,this.scene,this.cam,[...this.overlays,this.blob,this.streak.mesh,this.stage,...this.venue.crowd,...this.hero?[this.ball]:[]],this.high),this.mode==="first"&&!this.hero&&!this.studio&&(this.bodies[0]?.showHead(!1),this.bodies[0]?.send(this.gl)),this.post.render(),this.bodies[0]?.showHead(!0)}offscreen(){if(!this.ball.visible)return null;const e=this.ball.position.clone().applyMatrix4(this.cam.matrixWorldInverse),t=e.z>-.1,n=this.ball.position.clone().project(this.cam),s=this.inset,r=innerWidth,o=innerHeight,a=(n.x+1)/2*r,l=(1-n.y)/2*o;if(!t&&a>s+8&&a<r-8&&l>8&&l<o-8)return null;const c=(s+r)/2,h=o/2;let u=e.x,f=-e.y;t&&Math.abs(u)<.3&&Math.abs(f)<.3&&(f=1);const d=Math.min(((r-s)/2-46)/Math.abs(u||1e-6),(o/2-46)/Math.abs(f||1e-6));return{x:c+u*d,y:h+f*d,angle:Math.atan2(f,u)}}people=new Map;roles={key:"",list:[]};cast(e,t=[]){const n=JSON.stringify([e,t,[...this.people]]);return n!==this.roles.key&&(this.roles={key:n,list:Dx(e,t,this.people)}),this.roles.list}static SPOT={x:0,z:4.2};pose(e,t){const n=this.studio,s=mc.SPOT,r=1-Math.exp(-t*7);this.frame.turn+=(n.turn-this.frame.turn)*r,this.frame.near+=((n.face?1:0)-this.frame.near)*r;const o=this.frame.turn;e.update(t0({...s,y:0,yaw:o}),{x:s.x+Math.sin(o)*4,y:1.72,z:s.z+Math.cos(o)*4},!1,t)}portrait(){const e=this.frame.near,t=this.cam,n=mc.SPOT,s=4.7+(1.75-4.7)*e,r=1.02+(1.7-1.02)*e;t.fov!==30&&(t.fov=30,t.updateProjectionMatrix()),t.position.set(n.x,r+.12,n.z+s),t.up.set(0,1,0),t.lookAt(n.x,r,n.z),t.updateMatrixWorld(),this.ball.visible=!1;for(const o of[this.blob,this.streak.mesh,...this.overlays])o.visible=!1}setStudio(e){!!this.studio!==e&&(this.studio=e?{turn:.4,face:!1}:null,this.frame={near:0,turn:.4},this.setMode(this.mode))}showcase(e){this.drift+=e;const t=.5+Math.sin(this.drift*.11)*.55,n=this.cam;n.fov!==48&&(n.fov=48,n.updateProjectionMatrix()),n.position.set(Math.sin(t)*13.5,3.1+Math.sin(this.drift*.17)*.4,Math.cos(t)*13.5),n.up.set(0,1,0),n.lookAt(0,1.75,-1),n.updateMatrixWorld(),this.ball.visible=!0,this.ball.castShadow=!1,this.ball.position.copy(n.localToWorld(new I(.36,-.17,-1.05))),this.ball.rotateOnWorldAxis(new I(.25,1,0).normalize(),e*.7);for(const s of[this.blob,this.streak.mesh,...this.overlays])s.visible=!1}setHero(e){this.hero=e,this.setMode(this.mode),e&&this.streak.clear()}drawFlight(e,t,n,s){const r=this.showFlight&&!this.hero&&(t.pose!=="serve"||n==="float"&&!t.swung&&t.poseTime<rn.contactAt-At.swing)?Py(e,t,n):null,o=r?.points.at(-1)?.at,a=!!r&&!!o&&(n!==null||o.z>0);if(this.flight.mesh.visible=a,this.meet.visible=a&&!!r.meet,!a)return;const l=[];for(const c of r.points){const h=Math.hypot(c.at.x-s.x,c.at.y-s.y,c.at.z-s.z)-Ue.radius*1.2,u=Math.hypot(c.at.x-o.x,c.at.y-o.y,c.at.z-o.z),f=me(h/.5,0,1)*me(u/.6,0,1);l.push(c.now?{at:c.at,color:this.tint.now,width:4.2,alpha:me(h/.1,0,1)}:{at:c.at,color:this.tint.path,width:1.8,alpha:f*(n&&!c.after?.9:.35)})}this.flight.draw(l,this.cam,innerHeight),r.meet&&this.face(this.meet,r.meet)}face(e,t){e.position.set(t.x,t.y,t.z),e.quaternion.copy(this.cam.quaternion),e.scale.setScalar(me(e.position.distanceTo(this.cam.position)/2.2,.12,1.2))}drawPath(e,t){const n=this.pathApex!==null&&e.live&&t.pose==="hands"&&t.cooldown<=0;if(this.path.mesh.visible=this.pathEnd.visible=n,!n)return;const s=Tv(e,t,this.pathApex,.025);this.path.draw(s.map((r,o)=>({at:r,color:this.gold,width:2.4,alpha:.95*me(o/6,0,1)})),this.cam,innerHeight),this.face(this.pathEnd,s[s.length-1])}lookCamera(e,t,n){const s=this.cam,r=t.dir;this.shake*=Math.exp(-n*14);const o=this.shake*.35*Math.sin(performance.now()*.09);if(this.mode==="first"){const a=e.pose==="dive"?-.14:N2,l=this.bodies[0]?.headAt(new I)??new I(e.pos.x,e.pos.y+1.7,e.pos.z);l.sub(new I(e.pos.x,e.pos.y,e.pos.z)),this.head.lerp(l,this.cut?1:1-Math.exp(-n*12)),s.position.set(e.pos.x+this.head.x-Math.sin(t.yaw)*a,e.pos.y+this.head.y+(e.pose==="dive"?.24:.1),e.pos.z+this.head.z+Math.cos(t.yaw)*a)}else{const a=t.camera(e.pos,this.mode);s.position.set(a.x,a.y,a.z)}this.cut=!1,this.mode==="close"&&(r.y-=t.tilt),s.up.set(0,1,0),s.lookAt(s.position.x+r.x+o*.2,s.position.y+r.y+o*.15,s.position.z+r.z)}wideCamera(e,t,n,s){const r=e.players[0],o=e.ball,a=this.cut?1:1-Math.exp(-s*9),l=this.cam.position,c=e.live&&bs(o.vel)>1?me(t.z+3.2-(r.pos.z+5),0,5):0,h=new I(r.pos.x*.92,2.9+n.up+r.pos.y*.45+c*.12,r.pos.z+5*n.away+c);l.lerp(h,c>0?1-Math.exp(-s*6):a);const u=Kn.degToRad(this.cam.fov/2),f=10,d=-.1-n.tilt;let p=d,x=me(n.yaw*.2,-.15,.15);if(e.live&&t.z<l.z-.6){const g=l.z-t.z,v=Math.atan2(t.y-l.y,Math.hypot(g,t.x-l.x)),M=Math.atan2(t.x-l.x,g);p=me(Math.max(p,v-u*.78),d,.42);const y=Math.atan(Math.tan(u)*this.cam.aspect)*.8;x=me(x,M-y,M+y)}this.look.lerp(new I(Math.tan(x)*f,Math.tan(p)*f,-f),1-Math.exp(-s*7)),this.shake*=Math.exp(-s*14);const m=this.shake*Math.sin(performance.now()*.09);this.cam.lookAt(l.x+this.look.x+m,l.y+this.look.y+m*.7,l.z+this.look.z),this.cut=!1}debug=null;pace=1/60;trial=null;capped=!1;get framePace(){return this.pace}watch(e){if(this.pace+=(e-this.pace)*.03,this.trial){if(this.high)return this.trial=null,!1;if(++this.trial.frames<120)return!1;const t=this.pace<this.trial.before*.85;return this.trial=null,t?!1:(this.capped=!0,this.setQuality(!0),!0)}return!this.high||this.capped||(this.slowFrames=e>.019?this.slowFrames+1:Math.max(0,this.slowFrames-2),this.slowFrames<150)?!1:(this.slowFrames=0,this.sharp>1.1&&devicePixelRatio>1?(this.sharp=1.1,this.resize(),!1):(this.trial={before:this.pace,frames:0},this.setQuality(!1),!0))}}const D=i=>document.getElementById(i),Xn=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},yd=i=>{try{return localStorage.getItem(i)}catch{return null}},kx=i=>yd(i)??"",rs=(i,e,t)=>{const n=yd(i);return n!==null&&Object.hasOwn(e,n)?n:t},_d=i=>{try{const e=JSON.parse(yd(i)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}},Es=i=>[...document.querySelectorAll(`#${i} button`)],Yt=(i,e,t)=>Es(i).forEach(n=>n.setAttribute("aria-pressed",String(n.dataset[e]===t))),Rt=(i,e="")=>Object.assign(document.createElement(i),{textContent:e});function Tn(i,e,t,n,...s){const r=Rt("button");r.append(...s),r.dataset[e]=t,r.onclick=n,D(i).append(r)}const yr={easy:"Easy",normal:"Normal",hard:"Hard"},n0={face:"Face",front:"Front",back:"Back"};class O2{constructor(e,t){this.view=e,this.onChange=t;const n=(o,a)=>{for(const[l,c]of Object.entries(a))Tn(`p-${o}`,"k",l,()=>this.pick(o,l),typeof c=="string"?c:c.title)},s=(o,a)=>{for(const[l,c]of Object.entries(a)){const h=Rt("i");h.style.background=c.color,Tn(`p-${o}`,"k",l,()=>this.pick(o,l),h);const u=Es(`p-${o}`).at(-1);u.title=c.title,u.setAttribute("aria-label",c.title)}};n("hair",Zl),s("hairColor",Sa),s("skin",Rc),s("eyeColor",Cc),n("face",Pc),n("eyes",Lc);for(const o of Object.keys(n0))Tn("p-side","s",o,()=>this.look(o),n0[o]);this.name.oninput=()=>{const o=W0(this.name.value);o!==this.name.value&&(this.name.value=o),this.look("back"),this.set({...this.now,name:o.trimEnd()})},this.number.oninput=()=>{this.number.value=this.number.value.replace(/\D/g,"").slice(0,2);const o=X0(this.number.value);this.look("back"),o&&this.set({...this.now,number:o})},this.number.onblur=()=>{this.number.value=String(this.now.number)},this.name.onfocus=this.number.onfocus=()=>this.look("back"),D("p-random").onclick=()=>{this.set(ty(this.now)),this.look("face")};const r=e.gl.domElement;r.addEventListener("pointerdown",o=>{e.studio&&r.setPointerCapture(o.pointerId)}),r.addEventListener("pointermove",o=>{e.studio&&r.hasPointerCapture(o.pointerId)&&(e.studio.turn+=o.movementX*.012,Yt("p-side","s",""))}),this.show()}view;onChange;now=vs({...Xs,..._d("player")});name=D("p-name");number=D("p-number");opened(){this.name.value=this.now.name,this.number.value=String(this.now.number),this.look("front"),Es("p-side")[1].focus()}pick(e,t){this.set(vs({...this.now,[e]:t})),this.look("face")}set(e){this.now=e,Xn("player",JSON.stringify(e)),this.show(),this.onChange(e)}show(){for(const r of["hair","hairColor","skin","eyeColor","face","eyes"])Yt(`p-${r}`,"k",this.now[r]);const{name:e,number:t,hair:n,hairColor:s}=this.now;D("badge").textContent=String(t),D("badge").style.borderColor=Sa[s].color,D("playername").textContent=`Your player: ${e?`${e}, `:""}no. ${t}, ${Zl[n].toLowerCase()} hair`}look(e){const t=this.view.studio;if(!t)return;Yt("p-side","s",e);const n=e==="back"?Math.PI+.25:.35;t.face=e==="face",t.turn+=Math.atan2(Math.sin(n-t.turn),Math.cos(n-t.turn))}}const i0=[["Points","Kills, aces, blocks and anything else that won a point",k0],["Kills","Attacks that won the point, out of all attacks",i=>i.attacks?`${i.kills}/${i.attacks}`:0],["Aces","Serves that won the point",i=>i.aces],["Blocks","Blocks that won the point",i=>i.blocks],["Digs","Attacks kept off the floor",i=>i.digs],["Assists","Sets and passes that led straight to a kill",i=>i.assists],["Errors","Points lost by their own touch",i=>i.errors]],Zh=i=>i.n?`${Math.round(100*i.quality/i.n)}%`:"-",s0=i=>i?I0(i):"-";function k2(i,e,t,n,s){const r=e.lines[0],o=(f,d)=>{const p=Rt("div");return p.append(Rt("b",String(f)),Rt("span",d)),p},a=Rt("div");a.className="tiles",a.append(o(k0(r),"points"),o(r.attacks?`${r.kills} of ${r.attacks}`:"-","spikes won"),o(r.digs,"digs"),o(Zh(r.contact.spike),"spike contact"),o(Zh(r.contact.pass),"pass contact"),o(Zh(r.contact.set),"set contact"),o(s0(r.fastest.spike),"fastest spike"),o(s0(r.fastest.serve),"fastest serve"));const l=Rt("table");for(const f of[0,1]){const d=Rt("tbody"),p=Rt("tr"),x=Rt("th",`${n[f]}  ${s[f]}`);x.scope="rowgroup",d.className=f?"them":"us",p.append(x);for(const[g,v]of i0){const M=Rt("th",g);M.title=v,M.scope="col",p.append(M)}d.append(p);const m=(g,v,M)=>{const y=Rt("tr"),b=Rt("th",g);b.scope="row",y.className=M,y.append(b,...i0.map(([,,w])=>Rt("td",String(w(v))))),d.append(y)};e.lines.forEach((g,v)=>{v<e.lines.length/2==(f===0)&&m(t(v),g,v?"":"me")}),m("Team",e.team(f),"sum"),l.append(d)}const c=`Longest rally: ${e.longest} touches.`,h=`Points from the other side's mistakes: ${e.given[0]} for you, ${e.given[1]} for them.`,u=Rt("p",(e.partial?"Counted since you joined. ":"")+(e.rallies?`${c} ${h}`:"Stats fill in as points are played."));i.replaceChildren(a,l,u)}class F2{last=null;swing=null;air=null;tried=null;now=null;near=null;ghost=null;over=!1;ballAge=0;reset(){this.last=this.swing=this.air=null,this.clear(),this.over=!1,this.ghost=null}clear(){this.tried=this.now=this.near=null}before(e,t,n,s){!t.easy||!e.live||t.pose==="serve"||e.held===t.id?this.ghost=null:(!this.ghost||t.grounded&&(t.cooldown>0||!this.tried&&t.pose!=="platform"&&t.pose!=="hands"))&&(this.ghost=structuredClone(t)),this.look(e,t,n),this.ghost&&Rv(e,this.ghost,s,qt)}look(e,t,n){const s=this.ghost?{x:t.pos.x-this.ghost.pos.x,z:t.pos.z-this.ghost.pos.z}:void 0,r=e.ball,o=r.vel;if(r.t<this.ballAge-.5&&(this.over=!1),this.ballAge=r.t,t.pose==="swing"&&!t.swung&&t.poseTime<=Ke.contactAt+qt){const g=ru(t);this.swing={x:r.pos.x-g.x,z:r.pos.z-g.z,clean:uo(e,t)/hi(t),reach:Ke.radius/hi(t),yaw:t.aim,help:s}}if(t.grounded)this.air=null;else if(t.charge>0&&e.live){const g=ru(t),v=Math.hypot(r.pos.x-g.x,r.pos.y-g.y,r.pos.z-g.z);(!this.air||v<this.air.d)&&(this.air={x:r.pos.x-g.x,z:r.pos.z-g.z,d:v,clean:uo(e,t)/hi(t),reach:Ke.radius/hi(t),yaw:n,help:s})}if(!e.live||this.over)return this.clear();if(t.cooldown>0)return;const a=t.pose==="platform"||t.pose==="hands"||t.pose==="dive";if(a&&(this.tried=t.pose==="platform"?"pass":t.pose==="hands"?"set":"dive"),!this.tried||!t.grounded)return;const l=this.tried==="pass"?Ot:this.tried==="set"?He:Fn,c=r.pos.x+o.x*qt-t.pos.x,h=r.pos.y+o.y*qt-l.height,u=r.pos.z+o.z*qt-t.pos.z,f=Math.hypot(c,u),d=this.tried==="pass"&&f>.3,p=d?c/f:t.face.x,x=d?u/f:t.face.z;this.now={x:c-p*l.forward,z:u-x*l.forward,clean:(Lf(e,t,this.tried!=="set")+.02)/hi(t),reach:l.radius/hi(t),yaw:n,help:s};const m=Math.hypot(this.now.x,h,this.now.z);(!this.near||m<this.near.d)&&(this.near={...this.now,d:m,up:a})}after(e){let t=null;for(const n of e)if(!(n.type==="touch"&&n.fix)){if(n.type==="touch"){const s=n.kind==="serve"&&!!this.swing,r=n.kind==="spike"||n.kind==="tip"||s,o=r?this.swing:this.now;n.player===0&&o&&(r||n.kind==="pass"||n.kind==="set")&&(this.last={...o,kind:n.note==="Diving save"?"dive":s?"jump serve":n.kind,quality:n.quality,note:n.note}),n.player===0&&(this.swing=null),this.clear(),this.over=!1}else if(n.type==="whiff"&&n.player===0&&this.swing)this.last={...this.swing,kind:"spike",quality:0,note:n.note,miss:n.note},this.swing=null;else if(n.type==="unreleased"&&n.player===0&&this.air)this.last={...this.air,kind:"spike",quality:0,note:"",miss:"Never released"};else if(n.type==="surface"&&n.surface==="floor"){if(this.tried&&this.near&&n.pos.z>0&&!this.over){const s=this.near,r=Math.hypot(s.x,s.z)<s.reach,o=r&&!s.up?"Arms down too soon":"Missed";this.last=t={...s,kind:this.tried,quality:0,note:"",miss:o}}this.clear(),this.over=!0}}return t}}let $e=null,Fa,As,Fx=1;function z2(i){Fx=i,$e&&As.gain.setTargetAtTime(i,$e.currentTime,.02)}function zx(){if($e){$e.resume();return}$e=new AudioContext,As=$e.createGain(),As.gain.value=Fx,As.connect($e.destination),Fa=$e.createBuffer(1,$e.sampleRate*1.5,$e.sampleRate);const i=Fa.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}function $l(i,e,t,n=.12,s=0){if(!$e)return;const r=$e.createStereoPanner();r.pan.value=s,r.connect(As);const o=$e.currentTime,a=$e.createOscillator(),l=$e.createGain();if(a.frequency.setValueAtTime(e*1.8,o),a.frequency.exponentialRampToValueAtTime(e,o+.05),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(l).connect(r),a.start(o),a.stop(o+n),t<=0)return;const c=$e.createBufferSource(),h=$e.createBiquadFilter(),u=$e.createGain();c.buffer=Fa,h.type="bandpass",h.frequency.value=1500,h.Q.value=.7,u.gain.setValueAtTime(t,o),u.gain.exponentialRampToValueAtTime(.001,o+.07),c.connect(h).connect(u).connect(r),c.start(o),c.stop(o+.08)}function B2(i){$e&&(i>1.2?[660,990]:[660]).forEach((e,t)=>{const n=$e.currentTime+.04+t*.09,s=$e.createOscillator(),r=$e.createGain();s.type="sine",s.frequency.value=e,r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.06*Math.min(1,i),n+.015),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),s.connect(r).connect(As),s.start(n),s.stop(n+.36)})}function Bx(i){if(!$e)return;const e=$e.currentTime,t=$e.createBufferSource(),n=$e.createBiquadFilter(),s=$e.createGain();t.buffer=Fa,t.loop=!0,n.type="bandpass",n.frequency.setValueAtTime(700,e),n.frequency.linearRampToValueAtTime(1100,e+.4),n.Q.value=.6,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13*i,e+.25),s.gain.exponentialRampToValueAtTime(.001,e+1.2+i),t.connect(n).connect(s).connect(As),t.start(e),t.stop(e+1.3+i)}let eo=null;function H2(i){if(!$e)return;if(!i){eo&&(eo.g.gain.setTargetAtTime(0,$e.currentTime,.2),eo.s.stop($e.currentTime+1),eo=null);return}if(eo)return;const e=$e.createBufferSource(),t=$e.createBiquadFilter(),n=$e.createGain(),s=$e.createGain(),r=$e.createOscillator(),o=$e.createGain();e.buffer=Fa,e.loop=!0,t.type="lowpass",t.frequency.value=520,s.gain.value=.6,r.frequency.value=.12,o.gain.value=.4,r.connect(o).connect(s.gain),n.gain.setValueAtTime(0,$e.currentTime),n.gain.setTargetAtTime(.05,$e.currentTime,.8),e.connect(t).connect(s).connect(n).connect(As),e.start(),r.start(),eo={s:e,g:n}}function G2(){if(!$e)return;const i=$e.currentTime,e=$e.createGain(),t=$e.createOscillator(),n=$e.createGain();e.connect(As),e.gain.setValueAtTime(1e-4,i),e.gain.exponentialRampToValueAtTime(.05,i+.02),e.gain.setValueAtTime(.05,i+.22),e.gain.exponentialRampToValueAtTime(1e-4,i+.32),t.frequency.value=38,n.gain.value=90,t.connect(n),t.start(i),t.stop(i+.33);for(const s of[2350,2790]){const r=$e.createOscillator();r.type="triangle",r.frequency.value=s,n.connect(r.frequency),r.connect(e),r.start(i),r.stop(i+.33)}}class V2{constructor(e){this.host=e;for(const t of Object.keys(yr))Tn("cpus","c",t,()=>{const n=this.host();n&&(n.setLevel(t),Xn("cpu",t))},yr[t]);for(let t=2;t<=Ic;t++)Tn("teamsize","n",String(t),()=>{this.held=null,this.host()?.setSize(t),Xn("onlinesize",String(t))},`${t}v${t}`);Es("locks").forEach(t=>t.onclick=()=>this.host()?.setFree(t.dataset.f==="1")),D("shuffle").onclick=()=>{this.held=null,this.host()?.shuffle()}}host;held=null;shown=null;reset(){this.held=null}draw(e,t){this.shown={room:e,title:t};const{size:n,seats:s,you:r,host:o,free:a,levels:l}=e.lobby,c=this.host(),h=!!c||a;this.held!==null&&!s[this.held]&&(this.held=null),D("lobbytitle").textContent=t,D("bigcode").textContent=e.code;const u=d=>Rt("h3",`Team ${d+1}${ni(r,n)===d?" (yours)":""}`);D("seats").replaceChildren(u(0),u(1),...s.map((d,p)=>p%2*n+(p>>1)).map(d=>this.seat(e,d,c,h))),D("seathint").textContent=this.held!==null?`Moving ${s[this.held]}. Click where they should go.`:c?"Click a player, then their new spot. Or click an open spot to move there.":h?"Click any spot to move there.":"Only the host can change teams.",D("shuffle").hidden=D("lockrow").hidden=!c,Yt("locks","f",a?"1":"0");const f=new Set(l.filter((d,p)=>!s[p]));Yt("cpus","c",f.size===1?[...f][0]:"");for(const d of Es("cpus"))d.disabled=!c||!f.size;D("lobby").classList.toggle("six",n>2),D("lobby").classList.toggle("eight",n>3),Yt("teamsize","n",String(n));for(const d of Es("teamsize"))d.disabled=!c||s.filter(Boolean).length>+d.dataset.n*2;D("begin").hidden=!c,D("lobbywait").textContent=c?"The CPU plays any empty spots. Friends can join late.":`Waiting for ${s[o]??"the host"} to start.`}seat(e,t,n,s){const r=Rt("div"),{seats:o,levels:a}=e.lobby,l=Object.keys(yr);if(r.append(this.spot(e,t,n,s)),!o[t]){const c=Rt("button",yr[a[t]]);c.className="skill",c.disabled=!n,c.title=n?"Click to change this CPU player":"",c.setAttribute("aria-label",`CPU skill: ${yr[a[t]]}`),c.onclick=()=>n?.setLevel(l[(l.indexOf(a[t])+1)%l.length],t),r.append(c)}return r}spot(e,t,n,s){const{seats:r,you:o,pings:a}=e.lobby,l=r[t],c=Rt("button"),{held:h}=this;return c.className="spot",c.append(t===o?`${l} (you)`:l??"CPU",Rt("span",h!==null?t===h?"Click again to cancel":l?`Swap with ${l}`:"Put them here":this.status(e,t,!!n,s,a[t]))),c.classList.toggle("held",t===h),c.disabled=!s||!n&&t===o,c.setAttribute("aria-pressed",String(t===o)),c.onclick=()=>{if(!n)return e.move(t);if(h===null&&l)this.held=t;else{const u=h??o;if(this.held=null,u!==t)return n.arrange(u,t)}this.shown&&this.draw(this.shown.room,this.shown.title)},c}status(e,t,n,s,r){const{seats:o,players:a,you:l,host:c,easy:h}=e.lobby;if(!o[t])return s?"Click to move here":"Open spot";const f=t!==l&&!n&&s?"Click to swap":t!==c&&"Joined";return[`No. ${Dx(o.map((p,x)=>ni(x,e.lobby.size)),[],mf(a,c))[t].kit.number}`,t===c&&"Host",h[t]?"Easy contact":f,r!==null&&`${r} ms`].filter(Boolean).join(". ")}}const Qh=i=>`${Math.round(i)}%`;class W2{constructor(e,t){this.onUnits=t;for(const r of Object.keys(th))Tn("units","u",r,()=>{Xn("units",r),this.measure(r),this.onUnits()},th[r]);const n=rs("units",th,"metric");Yd(n),Yt("units","u",n),this.options={height:{min:-.4,max:1.6,usual:0,show:r=>Math.abs(r)<.05?"Normal":`${fo(Math.abs(r))} ${r>0?"higher":"lower"}`,set:r=>{e.up=r}},distance:{min:70,max:200,usual:100,show:Qh,set:r=>{e.away=r/100}},mouse:{min:25,max:350,usual:100,show:Qh,set:r=>{e.sensitivity=Ux*r/100}},sound:{min:0,max:100,usual:100,show:r=>r<1?"Off":Qh(r),set:r=>z2((r/100)**2)}};const s=_d("options");for(const r of this.names){const o=s[r];this.set(r,typeof o=="number"&&isFinite(o)?o:this.options[r].usual,!1),D(`o-${r}`).oninput=a=>{zx(),this.set(r,+a.target.value)}}D("o-sound").onchange=()=>$l(.5,105,.3),D("defaults").onclick=()=>this.names.forEach(r=>this.set(r,this.options[r].usual))}onUnits;options;now={};get names(){return Object.keys(this.options)}set(e,t,n=!0){const s=this.options[e],r=D(`o-${e}`),o=me(t,s.min,s.max);this.now[e]=o,s.set(o),r.value=String(o),D(`v-${e}`).textContent=s.show(o),r.setAttribute("aria-valuetext",s.show(o)),n&&Xn("options",JSON.stringify(this.now))}measure(e){Yd(e),Yt("units","u",e),this.set("height",this.now.height,!1)}mouseSpeed(e){this.set("mouse",this.now.mouse*e)}opened(e){this.camera(e),D(e?"o-mouse":"o-height").focus()}camera(e){for(const t of["height","distance"])D(`o-${t}`).disabled=e;D("firstnote").hidden=!e}}const ce=new mc,Hx=Object.keys(Ma);let Me,it=null,Ve=null,Nt=Ut(),Xc=!1,Qi=!1,Gn=!1,Vn=!0;const gs=new Set,Pr=new Set,St=()=>!!Ve?.game&&Me===Ve.game,qc=new Set;function Ii(){D("title").textContent=Me.title,D("goal").textContent=Me.goal,eA(),D("score").hidden=!!it,D("match").hidden=!it,it?(D("us").textContent=String(it.score[0]),D("them").textContent=String(it.score[1]),D("setcount").textContent=it.long?`Sets ${it.sets.join(" - ")}`:"",D("usdot").hidden=it.server>=it.size,D("themdot").hidden=it.server<it.size):D("score").innerHTML=`<b>${Me.board.big}</b><br>${Me.board.small.replace(/ {2,}/g,", ")}`,Gx(),D("foot").textContent=[`Set height ${fo(T0(Nt.apex))}`,Xc&&!St()&&"Half speed",St()&&Ve.ping!==null&&`Ping ${Ve.ping} ms${Ve instanceof Ya&&Ve.unsteady?", unsteady connection":""}`,!ce.high&&"Fast graphics (G for full)",it&&(sv()?"All aids on (L to turn off)":"L for all aids"),Uo&&"Easy contact",Qi&&"Demo playing (B to take over)",St()?"Esc for menu":"Esc to pause"].filter(Boolean).join("   ")}let _r=null;function Gx(){const i=it?.formation??[];if(D("spots").hidden=!it||!i.length&&!_r,D("spots").classList.toggle("live",it?.phase==="rally"),!it)return;const{width:e,halfLength:t}=Me.w.court,n=12,s=1.6,r=e/2+s,o=t+s,a=x=>[(x.x+r)*n,(x.z+o)*n].map(m=>+m.toFixed(1)),l=D("spotmap");l.setAttribute("viewBox",`0 0 ${2*r*n} ${2*o*n}`),D("spots").classList.toggle("big",i.length>5);const c=i.find(x=>x.id===0),[h,u]=a({x:-e/2,z:-t}),f=a({x:0,z:0})[1],d=c?.then?`<path class="then" d="M${a(c)}L${a(c.then)}"/><circle class="then" r="18" cx="${a(c.then)[0]}" cy="${a(c.then)[1]}"/>`:"";l.innerHTML=`<rect x="${h}" y="${u}" width="${e*n}" height="${2*t*n}"/><path class="net" d="M${h-6} ${f}H${h+e*n+6}"/>${d}`+i.map(x=>{const m=x.id===0?"you":Me.liberos?.includes(x.id)?"lib":"",g=x.id===0?"You":x.role??Vx(x.id);return`<g transform="translate(${a(x)})" class="${m}"><circle r="15"/><text>${g}</text></g>`}).join("")+(_r?X2(_r,a,r-.8,o-.8):"");const p=_r?q2(_r):"";D("landed").textContent=p,l.setAttribute("aria-label",`The court from above${p&&`. Last ball, ${p}`}`)}function X2({path:i,winner:e},t,n,s){const r=i[i.length-1],o=`M${i.map(t).join("L")}`,[a,l]=t({x:me(r.x,-n,n),z:me(r.z,-s,s)}),c=i.slice(0,-1).map(u=>`<circle r="4" cx="${t(u)[0]}" cy="${t(u)[1]}"/>`).join(""),h=`M${a-6} ${l-6}l12 12m0 -12l-12 12`;return`<g class="shot ${e===0?"won":"lost"}"><path class="edge" d="${o}"/><path d="${o}"/>${c}<path class="edge cross" d="${h}"/><path class="cross" d="${h}"/></g>`}function q2({reason:i,by:e,path:t}){const n=Me.w.court,s=t[t.length-1],r=Math.max(Math.abs(s.x)-n.width/2,Math.abs(s.z)-n.halfLength)-Ue.radius,o=(i==="Out"||i==="Serve out")&&r>0?`${i} by ${jl(r)}`:i;return e<0?o:`${Wx(e)}: ${o}`}const Vx=i=>ce.cast(Me.w.players.map(e=>e.team),Me.liberos)[i].kit.number;function Wx(i){const e=it,t=Vx(i),n=St()?Ve.lobby.seats:null,s=e.roleOf?.(i);return i===0?"You":n?n[O0(i,Ve.lobby.host,Ve.lobby.you,e.size)]??`CPU ${t}`:`${s?po[s].title:"No."} ${t}`}function Do(){D("spots").style.left=D("keys").hidden?"20px":"288px",D("spots").style.top=D("keys").hidden?"76px":"14px",ce.inset=Vn||Yc?innerWidth<900?0:520:D("keys").hidden||innerWidth<900?0:280,D("call").style.paddingLeft=D("match").style.paddingLeft=D("say").style.paddingLeft=`${ce.inset}px`,D("foot").style.left=ce.inset?"288px":"20px",D("radar").style.left=`calc(50% + ${ce.inset/2-370}px)`,D("cue").style.left=`calc(50% + ${ce.inset/2}px)`,D("height").style.right=`calc(50% - ${ce.inset/2+160}px)`,D("boost").style.left=D("last").style.left=`calc(50% + ${ce.inset/2+300}px)`,D("power").style.right=`calc(50% - ${ce.inset/2+290}px)`,D("meter").style.left=`calc(50% + ${ce.inset/2+310}px)`,ce.venue&&ce.resize()}addEventListener("resize",Do);Do();const gc=new F2,li=new Ry;let sr=!0,Ls=!0,Xx=0;const eu={early:.42,late:.16},Jo=i=>me((i+eu.early)/(eu.early+eu.late),0,1)*100,$2=i=>i.clean?"good":i.percent>=50?"ok":"bad",xf=i=>{if(i.held)return"Held too long";const e=Math.round(Math.abs(i.error)*1e3);return e<8?"Perfect":`${e} ms ${i.error<0?"early":"late"}`};function Y2(){const i=li.result,e=li.toIdeal!==null&&Me.involved;if(D("meter").classList.toggle("off",!sr||!(e||i||li.jumpedEarly)),D("meter").classList.toggle("past",!e),!e&&!i){li.jumpedEarly&&(D("read").className="bad",D("pct").textContent="",D("ms").textContent="Jumped too early");return}const t=Jo(e?-li.toIdeal:i.error);D("fill").style.height=D("needle").style.bottom=`${t}%`,D("ideal").style.bottom=`${Jo(0)}%`,D("zone").style.bottom=`${Jo(-li.clean)}%`,D("zone").style.height=`${Jo(li.clean)-Jo(-li.clean)}%`,D("read").className=i&&!e?$2(i):"",D("pct").textContent=i&&!e?`${i.percent}%`:"",D("ms").textContent=i&&!e?xf(i):""}const on=new Ox,Yl=Object.keys(Wc);function Md(i){ce.setMode(i),Xn("view",i),Yt("views","v",i)}const xc=new W2(on,()=>{Ii(),xs(),it&&Ed()});let ti=null,r0="close";const K2=new Ox,qx=new Map;function $x(i){const e=ti;if(ti=i&&new Qv(i),D("film").hidden=!ti,!ti&&!e)return;e||(r0=ce.mode);const t=ti??Me;D("filmtip").textContent=ti?.tip??"",ce.court!==t.w.court&&ce.setCourt(Lr.now,t.w.court),ti&&ce.need(ti.w.players.length/2).catch(()=>{}),ce.setMode(ti?"wide":r0),ce.restart()}const Yx=matchMedia("(prefers-reduced-motion: reduce)"),Rs=[...document.querySelectorAll("#pages article")],Kx=i=>i.dataset.films.split(" ");let So=Rs[0];function jx(i,e=!0){So.querySelectorAll("[data-for]").forEach(t=>t.hidden=t.dataset.for!==i),$x(e?i:null),So.querySelectorAll("[data-film]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.film===i)))}function $c(i){So=i,Rs.forEach(t=>t.hidden=t!==i);for(const t of Es("topics"))t.dataset.to===i.dataset.topic?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current");D("pages").scrollTop=0;const e=Rs[Rs.indexOf(i)+1];D("guidenext").hidden=!e,D("guidenext").textContent=`Next: ${e?.dataset.topic}`,jx(Kx(i)[0],!Yx.matches)}for(const i of Rs){const{topic:e,group:t}=i.dataset;t&&D("topics").append(Rt("h2",t)),Tn("topics","to",e,()=>$c(i),e);const n=Kx(i),s=Rt("div");s.className="row seg films";for(const r of n){const o=Rt("button",Jl[r].label);o.dataset.film=r,o.onclick=()=>jx(r,ti?.name!==r),s.append(o)}(n.length>1||Yx.matches)&&i.querySelector("h2").after(s)}D("guidenext").onclick=()=>$c(Rs[Rs.indexOf(So)+1]);D("topics").onkeydown=i=>{const e=i.code==="ArrowDown"?1:i.code==="ArrowUp"?-1:0,t=Rs[Rs.indexOf(So)+e];e&&(i.preventDefault(),t&&$c(t),D("topics").querySelector("[aria-current]").focus())};for(const i of["W","A","S","D","Shift","Space","Left click","F"]){const e=Rt("kbd",i);qx.set(i,e),D("filmkeys").append(e)}function j2(i,e){const{events:t,again:n}=i.play(e);n&&ce.restart(),t.forEach(a=>ce.onEvent(a));for(const[a,l]of Object.entries(i.keys))qx.get(a).classList.toggle("on",l);const{showLanding:s,showFlight:r,pathApex:o}=ce;Object.assign(ce,{showLanding:!0,showFlight:!0,pathApex:null}),ce.draw(i,i.w,null,i.over?0:e*hu,0,i.title,K2),Object.assign(ce,{showLanding:s,showFlight:r,pathApex:o})}let Yc=null;function Ur(i){Yc=i;const e=i!==null;for(const t of["settings","guide","looks","player"])D(t).hidden=t!==i;document.body.classList.toggle("setting",e),document.body.classList.toggle("making",i==="player"),ce.setHero(Vn&&(!e||i==="looks")),ce.setStudio(i==="player"),D("pause").hidden=e||Gn||Vn,D("home").hidden=e||!Vn||!!Ve,D("lobby").hidden=e||!Vn||!Ve,Do(),i==="guide"?($c(So),D("topics").querySelector("[aria-current]").focus()):$x(null),i==="settings"&&xc.opened(ce.mode==="first"),i==="player"&&jc.opened()}function J2(){const{team:i,level:e,from:t}=Me.w.boost,n=i===0&&e>.15&&Me.w.live;D("boost").classList.toggle("off",!n),n&&(D("b1").style.width=`${Math.min(1,e)*100}%`,D("b2").style.width=`${Math.max(0,e-1)*100}%`,D("btext").textContent=`${t==="pass"?"Set":"Spike"} boost${e>1.2?" x2":""}`)}let o0=0;function Ms(i,e,t){D("word").textContent=i,D("word").className=t,D("detail").textContent=e,D("call").classList.add("on"),clearTimeout(o0),o0=window.setTimeout(()=>D("call").classList.remove("on"),1100)}let Jt=null;function xs(){D("last").hidden=!Jt,Jt&&(D("lkind").textContent=`Last ${Jt.kind}`,D("lout").textContent=Jt.outcome,D("lout").className=Jt.tone,D("llines").replaceChildren(...Jt.lines.map(i=>Rt("div",typeof i=="string"?i:i()))))}let zi="",Gi=null;async function Z2(){const i=D("play"),e=Li(vn)?wi:2,t=()=>e===(Li(vn)?wi:2),n=Promise.all([ce.ready,ce.need(e)]),s=setTimeout(()=>{t()&&(i.disabled=!0,i.textContent="Loading...")},0);try{await n,t()&&(i.disabled=!1,i.textContent="Play")}catch(r){i.disabled=!0,i.textContent=`Could not load: ${r instanceof Error?r.message:"try again"}`}finally{clearTimeout(s)}}const Li=i=>i==="easy"||i==="normal"||i==="hard";let vn="easy",Sd="easy";const vf={match:"Match",practice:"Practice",online:"Online"};function za(i){for(const e of Object.keys(vf))D(`${e}mode`).hidden=e!==i;Yt("modes","m",i),D("play").hidden=i==="online"}function Q2(i){za(i),i==="match"&&!Li(vn)&&Zn(Sd),i==="practice"&&Li(vn)&&Zn("spike")}const Jx=Object.fromEntries(B0.map(i=>[i,`${i}v${i}`])),yf={rotate:"Take turns setting",setter:"Always setter"},_f={quick:"One set to 21",best:"Best of 3 sets"};let wi=+rs("size",Jx,"2"),bd=rs("role",po,"outside"),wd=rs("length",_f,"quick"),Td=rs("job",yf,"rotate"),Uo=rs("contact",{easy:1,normal:1},"normal")==="easy";function Ed(i=!!it){if(D("stats").hidden=!i,D("box").classList.toggle("wide",i),!i||!it)return;const e=it;for(const t of["stats","results"])k2(D(t),e.tally,Wx,["Your team",St()?"Their team":"CPU"],e.long?e.sets:e.score)}const Ad=(i,e)=>{D("headline").textContent=i,D("resume").textContent=e},Ba={drill:{spot:!0,path:!0},match:{spot:!1,path:!1}};{const i=_d("aids");for(const e of["drill","match"])for(const t of["spot","path"]){const n=i[e]?.[t];typeof n=="boolean"&&(Ba[e][t]=n)}typeof i.meter=="boolean"&&(sr=i.meter)}const Zx=["meter","path","spot","slow"],Mf=i=>D(`a-${i}`);function eA(){const i={meter:sr,path:Ls,spot:ce.showLanding,slow:Xc};for(const e of Zx)Mf(e).checked=i[e];D("aidsfor").textContent=it?"Aids in matches":"Aids in drills"}for(const i of Zx)Mf(i).onchange=()=>{const e=Mf(i).checked;i==="meter"&&(sr=bf=e),i==="path"&&(Ls=e),i==="spot"&&(ce.showLanding=e),i==="slow"&&(Xc=e),Qx(),Ii()};function Qx(){Ba[it?"match":"drill"]={spot:ce.showLanding,path:Ls},Xn("aids",JSON.stringify({...Ba,meter:sr}))}function Zn(i){if(vn=i,D("rolerow").hidden=D("lengthrow").hidden=wi!==6||!Li(i),D("jobrow").hidden=wi<3||wi>5||!Li(i),Z2(),Li(i)){Sd=i;const e=new Ao(i,Math.random,wi,wi===6?bd:Td==="setter"?"setter":"outside",wi===6&&wd==="best");Sf(e,e)}else{const e=new N0(i);e.onResult=t=>{Gi=t},Sf(e,null)}}function Sf(i,e){Me&&(Ba[it?"match":"drill"]={spot:ce.showLanding,path:Ls}),Me=i,it=e,_r=null,Kc(),St()||(i.w.players[0].easy=Uo),e&&(e.onPoint=sA),e&&(e.onFake=(n,s)=>Ms(n>1?"Both blockers bit!":n?"Blocker bit!":"They didn't bite",s<.45?"They expect fakes from you now. Hit one for real":"",n?"good":"ok")),document.body.classList.toggle("online",St()),D("esclabel").textContent=St()?"Menu":"Pause",hv();const t=Ba[it?"match":"drill"];ce.showLanding=t.spot,Ls=t.path,ce.venue&&ce.court!==i.w.court&&ce.setCourt(Lr.now,i.w.court),zi="",Gi=null,Qi=!1,Me.w.sand=ce.venue.mood.sand,Ad(St()?"Menu":"Paused",St()?"Back to the match":"Resume"),D("pausenote").textContent=St()?"The match carries on. The CPU plays for you until you come back.":"",D("restart").hidden=St()&&!Ve.hosting,D("report").hidden=!(St()&&Ve instanceof Ya),D("restart").textContent=St()?"End match, change teams":"Start over",D("gohome").textContent=St()?"Leave game":"Home",li.reset(),aa=null,D("call").classList.remove("on"),gc.reset(),Jt=null,xs(),on.reset(),Yt("drills","d",vn),Yt("levels","d",vn),Ii()}for(const i of["easy","normal","hard"])Tn("levels","d",i,()=>Zn(i),yr[i]);for(const i of Object.keys(po))Tn("roles","r",i,()=>{bd=i,Xn("role",i),Yt("roles","r",i),Zn(Li(vn)?vn:"easy")},po[i].title);Yt("roles","r",bd);for(const i of Object.keys(_f))Tn("lengths","l",i,()=>{wd=i,Xn("length",i),Yt("lengths","l",i),Zn(Li(vn)?vn:"easy")},_f[i]);Yt("lengths","l",wd);for(const i of Object.keys(yf))Tn("jobs","j",i,()=>{Td=i,Xn("job",i),Yt("jobs","j",i),Zn(Li(vn)?vn:"easy")},yf[i]);Yt("jobs","j",Td);for(const i of B0)Tn("sizes","n",String(i),()=>{wi=i,Xn("size",String(i)),Yt("sizes","n",String(i)),Zn(Li(vn)?vn:"easy")},Jx[i]);Yt("sizes","n",String(wi));Hx.forEach(i=>Tn("drills","d",i,()=>Zn(i),Ma[i].title,Rt("span",Ma[i].goal)));for(const i of Object.keys(vf))Tn("modes","m",i,()=>Q2(i),vf[i]);za("match");const Lr={now:rs("court",Mr,"gym")},vc={now:rs("ball",Mo,"classic")};function ev(i){Lr.now=i,ce.setCourt(i),Me.w.sand=ce.venue.mood.sand,Xn("court",i),Yt("courts","court",i),D("balltip").textContent=`Easiest to see on this court: ${Mr[i].best}`,nv()}function tv(i){vc.now=i,ce.setBall(i),Xn("ball",i),Yt("balls","ball",i),nv()}function nv(){D("lookcourt").src=`./courts/${Lr.now}.jpg`,D("lookball").replaceChildren(vx(vc.now,76)),D("lookname").textContent=`${Mr[Lr.now].title}, ${Mo[vc.now].title} ball`}for(const i of Object.keys(Mr)){const e=new Image;e.src=`./courts/${i}.jpg`,e.alt="",Tn("courts","court",i,()=>ev(i),e,Mr[i].title,Rt("span",Mr[i].note))}for(const i of Object.keys(Mo))Tn("balls","ball",i,()=>tv(i),vx(i,84),Mo[i].title);function Kc(){const i=St()?Ve.lobby:null;ce.people=i?mf(i.players,i.host,e=>U0(e,i.host,i.you,i.size)):mf([jc.now],0)}const jc=new O2(ce,i=>{Kc(),Gx(),Ve?.dress(i)});Kc();function iv(i){Uo=i,Xn("contact",i?"easy":"normal"),Ve&&Ve.ease(i),St()||(Me.w.players[0].easy=i);for(const e of["ease","ease2"])Yt(e,"e",i?"1":"0");Ii()}[...Es("ease"),...Es("ease2")].forEach(i=>i.onclick=()=>iv(i.dataset.e==="1"));function Oo(i){Gn=i,Yc&&Ur(null),!i&&!Vn&&Ed(),D("pause").hidden=i||Vn,H2(i&&ce.venue.mood.sand),i||(gs.clear(),Pr.clear(),document.exitPointerLock?.())}function bo(i){Vn=i,D("home").hidden=!i||!!Ve,D("lobby").hidden=!i||!Ve,D("results").hidden=!i||!Ve||wo==="Online game",document.body.classList.toggle("home",i),ce.setHero(i),i&&Zn(vn),Oo(!1),Do()}async function Jc(){Vn&&!St()&&bo(!1),it?.phase==="over"&&!St()&&Zn(vn),zx(),Oo(!0);try{await ce.gl.domElement.requestPointerLock()}catch{}}D("opensettings").onclick=D("menusettings").onclick=()=>Ur("settings");D("openguide").onclick=D("menuguide").onclick=()=>Ur("guide");D("openlooks").onclick=()=>Ur("looks");D("openplayer").onclick=D("lobbyplayer").onclick=()=>Ur("player");D("settingsdone").onclick=D("playerdone").onclick=D("looksdone").onclick=D("guidedone").onclick=()=>Ur(null);D("resume").onclick=Jc;D("restart").onclick=()=>{if(Ve instanceof $a){wo="Online game",Ve.finish();return}Zn(vn),Jc()};D("gohome").onclick=()=>{Ve?Rd():bo(!0)};D("play").onclick=Jc;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Vn&&Oo(!1)});addEventListener("blur",()=>{gs.clear(),Pr.clear()});let bf=!0;const sv=()=>ce.showLanding&&Ls&&sr;function tA(){const i=!sv();i&&(bf=sr),ce.showLanding=Ls=i,sr=i||bf}const wf=i=>{Nt.apex=me(Nt.apex+i,He.apexMin,He.apexMax),Xx=performance.now()+1800,Ii()};addEventListener("keydown",i=>{if(i.code==="Escape"){if(Yc)return Ur(null);Vn||Oo(!1)}if(!(i.repeat||i.metaKey||i.ctrlKey||i.target instanceof HTMLInputElement)){if(!Ve){const e="12345".indexOf(i.key);e>=0&&i.key&&(za("practice"),Zn(Hx[e])),i.key==="6"&&(za("match"),Zn(Sd))}Gn&&(i.code==="Space"&&i.preventDefault(),gs.add(i.code),qc.add(i.code),i.code==="KeyH"&&(D("keys").hidden=!D("keys").hidden,Do()),i.code==="KeyV"&&Md(Yl[(Yl.indexOf(ce.mode)+1)%Yl.length]),i.code==="Minus"&&xc.mouseSpeed(1/1.2),i.code==="Equal"&&xc.mouseSpeed(1.2),i.code==="KeyG"&&ce.setQuality(!ce.high),i.code==="KeyL"&&(tA(),Qx()),i.code==="KeyB"&&!St()&&(Qi=!Qi),i.code==="KeyQ"&&wf(-.4),i.code==="KeyE"&&wf(.4),Ii())}});addEventListener("keyup",i=>gs.delete(i.code));addEventListener("mousedown",i=>{if(Gn){const e=i.ctrlKey?2:i.button;Pr.add(e),qc.add("m"+e)}});addEventListener("mouseup",i=>{Pr.delete(i.button),i.button===0&&Pr.delete(2)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{Gn&&wf(-Math.sign(i.deltaY)*.1)},{passive:!0});addEventListener("mousemove",i=>{!Gn||Qi||on.turn(i.movementX,ce.mode==="wide"?0:i.movementY)});let Ul=null;function nA(){const i=n=>gs.has(n)?1:0;Nt.mx=i("KeyD")-i("KeyA"),Nt.mz=i("KeyS")-i("KeyW");const e=Math.hypot(Nt.mx,Nt.mz);e>1&&(Nt.mx/=e,Nt.mz/=e),Nt.sprint=gs.has("ShiftLeft")||gs.has("ShiftRight");const t=(n,s)=>s||qc.has(n);return Nt.jump=t("Space",gs.has("Space")),Nt.hit=t("m0",Pr.has(0)),Nt.set=t("m2",Pr.has(2))||t("KeyF",gs.has("KeyF")),Ul=Nt.set?Ul??(ce.mode==="wide"?0:Math.round(on.yaw/(Math.PI/2))*Math.PI/2):null,Ul!==null&&Me.w.players[0].grounded?Object.assign(Nt,on.move(Nt.mx,-Nt.mz,Ul)):ce.mode!=="wide"&&Object.assign(Nt,on.move(Nt.mx,-Nt.mz)),Nt.yaw=on.yaw,Nt}function iA(i){if(ce.mode==="wide")return 0;const e=Me.w.players[0].pos,t=i.x-e.x,n=i.z-e.z,s=Math.hypot(t,n);return s<.8?0:me((t*Math.cos(on.yaw)+n*Math.sin(on.yaw))/s,-1,1)*.8}function sA(i){const{winner:e,reason:t,by:n}=i,s=it,r=e===0,o=n===0;if(G2(),_r=i,Ii(),r){const h=o||t==="Block"?.9:.5;ce.cheer(h),ce.venue.mood.crowd&&Bx(h)}if(o&&Jt&&!Jt.outcome&&(Jt.outcome=t,Jt.tone=r?"good":"bad",xs()),Ms(r?"Your point":"Their point",t,r?"good":"bad"),(!Gn||s.phase==="over")&&Ed(),i.set&&s.phase!=="over"&&Ms(`${r?"You":"They"} won the set, ${Math.max(...s.score)} to ${Math.min(...s.score)}`,t,r?"good":"bad"),s.phase!=="over")return;const[a,l]=s.long?s.sets:s.score,c=`${r?"You won":"You lost"} ${a} to ${l}${s.long?" in sets":""}`;if(St()){Ms(c,t,r?"good":"bad"),wo=c,setTimeout(()=>{it===s&&Ve instanceof $a&&Ve.finish()},4e3);return}Ad(c,"Play again"),D("restart").hidden=!0,setTimeout(()=>{it===s&&(document.exitPointerLock?.(),Oo(!1))},1800)}function rA(i){for(const e of i){if(e.type==="touch"&&e.fix){Jt&&(Jt.lines=Jt.lines.map(n=>typeof n=="string"&&n.startsWith("Contact")?`Contact ${Math.round(e.quality*100)}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`:n),xs());continue}const t=iA(e.type==="surface"?e.pos:Me.w.players[e.player].pos);if(ti||ce.onEvent(e),e.type==="touch"&&Me.w.players[e.player].team===0&&e.gave>.3&&B2(e.gave),e.type==="surface"&&$l(me(e.speed/22,.05,.5),e.surface!=="floor"?130:ce.venue.mood.sand?48:75,e.surface!=="floor"?.03:ce.venue.mood.sand?.02:e.speed/60,.12,t),e.type==="touch"){const n=()=>I0(e.speed);if(e.kind==="spike"||e.kind==="serve"||e.kind==="block"?($l(.55+e.quality*.3,95,.35+e.quality*.5,.16,t),e.player===0&&ce.bump(.12+.3*e.quality)):$l(.3,e.kind==="pass"?120:170,.08,.12,t),e.player===0){const s=e.kind==="serve"&&!e.note.endsWith("serve"),r=e.note.endsWith("loat serve"),o=s||r||e.kind==="spike"||e.kind==="tip"||(e.kind==="pass"||e.kind==="set")&&e.note!=="Diving save",a=Math.round(e.quality*100),l=o?li.result:null;zi=e.kind==="serve"&&!s?`${l?`Timing ${l.percent}%, `:""}${n()}`:e.kind==="block"?"You blocked it":e.kind==="spike"||s?`${l?`Timing ${l.percent}%, `:""}contact ${a}%, ${n()}`:`${e.kind==="tip"?"Tip":e.kind==="set"?"Set":"Pass"} ${a}%${e.quality>.88?"":`, ${e.note.toLowerCase()}`}`;const c=[`Power ${Math.round(Me.w.players[0].power*100)}%`];(e.kind==="spike"||s)&&Qs!==null&&c.unshift(Ef(Qs)),l&&c.push(`Timing ${l.percent}%, ${xf(l).toLowerCase()}`),e.kind==="block"&&(c.length=0),e.used>.15&&c.push(`Had ${Math.round(e.used*100)}% boost`),(e.kind==="pass"||e.kind==="set")&&e.gave>.15&&c.push(`Gave ${e.kind==="pass"?"set":"spike"} boost${e.gave>1.2?" x2":""}`),(e.kind!=="serve"||s)&&c.push(`Contact ${a}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`),(e.kind==="spike"||e.kind==="serve")&&c.push(n),Jt={kind:e.kind==="set"?`${S0(Me.w.players[0])} set`:s?"jump serve":r?"float serve":e.kind==="serve"?e.note.toLowerCase():e.kind,lines:c,outcome:"",tone:"ok"},xs(),(e.kind!=="serve"||s||r||!it)&&Ms(e.note,zi,e.quality>.88?"good":e.quality>.5?"ok":"bad")}}if(e.type==="unreleased"&&e.player===0&&Me.w.live&&(zi="Let go of the button to swing",Jt={kind:"spike",lines:[zi],outcome:"Never released",tone:"bad"},xs(),Ms("Never released",zi,"bad")),e.type==="whiff"&&e.player===0){zi=`Missed: ${e.note.toLowerCase()}`;const n=li.result;Jt={kind:Ei(Me.w)?"float serve":"spike",lines:[...Qs!==null?[Ef(Qs)]:[],`Power ${Math.round(Me.w.players[0].power*100)}%`,...n?[`Timing ${n.percent}%, ${xf(n).toLowerCase()}`]:[],e.note],outcome:"Missed",tone:"bad"},xs(),Ms("Missed",e.note,"bad")}}if(Gi){if(Gi.good){const e=Gi.text==="Bullseye"?1:.45;ce.cheer(e),ce.venue.mood.crowd&&Bx(e)}Ms(Gi.text,zi,Gi.good?"good":"bad"),Jt&&zi&&!Jt.outcome&&(Jt.outcome=Gi.text,Jt.tone=Gi.good?"good":"bad",xs()),Gi=null,zi="",Ii()}}function rv(){const i=Me.w.players[0];if(Me.w.held===i.id)return i.charge>0?{kind:"serve",power:Math.min(1,i.charge/an.serve.full)}:null;if(Ei(Me.w)===i)return i.charge>0?{kind:"float",power:Math.min(1,i.charge/an.float.full)}:null;if(i.holding&&i.latched==="platform"&&Eo(Me.w,i))return null;if(i.holding){const e=i.latched==="platform"?"pass":"set";return{kind:e,power:Math.min(1,i.charge/an[e].full)}}return(!i.grounded||i.squat>=0)&&i.charge>0?{kind:qi(Me.w)===i?"jump":i.swing,power:Math.min(1,i.charge/an[i.swing].full)}:null}let aa=null;function oA(){const i=rv(),e=Me.w.players[0];if(i&&(aa={kind:i.kind,need:Me.needed(i.kind)}),D("power").classList.toggle("off",!aa),D("power").classList.toggle("past",!i),!aa)return;const t=i?i.power:e.power,n=aa.need;D("pfill").style.height=`${t*100}%`,D("ppct").textContent=`${Math.round(t*100)}%`,D("pneed").hidden=n===null,n!==null&&(D("pneed").style.bottom=`${me(n*100,1,99)}%`)}const a0=7,ov=()=>Qi?He.apexDefault:Nt.apex;function aA(){const i=Me.w.players[0],e=T0(ov()),t=i.pose==="hands"||performance.now()<Xx;D("height").classList.toggle("off",!t),D("hfill").style.height=D("hread").style.bottom=`${e/a0*100}%`,D("hval").textContent=fo(e),D("hnet").style.bottom=`${et.netHeight/a0*100}%`}const lA=document.querySelectorAll("#keys [data-k]");function cA(){const i=Me.w.players[0],e=Math.hypot(i.vel.x,i.vel.z),t={move:e>.3&&i.grounded,sprint:e>Qe.run+.3&&i.grounded,jump:!i.grounded,pass:i.pose==="platform",block:i.pose==="block",set:i.pose==="hands",setdir:i.holding&&i.latched==="hands"&&Math.hypot(Nt.mx,Nt.mz)>.3,spike:i.pose==="swing"&&i.swing==="spike",tip:i.pose==="swing"&&i.swing==="tip"};document.body.classList.toggle("serving",Me.w.held===0||qi(Me.w)===i||Ei(Me.w)===i),lA.forEach(n=>n.classList.toggle("on",!!t[n.dataset.k]))}let Qs=null,Tf=0,l0=!0;const Ef=i=>Math.abs(i)<=.06?"Good jump":`Jumped ${Math.round(Math.abs(i)*1e3)} ms ${i<0?"early":"late"}`;function hA(){const i=Me.w.players[0],e=ce.showLanding?Me.spikeGuide():null,t=i.grounded&&i.squat<0;let n="",s=-1,r="";if(!t||!e)ce.showLanding&&Qs!==null&&Tf>0&&(n=Ef(Qs),r=Math.abs(Qs)<=.06?"good":"ok");else if(e.jumpIn===1/0)n=Math.hypot(i.pos.x-e.start.x,i.pos.z-e.start.z)<.5?"Wait here":"Get to the arrows";else{const a=R0(Me.w,me(Math.hypot(i.vel.x,i.vel.z)/Qe.sprint,0,1))??e.jumpIn,l=me((.5-e.jumpIn)/.3,0,1),c=e.jumpIn+(a-e.jumpIn)*l;s=Math.max(0,c),n=c<=.03?c<-.2?"Too late":"Jump!":Tc(i,e,Uv)?"Run in":"Wait here",r=c<=.03?c<-.2?"bad":"good":""}if(D("cue").classList.toggle("off",!n),!n)return;D("cueword").textContent=n,D("cueword").className=r;const o=D("cuering");o.style.opacity=s>=0?"1":"0",o.setAttribute("r",String(20+Math.min(.75,Math.max(0,s))*50)),D("cuedot").style.opacity=s>=0?"1":"0"}const tu=(i,e=ce.mode==="wide"?0:on.yaw)=>{const t=Math.sin(e),n=Math.cos(e);return{right:i.x*n+i.z*t,fwd:i.x*t-i.z*n}};function uA(){const i=Me.w.players[0],e=!i.grounded,t=e||i.cooldown>0?null:Me.myspot(on.yaw),n=!ce.showLanding||!Me.involved?null:e?i.pose==="swing"&&i.swung?null:rg(Me.w,i):t&&{x:t.x-i.pos.x,z:t.z-i.pos.z},s=!n&&ce.showLanding?gc.last:null;D("radar").classList.toggle("off",!ce.showLanding),D("radar").classList.toggle("past",!n),D("rlast").hidden=!!n,D("rball").style.display=n||s?"":"none",!n&&!s&&(D("rlast").textContent="Last contact",D("rword").textContent="None yet",D("rword").className="",D("rreach").setAttribute("r",String(i.easy?Ot.radius/hi(i)*24:Ot.radius*42)));const r=s?.help,o=r?Math.hypot(r.x,r.z):0,a=!!r&&o>=.05;if(D("rhelp").textContent=a?`Helped ${jl(o)}`:"",D("rghost").style.display=D("rline").style.display=a?"":"none",!n&&!s)return;const{right:l,fwd:c}=s?tu(s,ce.mode==="wide"?0:s.yaw):tu(n),h=Math.hypot(l,c),u=hi(i),f=u<1?24:42,d=Math.min(f,52/(h||1)),p=s?s.clean:(e?uo(Me.w,i):Lf(Me.w,i)+.02)/u,x=s?s.reach:(e?Ke.radius:i.latched==="hands"?He.radius:Ot.radius)/u;D("rlast").textContent=s?`Last ${s.kind}${s.miss?": missed":""}`:"";const m=s?.miss?"bad":h<p?s&&s.quality<.88?"ok":"good":h<x?"ok":"bad";if(D("rreach").setAttribute("r",String(x*f)),D("rball").setAttribute("cx",String(60+l*d)),D("rball").setAttribute("cy",String(60-c*d)),D("rball").setAttribute("class",m),D("rword").className=m,a){const y=tu({x:s.x+r.x,z:s.z+r.z},ce.mode==="wide"?0:s.yaw),b=Math.min(f,52/(Math.hypot(y.right,y.fwd)||1)),w=String(60+y.right*b),_=String(60-y.fwd*b);D("rghost").setAttribute("cx",w),D("rghost").setAttribute("cy",_),D("rline").setAttribute("d",`M${w} ${_}L${60+l*d} ${60-c*d}`)}const g=Math.abs(l)>Math.abs(c),v=s?.miss,M=jl(h);v==="Never released"||v==="Ball over the net"||v==="Arms down too soon"?D("rword").textContent=v:s?D("rword").textContent=v&&s.kind==="spike"&&(h<p||v==="Early"||v==="Late")?`Swung ${v==="Late"?"late":"early"}`:h<p&&!v?m==="good"?"Well placed":s.note:`Ball ${M} ${g?l>0?"right":"left":c>0?"ahead":"behind"}`:D("rword").textContent=m==="good"?"In position":`${e?"Drift":"Step"} ${Math.abs(l)>Math.abs(c)?l>0?"right":"left":c>0?"forward":"back"}`}function c0(i){const e=Me.w.players[0];gc.before(Me.w,e,on.yaw,i);const t=Me.tick(i,qt),n=Me.w.players[0],s=n.grounded&&n.squat<0;if(Tf-=qt,l0&&!s){const o=(Me.spikeGuide()?.t??1/0)<1/0?R0(Me.w,n.runUp):null;Qs=o===null?null:-o,Tf=.9}l0=s,li.tick(Me.w,Me.w.players[0]);const r=gc.after(t);if(r){const o=Math.hypot(r.x,r.z);Jt={kind:r.kind,lines:[r.miss==="Missed"?()=>`Ball ${jl(o)} from your ${r.kind==="set"?"hands":"arms"}`:r.miss],outcome:"Missed",tone:"bad"},xs()}rA(t)}let Af,va=performance.now(),nu=va,la=0;function av(i){const e=St()?Ve.game:null,t=me((i-va)/1e3,0,.1)*(e instanceof J0?e.rate:Xc&&!e?.5:1);if(va=Math.max(va,i),e&&(e.away=!Gn),Gn||e){la+=t;const n=la>=qt;for(;la>=qt;){if(Qi){const s=Me.demoInput();c0(s),Af=s.hit||s.set||!Me.w.players[0].grounded||Me.w.players[0].latch>0?s.yaw:void 0}else c0(Gn?nA():{...Ut(),yaw:on.yaw,apex:Nt.apex});la-=qt}n&&qc.clear(),cA(),J2(),Y2(),oA(),aA(),hA(),uA()}return t}function lv(i){const e=av(i),t=Gn||St();Qi&&Gn&&Me.w.live&&on.track(Me.w.players[0].pos,Me.w.ball.pos,ce.mode,e,Af);const n=rv(),s=Me.w.players[0],r=n?br(n.kind,s.pos,s.team,n.kind==="set"?Nf(s.pos,s.team,s.dir,n.power):Qi?Af??on.yaw:on.yaw,n.power,Me.w.court):null;ce.pathApex=Ls?ov():null,ce.showFlight=Ls,ti?j2(ti,me((i-nu)/1e3,0,.1)):ce.draw(Me,Me.seen??Me.w,Vn?null:r&&{...r,loose:n?.kind==="float"},t||Vn?e:0,t?la:0,Me.title,on);const o=Gn?ce.offscreen():null,a=D("pointer");a.classList.toggle("off",!o),o&&(a.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${o.angle}rad)`),D("say").classList.toggle("high",ce.showLanding);const l=Ve instanceof Ya&&St()&&Ve.silence>1.5?"Connection trouble...":it?.say??"";D("say").textContent!==l&&(D("say").textContent=l),it?.walking&&Gn&&!Qi&&(on.yaw*=Math.exp(-e*3),on.pitch+=(-.05-on.pitch)*(1-Math.exp(-e*3))),it&&(D("usdot").hidden!==it.server>=it.size||D("spots").classList.contains("live")!==(it.phase==="rally"))&&Ii(),Gn&&document.hasFocus()&&ce.watch((i-nu)/1e3)&&Ii(),nu=i,requestAnimationFrame(lv)}const cv=new V2(()=>Ve instanceof $a?Ve:null);let Rf=()=>{},wo="Online game",iu=!1;const Ha=D("name"),co=D("code");function hv(){const i=St()?Ve.lobby:null,e=t=>{const n=Bi(t,i.size).filter(s=>s).map(s=>i.seats[O0(s,i.host,i.you,i.size)]??"CPU");return[...n.filter(s=>s!=="CPU"),...n.includes("CPU")?["CPU"]:[]]};D("usname").textContent=i?["You",...e(0)].join(" + "):"You",D("themname").textContent=i?e(1).join(" + "):"CPU"}const fA=()=>{Ve&&cv.draw(Ve,wo)};function uv(i,e){cv.reset(),Ve=i,Rf=e,wo="Online game",D("lobbynote").textContent="",i.onNews=t=>{D("lobbynote").textContent=t,St()&&Ms(t,"","ok")},i.onEnd=t=>{Ve===i&&(Rd(),D("netmsg").textContent=t)},i.onChange=()=>{Ve===i&&(fA(),Kc(),ce.need(i.lobby.size).catch(()=>{}),i.game&&Me!==i.game?(Sf(i.game,i.game),Vn=!1,D("home").hidden=D("lobby").hidden=!0,document.body.classList.remove("home"),ce.setHero(!1),wo="Online game",i.hosting?Jc():(Ad("The match is on","Click to play"),Oo(!1)),Do()):!i.game&&!Vn&&bo(!0),hv())},bo(!0),i.onChange()}function Rd(){const i=Ve,e=Rf;Ve=null,Rf=()=>{},i?.leave(),setTimeout(e,600),history.replaceState(null,"",location.pathname+location.search),D("netmsg").textContent="",bo(!0)}async function fv(i,e){if(iu)return;const t=Ha.value.trim();if(!t){D("netmsg").textContent="Enter your name first.",Ha.focus();return}iu=!0,Xn("name",t);const n=["host","join","play"].map(s=>D(s));n.forEach(s=>s.disabled=!0),D("netmsg").textContent=i;try{await e(t),D("netmsg").textContent=""}catch(s){D("netmsg").textContent=s instanceof Error?s.message:"Something went wrong. Try again."}iu=!1,n.forEach(s=>s.disabled=!1)}D("host").onclick=()=>fv("Setting up your game...",async i=>{let e=null;const t=await ig(n=>e?.accept(n));e=new $a(t.code,i,rs("cpu",yr,"normal"),void 0,jc.now),e.ease(Uo),e.setSize(+kx("onlinesize")||2),uv(e,t.close)});D("join").onclick=()=>{const i=Ff(co.value);if(co.value=i,i.length!==ec){D("netmsg").textContent=`Enter the ${ec}-letter code from the host.`,co.focus();return}fv("Connecting...",async e=>{const t=await Ey(i),n=new Ya(i,e,t.wire,void 0,jc.now,Uo);try{await new Promise((s,r)=>{const o=setTimeout(()=>r(new Error("The host did not answer. Try again.")),8e3);n.onEnd=a=>{clearTimeout(o),r(new Error(a))},n.onChange=()=>{n.seated&&(clearTimeout(o),s())}})}catch(s){throw n.leave(),setTimeout(t.close,600),s}history.replaceState(null,"",`#join=${i}`),uv(n,t.close)})};for(const i of[Ha,co])i.onkeydown=e=>{e.key==="Enter"&&D(Ff(co.value)?"join":"host").click()};D("begin").onclick=()=>{Ve instanceof $a&&!Ve.game&&Ve.start()};D("report").onclick=async()=>{if(!(Ve instanceof Ya))return;const i=`${Ve.report()}
Screen: ${Math.round(1/ce.framePace)} frames a second`,e=D("report");try{await navigator.clipboard.writeText(i),e.textContent="Copied. Paste it to the host"}catch{D("pausenote").textContent=i}setTimeout(()=>e.textContent="Copy connection report",2500)};D("leave").onclick=Rd;D("copy").onclick=async()=>{const i=`${location.origin}${location.pathname}#join=${Ve.code}`,e=D("copy");try{await navigator.clipboard.writeText(i),e.textContent="Copied"}catch{e.textContent="Copy failed. Use the code"}setTimeout(()=>e.textContent="Copy link",1800)};addEventListener("pagehide",()=>Ve?.leave());Ha.value=kx("name");function dv(){const i=Ff(location.hash.startsWith("#join=")?location.hash:"");!i||Ve||(za("online"),co.value=i,D("netmsg").textContent=`You're invited to game ${i}. ${Ha.value?"Click Join.":"Enter your name, then click Join."}`)}dv();addEventListener("hashchange",dv);const dA=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 8)"],{type:"text/javascript"})));let h0=0;dA.onmessage=()=>{if(!Ve)return;Ve.beat();const i=performance.now();St()&&i-va>20&&av(i),St()&&i-h0>1e3&&(h0=i,Ii())};document.title="Volley my balls";for(const i of Yl)Tn("views","v",i,()=>{Md(i),xc.camera(i==="first")},Wc[i].title);ce.setCourt(Lr.now,To(wi));Zn("easy");ev(Lr.now);tv(vc.now);Md(rs("view",Wc,"close"));iv(Uo);bo(!0);requestAnimationFrame(lv);for(const i of["host","join"])D(i).disabled=!0;ce.ready.then(()=>{for(const i of["host","join"])D(i).disabled=!1},()=>{});
