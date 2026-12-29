(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const kn=1/120,Fo={points:21,winBy:2},et={width:8,halfLength:8,netHeight:2.43,netDepth:1},Xm={width:9,halfLength:9},uo=i=>i>2?Xm:et,De={radius:.105,mass:.27,airDensity:1.2,gravity:9.81,cdSlow:.42,cdFast:.18,crisisLo:11,crisisHi:18,maxLift:.35,floatWobble:2.4,floorBounce:.72,sandBounce:.12,netDamp:.12},Qe={run:4.2,sprint:6.2,platform:1.6,accel:30,airAccel:3,jumpSquat:.07,jumpBase:.55,jumpApproach:.32,carry:.6},Nt={radius:.58,height:.85,forward:.4,ready:.08,apex:4.6},on={spike:{full:.3,min:2.5,max:7.2},pass:{full:.8,min:1,max:9},set:{full:.8,min:.8,max:8},tip:{full:.3,min:1.5,max:4},serve:{full:1.1,min:1.5,max:8.7},float:{full:.6,min:1.5,max:9.6},jump:{full:.3,min:3,max:7.4}},Vs={clean:.08,earlyCost:.6,heldCost:.3,earlyShort:.6,heldLong:.3},Aa=.35,Ve={radius:.62,height:2.05,forward:.3,ready:.07,apexMin:3.6,apexMax:6.5,apexDefault:4.6},dr={lane:1.1,back:.05,side:.25,keyGrace:.1,step:.6,stepRange:.8},Ke={radius:.62,reach:2.42,forward:.35,contactAt:.13,activeUntil:.22,duration:.42,sweet:.18,speed:22,softSpeed:13,topspin:6},sn={behind:.2,walk:2.5,hold:{up:1.15,forward:.38},toss:1.2,reach:2.35,contactAt:.49,duration:.85,softSpeed:11,speed:16.5,topspin:2},At={toss:1.9,swing:.08,clean:.03,miss:.13,long:.2,short:.3,softSpeed:11,speed:16,best:.6,most:1.7,least:.9},Vr={apex:5.2,gap:.15,softSpeed:15,speed:23,topspin:9,clear:.45,slip:.6},qs={near:1.3,reach:2.42,half:.3,stuff:.45},On={min:.7,max:2.2,height:.42,forward:.5,radius:.55,soon:.34,speed:6.8,slide:.42,duration:.95,cost:.22,power:.3},Jn={ready:.2,cone:.6,step:4.5,range:1.3,dive:1.1,reach:1.5,speed:7,near:.35,soon:.5,up:2.8,far:5},Ra={release:.6,centre:.14,pace:.5,sweet:.16},Ki={off:.4,moving:.3,range:1.7,step:3,drift:3.2,driftAccel:20,diveMin:1.5},qm=.3,$x=Object.freeze(Object.defineProperty({__proto__:null,BALL:De,BLOCK:qs,BOOST:Ra,COURT:et,DIG:Jn,DIVE:On,EASY:Ki,FLOAT:At,INDOOR:Xm,JUMP_SERVE:Vr,MATCH:Fo,MOVE:Qe,PASS:Nt,POSE_LATCH:Aa,POWER:on,RELEASE:Vs,SERVE:sn,SET:Ve,SET_AIM:dr,SPIKE:Ke,TICK:kn,TOUCH_COOLDOWN:qm,courtFor:uo},Symbol.toStringTag,{value:"Module"})),Oe=(i=0,e=0,t=0)=>({x:i,y:e,z:t}),ys=i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),me=(i,e,t)=>Math.min(t,Math.max(e,i)),fo=()=>({pos:Oe(0,De.radius,5),vel:Oe(),spin:Oe(),wobble:0,seed:0,t:0}),Zr=(i,e=0)=>i.wobble?{...i,wobble:i.wobble*e}:i,Yx=i=>({...i,pos:{...i.pos},vel:{...i.vel},spin:{...i.spin}}),Kx=Math.PI*De.radius**2,Sd=.5*De.airDensity*Kx/De.mass,li=new Float64Array(3);function bd(i,e,t,n,s){const r=Math.sqrt(i*i+e*e+t*t),o=n.spin;let a=0,l=-De.gravity,c=0;if(r<.01){li[0]=a,li[1]=l,li[2]=c;return}const h=me((r-De.crisisLo)/(De.crisisHi-De.crisisLo),0,1),u=Sd*(De.cdSlow+(De.cdFast-De.cdSlow)*h*h*(3-2*h))*r;a-=u*i,l-=u*e,c-=u*t;const f=Math.sqrt(o.x*o.x+o.y*o.y+o.z*o.z);if(f>.01){const d=Sd*Math.min(f*De.radius/r,De.maxLift)*r/f;a+=d*(o.y*t-o.z*e),l+=d*(o.z*i-o.x*t),c+=d*(o.x*e-o.y*i)}n.wobble!==0&&r>8&&(a+=n.wobble*De.floatWobble*Math.sin(s*5.2+n.seed),l+=Math.abs(n.wobble)*De.floatWobble*.5*Math.sin(s*6.7+n.seed*2.3)),li[0]=a,li[1]=l,li[2]=c}function es(i,e){const{pos:t,vel:n}=i,s=e/2;bd(n.x,n.y,n.z,i,i.t);const r=n.x+li[0]*s,o=n.y+li[1]*s,a=n.z+li[2]*s;bd(r,o,a,i,i.t+s),t.x+=r*e,t.y+=o*e,t.z+=a*e,n.x+=li[0]*e,n.y+=li[1]*e,n.z+=li[2]*e,i.t+=e}function Jx(i,e,t,n=!1,s=et.width){const o=De.radius,a=et.netHeight;for(let l=0;l<4;l++){const c=i.pos.z>=0?1:-1;if(es(i,e/4),Math.abs(i.pos.x)<s/2+.5){const h=i.pos.y-a,u=Math.hypot(h,i.pos.z);if(h>0&&u<o){const f=h/u,d=i.pos.z/u,p=i.vel.y*f+i.vel.z*d;p<0&&(i.vel.y-=1.35*p*f,i.vel.z-=1.35*p*d,i.spin=Oe(),t?.("tape",-p)),i.pos.y=a+f*o,i.pos.z=d*o}else h<=0&&i.pos.y>a-et.netDepth&&(Math.abs(i.pos.z)<o||i.pos.z*c<0)&&(i.vel.z*c<0&&(t?.("net",Math.abs(i.vel.z)),i.vel.z*=-De.netDamp,i.vel.x*=.4,i.vel.y*=.4,i.spin=Oe()),i.pos.z=c*o)}if(i.pos.y<o&&(i.pos.y=o,i.vel.y<0)){i.vel.y<-.4&&t?.("floor",-i.vel.y),i.vel.y=i.vel.y<-.4?-i.vel.y*(n?De.sandBounce:De.floorBounce):0;const h=n?.25:.82;i.vel.x*=h,i.vel.z*=h,i.spin=Oe(),i.wobble=0}}}const $m={x:NaN,y:0,z:0,vx:0,vy:0,vz:0,sx:0,sy:0,sz:0,wobble:0,seed:0,t:0,ball:fo(),steps:0},ri=new Float64Array(3*1024),wl=1/120,Ym=5;function Zx(i){const e=$m,{pos:t,vel:n,spin:s,wobble:r,seed:o,t:a}=i;(e.x!==t.x||e.y!==t.y||e.z!==t.z||e.vx!==n.x||e.vy!==n.y||e.vz!==n.z||e.sx!==s.x||e.sy!==s.y||e.sz!==s.z||e.wobble!==r||e.seed!==o||e.t!==a)&&(e.x=t.x,e.y=t.y,e.z=t.z,e.vx=n.x,e.vy=n.y,e.vz=n.z,e.sx=s.x,e.sy=s.y,e.sz=s.z,e.wobble=r,e.seed=o,e.t=a,e.ball=Yx(i),e.steps=0,ri[0]=t.x,ri[1]=t.y,ri[2]=t.z)}function Ot(i,e,t=Ym){Zx(i);const n=$m,s=n.ball;let r=null;for(let o=0,a=0;o<t;o+=wl,a++){const l=a*3;a===n.steps&&(es(s,wl),ri[l+3]=s.pos.x,ri[l+4]=s.pos.y,ri[l+5]=s.pos.z,n.steps++);const c=ri[l+1],h=ri[l+4],u=ri[l+2],f=ri[l+5];if(u*f<0&&(r=c+(h-c)*(u/(u-f))),c>=e&&h<e){const d=ri[l],p=(c-e)/(c-h);return{t:o+wl*p,netY:r,pos:Oe(d+(ri[l+3]-d)*p,e,u+(f-u)*p)}}if(h<0)return null}return null}function Km(i,e){const t=wl;let n=null;for(let s=0;s<Ym;s+=t){const{x:r,y:o,z:a}=i.pos;if(es(i,t),a*i.pos.z<0&&(n=o+(i.pos.y-o)*(a/(a-i.pos.z))),o>=e&&i.pos.y<e){const l=(o-e)/(o-i.pos.y);return{t:s+t*l,netY:n,pos:Oe(r+(i.pos.x-r)*l,e,a+(i.pos.z-a)*l)}}if(i.pos.y<0)return null}return null}const Jm=(i,e,t=Oe())=>({pos:{...i},vel:{...e},spin:t,wobble:0,seed:0,t:0});function Ca(i,e,t){const n=De.gravity;t=Math.max(t,i.y+.3,e.y+.3);const s=Oe(0,Math.sqrt(2*n*(t-i.y)),0),r=s.y/n+Math.sqrt(2*(t-e.y)/n);s.x=(e.x-i.x)/r,s.z=(e.z-i.z)/r;for(let o=0;o<8;o++){const a=Km(Jm(i,s),e.y);if(!a){s.y*=1.04;continue}s.x+=(e.x-a.pos.x)/a.t,s.z+=(e.z-a.pos.z)/a.t}return s}function Bh(i,e,t,n){const s=n*2*Math.PI,r=Math.cos(e)*t;return{vel:Oe(i.x*r,Math.sin(e)*t,i.z*r),spin:Oe(i.z*s,0,-i.x*s)}}const Zm=.65;function ki(i,e,t,n){const s=e.x-i.x,r=e.z-i.z,o=Math.max(.01,Math.hypot(s,r)),a=Oe(s/o,0,r/o);let l=-1.3,c=Zm,h=null;for(let f=0;f<18;f++){const d=(l+c)/2,p=Bh(a,d,t,n),x=Km(Jm(i,p.vel,p.spin),e.y);h=x?x.netY:null,(x?(x.pos.x-i.x)*a.x+(x.pos.z-i.z)*a.z:0)<o?l=d:c=d}const u=(l+c)/2;return{...Bh(a,u,t,n),netY:h,elev:u,dir:a}}const Bt=()=>({mx:0,mz:0,sprint:!1,jump:!1,hit:!1,set:!1,yaw:0,apex:Ve.apexDefault}),sa=(i,e,t,n)=>({id:i,team:e,pos:Oe(t,0,n),vel:Oe(),face:Oe(0,0,e===0?-1:1),grounded:!0,squat:-1,pose:"ready",poseTime:0,swing:"spike",swung:!1,runUp:0,cooldown:0,holding:!1,charge:0,power:0,aim:0,dir:{x:0,z:0},dirIdle:0,latch:0,latched:"platform",since:0,prevJump:!1,prevHit:!1,prevSet:!1,serve:"stand",easy:!1,person:!1}),Pa=(i,e=et)=>({court:e,ball:fo(),live:!1,held:null,players:i,events:[],time:0,boost:lf()}),lf=()=>({team:0,level:0,from:"pass"}),La=(i,e,t=!1)=>i.boost.team!==e.team?0:t?i.boost.level/2:Math.min(1,i.boost.level),ci=i=>i.easy?Ki.off:1,cf=(i,e)=>Vs.clean*(1+Ra.release*La(i,e)),hf=(i,e)=>.14+Ra.centre*La(i,e),jr=(i,e)=>Ke.sweet+Ra.sweet*La(i,e,!0),jm=(i,e)=>i.live&&i.boost.from==="serve"&&i.boost.team!==e.team,Ia=(i,e)=>e.person&&i.live&&i.boost.from==="spike"&&i.boost.team!==e.team,cc=i=>i.person&&i.grounded&&i.holding&&i.latched==="platform"&&i.charge>=Jn.ready;function Qm(i,e,t){const n=t.x-i.pos.x,s=t.z-i.pos.z,r=Math.hypot(e.mx,e.mz);return r>.5&&e.mx*n+e.mz*s>Jn.cone*r*Math.hypot(n,s)}const hc=(i,e,t)=>Oe(i.pos.x+i.face.x*e,i.pos.y+t,i.pos.z+i.face.z*e),Hh=i=>hc(i,Ke.forward,Ke.reach);function Mi(i,e){i.pose!==e&&(i.pose=e,i.poseTime=0)}const e0=(i,e)=>on[i].max-on[i].min+(i==="serve"||i==="float"||i==="jump"||i==="spike"?e.halfLength-et.halfLength:0),t0=(i,e,t=et)=>on[i].min+e0(i,t)*e,Zn=(i,e,t=et)=>me((e-on[i].min)/e0(i,t),0,1);function pr(i,e,t,n,s,r=et){const o=Math.sin(n),a=-Math.cos(n),l=t0(i,s,r);if(i==="pass"||i==="set")return{x:e.x+o*l,z:e.z+a*l};const c=Math.max(.3,a*(t===0?-1:1)),h=Math.min(i==="spike"||i==="tip"?14:26,(l+Math.abs(e.z))/c);return{x:e.x+o*h,z:e.z+a*h}}const uf=(i,e)=>{const t=Math.sin(e);return Math.abs(t)>.35?t>0?1:-1:i===0?-1:1};function ff(i,e,t,n){if(Math.abs(t.z)>.3)return Math.atan2(t.x,-t.z);const s=t0("set",n),r=me(dr.lane*(e===0?1:-1)-i.z,-.7*s,.7*s);return Math.atan2(Math.sign(t.x)*Math.sqrt(s*s-r*r),-r)}function n0(i){const e=i.dir.x*i.face.x+i.dir.z*i.face.z;return e>.5?"front":e<-.5?"back":"side"}const i0=2.9,s0=(i,e,t)=>{const n=pr("set",i,e.team,ff(i,e.team,e.dir,e.power),e.power);return Ca(i,Oe(n.x,i0,n.z),t)};function jx(i,e,t,n=.05){const s=Ot(i.ball,Ve.height),r=hc(e,Ve.forward,Ve.height),o=s&&Math.hypot(s.pos.x-r.x,s.pos.z-r.z)<Ve.radius?s.pos:r,a={...fo(),pos:{...o},vel:s0(o,e,t)},l=[{...o}];for(let c=1;c<400;c++){if(es(a,1/120),a.vel.y<0&&a.pos.y<=i0){l.push({...a.pos});break}c%Math.round(n*120)===0&&l.push({...a.pos})}return l}function r0(i){const e={...fo(),pos:Oe(0,Ve.height,0),vel:Oe(1.8,Math.sqrt(2*De.gravity*(i-Ve.height)),0)};for(;e.vel.y>0;)es(e,1/120);return e.pos.y}const Gi=i=>i.live?i.players.find(e=>e.serve==="jump"):void 0,bi=i=>i.live?i.players.find(e=>e.serve==="float"):void 0,uc=i=>{const{pos:e,vel:t}=i.ball,n=De.gravity;return(t.y+Math.sqrt(Math.max(0,t.y*t.y+2*n*(e.y-sn.reach))))/n},fc=i=>Ke.reach+Qe.jumpBase+Qe.jumpApproach*i-.05,dc=i=>Qe.jumpSquat+Math.sqrt(2*(Qe.jumpBase+Qe.jumpApproach*i)/De.gravity),o0=i=>Qe.sprint*i*(Qe.carry*(dc(i)-Qe.jumpSquat)+Qe.jumpSquat);function Qx(i,e,t){const n=e.team===0?1:-1,s=me(Math.atan2(Math.sin(t-(n===1?0:Math.PI)),Math.cos(t-(n===1?0:Math.PI))),-.5,.5),r=Math.sin(s)*n,o=-Math.cos(s)*n,a=Math.max(.05,(e.pos.z*n-i.court.halfLength-Vr.gap)/Math.cos(s)),l=Math.min(1,Math.sqrt(2*Qe.accel*.8*a)/Qe.sprint),c=a+o0(l)+Ke.forward;e.serve="jump",e.runUp=l,e.charge=0,e.power=0,Mi(e,"ready"),e.poseTime=0,i.held=null,i.live=!0,i.ball.t=0,i.ball.vel=Ca(i.ball.pos,Oe(e.pos.x+r*c,fc(l),e.pos.z+o*c),Vr.apex)}const wd=i=>i.elev>Zm-.01;function ev(i,e,t,n,s,r,o){const a=e.team===0?1:-1;if(i.held===e.id){Mi(e,"serve"),e.poseTime=0,e.swung=!1,e.holding=!1,e.latch=0,e.face=Oe(Math.sin(t.yaw),0,-Math.cos(t.yaw));const l=Math.max(1,Math.hypot(t.mx,t.mz)),c=e.charge>0?0:sn.walk/l;if(e.vel.x=t.mx*c,e.vel.z=t.mz*c,e.pos.x=me(e.pos.x+e.vel.x*o,-i.court.width/2,i.court.width/2),e.pos.z=a*me((e.pos.z+e.vel.z*o)*a,i.court.halfLength+sn.behind,i.court.halfLength+sn.behind+3),Object.assign(i.ball,fo(),{pos:hc(e,sn.hold.forward,sn.hold.up)}),r&&e.charge===0)return Qx(i,e,t.yaw);if(s&&!n&&e.charge===0){e.serve="float",e.power=0,e.vel=Oe(),i.held=null,i.live=!0,i.ball.vel=Oe(0,Math.sqrt(2*De.gravity*At.toss),0);return}e.serve="stand",t.hit&&(n||e.charge>0)?e.charge+=o:e.charge>0&&(e.power=Math.min(1,e.charge/on.serve.full),e.aim=t.yaw,e.charge=0,e.vel=Oe(),i.held=null,i.live=!0,i.ball.vel=Oe(0,Math.sqrt(2*De.gravity*sn.toss),0))}else{e.vel.x=e.vel.z=0;const l=sn.contactAt-At.swing;if(e.serve==="float"&&!e.swung&&e.poseTime<l)e.poseTime=Math.min(e.poseTime,l-.05),(t.hit||t.set)&&(n||s||e.charge>0)?e.charge+=o:e.charge>0&&(e.power=Math.min(1,e.charge/on.float.full),e.aim=t.yaw,e.charge=0,e.poseTime=l);else if(!e.swung&&e.serve==="float"&&e.poseTime>=sn.contactAt){e.swung=!0;const h=-uc(i),u=Math.abs(h);if(u>At.miss){i.events.push({type:"whiff",player:e.id,note:h>0?"Swung too late":"Swung too early"});return}const f=Math.max(0,u-At.clean)/(At.miss-At.clean),d=i.ball,p=pr("float",d.pos,e.team,e.aim,e.power,i.court),x=Oe(p.x,De.radius,p.z);let m=At.softSpeed+(At.speed-At.softSpeed)*e.power,g=ki(d.pos,x,m,0);for(;wd(g);)g=ki(d.pos,x,m+=.4,0);for(;(g.netY??0)<et.netHeight+.4&&m>8;)g=ki(d.pos,x,m-=.4,0);const v=h>0?1-f*At.short:1+f*At.long;d.vel=Oe(g.vel.x*v,g.vel.y*v,g.vel.z*v),d.spin=Oe(),d.t=0,d.seed=i.time*7.31%6.28,d.wobble=(e.team===0?1:-1)*(1-f)*(At.most-(At.most-At.least)*Math.min(1,Math.abs(e.power-At.best)/.4)),e.serve="stand",ra(i,e,"serve",1-f,f===0?"Float serve":h>0?"Late float serve":"Early float serve")}else if(!e.swung&&e.poseTime>=sn.contactAt){e.swung=!0;const h=sn,u=i.ball,f=pr("serve",u.pos,e.team,e.aim,e.power,i.court),d=Oe(f.x,De.radius,f.z);let p=h.softSpeed+(h.speed-h.softSpeed)*e.power,x=ki(u.pos,d,p,h.topspin);for(;wd(x);)x=ki(u.pos,d,p+=.4,h.topspin);for(;(x.netY??0)<et.netHeight+.25&&p>8;)x=ki(u.pos,d,p-=.4,h.topspin);u.vel=x.vel,u.spin=x.spin,u.wobble=0,u.seed=i.time*7.31%6.28,u.t=0,ra(i,e,"serve",1,"Standing serve")}else e.poseTime>sn.duration&&Mi(e,"ready")}}function a0(i,e,t,n,s=e.easy){const r=t.hit&&!e.prevHit,o=t.set&&!e.prevSet,a=t.jump&&!e.prevJump;e.prevHit=t.hit,e.prevSet=t.set,e.prevJump=t.jump,e.cooldown=Math.max(0,e.cooldown-n),e.poseTime+=n;const l=!e.grounded||e.squat>=0,c=i.live&&e.serve==="jump",h=t.hit||t.set&&!c;if(i.held===e.id||e.pose==="serve")return ev(i,e,t,r,o,a,n);if(e.pose==="dive"){e.poseTime>On.duration&&Mi(e,"ready");const p=e.poseTime<.3?1:Math.max(0,1-(e.poseTime-.3)/On.slide)**2;return e.vel.x=e.face.x*e.runUp*p,e.vel.z=e.face.z*e.runUp*p,r?e.since=0:e.since+=n,Bc(i,e,n)}if(e.pose==="swing")e.poseTime>Ke.duration&&Mi(e,"ready");else if(l){const p=i.live&&e.charge===0&&Math.abs(e.pos.z)<qs.near&&i.ball.pos.z*(e.team===0?1:-1)<0;Mi(e,p?"block":"ready"),p||(h?(e.charge+=n,e.swing=t.hit?"spike":"tip"):e.charge>0&&(e.power=Math.min(1,e.charge/on[e.swing].full),e.aim=t.yaw,e.charge=0,Mi(e,"swing"),e.swung=!1))}else if(c)Mi(e,"ready");else{if((r||o)&&(e.holding=!0,e.charge=0,e.latched=r?"platform":"hands",r||(e.aim=uf(e.team,t.yaw)*Math.PI/2,e.dirIdle=1)),e.holding){if(e.power=Math.min(1,e.charge/on[e.latched==="platform"?"pass":"set"].full),e.since=0,e.latch=Aa,e.latched==="platform")e.aim=t.yaw;else if(t.set){const p=Math.hypot(t.mx,t.mz);e.dirIdle=p>.3?0:e.dirIdle+n,p>.3?e.dir={x:t.mx/p,z:t.mz/p}:e.dirIdle>dr.keyGrace&&(e.dir={x:Math.sign(e.aim),z:0})}(e.latched==="platform"?t.hit:t.set)?e.charge+=n:(e.holding=!1,e.charge=0)}else e.latch=Math.max(0,e.latch-n),e.since+=n;Mi(e,e.holding||e.latch>0?e.latched:"ready")}if(e.pose==="platform"&&i.live&&e.cooldown<=0&&nv(i,e,t))return Bc(i,e,n);if(e.pose==="platform"){const p=i.ball.pos.x-e.pos.x,x=i.ball.pos.z-e.pos.z,m=Math.hypot(p,x);m>.3&&(e.face.x=p/m,e.face.z=x/m)}else if(!(e.grounded&&e.cooldown>0)){const p=e.pose==="swing"||e.pose==="hands"?e.aim:e.pose==="block"?e.team===0?0:Math.PI:t.yaw;e.face.x=Math.sin(p),e.face.z=-Math.cos(p)}if(e.grounded){const p=e.pose==="platform"?Qe.platform:t.sprint?Qe.sprint:Qe.run,x=Math.max(1,Math.hypot(t.mx,t.mz)),m=e.pose==="platform"&&e.cooldown<=0&&Ia(i,e)&&cc(e)?Ot(i.ball,Nt.height,Jn.soon):null,g=m&&Qm(e,t,m.pos)?Td(i,e,s,Jn.range,Jn.step):e.pose==="hands"||s&&e.pose==="platform"&&Math.hypot(t.mx,t.mz)<.3?Td(i,e,s):{x:t.mx/x*p,z:t.mz/x*p},v=g.x-e.vel.x,M=g.z-e.vel.z,y=Math.hypot(v,M),b=y>0?Math.min(1,Qe.accel*n/y):0;e.squat<0&&(e.vel.x+=v*b,e.vel.z+=M*b),e.squat<0&&a?(e.squat=0,e.holding=!1,e.latch=e.charge=0,e.runUp=me(Math.hypot(e.vel.x,e.vel.z)/Qe.sprint,0,1)):e.squat>=0&&(e.squat+=n)>=Qe.jumpSquat&&(e.squat=-1,e.grounded=!1,e.vel.y=Math.sqrt(2*De.gravity*(Qe.jumpBase+Qe.jumpApproach*e.runUp)),e.vel.x*=Qe.carry,e.vel.z*=Qe.carry,i.events.push({type:"jump",player:e.id}))}else e.vel.x+=t.mx*Qe.airAccel*n,e.vel.z+=t.mz*Qe.airAccel*n,s&&i.live&&e.cooldown<=0&&sv(i,e,n),e.vel.y-=De.gravity*n;const u=i.court.halfLength+.03,f=e.team===0?1:-1,d=e.pos.z*f>=u;Bc(i,e,n),c&&e.grounded&&d&&e.pos.z*f<u&&(e.pos.z=u*f),e.pos.y<=0&&!e.grounded&&(e.pos.y=0,e.vel.y=0,e.grounded=!0,e.vel.x*=.5,e.vel.z*=.5,e.charge>0&&(e.charge=0,i.events.push({type:"unreleased",player:e.id})))}function tv(i,e,t,n){a0({...i,events:[]},e,t,n,!1)}function Bc(i,e,t){e.pos.x+=e.vel.x*t,e.pos.y+=e.vel.y*t,e.pos.z+=e.vel.z*t;const n=e.team===0?1:-1;e.pos.z*n<.35&&(e.pos.z=.35*n,e.vel.z*n<0&&(e.vel.z=0)),e.pos.z=me(e.pos.z,-i.court.halfLength-4,i.court.halfLength+4),e.pos.x=me(e.pos.x,-i.court.width/2-3,i.court.width/2+3)}function nv(i,e,t){const n=Math.hypot(t.mx,t.mz),s=Ia(i,e)&&cc(e);if(n<.5||i.ball.vel.y>1)return!1;const r=Ot(i.ball,On.height,s?Jn.soon:On.soon);if(!r)return!1;const o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a),c=s&&l>Jn.dive&&l<Jn.reach&&Qm(e,t,r.pos);return!c&&(r.t>On.soon||l<(e.easy?Ki.diveMin:On.min)||l>On.max||(o*t.mx+a*t.mz)/(l*n)<.6)?!1:(Mi(e,"dive"),e.power=Math.max(e.power,On.power),e.poseTime=0,e.holding=!1,e.face=Oe(o/l,0,a/l),e.runUp=Math.min(c?Jn.speed:On.speed,Math.max(2.5,(l-On.forward)/Math.max(.05,r.t))),e.vel=Oe(e.face.x*e.runUp,0,e.face.z*e.runUp),!0)}function iv(i,e){const t=i.ball,n=e.team===0?1:-1,s=e.pos.y+qs.reach;if(t.vel.z*n<2||Math.abs(t.pos.z)>.32||t.pos.y>s+De.radius||t.pos.y<et.netHeight-.05||s<et.netHeight+.1)return;const r=t.pos.x+t.vel.x*.01-e.pos.x;if(Math.abs(r)>qs.half+De.radius)return;const o=Math.max(Math.abs(r)/(qs.half+De.radius),(t.pos.y-s+.12)/.3),a=o<qs.stuff,l=Math.abs(t.vel.z);a?(t.pos.z=-n*.16,t.vel=Oe(t.vel.x*.3+r*4,-2.5-l*.12,-n*(1.5+l*.28))):(t.pos.z=n*.2,t.vel=Oe(t.vel.x*.35+Math.sign(r)*1.5,3.5+l*.12,n*(1.5+l*.22))),t.spin=Oe(),t.wobble=0,ra(i,e,"block",a?1:.5,a?"Stuffed":"Got a touch")}function Td(i,e,t,n=t?Ki.range:dr.stepRange,s=t?Ki.step:dr.step){const r=e.pose==="platform"?Nt:Ve,o=i.live&&e.cooldown<=0?Ot(i.ball,r.height):null;if(!o)return{x:0,z:0};const a=o.pos.x-e.face.x*r.forward-e.pos.x,l=o.pos.z-e.face.z*r.forward-e.pos.z,c=Math.hypot(a,l),h=c>n||c<.02?0:Math.min(s,c*(s>Ki.step?12:6))/c;return{x:a*h,z:l*h}}function sv(i,e,t){if(i.ball.pos.z*(e.team===0?1:-1)<0)return;const n=e.pos.y+(e.vel.y>0?e.vel.y**2/(2*De.gravity):0),s=Ot(i.ball,Ke.reach+n,.9);if(!s)return;const r=s.pos.x-e.face.x*Ke.forward-e.pos.x,o=s.pos.z-e.face.z*Ke.forward-e.pos.z,a=Math.hypot(r,o);if(a>Ki.range)return;const l=Math.min(1/Math.max(s.t,.08),Ki.drift/Math.max(a,.01)),c=r*l-e.vel.x,h=o*l-e.vel.z,u=Math.hypot(c,h),f=u>0?Math.min(1,Ki.driftAccel*t/u):0;e.vel.x+=c*f,e.vel.z+=h*f}function rv(i,e,t){const n=e.pose==="dive",s=e.pose==="platform"||n,r=n?{...On,ready:0}:s?Nt:Ve,o=i.ball;if(e.poseTime<r.ready||n&&e.poseTime>.5)return;const a=hc(e,r.forward,r.height),l=ci(e),c=Oe((o.pos.x-a.x)*l,o.pos.y-a.y,(o.pos.z-a.z)*l),h=ys(c);if(h>r.radius||c.x*(o.vel.x-e.vel.x)+c.y*(o.vel.y-e.vel.y)+c.z*(o.vel.z-e.vel.z)<0)return;const f=s&&Ia(i,e)&&(n||e.holding&&(h<Jn.near||t.mx*(o.pos.x-e.pos.x)+t.mz*(o.pos.z-e.pos.z)>.2)),d=La(i,e),p=hf(i,e),x=cf(i,e),m=ys(o.vel),g=Math.hypot(e.vel.x,e.vel.z),v=(n?On.cost:0)+me((h-p)/(r.radius-p),0,1)*.6,M=n||f?0:me((g-.6)/3,0,1)*.4*(e.easy?Ki.moving:1),y=me((m-(s?14:9))/10,0,1)*(s?.3:.7)*(1-Ra.pace*d),b=n||f?0:e.holding?Vs.heldCost:me((e.since-x)/(Aa-x),0,1)*Vs.earlyCost,w=e.dir.x*e.face.x+e.dir.z*e.face.z,_=s?0:dr.side*Math.sqrt(Math.max(0,1-w*w)),S=s?0:dr.back*Math.max(0,-w),A=me(v+M+y+b+_+S,0,1),R=f?ov(o.pos,e.team):pr("pass",o.pos,e.team,e.aim,e.power),P=s?Ca(o.pos,Oe(R.x,Ve.height,R.z),Nt.apex):s0(o.pos,e,t.apex),D=n||f?1:e.holding?1+Vs.heldLong:1-Vs.earlyShort*(b/Vs.earlyCost);P.x*=D,P.z*=D,P.x+=A*(c.x*4+e.vel.x*.5+o.vel.x*.22),P.z+=A*(c.z*4+e.vel.z*.5+o.vel.z*.22),P.y*=1-.25*A,o.vel=P,o.spin=Oe(),o.wobble=0;const z=Math.max(v,M,y,b,_),L=n?"Diving save":A<.12?"Clean":f&&A<.4?"Dug it":!s&&z===_?"Set sideways":z===M?"Moving at contact":z===v?"Reaching":z===y?"Too much pace":e.holding?"Held too long":"Released early",V=n||e.holding?0:me(1.75-e.since/x,0,1)*me((.45-A)/.3,0,1);ra(i,e,s?"pass":"set",1-A,L,V,d)}function ov(i,e){const t=Jn.up*(e===0?1:-1)-i.z,n=Math.hypot(i.x,t),s=Math.min(1,Jn.far/(n||1));return{x:i.x-i.x*s,z:i.z+t*s}}function av(i,e,t){if(e.swung||e.poseTime<Ke.contactAt)return;const n=i.ball,s=Hh(e),r=jr(i,e),o=ci(e),a=Oe((n.pos.x-s.x)*o,(n.pos.y-s.y)*.8,(n.pos.z-s.z)*o),l=ys(a),c=a.x*e.face.x+a.z*e.face.z,h=a.x*-e.face.z+a.z*e.face.x,u=l<r?"Clean":Math.abs(a.y)>=Math.max(Math.abs(c),Math.abs(h))?a.y>0?"Early":"Late":Math.abs(h)>Math.abs(c)?"Ball too wide":c<0?"Ran under it":"Too far back";if(l>Ke.radius){e.poseTime+t>Ke.activeUntil&&(e.swung=!0,i.events.push({type:"whiff",player:e.id,note:u}));return}e.swung=!0;const f=1-me((l-r)/(Ke.radius-r),0,1),d=e.serve==="jump",p=d?Vr:Ke,x=pr(d?"jump":e.swing,n.pos,e.team,e.aim,e.power,i.court),m=Oe(x.x,De.radius,x.z);if(e.swing==="tip")n.vel=Ca(n.pos,m,Math.max(n.pos.y+.5,3.4)),n.spin=Oe();else{let g=(p.softSpeed+(p.speed-p.softSpeed)*e.power)*(d?.8+.2*e.runUp:.9+.1*e.runUp),v=ki(n.pos,m,g,p.topspin);for(;v.netY!==null&&v.netY<et.netHeight+(d?Vr.clear:.28)&&g>8;)v=ki(n.pos,m,g-=.7,p.topspin);g*=.7+.3*f;const M=(1-f)*(d?Vr.slip:1),y=v.elev+M*(a.y*(a.y>0?2.2:1.1)-Math.min(0,c)*.5-Math.max(0,c)*.3),b=M*h*.6,w=Math.cos(b),_=Math.sin(b),S=Oe(v.dir.x*w-v.dir.z*_,0,v.dir.x*_+v.dir.z*w);Object.assign(n,Bh(S,y,g,p.topspin*f))}n.wobble=0,e.serve="stand",ra(i,e,d?"serve":e.swing,f,f>.92?"Clean":f>.75?`Slightly off: ${u.toLowerCase()}`:u,0,La(i,e,!0))}function ra(i,e,t,n,s,r=0,o=0){e.cooldown=qm,e.latch=e.charge=0,e.holding=!1,i.boost={team:e.team,level:r*(1+o),from:t},i.events.push({type:"touch",kind:t,player:e.id,quality:n,speed:ys(i.ball.vel),note:s,gave:i.boost.level,used:o})}function df(i,e,t){if(i.time+=t,i.players.forEach((s,r)=>a0(i,s,e[r],t)),!i.live)return;const n=Gi(i)??bi(i);Jx(i.ball,t,(s,r)=>{n&&s==="floor"&&(n.serve==="float"&&(n.charge=0,Mi(n,"ready")),n.serve="stand"),i.events.push({type:"surface",surface:s,speed:r,pos:{...i.ball.pos}})},i.sand,i.court.width),i.players.forEach((s,r)=>{if(s.cooldown>0||n&&(s!==n||s.serve==="float"))return;const o=-i.ball.pos.z*(s.team===0?1:-1);if(o>(s.pose==="block"?.35:.12)){s.pose==="swing"&&!s.swung&&o<2.5&&s.poseTime+t>Ke.activeUntil&&(s.swung=!0,i.events.push({type:"whiff",player:s.id,note:"Ball over the net"}));return}s.pose==="platform"||s.pose==="hands"||s.pose==="dive"?rv(i,s,e[r]):s.pose==="swing"?av(i,s,t):s.pose==="block"&&iv(i,s)})}const Hc={metric:"km/h and metres",imperial:"mph and feet"};let pc=!1;const Ed=i=>{pc=i==="imperial"},l0=i=>pc?`${Math.round(i*2.23694)} mph`:`${Math.round(i*3.6)} km/h`,Qr=i=>pc?`${(i*3.28084).toFixed(1)} ft`:`${i.toFixed(1)} m`,kl=i=>pc?i<.6?`${Math.round(i*39.3701)} in`:Qr(i):i<1?`${Math.round(i*100)} cm`:Qr(i),Ai=(i,e)=>Math.atan2(e.x-i.x,-(e.z-i.z)),pt=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z);function pn(i,e,t,n=!0){const s=t.x-i.pos.x,r=t.z-i.pos.z,o=Math.hypot(s,r);if(o>.04){const a=Math.min(1,o*3)/o;e.mx=s*a,e.mz=r*a}e.sprint=n&&o>1}function Gh(i,e,t,n,s=0,r=!1){const o=Bt();o.yaw=Ai(e.pos,t),o.apex=n;const a=Ot(i.ball,Ve.height);if(!a)return o;const l=Math.sign(t.x-a.pos.x)||1,c=r?-l:l;pn(e,o,{x:a.pos.x-c*Ve.forward,z:a.pos.z}),o.yaw=c*Math.PI/2;const h=Math.max(.03,Zn("set",pt(a.pos,t))*on.set.full);return o.set=a.t>.03+s&&a.t<.03+s+h,o.set&&(o.mx=l,o.mz=0),o}function Tl(i,e,t,n=0){const s=Bt();s.yaw=Ai(e.pos,t);const r=Ot(i.ball,Nt.height);if(!r)return s;const o=Math.hypot(i.ball.vel.x,i.ball.vel.z)||1,a={x:r.pos.x+i.ball.vel.x/o*Nt.forward,z:r.pos.z+i.ball.vel.z/o*Nt.forward};pn(e,s,a);const l=Math.max(.03,Zn("pass",pt(e.pos,t))*on.pass.full);return s.hit=r.t>.06+n&&r.t<.06+n+(pt(e.pos,a)<.4?l:Math.min(l,.16)),s}function Ad(i,e,t){const n=Bt(),s=i.team===0?1:-1;return n.yaw=s===1?0:Math.PI,!i.grounded||i.squat>=0||(pn(i,n,{x:e,z:s*.55},!0),n.jump=t<=dc(0)&&t>.1&&Math.abs(i.pos.z)<1.2),n}const Rd=i=>Math.sqrt(2*(i-Ve.height)/De.gravity)+Math.sqrt(2*(i-(Ke.reach+Qe.jumpBase+Qe.jumpApproach-.05))/De.gravity),pf=1;function c0(i,e=pf){const t=Ot(i.ball,fc(e));return t&&t.t-dc(e)}function Ks(i,e,t=1/0,n=e,s=pf,r=1.6){const o=(h,u,f)=>{const d=pt(i,f)||1;return{x:h.x-(f.x-i.x)/d*u,z:h.z-(f.z-i.z)/d*u}},a=dc(s),l=o(i,Ke.forward,e),c=o(l,o0(s),n);return{start:o(c,r,n),takeoff:c,under:l,jumpIn:t-a,t}}function h0(i,e,t,n=0){const s=Bt(),r=uc(i)-At.swing-n;return s.yaw=Ai(e.pos,t),s.set=r>0&&r<=Math.max(.03,Zn("float",Math.abs(t.z),i.court)*on.float.full),s}function mf(i,e){const t=Ot(i.ball,fc(e.runUp));if(!t)return null;const n=e.team===0?1:-1,s={x:t.pos.x+(t.pos.x-e.pos.x)*.2,z:t.pos.z-n*3},r=Ks(t.pos,s,t.t,s,e.runUp,0);return e.grounded&&e.squat<0?{...r,start:{x:e.pos.x,z:e.pos.z}}:r}function u0(i,e,t,n=0){const s=Bt(),r=mf(i,e);if(s.yaw=Ai(e.pos,t),!r)return s;if(!e.grounded||e.squat>=0){const o=r.t-Ke.contactAt-n;return s.hit=o>0&&o<=Math.max(.02,Zn("jump",Math.abs(t.z),i.court)*on.jump.full),s.mx=Math.sign(r.under.x-e.pos.x-e.vel.x*r.t),s.mz=Math.sign(r.under.z-e.pos.z-e.vel.z*r.t),s}if(r.jumpIn<=0)s.jump=!0;else if(mc(e,r)){pn(e,s,r.under),s.sprint=!0;const o=Math.hypot(s.mx,s.mz)||1;s.mx/=o,s.mz/=o}return s}function us(i,e,t=e){const n=Ot(i.ball,fc(pf));return n&&Ks(n.pos,e,n.t,t)}function mc(i,e,t=0){const n=pt(i.pos,e.takeoff)||1,s=Qe.sprint,r=Math.min(s,(i.vel.x*(e.takeoff.x-i.pos.x)+i.vel.z*(e.takeoff.z-i.pos.z))/n);return e.jumpIn<=n/s+(s-r)**2/(2*Qe.accel*s)+t}const lv=.225;function cv(i,e,t,n){const s=Bt(),r=Ks(e,t,n);if(s.yaw=Ai(i.pos,t),!i.grounded||i.squat>=0)return s;if(r.jumpIn<=0)s.jump=r.jumpIn>-.1;else if(mc(i,r)){pn(i,s,r.under),s.sprint=!0;const o=Math.hypot(s.mx,s.mz)||1;s.mx/=o,s.mz/=o}else pn(i,s,r.start);return s}function f0(i,e,t,n="spike",s=0,r=t){const o=Bt();o.yaw=Ai(e.pos,t);const a=us(i,t,r);if(!a)return o;if(!e.grounded||e.squat>=0){const l=Zn(n,Math.abs(t.z),i.court)*on[n].full,c=a.t-Ke.contactAt-s;return o[n==="spike"?"hit":"set"]=c>0&&c<=Math.max(.02,l),o.mx=Math.sign(a.under.x-e.pos.x-e.vel.x*a.t),o.mz=Math.sign(a.under.z-e.pos.z-e.vel.z*a.t),o}if(a.jumpIn<=0)o.jump=!0;else if(mc(e,a)){pn(e,o,a.under),o.sprint=!0;const l=Math.hypot(o.mx,o.mz)||1;o.mx/=l,o.mz/=l}else pn(e,o,a.start);return o}const oa={spike:{title:"Spike",goal:"Your setter puts it up. Run in, jump, and hit the ring."},pass:{title:"Pass",goal:"Get behind the serve, stop, and pass to the ring."},set:{title:"Set",goal:"Get under the ball, hold F, pick a side with A or D, release."},attack:{title:"Pass + Spike",goal:"Pass the serve to your setter, then attack."},serve:{title:"Serve",goal:"Hit the ring. Left click, F to toss a float, Space for a jump serve."}},Cd={stand:"Standing",float:"Float",jump:"Jump"},Ps={x:1.2,z:1.3},El=1.1,Ha={x:1.5,z:et.halfLength+1.1};class hv{constructor(e,t=Math.random){this.name=e,this.rnd=t;const n=e==="set"?{x:1.2,z:2.4}:e==="spike"?{x:-2.2,z:4.2}:e==="serve"?Ha:{x:-1,z:5.4};this.w=Pa([sa(0,0,n.x,n.z),sa(1,0,Ps.x,Ps.z)]),this.nextTarget()}name;rnd;w;target={x:0,z:-5.5};attempts=0;made=0;streak=0;best=0;wait=1;touches=[];ended=!1;onResult=()=>{};get title(){return oa[this.name].title}get goal(){return oa[this.name].goal}get involved(){return this.name!=="serve"||!!(Gi(this.w)??bi(this.w))}kind="stand";tried={stand:[0,0],float:[0,0],jump:[0,0]};get board(){return this.name==="serve"?{big:`${this.made} / ${this.attempts}`,small:Object.keys(Cd).map(e=>`${Cd[e]} ${this.tried[e].join("/")}`).join("  ")}:{big:`${this.made} / ${this.attempts}`,small:`Streak ${this.streak}   Best ${this.best}`}}get attacking(){return this.name==="spike"||this.name==="attack"}get attackPhase(){return this.name==="spike"||this.name==="attack"&&this.touches.includes(0)}get next(){const e=this.touches.length;return!this.w.live||this.ended?null:this.name==="serve"?bi(this.w)?"float":Gi(this.w)?"spike":null:e===0?this.name==="spike"?null:this.name==="set"?"set":"pass":this.attacking&&this.touches[e-1]===1?"spike":null}myspot(e){const t=this.touches.length;return this.w.live&&!this.ended&&t===0&&this.name!=="spike"&&this.name!=="serve"?this.standSpot(e):null}standSpot(e){const t=Zr(this.w.ball),n=this.touches[this.touches.length-1],s=this.touches.length,r=()=>Ot(t,De.radius)?.pos??null;if(this.ended||t.pos.y<.5)return null;if(this.name==="serve")return s?r():null;const o=this.name==="set"?"set":this.name==="pass"?"pass":this.name==="spike"?s===0?"botset":n===1?"spike":null:s===0?"pass":s===1&&n===0?"botset":n===1?"spike":null;if(!o||s>0&&!this.attacking)return r();const a=o==="pass"?Nt.height:o==="spike"?Ke.reach+Qe.jumpBase:Ve.height,l=Ot(t,a)?.pos;if(!l)return r();const c=o==="pass"?Nt.forward:o==="spike"?Ke.forward:o==="set"?Ve.forward:0,h=this.w.players[0],u=h.pose==="hands"?Math.sign(h.aim):uf(h.team,e),f=o==="pass"?t.vel.x:o==="set"?-u:-Math.sin(e),d=o==="pass"?t.vel.z:o==="set"?0:Math.cos(e),p=Math.hypot(f,d)||1;return{x:l.x+f/p*c,z:l.z+d/p*c}}setSpot={x:-3,z:1.15};pickSetSpot(){const e=this.w.players[0].pos.x,t=Ps.x,n=e<t?-1:1;this.setSpot={x:me(Math.abs(e-t)<1.6?t+n*1.6:e,-3.4,3.4),z:1.15}}spikeGuide(){if(this.name==="serve")return Gi(this.w)?mf(this.w,this.w.players[0]):null;if(!this.w.live||this.ended||!this.attackPhase)return null;const e=this.touches.length;return this.touches[e-1]===1?us(this.w,this.target):e===(this.name==="spike"?0:1)?Ks(this.setSpot,this.target):null}needed(e){if(this.name==="serve")return e==="serve"||e==="float"||e==="jump"?Zn(e,-this.target.z):null;if(e==="spike"||e==="tip")return this.attacking?Zn(e,-this.target.z):null;const t=this.w.players[0].pos,n=this.name==="attack"?Ps:this.target;return this.name==="spike"?null:Zn(e,Math.hypot(n.x-t.x,n.z-t.z))}range(e,t){return e+(t-e)*this.rnd()}nextTarget(){this.target=this.name==="serve"?{x:this.range(-2.7,2.7),z:this.range(-6.6,-4.4)}:this.attacking?{x:this.range(-2.8,2.8),z:this.range(-6.8,-5)}:this.name==="pass"?{...Ps}:{x:this.rnd()<.5?-3:3,z:1.1}}feed(){const e=this.w,t=e.ball=fo();if(e.boost=lf(),this.touches=[],this.ended=!1,this.nextTarget(),this.pickSetSpot(),this.name==="serve"){const a=e.players[0];a.pos.z<et.halfLength&&(a.pos={...Oe(me(a.pos.x,-et.width/2,et.width/2),0,Ha.z)},a.vel=Oe()),a.serve="stand",e.live=!1,e.held=0;return}if(e.live=!0,this.name==="spike"||this.name==="set"){t.pos=Oe(this.range(-1,1),1.2,7.4);const a=this.name==="spike"?Ps:{x:this.range(0,2),z:this.range(1.2,2.6)};t.vel=Ca(t.pos,Oe(a.x,Ve.height,a.z),4.6);return}const n=e.players[0].pos,s=Oe(me(n.x+this.range(-1.8,1.8),-3.3,3.3),.85,me(n.z+this.range(-1.5,1),3.8,7));t.pos=Oe(this.range(-2.5,2.5),2.7,-8.6);let r=this.range(15,17.5),o=ki(t.pos,s,r,0);for(;(o.netY??0)<et.netHeight+.35&&r>11.5;)o=ki(t.pos,s,r-=.4,0);t.vel=o.vel,t.wobble=1,t.seed=this.range(0,6)}finish(e,t){if(!this.ended){if(this.ended=!0,this.wait=1.5,this.attempts++,this.name==="serve"){const n=this.tried[this.kind];n[1]++,e&&n[0]++}e?(this.made++,this.streak++,this.best=Math.max(this.best,this.streak)):this.streak=0,this.onResult({good:e,text:t})}}botInput(e){const t=this.w,n=t.players[1],s=this.touches[this.touches.length-1];if(!this.ended&&(this.name==="spike"?this.touches.length===0:this.name==="attack"&&s===0&&this.touches.length===1)&&t.live)return Gh(t,n,this.setSpot,e.apex);const o=Bt();return o.yaw=Ai(n.pos,t.players[0].pos),pn(n,o,this.name==="spike"||this.name==="attack"?Ps:{x:-5.4,z:5},!1),o}demoServe(){const e=this.w,t=e.players[0],n=Bt(),s=["stand","float","jump"][this.attempts%3];return n.yaw=Ai(t.pos,this.target),this.held=e.held===0?this.held+kn:0,Gi(e)?u0(e,t,this.target):bi(e)?h0(e,t,this.target):(e.held!==0||(s==="jump"?n.jump=this.held>.8:s==="float"?n.set=this.held>.8&&this.held<.85:n.hit=this.held>.8&&this.held<.8+Zn("serve",-this.target.z)*on.serve.full),n)}held=0;demoInput(){if(this.name==="serve")return this.demoServe();const e=this.w.players[0],t=Bt();t.yaw=Ai(e.pos,this.target);const n=this.name==="spike"?{x:-2.2,z:4.2}:this.name==="set"?{x:1.2,z:2.4}:{x:-1,z:5.4};return!this.w.live||this.ended?(pn(e,t,n,!1),t):this.name==="set"?this.touches.length?t:Gh(this.w,e,this.target,Ve.apexDefault):this.name!=="spike"&&!this.touches.length?Tl(this.w,e,Ps):this.name==="pass"?t:this.touches[this.touches.length-1]===1?f0(this.w,e,this.target):(pn(e,t,this.spikeGuide()?.start??{x:-2.2,z:4.2}),t)}tick(e,t){const n=this.w;if(this.name==="serve"){const r=n.players[0];this.ended&&r.grounded?(e={...Bt(),yaw:e.yaw},r.pos.z<Ha.z-.1&&pn(r,e,{x:r.pos.x,z:Ha.z})):(n.held===0||Gi(n)||bi(n))&&(this.kind=r.serve)}(!n.live&&n.held===null||this.ended)&&(this.wait-=t,this.wait<=0&&this.feed()),df(n,[e,this.botInput(e)],t);const s=n.events;n.events=[];for(const r of s)if(r.type==="touch"){if(this.touches.push(r.player),this.name==="attack"&&r.player===0&&this.touches.length===1&&this.pickSetSpot(),r.player===0&&!this.attacking&&this.name!=="serve"&&!this.ended){const o=Ot(n.ball,this.name==="pass"?Ve.height:2.9),a=o?Math.hypot(o.pos.x-this.target.x,o.pos.z-this.target.z):99;this.finish(a<El,a<El?"On target":a<20?`${Qr(a)} off`:"Shanked")}}else if(r.type==="surface"&&r.surface==="floor"&&!this.ended){const{x:o,z:a}=r.pos,l=De.radius;this.touches.includes(0)?a>0?this.finish(!1,this.name==="serve"||this.attackPhase&&this.touches[this.touches.length-1]===0&&this.touches.length>1?"Into the net":"Dropped"):Math.abs(o)>et.width/2+l||a<-et.halfLength-l?this.finish(!1,"Out"):this.finish(!0,Math.hypot(o-this.target.x,a-this.target.z)<El?"Bullseye":"In"):this.finish(!1,this.name==="serve"?"Missed the toss":"No touch")}return s}}const Pd=.8;class d0{constructor(e){this.s=e}s;get mine(){return this.s.phase==="rally"&&this.s.plan?.actor===0?this.s.plan.kind:null}get tossed(){return Gi(this.s.w)?.id===0}get floating(){return bi(this.s.w)?.id===0}get next(){return this.floating?"float":this.tossed?"spike":{pass:"pass",free:"pass",set:"set",hit:"spike",leave:null}[this.mine??"leave"]}get involved(){return this.tossed||this.floating||this.mine!==null&&this.mine!=="leave"}get close(){const{w:e}=this.s;if(!jm(e,e.players[0]))return!1;const t=Ot(Zr(e.ball),De.radius)?.pos;return!!t&&(Math.abs(t.x)>e.court.width/2-Pd||Math.abs(t.z)>e.court.halfLength-Pd)}get say(){const{phase:e,server:t,plan:n,names:s,crew:r}=this.s,o=r?void 0:s?.[1];if(e==="serve")return t===0?"Your serve! Hold left click, F to toss a float, or Space for a jump serve":r?.switchTo?`After the serve, switch to the ${r.switchTo}`:"";if(this.floating)return"Hold F, and let go as it drops to your hand";if(this.tossed)return"Run in, jump, and let go as you meet it";if(r?.moved){const u=`Rotate! You're ${r.moved}`;return t===0?`${u}, and you serve`:r.moved==="at the net"?`${u}. You set and block`:r.sets?`${u}. ${r.moved.startsWith("back")?"Run in to set":"You set"}`:u}if(e!=="rally"||!n)return"";const{team:a,actor:l,kind:c}=n;if(a===1){const u=this.s.w.players[0],f=this.s.mateBlocks?"I'll block":"";return c!=="hit"||u.pos.z<2.5||!u.grounded?f&&`${f}, you cover`:cc(u)?"Ready! Press the way it goes":`${f&&`${f}. `}Get in place, then hold left click to dig`}if(c==="leave")return"Out! Let it go";const h=s?.[l];return l!==0&&r&&h&&c!=="set"?`${h}'s ball${c!=="pass"?". Cover them":r.youSet?". You set next":". Get ready to hit"}`:l!==0&&r?c==="set"?r.foil?`Set's going to ${r.foil}. Run in and jump to fake`:r.yours?"Get ready to hit":"Cover the hitter":c==="pass"?`Mine! ${r.youSet?"You set next":"Get ready to hit"}`:"Mine! Cover me":l===0&&this.close?"Yours! In or out?":l!==0?c==="set"?"Get ready to hit":o?`${o}'s ball${c==="pass"?". You set next":""}`:c==="pass"?"Mine! You set next":"Mine!":{pass:"Yours! Pass it",set:r?"Yours! Set a hitter":o?`Set it to ${o}`:"Set it to me",hit:"Hit it!",free:"Get it over the net"}[c]}myspot(e){const t=this.mine;if(t!=="pass"&&t!=="set"&&t!=="free")return null;const n=Zr(this.s.w.ball),s=Ot(n,t==="set"?Ve.height:Nt.height)?.pos;if(!s)return null;if(t==="set"){const o=this.s.w.players[0],a=o.pose==="hands"?Math.sign(o.aim):uf(0,e);return{x:s.x-a*Ve.forward,z:s.z}}const r=Math.hypot(n.vel.x,n.vel.z)||1;return{x:s.x+n.vel.x/r*Nt.forward,z:s.z+n.vel.z/r*Nt.forward}}spikeGuide(){const e={x:0,z:-5.5},{w:t,phase:n,plan:s,setSpot:r,crew:o}=this.s;return this.tossed?mf(t,t.players[0]):this.mine==="hit"?us(t,e):n==="rally"&&s?.team===0&&s.actor!==0&&s.kind==="set"?Ks(o?.lane??r,e):null}needed(e){const{w:t,crew:n,setSpot:s}=this.s,r=t.players[0].pos,o=t.players[1].pos;return e==="pass"?this.mine==="free"?Zn("pass",r.z+5):Zn("pass",pt(r,n?.passTo??{x:me(o.x*.45,-1.2,1.2),z:1.7})):e==="set"?Zn("set",Math.max(1.7,Math.abs((n?s.x:o.x<r.x?-2.7:2.7)-r.x))):e==="serve"||e==="float"?Zn(e,7,t.court):null}}const Ri=(i,e)=>i<e?0:1,Ld=new Map;function Oi(i,e){const t=e*2+i;let n=Ld.get(t);return n||Ld.set(t,n=Array.from({length:e},(s,r)=>i*e+r)),n}function di(i,e,t){const n=i%t,s=e%t;return(Ri(i,t)^Ri(e,t))*t+(n===s?0:n===0?s:n)}const p0=(i,e,t,n)=>di(di(i,e,n),di(t,e,n),n),m0=(i,e,t,n)=>di(di(i,di(t,e,n),n),e,n),eo={setter:{title:"Setter",short:"S"},outside:{title:"Outside",short:"OH"},middle:{title:"Middle",short:"MB"},opposite:{title:"Opposite",short:"OPP"},libero:{title:"Libero",short:"L"}},uv=["setter","outside","middle","opposite","outside","middle"];function Id(i="setter"){const e=["setter","outside","middle","opposite","outside","libero"],t=e.indexOf(i);return[e[0],e[t]]=[e[t],e[0]],e}function fv(i,e,t){const n=uv[i];return n==="middle"?t.indexOf(e?"middle":"libero"):n==="outside"&&i===4?t.lastIndexOf(n):t.indexOf(n)}const Nd=()=>({kills:0,attacks:0,aces:0,serves:0,blocks:0,digs:0,assists:0,errors:0,other:0,fastest:{spike:0,serve:0},contact:{pass:{n:0,quality:0},set:{n:0,quality:0},spike:{n:0,quality:0}}}),g0=i=>i.kills+i.aces+i.blocks+i.other,Ga=i=>i?.kind==="spike"||i?.kind==="tip",dv=["Double touch","Four touches","Back-row block","Back-row attack","Libero attack","Under the net","Outside the antenna"];class x0{constructor(e){this.size=e,this.lines=Array.from({length:e*2},Nd)}size;lines;rallies=0;longest=0;given=[0,0];partial=!1;rally=null;event(e){if(e.type!=="touch"||e.fix)return;if(e.kind==="serve")this.rally=[];else if(!this.rally)return;const t=this.lines[e.player],n={player:e.player,team:Ri(e.player,this.size),kind:e.kind,quality:e.quality},s=e.kind==="tip"?"spike":e.kind;this.keptUp(),this.rally.push(n),s==="spike"&&t.attacks++,s==="serve"&&t.serves++,(s==="pass"||s==="set"||s==="spike")&&(t.contact[s].n++,t.contact[s].quality+=e.quality),(e.kind==="spike"||e.kind==="serve")&&(t.fastest[e.kind]=Math.max(t.fastest[e.kind],e.speed))}facing(e){const t=this.rally,n=t[e].team;let s=e-1;for(;s>=0&&t[s].team===n&&t[s].kind==="block";)s--;return s>=0&&t[s].team!==n&&(Ga(t[s])||t[s].kind==="serve"||t[s].kind==="block")?t[s]:null}keptUp(){const e=this.rally,t=e.length-1;t>=0&&e[t].kind==="pass"&&Ga(this.facing(t)??void 0)&&this.lines[e[t].player].digs++}point({winner:e,reason:t,by:n}){const s=this.rally;if(this.rally=null,t==="Missed the serve"&&n!==void 0&&n>=0){this.rallies++,this.given[e]++,this.lines[n].errors++,this.lines[n].serves++;return}if(!s?.length)return;this.rallies++,this.longest=Math.max(this.longest,s.length),this.rally=s;const r=s.length-1,o=s[r],a=this.lines,l=(c,h)=>{const u=a[c.player];if(Ga(c)){u.kills++;const f=s[h-1];f&&f.team===c.team&&f.kind!=="block"&&a[f.player].assists++}else c.kind==="serve"?u.aces++:c.kind==="block"?u.blocks++:u.other++};if(o.team===e)this.keptUp(),l(o,r);else{const c=t==="Dropped"&&o.kind==="pass"&&o.quality>.6,h=dv.includes(t)||c?null:this.facing(r);c&&this.keptUp(),h?(l(h,s.lastIndexOf(h)),o.kind!=="block"&&a[o.player].errors++):(this.given[e]++,(t!=="Dropped"||Ga(o)||o.kind==="serve")&&a[o.player].errors++)}this.rally=null}team(e){const t=Nd();return this.lines.forEach((n,s)=>{if(Ri(s,this.size)===e)for(const r of["kills","attacks","aces","serves","blocks","digs","assists","errors","other"])t[r]+=n[r]}),t}}const Al={easy:{react:.42,timing:.07,aim:1.25,sense:.15,pace:.8,block:.3,read:[.06,.06,.06],serves:[.1,0],risk:[.16,.06]},normal:{react:.28,timing:.032,aim:.65,sense:.55,pace:.92,block:.65,read:[0,.17,.17],serves:[.45,.08],risk:[.18,.05]},hard:{react:.17,timing:.018,aim:.35,sense:.95,pace:1,block:.95,read:[0,0,.27],serves:[.4,.4],risk:[.2,.04]}},Va={slow:.2,misread:1.2,lean:.2,dodge:.7},Gc={slow:.75,quick:.5},wr={inside:.7,outside:.6,off:[.06,.11]},ss={any:.02,pace:.3,float:.05,slow:15,fast:19,off:[.26,.42]},pv=.12,Dd={easy:{fast:0,decoy:0,back:0},normal:{fast:.35,decoy:.35,back:.2},hard:{fast:.7,decoy:.75,back:.45}},qn={run:.45,from:5.5,reach:3.6,watch:.4,near:4.2,before:.45,after:.75,hold:.7,wary:.8,sharp:.35,honest:.35,least:.1},Ud={middle:3.6,side:4.05},Ii=(i,e)=>{let t=i[0],n=1/0;for(const s of i){const r=e(s);r<n&&(n=r,t=s)}return t},Vc=i=>i>=0?0:1,kt=i=>i===0?1:-1,Od=(i,e,t=0)=>Math.abs(e.x)<=i.width/2+t&&Math.abs(e.z)<=i.halfLength+t,mr={2:[[-2,5.1],[2,5.1]],3:[[2.3,5.9],[.9,2.3],[-2.3,5.9]],4:[[2.3,6.3],[2.2,2.5],[-2.2,2.7],[-2.3,6.3]],5:[[3,6],[2.2,2.5],[-2.2,2.7],[-3,6],[0,7]],6:[[3,6.1],[3,2.7],[0,2.4],[-3,2.7],[-3,6.1],[0,7.1]]},Rl=3,Fd=(i,e)=>mr[i][e][1]<Rl,mv={front:{outside:[-3,2.4],middle:[0,1.8],opposite:[3,2.4],setter:[3,2.4],libero:[-3,6.1]},back:{libero:[-3,6.1],outside:[0,7.1],opposite:[3,6.1],setter:[3,6.1],middle:[0,1.8]}},Vh=1,gv={3:["back right","at the net","back left"],4:["back right","front right","front left","back left"],5:["back right","front right","front left","back left","back middle"],6:["back right","front right","front middle","front left","back left","back middle"]},v0=Object.keys(mr).map(Number),y0=([i,e],t)=>({x:i*kt(t),z:e*kt(t)});function Wh(i,e,t,n=2,s=i%n){const r=y0(mr[n][s],Ri(i,n));return t!=="over"&&e===i?{x:r.x*.7,z:Math.sign(r.z)*(uo(n).halfLength+sn.behind+.3)}:r}const xv=(i,e,t)=>t===2?i%2:(i-e[Ri(i,t)]+2*t)%t,vv=(i,e)=>Oi(0,i).map(t=>({id:t,x:mr[i][e[t]][0],z:mr[i][e[t]][1]}));function _0(i){return{youSet:i.setter===0,lane:i.lane??i.setSpot,passTo:{x:.9,z:1.7},moved:i.rotated?gv[i.size][i.spot]:null,sets:i.spot===Vh,switchTo:null,foil:i.hitter!==0&&i.lane?i.names?.[i.hitter]??"your teammate":null,yours:i.hitter===0}}function M0(i,e,t){const n={...Bt(),yaw:e.yaw,apex:e.apex};return pn(i,n,t),n}class S0{constructor(e,t=Math.random,n=2,s="outside"){this.level=e,this.rnd=t,this.size=n,this.tally=new x0(n),this.youSet=s==="setter"&&n>2&&n<6,this.tricks=[Dd[e==="hard"?"normal":e],Dd[e]];const r=Array.from({length:n*2},(a,l)=>l),o=Al[e==="easy"||n>2&&e==="normal"?"normal":"hard"];n===6&&(this.roles=[...Id(s),...Id()]),this.turn=[0,n-1],this.line(),this.server=this.at(0,0),this.w=Pa(r.map(a=>{const l=this.base(a);return sa(a,Ri(a,n),l.x,n===2?Math.sign(l.z)*5:l.z)}),uo(n)),this.skills=r.map(a=>a===0?Al.normal:a<n?o:Al[e]),this.used=r.map(Bt)}level;rnd;size;title="You vs CPU";target=null;w;score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};count=0;last=-1;lastTeam=0;lastKind="serve";netSince=!1;trail=[];wait=.6;prevZ=0;served=0;serveAim=null;read=null;skills;humans=new Set([0]);stats={touches:0,rallies:0,reasons:{}};tally;onPoint=()=>{};onFeint=()=>{};onFake=()=>{};roles=[];turn;spots=[];jumpedFrom=[];youSet;tricks;runsIn(e){return this.size===6||this.youSet&&e===0}spread(e){return e*(this.rnd()+this.rnd()+this.rnd()-1.5)*1.15}team(e){return Ri(e,this.size)}mates(e){return Oi(this.team(e),this.size).filter(t=>t!==e)}get wide(){return this.w.court.width/et.width}get extra(){return this.w.court.halfLength-et.halfLength}at(e,t){const n=(this.turn[e]+t)%this.size;return e*this.size+(this.size===6?fv(n,Fd(6,t),this.roles.slice(e*6,e*6+6)):n)}line(){for(const e of[0,1])for(let t=0;t<this.size;t++)this.spots[this.size===2?e*2+t:this.at(e,t)]=t}atNet(e){return this.size>2&&Fd(this.size,this.spots[e])}limited(e){return this.size===6&&!this.atNet(e)}setterOf(e){return this.size===6?e*6+this.roles.slice(e*6,e*6+6).indexOf("setter"):this.runsIn(e)?0:this.at(e,Vh)}base(e){const t=this.team(e),n=this.phase==="rally"&&!(this.lastKind==="serve"&&this.lastTeam!==t);return y0(this.size===6&&n?this.post(e):mr[this.size][this.spots[e]],t)}post(e){return mv[this.atNet(e)?"front":"back"][this.roles[e]]}home(e){return Wh(e,this.server,this.phase,this.size,this.spots[e])}get formation(){return this.size===2?null:Oi(0,this.size).map(e=>{const[t,n]=mr[this.size][this.spots[e]],[s,r]=this.size===6?this.post(e):[t,n];return{id:e,x:t,z:n,role:this.roles[e]&&eo[this.roles[e]].short,then:Math.abs(s-t)>1?{x:s,z:r}:void 0}})}roleOf(e){return this.roles[e]}get liberos(){return this.roles.flatMap((e,t)=>e==="libero"?[t]:[])}reaction(e){if(this.lastKind!=="spike")return e.react;const t=e.read?.[this.size===2?0:this.size<6?1:2]??0;return t&&this.rnd()<t?pv:e.react+(this.size>2?Va.slow:0)}trace=[];sight(e){const t=this.w.ball,n=this.skills[e].sense;if(!t.wobble)return t;const s=Math.min(this.trace.length-1,Math.round((Gc.slow+(Gc.quick-Gc.slow)*n)/kn));if(s<1)return Zr(t);const r=Zr(this.trace[this.trace.length-1-s]),o={...r,pos:{...r.pos},vel:{...r.vel}};for(let a=0;a<s;a++)es(o,kn);return o}think(){const e=Ot(this.w.ball,De.radius)?.pos,t=e&&this.w.ball.wobble?this.sight(Oi(Vc(e.z),this.size)[this.size-1]):this.w.ball,n=t===this.w.ball?e:Ot(t,De.radius)?.pos;if(!n||this.phase!=="rally"){this.plan=null;return}const s=Vc(n.z),r=s!==this.lastTeam,o=r?0:this.count;if(!r&&this.lastKind==="serve"||o>=3){this.plan=null;return}const a=x=>this.skills[x],l=Ot(t,Nt.height)?.pos??n;let c;if(o===0)c=Ii(Oi(s,this.size),x=>pt(this.w.players[x].pos,l)+pt(this.base(x),l)*.35+(this.runsIn(s)&&x===this.setterOf(s)?1.2:0)),this.setter=this.pickSetter(c);else if(o===1)c=Ii(this.mates(this.last),x=>pt(this.w.players[x].pos,l)-(x===this.setter?this.size>3?3.5:2.5:0));else{const x=us(this.w,{x:0,z:-kt(s)*5.5})?.takeoff??l;c=Ii(this.mates(this.last),m=>pt(this.w.players[m].pos,x)-(m===this.hitter?1.5:0)+(this.limited(m)?2:0))}const h=a(c),u=kt(s),f=this.w.players[c],d={team:s,actor:c,kind:"pass",at:this.w.time+(r?this.reaction(h):h.react*.4),target:{x:0,z:0},shot:"spike",early:this.spread(h.timing)};if(o===0)r&&!Od(this.w.court,n,De.radius+.25-h.sense*.15+this.spread(.35*(1-h.sense)))&&(this.lastKind==="serve"&&this.humans.has(c)?d.out=!0:d.kind="leave"),r&&this.lastKind==="serve"&&(d.early+=this.misread(h)),d.target={x:this.passTo(c).x+this.spread(h.aim*.5),z:u*1.7+this.spread(h.aim*.4)};else if(o===1)this.pickAttack(f),d.kind="set",d.target={x:me(this.setSpot.x+this.spread(h.aim*.35),-3.7*this.wide,3.7*this.wide),z:this.setSpot.z};else{const x=this.size>2?us(this.w,{x:0,z:-u*5.5}):null;x&&x.t<1.15&&(d.at=this.w.time);const m=this.chooseShot(f,h),g=us(this.w,m.at,this.runTo(s,m.at)),v=g&&g.under,M=g?pt(f.pos,g.takeoff)/(Qe.sprint*h.pace)+.12-g.jumpIn:9,y=!this.limited(c)||!!g&&this.roles[c]!=="libero"&&g.takeoff.z*u>Rl+.4,b=v&&y&&M<.22&&Math.abs(v.x)<4.8*this.wide&&v.z*u>.4&&v.z*u<4.2;d.kind=b?"hit":"free",d.shot=m.kind,d.target=b?{x:m.at.x+this.spread(h.aim),z:m.at.z+this.spread(h.aim)}:{x:this.spread(2.2),z:-u*(5.2+this.spread(1.2))},d.early=this.spread(h.timing)*1}this.plan=d,this.adjusted=!1;const p=1-s;(this.size===2?d.kind==="set":d.kind==="hit")?this.prepareDefense(p,this.size===2?this.hitter:c):d.kind!=="hit"&&(this.read=null)}misread(e){const t=this.w.ball,n=me((Math.hypot(t.vel.x,t.vel.y,t.vel.z)-ss.slow)/(ss.fast-ss.slow),0,1),s=ss.any+ss.pace*n+ss.float*Math.min(1,Math.abs(t.wobble)/At.most);return this.rnd()<s*(1.6-e.sense)?ss.off[0]+(ss.off[1]-ss.off[0])*this.rnd():0}pickSetter(e){const t=this.setterOf(this.team(e));return t!==e?t:Ii(this.mates(e),n=>pt(this.w.players[n].pos,{x:0,z:kt(this.team(n))*1.7})+(this.roles[n]==="libero"||this.roles[n]==="middle"?1.5:0))}passTo(e){const t=kt(this.team(e));return this.size>2?{x:t*.9,z:t*1.7}:{x:me(this.w.players[this.setter].pos.x*.45,-1.2,1.2),z:t*1.7}}hitters(e){const t=this.w.players,n=this.team(e),s=kt(n),r=this.mates(e);if(this.size===6)return new Map(r.filter(a=>this.atNet(a)).map(a=>[a,Math.sign(this.post(a)[0])*s]));const o=r.sort((a,l)=>t[a].pos.z*s-t[l].pos.z*s+(this.atNet(l)?3:0)-(this.atNet(a)?3:0)).slice(0,3).sort((a,l)=>t[a].pos.x-t[l].pos.x);return new Map(o.map((a,l)=>[a,l===0?-1:l===o.length-1?1:0]))}pickAttack(e){const t=this.w.players,n=this.size===2?null:this.hitters(e.id),s=n?[...n.keys()]:this.mates(e.id),r=this.skills[e.id];this.lanes=new Map(s.map(a=>[a,this.spotFor(t[a],e,n?.get(a))])),this.hitter=s.length===1?s[0]:Ii(s,a=>{const l=this.lanes.get(a),c=Math.min(3,...t.filter(h=>h.team!==e.team&&Math.abs(h.pos.z)<2).map(h=>Math.abs(h.pos.x-l.at.x)));return(l.apex-Ve.apexDefault)*1.2-r.sense*c*.5-this.rnd()*1.6-(this.humans.has(a)?this.size>3?.6:.4:0)});const o=this.lanes.get(this.hitter);this.setSpot=o.at,this.setApex=o.apex,this.behind=!1,this.decoy=null,n&&this.deceive(e,n)}deceive(e,t){const n=this.tricks[e.team],s=Ot(this.w.ball,Ve.height),r=kt(e.team),o=c=>t.get(c)===0?Ud.middle:Ud.side;if(!s||s.t<.6||pt(s.pos,{x:r*.9,z:r*1.7})>1.7)return;const a=c=>!this.humans.has(c)&&this.lanes.get(c).ready;a(this.hitter)&&this.rnd()<n.fast&&(this.setApex=o(this.hitter)),this.rnd()<n.back&&(this.behind=!0);const l=[...t.keys()].filter(c=>c!==this.hitter&&a(c));if(l.length&&this.rnd()<n.decoy){const c=Ii(l,h=>Math.abs(t.get(h)));this.decoy={id:c,at:this.lanes.get(c).at,after:Rd(o(c)),hit:this.w.time+s.t+Rd(o(c))}}}behind=!1;decoy=null;bluff=null;setAt=0;lured=null;belief=new Map;threat(e){const t=Math.abs(this.w.players[e].pos.z);return this.size>2&&this.humans.has(e)&&this.roles[e]!=="libero"&&!(this.limited(e)&&t<Rl)}feint(e){const t=this.w.players[e],n=this.plan,s=this.w.time;if(!(!this.threat(e)||n?.team!==this.team(e)||n.actor===e||t.runUp<qn.run||Math.abs(t.pos.z)>qn.near))if(n.kind==="set"){const r=Ot(this.w.ball,Ve.height);r&&r.t<qn.before&&(this.bluff={id:e,at:s})}else n.kind==="hit"&&s-this.setAt<qn.after&&this.commit(e)}lure(){const e=this.w,t=this.plan,n=this.read;if(this.size===2||this.lured||!n||t?.kind!=="hit"||e.time-this.setAt>qn.watch)return;const{hitter:s,by:r,fooled:o}=n,a=this.bluff&&e.time-this.bluff.at<qn.before+.1?this.bluff.id:-1;for(const l of this.humans){const c=e.players[l],h=Math.abs(c.pos.z),u=c.grounded&&h<qn.from&&-c.vel.z*kt(this.team(l))>qn.run*Qe.sprint;if(this.team(l)===r||l===s||l===this.last||!this.threat(l)||!(u||l===a)||Math.abs(c.pos.x-this.setSpot.x)<1.2)continue;const f=Oi(r,this.size).filter(x=>{const m=e.players[x];return!this.humans.has(x)&&this.atNet(x)&&m.grounded&&!o.has(x)&&Math.abs(m.pos.x-c.pos.x)<qn.reach});if(!f.length)continue;const d=this.belief.get(l)??1,p=f.filter(x=>this.rnd()<(.95-.35*this.skills[x].sense)*d);p.forEach((x,m)=>o.set(x,{x:c.pos.x+(m?(Math.sign(e.players[x].pos.x-c.pos.x)||1)*.75*m:0),until:e.time+qn.hold,jump:null})),this.belief.set(l,Math.max(qn.least,d*(qn.wary-qn.sharp*Math.max(...f.map(x=>this.skills[x].sense))))),this.lured={id:l,ids:p,jumped:!1},l===a&&this.commit(l);return}}commit(e){const t=this.lured,n=this.read?.fooled,s=this.w.time;if(!t||t.id!==e||t.jumped||!n)return;t.jumped=!0;for(const o of t.ids){const a=n.get(o);a&&s<a.until&&n.set(o,{x:a.x,until:s+.85,jump:s+.45})}const r=this.belief.get(e)??1;e===0&&this.onFake(t.ids.length,r),this.onFeint(e,t.ids.length,r)}bite(e){const t=new Map,n=this.w.time,s=this.decoy,r=this.last>=0&&this.lastKind==="set"?this.w.players[this.last]:null;for(const o of Oi(e,this.size)){if(this.humans.has(o)||!this.atNet(o))continue;const a=this.w.players[o],l=.85-.35*this.skills[o].sense;s&&Math.abs(s.at.x-this.setSpot.x)>1.2&&Math.abs(a.pos.x-s.at.x)<2.2&&this.rnd()<l?t.set(o,{x:s.at.x+(t.size?(Math.sign(a.pos.x-s.at.x)||1)*.75*t.size:0),until:s.hit+.35,jump:s.hit}):r&&n0(r)==="back"&&this.rnd()<l&&t.set(o,{x:a.pos.x+Math.sign(r.face.x)*1.5,until:n+.75-.3*this.skills[o].sense,jump:null})}return t}prepareDefense(e,t){const n=Oi(e,this.size),s=this.w.players,r=kt(e),o=u=>Math.abs(s[u].pos.x-this.setSpot.x),a=[],l=n.filter(u=>!this.humans.has(u)),c=n.some(u=>this.humans.has(u)&&s[u].pos.z*r<2.5);if(this.size<=3){if(l.length&&!c){const u=Ii(l,f=>o(f)+(this.size>2?s[f].pos.z*r:0));this.rnd()<this.skills[u].block&&a.push(u)}}else{const u=l.filter(d=>this.atNet(d)).sort((d,p)=>o(d)-o(p)),f=this.size===6&&Math.abs(this.setSpot.x)<1.6?3:2;u.slice(0,f-(c?1:0)).forEach((d,p)=>{o(d)<4.5&&this.rnd()<this.skills[d].block*(p?.8:1)&&a.push(d)})}const h=this.skills[l[0]??n[0]];this.setAt=this.w.time,this.read={by:e,hitter:t,blockers:a,error:this.spread(3.4*(1-h.sense)+(this.size>2?Va.misread:.5)),late:this.spread(h.timing*2),seen:null,from:this.size>2?this.w.time+h.react*.6:0,fooled:this.size>2?this.bite(e):new Map},this.lured=null}expected(){const e=this.read,t=this.plan;if(!e)return null;const n=this.w.players[e.hitter],s=t?.actor===e.hitter&&t.kind==="hit"?us(this.w,t.target):null,r=s?s.under:this.setSpot;let o={x:0,z:-kt(n.team)*5.2};s&&!this.humans.has(e.hitter)?o=e.seen??={...t.target}:s&&(o=e.seen??pr("spike",r,n.team,this.used[e.hitter].yaw,.75,this.w.court),(n.squat>=0||!n.grounded)&&(e.seen??=o)),o={x:me(o.x+e.error,-this.w.court.width/2,this.w.court.width/2),z:me(o.z+e.error*.4,.5-this.w.court.halfLength,this.w.court.halfLength-.5)};const a=Math.abs(r.z)/(Math.abs(r.z)+Math.abs(o.z)||1);return{at:o,t:s?s.t:9,x:r.x+(o.x-r.x)*a}}used;adjust(e,t){const n=this.plan,s=this.read;this.adjusted=!0;const r=s?.blockers.map(h=>this.w.players[h].pos.x)??[],o=s?.blockers.length?this.w.players[s.blockers[0]]:null;if(!o||this.rnd()>(.25+t.sense*.6)*(this.size>2?Va.dodge:1))return;const a=-kt(e.team),l=e.pos,c=[-3.1*this.wide,3.1*this.wide,0].map(h=>{const u=a*6,f=Math.abs(l.z)/(Math.abs(l.z)+6);return{x:h,z:u,clear:Math.min(...r.map(d=>Math.abs(l.x+(h-l.x)*f-d)))}}).sort((h,u)=>u.clear-h.clear)[0];c.clear>.45?(n.target={x:c.x+this.spread(t.aim),z:c.z+this.spread(t.aim)},n.shot="spike"):(n.target={x:me(o.pos.x*-.6,-2.5,2.5)+this.spread(t.aim),z:a*(3+this.spread(t.aim*.5))},n.shot="tip")}adjusted=!1;spotFor(e,t,n){const s=kt(e.team),r=Ot(this.w.ball,Ve.height)?.pos??t.pos,o=n===0,a=o?r.x>0?-1:1:n??(e.pos.x<r.x?-1:1),l=3.4*this.wide,c=o?r.x+a*1.7:this.humans.has(e.id)?e.pos.x:a*2.7*this.wide;let h=(n!==void 0?(c-r.x)*a:Math.abs(c-r.x))<1.7?r.x+a*1.7:c;Math.abs(h)>l&&(h=Math.abs(r.x+a*1.2)<=3.6*this.wide?me(h,-l,l):r.x-a*1.8);const u={x:h,z:s*1.15},f=Ks(u,{x:h*.4,z:-s*5.5}).start,d=Ot(this.w.ball,Ve.height)?.t??.5,p=pt(e.pos,f)/5+(e.pose==="dive"?On.duration-e.poseTime:0)-d;return p>.6&&Math.abs(h-e.pos.x)>2.2&&(u.x=Math.abs(r.x-(h+e.pos.x)/2)>1.4?(h+e.pos.x)/2:h),{at:u,ready:p<.1,apex:me(Ve.apexDefault+Math.max(0,p)*1.8,Ve.apexDefault,Ve.apexMax)}}chooseShot(e,t){const n=-kt(e.team),s=this.w.players.filter(l=>l.team!==e.team);let r={at:{x:0,z:n*5.5},kind:"spike"},o=-9;const a=this.w.court.halfLength/et.halfLength;for(const[l,c,h,u]of[[-3,6.5,"spike",.5],[3,6.5,"spike",.5],[0,6.7,"spike",.3],[-3,4.6,"spike",.3],[3,4.6,"spike",.3],[0,5,"spike",0],[-2.2,2.4,"tip",.9],[2.2,2.4,"tip",.9]]){const f=l*this.wide,d=h==="tip"?c:c*a,p={x:f,z:n*d},x=Math.min(...s.map(g=>pt(g.pos,p))),m=t.sense*(x-u)+(1-t.sense)*(2-Math.hypot(f,d-5)*.4)+this.rnd()*1.6;m>o&&(o=m,r={at:p,kind:h})}return r}bot(e){const t=this.w,n=t.players[e],s=Bt(),r=this.skills[e],o=this.plan,a=this.team(e);if(s.yaw=Ai(n.pos,t.ball.pos),this.phase==="dead"||this.phase==="over")return pn(n,s,this.home(e),pt(n.pos,this.home(e))>2.5),s;if(this.phase==="serve"){if(this.server!==e)return pn(n,s,this.base(e),!1),s;this.serveAim&&t.time-this.serveAim.from>1.4+this.serveAim.hold&&(this.serveAim=null),this.serveAim??=this.chooseServe(e,r);const d=this.serveAim;s.yaw=Ai(n.pos,d.at);const p=t.time-d.from-.9;return d.kind==="jump"?(Math.abs(n.pos.z)-t.court.halfLength<1.1?s.mz=kt(a):s.jump=p>0,s):(d.kind==="float"?s.set=p>0&&p<.05:s.hit=p>0&&p<d.hold,s)}if(Gi(t)===n)return u0(t,n,this.serveAim?.at??{x:0,z:-kt(a)*5.5},this.serveAim?.early);if(bi(t)===n)return h0(t,n,this.serveAim?.at??{x:0,z:-kt(a)*6},this.serveAim?.early);if(n.pose==="serve")return s;const l=o?.team===a&&o.actor===e;if(o&&l&&t.time>=o.at&&o.kind!=="leave"&&!o.out)return this.slow(n,this.play(n,o),r);if(o&&l)return s;const c=this.read?.by===a?this.expected():null,h=this.read?.by===a?this.read.fooled.get(e):void 0;if(h&&t.time<h.until)return this.slow(n,h.jump===null?this.shuffle(n,h.x):Ad(n,h.x,h.jump-t.time),r);if(c&&this.read.blockers.includes(e)&&t.time<this.read.from)return s;const u=this.decoy;if(u?.id===e&&o?.team===a&&this.count>0&&(!n.grounded||t.time<u.hit))return this.slow(n,cv(n,u.at,this.runTo(a,u.at,u.at.x),u.hit-t.time),r);if(c&&this.read.blockers.includes(e))return this.slow(n,Ad(n,me(c.x+this.shoulder(e),-3.8*this.wide,3.8*this.wide),c.t+.03+this.read.late),r);if(this.size>2){const d=this.place(e,c);return pn(n,s,d,pt(n.pos,d)>1.5),this.size>3&&this.steer(n,s),this.slow(n,s,r)}let f=this.base(e);if(c&&this.read.blockers.length&&(f={x:me(c.x*-.45,-2.2,2.2),z:kt(a)*5.4}),c&&c.t<.1+.35*r.sense&&(this.read.blockers.length||pt(c.at,n.pos)<pt(c.at,this.w.players[this.mates(e)[0]].pos))&&(f={x:f.x+(c.at.x-f.x)*.75,z:f.z+(c.at.z-f.z)*.75}),o&&o.team===a&&o.kind!=="leave"&&t.time>=o.at){const d=kt(a),p=this.w.players[o.actor];o.kind==="pass"?f={x:o.target.x,z:d*2.2}:o.kind==="set"?f=Ks(this.setSpot,{x:this.setSpot.x*.4,z:-d*5.5}).start:f={x:me(p.pos.x*-.35,-2,2),z:d*4.4}}return pn(n,s,f,pt(n.pos,f)>1.5),this.slow(n,s,r)}shuffle(e,t){const n=Bt(),s=kt(e.team);return n.yaw=s===1?0:Math.PI,pn(e,n,{x:me(t,-3.8*this.wide,3.8*this.wide),z:s*.8},!1),n}shoulder(e){const t=this.read.blockers.indexOf(e),n=-Math.sign(this.setSpot.x)||1;return t===0?0:(t===1?n:-n)*.75}runTo(e,t,n=this.setSpot.x){return this.size===2?t:{x:n*.4,z:-kt(e)*5.5}}place(e,t){const n=this.w,s=n.players,r=this.team(e),o=kt(r),a=this.plan,l=this.base(e),c=this.skills[e];let h=l;const u=(f,d)=>((f+.5)/d-.5)*n.court.width;if(a?.team===r&&a.kind!=="leave"){const f=this.mates(a.actor).sort((x,m)=>s[x].pos.x-s[m].pos.x),d=f.indexOf(e),p=x=>({x:u(x.indexOf(e),x.length)*.85,z:o*6.3});if(n.time<a.at&&!(this.runsIn(r)&&e===this.setter))h=l;else if(a.kind==="pass"){const x=e===this.setter?void 0:this.size===3?-1:this.hitters(this.setter).get(e);e===this.setter?h={x:this.passTo(a.actor).x,z:o*2.2}:x!==void 0&&(h={x:x*3*this.wide,z:o*(x?4.3:3.6)})}else if(a.kind==="set"){const x=this.lanes.get(e)?.at;h=x?Ks(x,this.runTo(r,x,x.x)).start:p(f.filter(m=>!this.lanes.has(m)))}else{const x=s[a.actor].pos,m=Ii(f,M=>pt(s[M].pos,x)),g=f.filter(M=>M!==m),v=Ii(g,M=>pt(s[M].pos,x));this.size>3&&e!==m?h=e===v?{x:x.x-(Math.sign(x.x)||1)*2.2,z:o*3.4}:p(g.filter(M=>M!==v)):h=e===m?{x:x.x*.55,z:o*3.3}:{x:u(d,f.length)*.5-x.x*.15,z:o*5.8}}}else if(t){const f=Oi(r,this.size).filter(x=>!this.read.blockers.includes(x)),d=this.size>3?f.filter(x=>this.atNet(x)):[],p=f.filter(x=>!d.includes(x)).sort((x,m)=>s[x].pos.x-s[m].pos.x);if(d.includes(e))return this.clearOf(e,{x:me(l.x*.9,-3.2,3.2),z:o*3.3});h={x:u(p.indexOf(e),p.length)*.95-(this.read.blockers.length?me(t.x*.25,-.8,.8):0),z:o*5.9},t.t<.1+Va.lean*c.sense&&e===Ii(p,x=>pt(s[x].pos,t.at))&&(h={x:h.x+(t.at.x-h.x)*.75,z:h.z+(t.at.z-h.z)*.75})}else this.size>3?a&&a.team!==r&&this.atNet(e)&&(h={x:l.x*.8,z:o*1}):a&&a.team!==r&&e===this.at(r,Vh)&&(h={x:me(n.ball.pos.x*.35,-1.5,1.5),z:o*1});return this.clearOf(e,h)}steer(e,t){for(const s of this.mates(e.id)){const r=this.w.players[s].pos,o=e.pos.x-r.x,a=e.pos.z-r.z,l=Math.hypot(o,a);if(l>1.1||l<.01)continue;const c=(1.1-l)*1.3,h=.6*c;t.mx+=(o*c-a*h)/l,t.mz+=(a*c+o*h)/l}const n=Math.hypot(t.mx,t.mz);n>1&&(t.mx/=n,t.mz/=n)}clearOf(e,t){const n=this.w,s=n.players,r=this.team(e);for(const o of this.humans)if(o!==e&&this.team(o)===r&&pt(s[o].pos,t)<1.4){const l=Math.sign(t.x-s[o].pos.x)||Math.sign(s[e].pos.x-s[o].pos.x)||1;t={x:me(s[o].pos.x+l*1.6,-n.court.width/2,n.court.width/2),z:t.z}}return t}claim(){const e=this.plan,t=this.w;if(!(this.size===2||!e||this.phase!=="rally"||e.kind==="leave"||this.humans.has(e.actor)))for(const n of this.humans){const s=t.players[n];if(s.team!==e.team||n===this.last)continue;const r=!s.grounded||s.squat>=0,o=r?e.kind==="hit"?us(t,e.target)?.under:null:s.holding?Ot(t.ball,s.latched==="hands"?Ve.height:Nt.height)?.pos:null;if(!(!o||pt(s.pos,o)>1.3)){e.actor=n,e.kind==="pass"?this.setter=this.pickSetter(n):e.kind==="set"&&this.pickAttack(s);return}}}slow(e,t,n){return e.grounded&&!t.set&&(t.mx*=n.pace,t.mz*=n.pace),t}play(e,t){const n=this.w,s=this.skills[e.id];if(t.kind==="pass"||t.kind==="free"){const l=this.sight(e.id);return Tl(l===n.ball?n:{...n,ball:l},e,t.target,t.early)}if(t.kind==="hit"&&e.squat>=0&&!this.adjusted&&this.adjust(e,s),t.kind==="hit"&&e.grounded&&e.squat<0){const l=us(n,t.target,this.runTo(t.team,t.target)),c=l?pt(e.pos,l.under)-Qe.sprint*.95*l.t:9;if(!l||l.jumpIn<.05&&(c>.1||pt(e.pos,l.takeoff)>1.1))return t.kind="free",t.target={x:this.spread(2),z:-kt(this.team(e.id))*5.5},Tl(n,e,t.target,t.early)}if(t.kind==="hit")return f0(n,e,t.target,t.shot,t.early,this.runTo(t.team,t.target));const r=Ot(n.ball,Ve.height),o=this.humans.has(this.hitter)?Math.max(this.used[this.hitter].apex,this.setApex):this.setApex;return(r?pt(e.pos,r.pos)/(Qe.sprint*s.pace)+.25<r.t||e.pose==="hands"||pt(e.pos,r.pos)<.7&&r.t>.15:!1)&&Math.abs(r.pos.x-t.target.x)>.8?Gh(n,e,t.target,o,t.early,this.behind):Tl(n,e,t.target,t.early)}chooseServe(e,t){const n=-kt(this.team(e)),s=this.w.players.filter(y=>y.team!==this.team(e)),r=this.size<4?s:s.sort((y,b)=>Math.abs(b.pos.z)-Math.abs(y.pos.z)).slice(0,3).sort((y,b)=>y.pos.x-b.pos.x),o=this.size>4&&this.rnd()<.5?1:0,a=this.rnd()<.5*t.sense?(r[o].pos.x+r[o+1].pos.x)/2:(this.rnd()-.5)*5.6*this.wide,[l,c]=this.humans.has(e)?[0,0]:t.serves??[0,0],h=this.rnd(),u=h<c?"jump":h<c+l?"float":"stand",f={x:a+this.spread(t.aim*.6),z:n*me(5+t.sense*1.7+this.extra+this.spread(t.aim*1.1),3,(u==="jump"?7:9)+this.extra)};let d=this.spread(t.timing);const[p,x]=this.humans.has(e)?[0,0]:t.risk??[0,0],{halfLength:m,width:g}=this.w.court,v=this.rnd()-x*(u==="jump"?2:1),M=this.rnd()<.5?-1:1;if(v<0)u==="stand"?f.z=n*(m+2):d=M*(wr.off[0]+(wr.off[1]-wr.off[0])*this.rnd());else if(v<p){const y=wr.outside-(wr.outside+wr.inside)*this.rnd();u==="jump"||this.rnd()<.5?f.x=M*(g/2+y):f.z=n*(m+y)}return{kind:u,early:d,at:f,from:this.w.time,hold:Math.max(.05,Zn("serve",Math.abs(f.z),this.w.court)*on.serve.full)}}setApex=Ve.apexDefault;rotated=-1;setter=1;hitter=0;lanes=new Map;get goal(){return`${{easy:"Easy",normal:"Normal",hard:"Hard"}[this.level]} opponents. First to ${Fo.points}, win by ${Fo.winBy}.`}get board(){return{big:`${this.score[0]} - ${this.score[1]}`,small:"Red        Blue"}}get crew(){if(this.size===2)return null;const e=_0({size:this.size,spot:this.spots[0],rotated:this.rotated===0&&this.phase==="dead",setter:this.setter,hitter:this.hitter,lane:this.lanes.get(0)?.at??null,setSpot:this.setSpot,names:this.names});return{...e,sets:this.setterOf(0)===0,switchTo:this.switchTo,foil:this.roles.length?this.foil:e.foil}}get foil(){return this.hitter===0||!this.lanes.has(0)||this.roles[0]==="libero"?null:`the ${eo[this.roles[this.hitter]].title.toLowerCase()}`}get switchTo(){const e=this.formation?.find(n=>n.id===0),t=e?.then;return t&&(this.phase==="serve"||this.phase==="dead")?`${this.atNet(0)?"front":"back"} ${t.x<-1?"left":t.x>1?"right":"middle"}`:null}names;coach=new d0(this);get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){return this.coach.spikeGuide()}needed(e){return this.coach.needed(e)}blocks(e){return this.read?.blockers.includes(e)??!1}get mateBlocks(){return this.mates(0).some(e=>this.blocks(e))}demoInput(){return this.bot(0)}get walking(){return this.phase==="dead"&&this.wait<1.2}award(e,t,n=this.w.ball.pos){if(this.phase!=="rally")return;this.phase="dead",this.rotated=e!==this.team(this.server)?e:-1,this.wait=2.2,this.plan=null,this.score[e]++,this.stats.rallies++,this.stats.reasons[t]=(this.stats.reasons[t]??0)+1,e!==this.team(this.server)&&(this.turn[e]=(this.turn[e]+1)%this.size,this.line(),this.server=this.at(e,0));const[s,r]=this.score;Math.max(s,r)>=Fo.points&&Math.abs(s-r)>=Fo.winBy&&(this.phase="over"),this.tally.point({winner:e,reason:t,by:this.last}),this.onPoint({winner:e,reason:t,by:this.last,path:[...this.trail,{x:n.x,z:n.z}]})}startServe(){const e=this.w;this.phase="serve",this.served=e.time,this.serveAim=null,this.count=0,this.last=-1,this.netSince=!1,this.plan=null,this.read=null,this.decoy=null,this.bluff=this.lured=null;for(const t of e.players){t.serve="stand";const n=this.home(t.id);pt(t.pos,n)>.8&&(t.pos.x=n.x,t.pos.z=n.z),t.id===this.server&&(t.charge=0)}e.live=!1,e.held=this.server,e.boost=lf()}rally(e){const t=this.w.ball;let n=!1;for(const s of e){if(this.phase!=="rally")return;if(s.type==="jump"&&(this.jumpedFrom[s.player]=Math.abs(this.w.players[s.player].pos.z),this.feint(s.player)),s.type==="touch"){const r=this.team(s.player),o=1-r,a=r===this.lastTeam&&this.count>0;if(this.stats.touches++,s.kind==="block"||s.kind==="pass"&&r!==this.lastTeam||s.kind==="pass"&&this.lastKind==="block"||(this.trail=[]),this.trail.push({x:t.pos.x,z:t.pos.z}),a&&s.player===this.last)return this.award(o,"Double touch");if(a&&this.count>=3)return this.award(o,"Four touches");if(this.limited(s.player)){if(s.kind==="block")return this.award(o,"Back-row block");if((s.kind==="spike"||s.kind==="tip")&&t.pos.y-De.radius>et.netHeight&&(this.roles[s.player]==="libero"||this.jumpedFrom[s.player]<Rl))return this.award(o,this.roles[s.player]==="libero"?"Libero attack":"Back-row attack")}if(s.kind==="block"){this.count=0,this.last=-1,this.lastTeam=r,this.lastKind="block",this.netSince=!1,n=!0,this.prevZ=t.pos.z,this.read=null;continue}(s.kind==="spike"||s.kind==="tip")&&this.humans.has(s.player)&&this.belief.set(s.player,Math.min(1,(this.belief.get(s.player)??1)+qn.honest)),(s.kind==="spike"||s.kind==="tip")&&(this.read=null),s.kind==="set"&&this.decoy?this.decoy.hit=this.w.time+this.decoy.after:this.decoy&&this.team(this.decoy.id)!==r&&(this.decoy=null),this.count=a?this.count+1:1,this.last=s.player,this.lastTeam=r,this.lastKind=s.kind,this.netSince=!1,n=!0}else if(s.type==="surface"){if(s.surface!=="floor"){this.netSince=!0,n=!0;continue}const r=Vc(s.pos.z),o=this.lastTeam,a=1-o,l=this.lastKind==="serve",c=(h,u)=>this.award(h,u,s.pos);return l&&this.count===0?(this.last=this.server,c(a,"Missed the serve")):Od(this.w.court,s.pos,De.radius)?r!==o?c(o,l?"Ace":this.lastKind==="spike"?"Kill":this.lastKind==="tip"?"Tip winner":this.lastKind==="block"?"Block":"Not returned"):c(a,l?"Serve in the net":this.netSince?"Into the net":this.lastKind==="block"?"Off the block":"Dropped"):c(a,l?"Serve out":this.lastKind==="block"?"Off the block":this.count>1||this.lastKind==="spike"||this.lastKind==="tip"?"Out":"Shanked")}}if(this.prevZ*t.pos.z<0&&this.lastKind!=="block"){const s=this.lastTeam,r=1-s;if(t.pos.y<et.netHeight-.1)return this.award(r,"Under the net");if(Math.abs(t.pos.x)>this.w.court.width/2+.05)return this.award(r,"Outside the antenna")}this.prevZ=t.pos.z,n&&this.think()}tick(e,t){return this.advance({0:e},t)}delay(e){this.wait=e}get untilServe(){return this.wait}serveLimit=1/0;advance(e,t){const n=this.w;for(const o of this.humans)this.used[o]=e[o]??Bt();for(const o of n.players)o.person=this.humans.has(o.id);this.phase==="dead"&&(this.wait-=t,this.wait<=0&&this.startServe()),this.claim(),this.lure();const s=this.phase==="serve"&&n.time-this.served>this.serveLimit;this.used=this.used.map((o,a)=>!this.humans.has(a)||s&&this.server===a?this.bot(a):this.walking?M0(n.players[a],o,this.home(a)):o),df(n,this.used,t),n.live&&n.ball.wobble?this.trace.push({...n.ball,pos:{...n.ball.pos},vel:{...n.ball.vel}}):this.trace.length&&(this.trace=[]),this.phase==="serve"&&n.held===null&&(this.phase="rally",this.lastTeam=this.team(this.server),this.lastKind="serve",this.count=0,this.prevZ=n.ball.pos.z,this.trail=[{x:n.ball.pos.x,z:n.ball.pos.z}]);const r=n.events;if(n.events=[],this.phase==="rally"){for(const o of r)this.tally.event(o);this.rally(r)}return r}}const Bl={spiky:"Tousled",swept:"Swept",messy:"Shaggy",crop:"Crop",curls:"Curls",parted:"Parted",bob:"Bob",tied:"Bun",tail:"Ponytail"},gf=i=>Object.fromEntries(Object.entries(i).map(([e,[t,n]])=>[e,{title:t,color:n}])),aa=gf({black:["Black","#26242a"],ink:["Blue-black","#2c323e"],dark:["Dark brown","#4f3527"],brown:["Brown","#7d5a3e"],auburn:["Auburn","#7e4030"],blond:["Blond","#b8945f"],sand:["Light blond","#d6bd8c"],ash:["Ash grey","#8a8d95"],teal:["Teal","#3f7276"],rose:["Rose","#b27480"]}),gc=gf({s1:["Skin tone 1","#f6c9a6"],s2:["Skin tone 2","#f0b58c"],s3:["Skin tone 3","#e2a277"],s4:["Skin tone 4","#d0895d"],s5:["Skin tone 5","#b47449"],s6:["Skin tone 6","#9a6242"],s7:["Skin tone 7","#7f4e35"],s8:["Skin tone 8","#5f3a2b"]}),xc=gf({brown:["Brown","#80573a"],dark:["Dark brown","#5e4030"],hazel:["Hazel","#8a7440"],green:["Green","#5c7a5c"],teal:["Teal","#4c7f84"],blue:["Blue","#54789e"],grey:["Grey","#6b7280"],violet:["Violet","#75638c"]}),vc={soft:{title:"Soft",chin:.87,jaw:1},even:{title:"Even",chin:.93,jaw:1.02},slim:{title:"Slim",chin:.98,jaw:.94},strong:{title:"Strong",chin:.98,jaw:1.12}},yc={bright:{title:"Bright",open:1.15,slant:.4},calm:{title:"Calm",open:.95,slant:.5},sharp:{title:"Sharp",open:.8,slant:1.15},sleepy:{title:"Sleepy",open:.7,slant:0}},ks={name:"",number:7,skin:"s2",hair:"spiky",hairColor:"dark",eyeColor:"brown",face:"even",eyes:"calm"},yv=10,b0=i=>typeof i=="string"?i.replace(/[^\p{L}\p{N} .'-]/gu,"").replace(/\s+/g," ").trimStart().slice(0,yv):"",w0=i=>{const e=typeof i=="string"&&/^\d{1,2}$/.test(i)?+i:i;return typeof e=="number"&&Number.isInteger(e)&&e>=1&&e<=99?e:null};function gs(i){const e=i&&typeof i=="object"?i:{},t=(n,s,r)=>typeof n=="string"&&Object.hasOwn(s,n)?n:r;return{name:b0(e.name).trimEnd(),number:w0(e.number)??ks.number,skin:t(e.skin,gc,ks.skin),hair:t(e.hair,Bl,ks.hair),hairColor:t(e.hairColor,aa,ks.hairColor),eyeColor:t(e.eyeColor,xc,ks.eyeColor),face:t(e.face,vc,ks.face),eyes:t(e.eyes,yc,ks.eyes)}}function _v(i,e=Math.random){const t=n=>{const s=Object.keys(n);return s[Math.floor(e()*s.length)]};return{...i,skin:t(gc),hair:t(Bl),hairColor:t(aa),eyeColor:t(xc),face:t(vc),eyes:t(yc)}}function Mv(i){const{chin:e,jaw:t}=vc[i.face],{open:n,slant:s}=yc[i.eyes];return{skin:gc[i.skin].color,hair:i.hair,hairColor:parseInt(aa[i.hairColor].color.slice(1),16),eyes:xc[i.eyeColor].color,head:1.01,chin:e,jaw:t,open:n,slant:s}}const T0=(()=>{let i=1;for(const e of JSON.stringify($x))i=i*31+e.charCodeAt(0)>>>0;return`12-${i.toString(36)}`})(),zd=["ready","platform","hands","swing","serve","block","dive"],Sv=["pass","set","spike","tip","serve","block"],bv=["serve","rally","dead","over"],wv=["pass","set","hit","free","leave"],E0=3,A0=1,R0=2;class Na{v;o=0;reading;constructor(e){this.reading=!!e,this.v=new DataView(e??new ArrayBuffer(8192))}u8(e){const t=this.o++;return this.reading||this.v.setUint8(t,e),this.v.getUint8(t)}i8(e){const t=this.o++;return this.reading||this.v.setInt8(t,me(Math.round(e),-128,127)),this.v.getInt8(t)}i16(e){const t=this.o;return this.o+=2,this.reading||this.v.setInt16(t,me(Math.round(e),-32767,32767)),this.v.getInt16(t)}u32(e){const t=this.o;return this.o+=4,this.reading||this.v.setUint32(t,e),this.v.getUint32(t)}f(e){const t=this.o;return this.o+=4,this.reading||this.v.setFloat32(t,e),this.v.getFloat32(t)}bits(...e){const t=this.u8(e.reduce((n,s,r)=>n|(s?1<<r:0),0));return e.map((n,s)=>!!(t&1<<s))}one(e,t){const n=e[this.u8(e.indexOf(t))];if(n===void 0)throw new Error("bad packet");return n}id(e,t){const n=this.u8(e);if(n>=t)throw new Error("bad packet");return n}vec(e){e.x=this.f(e.x),e.y=this.f(e.y),e.z=this.f(e.z)}json(e){if(this.reading)return JSON.parse(new TextDecoder().decode(new Uint8Array(this.v.buffer,this.o)));const t=new TextEncoder().encode(JSON.stringify(e,(n,s)=>typeof s=="number"?Math.round(s*1e3)/1e3:s));if(this.o+t.length>this.v.byteLength){const n=new Uint8Array(this.o+t.length);n.set(new Uint8Array(this.v.buffer,0,this.o)),this.v=new DataView(n.buffer)}return new Uint8Array(this.v.buffer).set(t,this.o),this.o+=t.length,e}done(){return this.v.buffer.slice(0,this.o)}}const _c=i=>Math.atan2(Math.sin(i),Math.cos(i));function Mc(i,e){[e.sprint,e.jump,e.hit,e.set]=i.bits(e.sprint,e.jump,e.hit,e.set),e.mx=i.i8(e.mx*127)/127,e.mz=i.i8(e.mz*127)/127;const t=Math.hypot(e.mx,e.mz);t>1&&(e.mx/=t,e.mz/=t),e.yaw=i.i16(_c(e.yaw)*1e4)/1e4,e.apex=me(i.u8((e.apex-Ve.apexMin)*40)/40+Ve.apexMin,Ve.apexMin,Ve.apexMax)}function Tv(i){const e={...i};return Mc(new Na,e),e}function Ev(i,e,t,n=0){const s=new Na;s.u8(A0),s.u32(i),s.u32(n),s.bits(e),s.u8(t.length);for(const r of t)Mc(s,{...r});return s.done()}function Av(i){const e=new Na(i);e.u8(0);const t=e.u32(0),n=e.u32(0),[s]=e.bits(!1),r=e.u8(0);if(r>40)throw new Error("bad packet");return{newest:t,away:s,seen:n,list:Array.from({length:r},()=>{const o=Bt();return Mc(e,o),o})}}const ir=(i,e)=>i.i16(Math.min(e,4)*8e3)/8e3,Xh=(i,e,t)=>{e.x=i.i16(e.x*t)/t,e.y=i.i16(e.y*t)/t,e.z=i.i16(e.z*t)/t};function Rv(i,e){Xh(i,e.pos,2e3),Xh(i,e.vel,1500);const t=i.i16(Math.atan2(e.face.x,-e.face.z)*1e4)/1e4;i.reading&&(e.face={x:Math.sin(t),y:0,z:-Math.cos(t)}),[e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy,e.person]=i.bits(e.grounded,e.swung,e.holding,e.prevJump,e.prevHit,e.prevSet,e.easy,e.person);const n=i.u8(zd.indexOf(e.pose)|(e.swing==="tip"?8:0)|(e.latched==="hands"?16:0)|(e.serve==="float"?32:e.serve==="jump"?64:0)),s=zd[n&7];if(!s)throw new Error("bad packet");e.pose=s,e.swing=n&8?"tip":"spike",e.latched=n&16?"hands":"platform",e.serve=n&32?"float":n&64?"jump":"stand",e.squat=ir(i,e.squat),e.poseTime=ir(i,e.poseTime),e.cooldown=ir(i,e.cooldown),e.charge=ir(i,e.charge),e.dirIdle=ir(i,e.dirIdle),e.latch=ir(i,e.latch),e.since=ir(i,e.since),e.runUp=i.i16(e.runUp*3e3)/3e3,e.power=i.i16(e.power*3e4)/3e4,e.aim=i.i16(_c(e.aim)*1e4)/1e4,e.dir.x=i.i16(e.dir.x*3e4)/3e4,e.dir.z=i.i16(e.dir.z*3e4)/3e4}function C0(i,e){if(i.u8(R0),e.size=i.u8(e.size),e.size<2||e.size>E0)throw new Error("bad packet");const t=e.size*2;i.reading&&(e.w=Pa(Array.from({length:t},(o,a)=>sa(a,a<e.size?0:1,0,0)),uo(e.size)),e.used=Array.from({length:t},Bt)),e.round=i.u8(e.round),e.tick=i.u32(e.tick),e.margin=i.i8(e.margin),e.phase=i.one(bv,e.phase),e.wait=i.f(e.wait),e.server=i.id(e.server,t),e.score=[i.u8(e.score[0]),i.u8(e.score[1])];{const o=i.u8(e.blockers.reduce((a,l)=>a|1<<l,0));e.blockers=Array.from({length:t},(a,l)=>l).filter(a=>o&1<<a)}if(i.bits(!!e.plan)[0]){const o=e.plan??{team:0,actor:0,kind:"pass"};e.plan={team:i.u8(o.team)&1,actor:i.id(o.actor,t),kind:i.one(wv,o.kind)}}else e.plan=null;if(e.setSpot={x:i.f(e.setSpot.x),z:i.f(e.setSpot.z)},e.size>2){const o=e.crew??{turn:[0,0],rotated:-1,setter:0,hitter:0,lane:null},a=o.lane??{x:0,z:0},l=i.bits(!!o.lane)[0];e.crew={turn:[i.id(o.turn[0],e.size),i.id(o.turn[1],e.size)],rotated:i.i8(o.rotated),setter:i.id(o.setter,t),hitter:i.id(o.hitter,t),lane:l?{x:i.i16(a.x*2e3)/2e3,z:i.i16(a.z*2e3)/2e3}:null}}else e.crew=null;const n=e.w,s=n.ball;n.time=i.f(n.time),n.live=i.bits(n.live)[0];const r=i.i8(n.held??-1);if(n.held=r<0?null:r,r>=t)throw new Error("bad packet");i.vec(s.pos),i.vec(s.vel),Xh(i,s.spin,200),s.wobble=i.f(s.wobble),s.seed=i.f(s.seed),s.t=i.f(s.t),n.boost={team:i.u8(n.boost.team)&1,level:i.f(n.boost.level),from:i.one(Sv,n.boost.from)};for(const o of n.players)Rv(i,o);for(const o of e.used)Mc(i,o);e.events=i.json(e.events)}const Cv=i=>({...i,ball:{...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel},spin:{...i.ball.spin}},events:[],players:i.players.map(e=>({...e,pos:{...e.pos},vel:{...e.vel},face:{...e.face},dir:{...e.dir}}))});function Pv(i){const e=new Na;return C0(e,{...i,w:Cv(i.w),used:i.used.map(t=>({...t}))}),e.done()}function Lv(i){const e={size:2,round:0,tick:0,margin:0,phase:"dead",wait:0,server:0,score:[0,0],plan:null,setSpot:{x:0,z:0},blockers:[],crew:null,w:Pa([]),used:[],events:[]};return C0(new Na(i),e),e}function P0(i,e){return e?{...i,mx:-i.mx,mz:-i.mz,yaw:_c(i.yaw+Math.PI)}:i}function Iv(i,e){if(!e)return i;const t=e>=i.size,n=i.w,s=l=>l<0?l:di(l,e,i.size),r=l=>t?1-l:l,o=l=>{t&&(l.x=-l.x,l.z=-l.z)};[n.ball.pos,n.ball.vel,n.ball.spin,i.setSpot].forEach(o),t&&(n.ball.wobble=-n.ball.wobble),n.held!==null&&(n.held=s(n.held)),n.boost.team=r(n.boost.team);for(const l of n.players)l.id=s(l.id),l.team=r(l.team),[l.pos,l.vel,l.face,l.dir].forEach(o),t&&(l.aim=_c(l.aim+Math.PI));const a=l=>l.map((c,h)=>l[s(h)]);if(n.players=a(n.players),i.used=a(i.used.map(l=>P0(l,t))),i.server=s(i.server),i.blockers=i.blockers.map(s),t&&(i.score=[i.score[1],i.score[0]]),i.plan&&(i.plan={...i.plan,team:r(i.plan.team),actor:s(i.plan.actor)}),i.crew){const l=i.crew,c=l.lane&&{...l.lane};c&&o(c),i.crew={...l,lane:c,rotated:l.rotated<0?-1:r(l.rotated),setter:s(l.setter),hitter:s(l.hitter)}}for(const{e:l,p:c,f:h}of i.events)h&&(h[0]=s(h[0])),l&&(l.type==="surface"?o(l.pos):l.player=s(l.player)),c&&(c.winner=r(c.winner),c.by=s(c.by),c.path.forEach(o));return i}const Wa=256,Nv=24,kd=90,Wc={ball:.1,others:.2,me:.08},Dv=(i,e)=>Oe(i.x-e.x,i.y-e.y,i.z-e.z);class L0{constructor(e,t,n,s=2){this.seat=e,this.round=t,this.send=n,this.size=s,this.w=Pa(Array.from({length:s*2},(r,o)=>{const a=Wh(o,-1,"dead",s);return sa(o,o<s?0:1,a.x,a.z)}),uo(s)),this.tally=new x0(s),this.offs=this.w.players.map(()=>Oe())}seat;round;send;size;title="Online match";goal="First to 21, win by 2.";target=null;w;score=[0,0];phase="dead";server=0;plan=null;setSpot={x:-2.6,z:1.15};mateBlocks=!1;names;tally;onPoint=()=>{};onFake=()=>{};away=!1;rate=1;stats={touches:0,snaps:0,corrections:0,jumps:0,late:0};now=0;base=null;fresh=!1;wait=0;mine=[];lastMine=Bt();queue=[];shown=[];seenEvent=0;margins=[];trustFrom=0;offBall=Oe();offs;coach=new d0(this);spot(e){return xv(di(e,this.seat,this.size),this.base?.crew?.turn??[0,0],this.size)}get formation(){return this.base?.crew?vv(this.size,this.w.players.map((e,t)=>this.spot(t))):null}get crew(){const e=this.base?.crew;return e?_0({...e,size:this.size,spot:this.spot(0),rotated:e.rotated===0&&this.phase==="dead",setSpot:this.setSpot,names:this.names}):null}get ready(){return this.base!==null}get lead(){return this.base?this.now-this.base.tick:0}get walking(){return this.phase==="dead"&&this.wait<1.2}get board(){return{big:`${this.score[0]} - ${this.score[1]}`,small:"Red        Blue"}}get involved(){return this.coach.involved}get next(){return this.coach.next}get say(){return this.coach.say}myspot(e){return this.coach.myspot(e)}standSpot(e){return this.coach.myspot(e)}spikeGuide(){return this.coach.spikeGuide()}needed(e){return this.coach.needed(e)}demoInput(){return Bt()}get seen(){const e=(n,s)=>Oe(n.x+s.x,Math.max(0,n.y+s.y),n.z+s.z),t=this.w;return{...t,ball:{...t.ball,pos:e(t.ball.pos,this.offBall)},players:t.players.map((n,s)=>({...n,pos:e(n.pos,this.offs[s])}))}}receive(e){const t=Iv(Lv(e),this.seat);if(!(t.round!==this.round||t.size!==this.size)){this.stats.snaps++;for(const n of t.events)n.n>this.seenEvent&&(this.seenEvent=n.n,this.queue.push(n));this.base&&t.tick<=this.base.tick||(this.base||(this.now=t.tick+10,this.tally.partial=t.score[0]+t.score[1]>0||t.phase==="rally"),this.base=t,this.fresh=!0,this.pace(t))}}pace(e){if(e.tick<this.trustFrom)return;this.margins.push(e.margin),this.margins.length>60&&this.margins.shift(),e.margin<0&&this.stats.late++;const t=[...this.margins].sort((o,a)=>o-a),n=t[Math.floor(t.length*.05)],s=t.length,r=t[Math.floor(s*.25)];if(s>=4&&r<-4||s>=20&&n>16){const o=me(this.now+4-(r<-4?r:n),e.tick+1,e.tick+kd);for(let a=this.now+1;a<=o;a++)this.mine[a%Wa]=this.lastMine;this.trustFrom=Math.max(this.now,o)+6,this.now=o,this.margins=[],this.rate=1,this.stats.jumps++}else this.rate=n<2?1+me((3-n)*.012,0,.05):n>4?1-me((n-3)*.008,0,.04):1}tick(e,t){if(!this.base)return[];this.fresh&&this.replay();const n=[];if(this.now-this.base.tick<kd){this.now++,this.lastMine=this.mine[this.now%Wa]=Tv(e);for(const o of this.forward(this.now,t))this.isNews(this.now,o,!1)&&n.push(o)}if(this.now%2===0){const o=Math.min(Nv,this.now),a=Array.from({length:o},(l,c)=>P0(this.mine[(this.now-o+1+c)%Wa]??this.lastMine,this.seat>=this.size));this.send(Ev(this.now,this.away,a,this.seenEvent))}const s=(o,a)=>{const l=Math.exp(-t/a);o.x*=l,o.y*=l,o.z*=l};s(this.offBall,Wc.ball),this.offs.forEach((o,a)=>s(o,a?Wc.others:Wc.me));const r=this.queue;this.queue=[];for(const{at:o,e:a,p:l,f:c}of r.sort((h,u)=>h.at-u.at||+!!h.p-+!!u.p))a&&this.tally.event(a),l&&this.tally.point(l),a&&this.isNews(o,a,!0)&&n.push(a),l&&this.onPoint(l),c?.[0]===0&&this.onFake(c[1],c[2]);return n}isNews(e,t,n){this.shown=this.shown.filter(r=>r.at>e-120);const s=this.shown.find(r=>r.sure!==n&&r.e.type===t.type&&Math.abs(r.at-e)<=(t.type==="surface"?40:28)&&(t.type==="surface"?r.e.surface===t.surface:r.e.player===t.player));if(s){if(!n)return!1;if(s.sure=!0,t.type==="touch"&&t.player===0){const r=s.e;if(r.note!==t.note||Math.abs(r.quality-t.quality)>.04)return this.stats.corrections++,t.fix=!0,!0}return!1}return t.type==="touch"&&t.player===0&&this.stats.touches++,this.shown.push({at:e,e:t,sure:n}),!0}replay(){const e=this.base,t=this.w;this.fresh=!1,this.now<e.tick&&(this.now=e.tick+4),e.w.sand=t.sand,this.w=e.w,this.phase=e.phase,this.wait=e.wait,this.server=e.server,this.score=e.score,this.plan=e.plan&&{at:0,target:{x:0,z:0},shot:"spike",early:0,...e.plan},this.setSpot=e.setSpot,this.mateBlocks=e.blockers.some(s=>s>0&&s<this.size&&!this.names?.[s]);for(let s=e.tick+1;s<=this.now;s++)this.forward(s,kn);const n=(s,r,o,a)=>{const l=Dv(r,o);s.x+=l.x,s.y+=l.y,s.z+=l.z,ys(s)>a&&(s.x=s.y=s.z=0)};this.w.held!==null||t.held!==null?this.offBall=Oe():n(this.offBall,t.ball.pos,this.w.ball.pos,4),this.w.players.forEach((s,r)=>n(this.offs[r],t.players[r].pos,s.pos,2.5))}forward(e,t){const n=this.w,s=this.base;this.phase==="dead"&&(this.wait-=t);const r=n.players.map((a,l)=>{const c=l===0&&!this.away?this.mine[e%Wa]??this.lastMine:Uv(n,a,s.used[l]);if(!this.walking)return c;const h=Wh(di(l,this.seat,this.size),di(this.server,this.seat,this.size),this.phase,this.size,this.spot(l)),u=this.seat>=this.size?-1:1;return M0(a,c,{x:h.x*u,z:h.z*u})});df(n,r,t),this.phase==="serve"&&n.held===null&&(this.phase="rally");const o=n.events;return n.events=[],o.some(a=>a.type==="touch")&&(this.plan=null),o}}function Uv(i,e,t){if(!(t.hit||t.set)||!e.grounded||i.held===e.id||!i.live)return t;const n=e.latched==="platform"?Nt:Ve,s=i.ball,r=Math.hypot(s.pos.x-e.pos.x-e.face.x*n.forward,s.pos.y-n.height,s.pos.z-e.pos.z-e.face.z*n.forward);return e.cooldown>0||e.latch>0&&e.latch<Aa&&!e.holding||e.holding&&r<n.radius+ys(s.vel)*.04?{...t,hit:!1,set:!1}:t}const Ov=2,Fv=1.2;class zv{constructor(e,t,n,s=Math.random,r=2){this.round=t,this.clock=n,this.size=r,this.seats=Array(r*2).fill(null),this.m=new S0(e,s,r),this.tricks=this.m.tricks,this.m.serveLimit=12,this.solo=this.m.skills,this.m.onPoint=o=>{this.tell({at:this.tickNo,p:{...o}}),this.onPoint(o)},this.m.onFake=(o,a)=>this.onFake(o,a),this.m.onFeint=(o,a,l)=>{o&&this.tell({at:this.tickNo,f:[o,a,l]})},this.m.delay(3)}round;clock;size;title="Online match";target=null;m;tickNo=0;away=!1;easy=!1;onPoint=()=>{};onFake=()=>{};log=[];count=0;solo;tricks;seats;lastSent=-9;buttons="";get w(){return this.m.w}get goal(){return this.m.goal}get board(){return this.m.board}get score(){return this.m.score}get phase(){return this.m.phase}get server(){return this.m.server}get say(){return this.m.say}get tally(){return this.m.tally}get walking(){return this.m.walking}get involved(){return this.m.involved}get next(){return this.m.next}get formation(){return this.m.formation}myspot(e){return this.m.myspot(e)}standSpot(e){return this.m.standSpot(e)}spikeGuide(){return this.m.spikeGuide()}needed(e){return this.m.needed(e)}demoInput(){return Bt()}seat(e,t){this.seats[e]=t&&{feed:t,inputs:new Map,newest:0,last:Bt(),away:!0,heard:-9,margin:0,since:this.count}}teams(e,t){const n=Al[this.m.level];this.m.names=e,this.m.skills=t?this.solo.map(()=>n):[...this.solo],this.m.tricks=t?[this.tricks[1],this.tricks[1]]:this.tricks}present(e){const t=this.seats[e];return e===0?!this.away:!!t&&!t.away&&this.clock()-t.heard<Fv}receive(e,t){const n=this.seats[e];if(!n)return;const{newest:s,away:r,list:o,seen:a}=Av(t);a<=this.count&&(n.since=Math.max(n.since,a)),!(s>this.tickNo+600)&&(o.forEach((l,c)=>{const h=s-o.length+1+c;h>this.tickNo&&n.inputs.set(h,l)}),s>=n.newest&&(n.newest=s,n.away=r),n.heard=this.clock())}tell(e){this.log.push({n:++this.count,...e}),this.log.length>60&&this.log.shift()}tick(e,t){const n=this.tickNo+1,s={0:e};this.m.humans.clear();for(let l=0;l<this.seats.length;l++){const c=this.seats[l],h=this.present(l);if(h&&this.m.humans.add(l),this.m.w.players[l].easy=h&&this.easy,!c)continue;const u=c.inputs.get(n);u&&(c.last=u),c.inputs.delete(n),s[l]=c.last,c.margin=Math.min(c.margin,c.newest-n)}this.tickNo=n;const r=this.m.advance(s,t);for(const l of r)this.tell({at:n,e:l});const o=this.m.used.map(l=>+l.hit+2*+l.set+4*+l.jump).join(""),a=r.length>0||o!==this.buttons;return(n-this.lastSent>=Ov||a&&n-this.lastSent>=2)&&(this.lastSent=n,this.buttons=o,this.broadcast()),r}broadcast(){const e=this.m,t=this.seats.flatMap((n,s)=>e.blocks(s)?[s]:[]);for(const[n,s]of this.seats.entries()){if(!s||s.feed.backlog()>400)continue;const r={size:this.size,round:this.round,tick:this.tickNo,margin:s.margin,phase:e.phase,wait:e.untilServe,server:e.server,score:e.score,plan:e.plan,setSpot:e.setSpot,blockers:t,crew:this.size>2?{turn:e.turn,rotated:e.rotated,setter:e.setter,hitter:e.hitter,lane:e.lanes.get(n)?.at??null}:null,w:e.w,used:e.used,events:this.log.filter(o=>o.n>s.since)};s.feed.send(Pv(r)),s.margin=127}}}const qh=10,kv=["easy","normal","hard"],Hl=i=>(typeof i=="string"?i.replace(/[\p{C}\s]+/gu," ").trim().slice(0,12).trim():"")||"Player",Bi=i=>Array(i*2).fill(null),I0=()=>performance.now()/1e3,$h=i=>{try{const e=JSON.parse(i);return e&&typeof e=="object"?e:null}catch{return null}};class Da{constructor(e,t,n,s=I0,r){this.code=e,this.clock=s,this.lobby={size:2,seats:[Hl(t),null,null,null],players:[gs(r),null,null,null],you:0,host:0,pings:Bi(2),free:!0,easy:!1,level:n,playing:!1,round:0}}code;clock;hosting=!0;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby;wires=Bi(2);heard=[0,0,0,0];n=0;accept(e){let t=!1;const n=s=>{this.to(e,{t:"no",why:s}),setTimeout(()=>e.close(),500)};e.onData=s=>{if(t)return this.hear(e,s);const r=typeof s=="string"?$h(s):null;if(r?.t!=="hi")return;if(r.v!==T0)return n("One of you has an older version of the game. Both refresh the page, then try again.");const o=this.wires.map((a,l)=>this.spot(l)).slice(1).find(a=>!this.wires[a]);if(o===void 0)return n("That game is full.");t=!0,this.wires[o]=e,this.heard[o]=this.clock(),this.lobby.seats[o]=Hl(r.name),this.lobby.players[o]=gs(r.player),this.plug(o),this.news(`${this.lobby.seats[o]} joined`,o),this.changed()},e.onClose=()=>{const s=this.wires.indexOf(e);s>=0&&this.drop(s)}}hear(e,t){const n=this.wires.indexOf(e);if(n<0)return;if(this.heard[n]=this.clock(),typeof t!="string"){try{this.game&&new Uint8Array(t,0,1)[0]===A0&&this.game.receive(this.spot(n),t)}catch{}return}const s=$h(t);if(s){if(s.t==="ping"){e.send(JSON.stringify({t:"pong",at:Number(s.at)}));const r=this.lobby,o=r.pings[n],a=typeof s.ms=="number"&&s.ms>=0?Math.min(9999,Math.round(s.ms/10)*10):null;a!==null&&(o===null||Math.abs(o-a)>=20)&&(r.pings[n]=a,r.playing||this.changed())}s.t==="bye"&&(this.drop(n),e.close()),s.t==="dress"&&(this.lobby.players[n]=gs(s.player),this.changed()),s.t==="move"&&this.lobby.free&&this.arrange(n,s.seat)}}drop(e){const t=this.lobby.seats[e];this.wires[e]=null,this.lobby.seats[e]=this.lobby.players[e]=this.lobby.pings[e]=null,this.plug(e),this.news(`${t} left${this.lobby.playing?". CPU takes over":""}`,e),this.changed()}news(e,t){this.wires.forEach((n,s)=>{n&&s!==t&&this.to(n,{t:"news",text:e})}),this.onNews(e)}plug(e){const t=this.wires[e],n=this.lobby,s=this.wires.map((r,o)=>n.seats[this.spot(o)]??void 0);this.game?.seat(this.spot(e),t&&{send:r=>t.send(r),backlog:()=>t.backlog()}),this.game?.teams(s,s.some((r,o)=>o>=n.size&&r))}spot(e){return di(e,this.lobby.host,this.lobby.size)}to(e,t){e.send(JSON.stringify(t))}changed(){this.n++,this.wires.forEach((e,t)=>{e&&this.to(e,{t:"lobby",n:this.n,lobby:{...this.lobby,you:t}})}),this.onChange()}arrange(e,t){const n=this.lobby;if(!(n.playing||e===t||![e,t].every(s=>Number.isInteger(s)&&s>=0&&s<n.size*2)||!n.seats[e])){for(const s of[this.wires,n.seats,n.players,n.pings,this.heard])[s[e],s[t]]=[s[t],s[e]];n.host===e?n.host=t:n.host===t&&(n.host=e),n.you=n.host,this.changed()}}move(e){this.arrange(this.lobby.host,e)}dress(e){this.lobby.players[this.lobby.host]=gs(e),this.changed()}shuffle(e=Math.random){if(this.lobby.playing)return;const t=this.people().map(n=>({p:n,k:e()})).sort((n,s)=>n.k-s.k);this.place(this.lobby.size,t.map(({p:n},s)=>[n,s%2*this.lobby.size+(s>>1)]))}setSize(e){const t=this.lobby,n=this.people();if(t.playing||e===t.size||e<2||e>E0||n.length>e*2)return;const s=[[],[]];for(const r of n)s[Ri(r.spot,t.size)].push(r);for(const r of[0,1])for(;s[r].length>e;)s[1-r].push(s[r].pop());this.place(e,s.flatMap((r,o)=>r.map((a,l)=>[a,o*e+l])))}people(){const e=this.lobby;return e.seats.flatMap((t,n)=>t?[{spot:n,name:t,player:e.players[n],wire:this.wires[n],heard:this.heard[n],ping:e.pings[n],host:n===e.host}]:[])}place(e,t){const n=this.lobby;n.size=e,n.seats=Bi(e),n.players=Bi(e),n.pings=Bi(e),this.wires=Bi(e),this.heard=Array(e*2).fill(0);for(const[s,r]of t)n.seats[r]=s.name,n.players[r]=s.player,this.wires[r]=s.wire,n.pings[r]=s.ping,this.heard[r]=s.heard,s.host&&(n.host=n.you=r);this.changed()}setEasy(e){this.lobby.playing||(this.lobby.easy=e,this.changed())}setFree(e){this.lobby.free=e,this.changed()}setLevel(e){this.lobby.playing||(this.lobby.level=e,this.changed())}start(e){this.lobby.round=(this.lobby.round+1)%256,this.lobby.playing=!0,this.game=new zv(this.lobby.level,this.lobby.round,this.clock,e,this.lobby.size),this.game.easy=this.lobby.easy;for(const t of this.wires.keys())t!==this.lobby.host&&this.plug(t);this.changed()}finish(){this.lobby.playing&&(this.lobby.playing=!1,this.game=null,this.changed())}beat(){this.wires.forEach((e,t)=>{e&&this.clock()-this.heard[t]>qh&&(this.drop(t),e.close())})}leave(){for(const e of this.wires)e&&(this.to(e,{t:"bye"}),setTimeout(()=>e.close(),300));this.wires.fill(null),this.game=null}}class Ua{constructor(e,t,n,s=I0,r){this.code=e,this.wire=n,this.clock=s,this.heard=s(),n.onData=o=>this.hear(o),n.onClose=()=>this.end("Lost the connection to the host."),this.to({t:"hi",v:T0,name:Hl(t),player:gs(r)})}code;wire;clock;hosting=!1;ping=null;game=null;onChange=()=>{};onEnd=()=>{};onNews=()=>{};lobby={size:2,seats:Bi(2),players:Bi(2),you:-1,host:0,pings:Bi(2),free:!0,easy:!1,level:"normal",playing:!1,round:0};n=0;heard;pinged=0;over=!1;get seated(){return this.lobby.you>=0}to(e){this.over||this.wire.send(JSON.stringify(e))}end(e){this.over||(this.over=!0,this.game=null,this.wire.close(),this.onEnd(e))}health={from:0,last:0,updates:0,gaps:0,worst:0,worstPing:0,lastGap:-99};time(e){const t=this.health,n=e-t.last;t.last&&n<qh?(t.worst=Math.max(t.worst,n),n>.15&&(t.gaps++,t.lastGap=e)):t.from||=e,t.last=e,t.updates++}get unsteady(){return this.clock()-this.health.lastGap<5}report(){const e=this.health,t=this.game?.stats,n=e.last-e.from;return!t||n<5?"Play for a few seconds first.":["Volleymyballs connection report",`Ping: ${this.ping??"?"} ms, worst ${e.worstPing} ms`,`Updates: ${(e.updates/n).toFixed(0)} a second for ${Math.round(n)} s`,`Pauses over 150 ms: ${e.gaps}, longest ${Math.round(e.worst*1e3)} ms`,`Presses that arrived late: ${(100*t.late/Math.max(1,t.snaps)).toFixed(1)}%`,`Touches corrected by the host: ${t.corrections} of ${t.touches}`,`Clock jumps: ${t.jumps}`].join(`
`)}hear(e){if(this.over)return;if(this.heard=this.clock(),typeof e!="string"){try{this.game&&new Uint8Array(e,0,1)[0]===R0&&(this.game.receive(e),this.time(this.heard))}catch{}return}const t=$h(e);if(t){if(t.t==="no"&&this.end(String(t.why)),t.t==="bye"&&this.end("The host ended the game."),t.t==="news"&&this.onNews(String(t.text)),t.t==="pong"){const n=(this.clock()-t.at)*1e3;this.ping=Math.round(this.ping===null?n:this.ping*.7+n*.3),this.health.worstPing=Math.max(this.health.worstPing,Math.round(n))}if(t.t==="lobby"&&t.n>this.n&&Array.isArray(t.lobby?.seats)){this.n=t.n;const n=t.lobby,s=n.size===3?3:2,r=[...Bi(s).keys()],o=a=>{const l=Number(a);return Number.isInteger(l)&&l>=0&&l<s*2?l:0};if(this.lobby={size:s,seats:r.map(a=>n.seats[a]?Hl(n.seats[a]):null),players:r.map(a=>n.seats[a]?gs(n.players?.[a]):null),you:o(n.you),host:o(n.host),pings:r.map(a=>typeof n.pings?.[a]=="number"?n.pings[a]:null),free:!!n.free,easy:!!n.easy,level:kv.includes(n.level)?n.level:"normal",playing:!!n.playing,round:Number(n.round)||0},n.playing?this.game?.round!==this.lobby.round&&(this.game=new L0(di(this.lobby.you,this.lobby.host,s),this.lobby.round,a=>{!this.over&&this.wire.backlog()<400&&this.wire.send(a)},s)):(this.game=null,this.health.last=0),this.game){const a=[],l=this.lobby;l.seats.forEach((c,h)=>{a[p0(h,l.host,l.you,s)]=c??void 0}),this.game.names=a}this.onChange()}}}move(e){this.to({t:"move",seat:e})}dress(e){this.to({t:"dress",player:gs(e)})}beat(){const e=this.clock();this.over||(e-this.pinged>1&&(this.pinged=e,this.wire.send(JSON.stringify({t:"ping",at:e,ms:this.ping}))),e-this.heard>qh&&this.end("Lost the connection to the host."))}get silence(){return this.clock()-this.heard}leave(){this.over||(this.to({t:"bye"}),this.over=!0,this.game=null,setTimeout(()=>this.wire.close(),300))}}const Bv="modulepreload",Hv=function(i,e){return new URL(i,e).href},Bd={},Gv=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(h=>{if(h=Hv(h,n),h in Bd)return;Bd[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const x=o[p];if(x.href===h&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Bv,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((p,x)=>{d.addEventListener("load",p),d.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Hd="ABCDEFGHJKMNPQRSTVWXYZ",N0="vb2v2-",Gl=5,Vv=()=>Array.from(crypto.getRandomValues(new Uint32Array(Gl)),i=>Hd[i%Hd.length]).join(""),xf=i=>(i.includes("#")?i.slice(i.lastIndexOf("=")+1):i).toUpperCase().replace(/[^A-Z]/g,"").slice(0,Gl),D0={debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]}},U0=async()=>(await Gv(async()=>{const{Peer:i}=await import("./bundler-DFDDU4u8.js");return{Peer:i}},[],import.meta.url)).Peer,O0=i=>{const e={send:s=>{i.open&&i.send(s)},close:()=>i.close(),backlog:()=>i.dataChannel?.bufferedAmount??0,onData:()=>{},onClose:()=>{}};let t=!1;const n=()=>{t||(t=!0,e.onClose())};return i.on("data",s=>e.onData(s)),i.on("close",n),i.on("error",n),e},Wr="Could not reach the matchmaking service. Check your internet connection and try again.";async function F0(i,e=4){const t=await U0().catch(()=>{throw new Error(Wr)}),n=Vv(),s=new t(N0+n,D0);try{await new Promise((o,a)=>{const l=setTimeout(()=>a(new Error(Wr)),12e3);s.on("open",()=>{clearTimeout(l),o()}),s.on("error",c=>{clearTimeout(l),a(c)})})}catch(o){if(s.destroy(),o.type==="unavailable-id"&&e>1)return F0(i,e-1);throw new Error(Wr)}s.on("connection",o=>o.on("open",()=>i(O0(o))));let r=!1;return s.on("disconnected",()=>{const o=()=>{if(!r&&!s.destroyed&&s.disconnected){try{s.reconnect()}catch{}setTimeout(o,5e3)}};setTimeout(o,1e3)}),{code:n,close:()=>{r=!0,s.destroy()}}}async function Wv(i){const e=await U0().catch(()=>{throw new Error(Wr)}),t=new e(D0);try{const n=await new Promise((s,r)=>{let o=!1;const a=setTimeout(()=>r(new Error(o?"Found the game, but could not connect to it. One of your networks may be blocking direct connections. Try another network, such as a phone hotspot.":Wr)),2e4),l=c=>{clearTimeout(a),r(new Error(c))};t.on("open",()=>{o=!0;const c=t.connect(N0+i,{reliable:!1,serialization:"raw"});c.on("open",()=>{clearTimeout(a),s(c)}),c.on("error",()=>l("Could not connect to that game. Try again."))}),t.on("error",c=>l(c.type==="peer-unavailable"?`No game found with the code ${i}. Check it with the host.`:Wr))});return{wire:O0(n),close:()=>t.destroy()}}catch(n){throw t.destroy(),n}}const z0=.8,Xv=Ke.radius/z0;function vf(i,e){const t={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},n=1/240;let s=e.pos.y,r=e.vel.y,o=e.squat>=0?Qe.jumpSquat-e.squat:0;o>0&&(r=0);let a=t.pos.y-(s+Ke.reach);if(a<=0){const l=r-t.vel.y;return l>.5?{t:a/l,closing:l}:null}for(let l=0;l<1.3;l+=n){if(o>0)o-=n,o<=0&&(r=Math.sqrt(2*De.gravity*(Qe.jumpBase+Qe.jumpApproach*e.runUp)));else if(r-=De.gravity*n,s+=r*n,s<0)return null;es(t,n);const c=t.pos.y-(s+Ke.reach);if(c<=0){const h=(a-c)/n;return{t:l+n*a/(a-c),closing:h}}a=c}return null}function k0(i,e){const t=i.live&&!e.grounded?vf(i,e):null;if(!t)return null;const n={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}};for(let s=0;s<t.t;s+=1/240)es(n,1/240);return{x:n.pos.x-e.pos.x-e.vel.x*t.t-e.face.x*Ke.forward,z:n.pos.z-e.pos.z-e.vel.z*t.t-e.face.z*Ke.forward}}function B0(i,e){const t=e.latched==="platform",n=t?Nt:Ve,s={...i.ball,pos:{...i.ball.pos},vel:{...i.ball.vel}},r=1/240;let o=1/0;for(let a=0;a<1.5;a+=r){let l=e.face.x,c=e.face.z;if(t){const f=s.pos.x-e.pos.x,d=s.pos.z-e.pos.z,p=Math.hypot(f,d);p>.3&&(l=f/p,c=d/p)}const h=ci(e),u=Math.hypot((s.pos.x-e.pos.x-l*n.forward)*h,s.pos.y-n.height,(s.pos.z-e.pos.z-c*n.forward)*h);if(u>o&&o<n.radius)return Math.max(0,a-r);if(o=u,es(s,r),s.pos.y<0)return null}return null}class qv{toIdeal=null;clean=.04;reach=.13;result=null;jumpedEarly=!1;digging=!1;idealAt=null;wasSwing=!1;wasHolding=!1;reset(){this.toIdeal=this.idealAt=this.result=null,this.wasSwing=this.wasHolding=this.jumpedEarly=!1}tick(e,t){if(bi(e)===t&&!t.swung)return this.float(e,t);const n=!t.grounded||t.squat>=0,s=t.pose==="swing";if(!n)return this.wasSwing=!1,this.ground(e,t);if(this.wasHolding&&(this.wasHolding=!1,this.idealAt=null),n&&!s&&this.wasSwing===!1&&e.live&&t.cooldown<=0){const o=vf(e,t);o?(this.result=null,this.jumpedEarly=!1,this.idealAt=e.time+o.t-Ke.contactAt,this.clean=jr(e,t)/z0/o.closing,this.reach=Xv/o.closing):e.ball.pos.y>t.pos.y+Ke.reach&&(this.idealAt=null)}let r=null;return s&&!this.wasSwing&&(this.wasSwing=!0,this.idealAt!==null?r=this.result=this.read(e.time-this.idealAt):e.live&&e.ball.pos.y>t.pos.y+Ke.reach&&(this.result=null,this.jumpedEarly=!0)),this.toIdeal=s||this.idealAt===null?null:this.idealAt-e.time,r}float(e,t){if(t.poseTime>=sn.contactAt-At.swing){if(this.toIdeal=null,this.idealAt===null)return null;const n=this.result=this.read(e.time-this.idealAt);return this.idealAt=null,n}return this.result=null,this.jumpedEarly=!1,this.clean=At.clean,this.reach=At.miss,this.toIdeal=uc(e)-At.swing,this.idealAt=e.time+this.toIdeal,null}ground(e,t){let n=null;if(t.holding&&e.live){const s=B0(e,t);this.clean=cf(e,t),this.reach=Aa,this.digging=t.latched==="platform"&&Ia(e,t),this.idealAt=s===null?null:e.time+s,this.result=null,this.jumpedEarly=!1}else this.wasHolding&&(t.pose==="dive"||this.digging&&t.cooldown>0)?this.result=null:this.wasHolding&&t.cooldown>0?n=this.result={error:0,percent:Math.round(100*(1-Vs.heldCost)),clean:!1,held:!0}:this.wasHolding&&this.idealAt!==null&&(n=this.result=this.read(Math.min(0,e.time-this.idealAt))),this.idealAt=null,this.digging=!1;return this.wasHolding=t.holding,this.toIdeal=this.idealAt===null||this.digging?null:this.idealAt-e.time,n}read(e){const t=Math.abs(e),n=t<=this.clean?100-10*(t/this.clean):90*Math.max(0,1-(t-this.clean)/(this.reach-this.clean));return{error:e,percent:Math.round(n),clean:t<=this.clean}}}const $v=2;function Yv(i,e,t){if(!i.live)return null;const n={...Zr(i.ball),pos:{...i.ball.pos},vel:{...i.ball.vel}},s=1/120,r=[],o=t==="float"?t:t&&t!=="spike"&&e.pose==="hands"?"set":t&&t!=="spike"&&e.pose==="platform"?"pass":t,a=!e.grounded||e.squat>=0,l=o==="spike"&&a?vf(i,e):null,c=o==="spike"?Ke.reach+Qe.jumpBase+Qe.jumpApproach-.05:o==="set"?Ve.height:Nt.height;let h=o==="float"?uc(i):l?l.t:o&&o!=="spike"&&e.holding?B0(i,e):null,u=l?.closing??0;const f=Math.round(i.time*120);for(let m=1;m<420;m++){const g=n.pos.y,v=n.pos.z;if(es(n,s),n.pos.y<De.radius||v*n.pos.z<0&&n.pos.y<et.netHeight||(h===null&&o&&!(o==="spike"&&a)&&g>=c&&n.pos.y<c&&(h=m*s,u=-n.vel.y),r.push({n:f+m,t:m*s,at:{...n.pos}}),jm(i,e)&&n.vel.y<0&&n.pos.y<Nt.height))break}if(!r.length)return null;let d=null;if(h!==null)if(o==="float")d=[h-At.swing-At.clean,h-At.swing+At.clean];else if(o==="spike"){const m=jr(i,e),g=a?k0(i,e):null,v=g?Math.hypot(g.x,g.z)*ci(e):0,M=Math.max(m*.35,Math.sqrt(Math.max(0,m*m-v*v)))/.8/Math.max(1,u)-s;d=[h-Ke.contactAt-M,h-Ke.contactAt+M]}else d=[h-cf(i,e),h];const p=h===null?null:r.reduce((m,g)=>Math.abs(g.t-h)<Math.abs(m.t-h)?g:m);return{points:r.map(m=>({n:m.n,at:m.at,now:!!d&&m.t>=d[0]&&m.t<=d[1],after:h!==null&&m.t>h})).filter(m=>m.now||m.n%$v===0),meet:p&&p.at,window:d}}const yf="187",Kv=0,Gd=1,Jv=2,Yo=1,Zv=2,zo=3,bs=0,Ln=1,an=2,$n=0,Ko=1,Yh=2,Vd=3,Wd=4,H0=5,Vi=100,jv=101,Qv=102,ey=103,ty=104,ko=200,ny=201,iy=202,sy=203,G0=204,V0=205,Kh=206,ry=207,Jh=208,oy=209,ay=210,ly=211,cy=212,hy=213,uy=214,Zh=0,jh=1,Qh=2,la=3,eu=4,tu=5,nu=6,iu=7,_f=0,fy=1,dy=2,_s=0,W0=1,X0=2,q0=3,$0=4,Y0=5,K0=6,Mf=7,Xd="attached",py="detached",J0=300,to=301,ca=302,Xc=303,qc=304,Wn=1e3,qi=1001,Vl=1002,jt=1003,Z0=1004,Bo=1005,vn=1006,Cl=1007,$i=1008,Kn=1009,j0=1010,Q0=1011,ha=1012,Sf=1013,ji=1014,ui=1015,Mn=1016,bf=1017,wf=1018,gr=1020,eg=35902,tg=35899,ng=1021,ig=1022,fi=1023,Js=1026,xs=1027,Tf=1028,Ef=1029,xr=1030,Af=1031,Rf=1033,Pl=33776,Ll=33777,Il=33778,Nl=33779,su=35840,ru=35841,ou=35842,au=35843,lu=36196,cu=37492,hu=37496,uu=37488,fu=37489,Wl=37490,du=37491,pu=37808,mu=37809,gu=37810,xu=37811,vu=37812,yu=37813,_u=37814,Mu=37815,Su=37816,bu=37817,wu=37818,Tu=37819,Eu=37820,Au=37821,Ru=36492,Cu=36494,Pu=36495,Lu=36283,Iu=36284,Xl=36285,Nu=36286,ua=2300,fa=2301,$c=2302,qd=2303,$d=2400,Yd=2401,Kd=2402,my=2500,gy=0,sg=1,Du=2,xy=3200,da=0,vy=1,Ws="",Wt="srgb",ti="srgb-linear",ql="linear",vt="srgb",Yc=7680,yy=519,_y=512,My=513,Sy=514,rg=515,by=516,wy=517,og=518,ag=519,lg=35044,Jd=35048,Zd="300 es",wi=2e3,pa=2001;function Ty(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ey(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ay(){const i=ma("canvas");return i.style.display="block",i}const jd={};function $l(...i){const e="THREE."+i.shift();console.log(e,...i)}function cg(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=cg(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=cg(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xr(...i){const e=i.join(" ");e in jd||(jd[e]=!0,Le(...i))}function Ry(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Cy={[Zh]:Zh,[Qh]:nu,[eu]:eu,[la]:tu,[jh]:jh,[nu]:Qh,[iu]:iu,[tu]:la};class Sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qd=1234567;const Jo=Math.PI/180,no=180/Math.PI;function Ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Cf(i,e){return(i%e+e)%e}function Py(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ly(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function Iy(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function Ny(i,e=1){return e-Math.abs(Cf(i,e*2)-e)}function Dy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Oy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fy(i,e){return i+Math.random()*(e-i)}function zy(i){return i*(.5-Math.random())}function ky(i){i!==void 0&&(Qd=i);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function By(i){return i*Jo}function Hy(i){return i*no}function Gy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wy(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,e){if(e.constructor===Float32Array)return i;const t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lf(i,e){if(e.constructor===Float32Array)return i;const t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Yn={DEG2RAD:Jo,RAD2DEG:no,generateUUID:Ci,clamp:tt,euclideanModulo:Cf,mapLinear:Py,inverseLerp:Ly,lerp:Zo,damp:Iy,pingpong:Ny,smoothstep:Dy,smootherstep:Uy,randInt:Oy,randFloat:Fy,randFloatSpread:zy,seededRandom:ky,degToRad:By,radToDeg:Hy,isPowerOfTwo:Gy,ceilPowerOfTwo:Vy,floorPowerOfTwo:hg,setQuaternionFromProperEuler:Wy,normalize:Lf,denormalize:Pf},ad=class ad{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ad.prototype.isVector2=!0;let ae=ad;class pi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ld=class ld{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ld.prototype.isVector3=!0;let I=ld;const Kc=new I,ep=new pi,cd=class cd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],b=s[2],w=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*M+l*w,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+u*b,r[4]=c*m+h*M+u*w,r[7]=c*g+h*y+u*_,r[2]=f*x+d*v+p*b,r[5]=f*m+d*M+p*w,r[8]=f*g+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cd.prototype.isMatrix3=!0;let Xe=cd;const Jc=new Xe,tp=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xy(){const i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?ql:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:ql,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const it=Xy();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Tr;class qy{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=ma("canvas")),Tr.width=e.width,Tr.height=e.height;const s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ma("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $y=0;class If{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qy.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let Yy=0;const jc=new I;class Qt extends Sr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=qi,s=qi,r=vn,o=$i,a=fi,l=Kn,c=Qt.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Ci(),this.name="",this.source=new If(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=J0;Qt.DEFAULT_ANISOTROPY=1;const hd=class hd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(d+1)/2,b=(g+1)/2,w=(h+f)/4,_=(u+x)/4,S=(p+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hd.prototype.isVector4=!0;let bt=hd;class Ky extends Sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new If(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Ky{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ug extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jy extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const lc=class lc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zy,e,jy)}lookAt(e,t,n){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ls.crossVectors(n,Qn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ls.crossVectors(n,Qn)),Ls.normalize(),Xa.crossVectors(Qn,Ls),s[0]=Ls.x,s[4]=Xa.x,s[8]=Qn.x,s[1]=Ls.y,s[5]=Xa.y,s[9]=Qn.y,s[2]=Ls.z,s[6]=Xa.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],b=n[15],w=s[0],_=s[4],S=s[8],A=s[12],R=s[1],P=s[5],D=s[9],z=s[13],L=s[2],V=s[6],q=s[10],G=s[14],ee=s[3],W=s[7],Q=s[11],te=s[15];return r[0]=o*w+a*R+l*L+c*ee,r[4]=o*_+a*P+l*V+c*W,r[8]=o*S+a*D+l*q+c*Q,r[12]=o*A+a*z+l*G+c*te,r[1]=h*w+u*R+f*L+d*ee,r[5]=h*_+u*P+f*V+d*W,r[9]=h*S+u*D+f*q+d*Q,r[13]=h*A+u*z+f*G+d*te,r[2]=p*w+x*R+m*L+g*ee,r[6]=p*_+x*P+m*V+g*W,r[10]=p*S+x*D+m*q+g*Q,r[14]=p*A+x*z+m*G+g*te,r[3]=v*w+M*R+y*L+b*ee,r[7]=v*_+M*P+y*V+b*W,r[11]=v*S+M*D+y*q+b*Q,r[15]=v*A+M*z+y*G+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*f,M=a*d-c*u,y=a*f-l*u,b=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(x*v-m*M+g*y)-n*(p*v-m*b+g*w)+s*(p*M-x*b+g*_)-r*(p*y-x*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,b=n*l-s*a,w=n*c-r*a,_=s*c-r*l,S=h*x-u*p,A=h*m-f*p,R=h*g-d*p,P=u*m-f*x,D=u*g-d*x,z=f*g-d*m,L=v*z-M*D+y*P+b*R-w*A+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(a*z-l*D+c*P)*V,e[1]=(s*D-n*z-r*P)*V,e[2]=(x*_-m*w+g*b)*V,e[3]=(f*w-u*_-d*b)*V,e[4]=(l*R-o*z-c*A)*V,e[5]=(t*z-s*R+r*A)*V,e[6]=(m*y-p*_-g*M)*V,e[7]=(h*_-f*y+d*M)*V,e[8]=(o*D-a*R+c*S)*V,e[9]=(n*R-t*D-r*S)*V,e[10]=(p*w-x*y+g*v)*V,e[11]=(u*y-h*w-d*v)*V,e[12]=(a*A-o*P-l*S)*V,e[13]=(t*P-n*A+s*S)*V,e[14]=(x*M-p*b-m*v)*V,e[15]=(h*b-u*M+f*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,M=l*h,y=l*u,b=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+y)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Er.set(s[0],s[1],s[2]).length();const a=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);const c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=wi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===wi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===wi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===pa)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lc.prototype.isMatrix4=!0;let Be=lc;const Er=new I,xi=new Be,Zy=new I(0,0,0),jy=new I(1,1,1),Ls=new I,Xa=new I,Qn=new I,ip=new Be,sp=new pi;class ws{constructor(e=0,t=0,n=0,s=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";class fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qy=0;const rp=new I,Ar=new pi,rs=new Be,qa=new I,bo=new I,e_=new I,t_=new pi,op=new I(1,0,0),ap=new I(0,1,0),lp=new I(0,0,1),cp={type:"added"},n_={type:"removed"},Rr={type:"childadded",child:null},Qc={type:"childremoved",child:null};class wt extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new I,t=new ws,n=new pi,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(op,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(op,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(bo,qa,this.up):rs.lookAt(qa,bo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(rs),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n_),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,e_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new I(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i_={type:"move"};class eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},$a={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Cf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=th(o,r,e+1/3),this.g=th(o,r,e),this.b=th(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return it.workingToColorSpace(Pn.copy(this),e),Math.round(tt(Pn.r*255,0,255))*65536+Math.round(tt(Pn.g*255,0,255))*256+Math.round(tt(Pn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Pn.copy(this),t);const n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Wt){it.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,n=Pn.g,s=Pn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL($a);const n=Zo(Is.h,$a.h,t),s=Zo(Is.s,$a.s,t),r=Zo(Is.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Me;Me.NAMES=dg;class Nf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new Nf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class s_ extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vi=new I,os=new I,nh=new I,as=new I,Cr=new I,Pr=new I,hp=new I,ih=new I,sh=new I,rh=new I,oh=new bt,ah=new bt,lh=new bt;class Si{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),os.subVectors(n,t),nh.subVectors(e,t);const o=vi.dot(vi),a=vi.dot(os),l=vi.dot(nh),c=os.dot(os),h=os.dot(nh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return oh.setScalar(0),ah.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(e,t),ah.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oh,r.x),o.addScaledVector(ah,r.y),o.addScaledVector(lh,r.z),o}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),os.subVectors(e,t),vi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),vi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Cr.subVectors(s,n),Pr.subVectors(r,n),ih.subVectors(e,n);const l=Cr.dot(ih),c=Pr.dot(ih);if(l<=0&&c<=0)return t.copy(n);sh.subVectors(e,s);const h=Cr.dot(sh),u=Pr.dot(sh);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Cr,o);rh.subVectors(e,r);const d=Cr.dot(rh),p=Pr.dot(rh);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Pr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return hp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(hp,a);const g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Cr,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Es{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ka.subVectors(this.max,wo),Lr.subVectors(e.a,wo),Ir.subVectors(e.b,wo),Nr.subVectors(e.c,wo),Ns.subVectors(Ir,Lr),Ds.subVectors(Nr,Ir),sr.subVectors(Lr,Nr);let t=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-sr.z,sr.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,sr.z,0,-sr.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-sr.y,sr.x,0];return!ch(t,Lr,Ir,Nr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!ch(t,Lr,Ir,Nr,Ka))?!1:(Ja.crossVectors(Ns,Ds),t=[Ja.x,Ja.y,Ja.z],ch(t,Lr,Ir,Nr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ls=[new I,new I,new I,new I,new I,new I,new I,new I],yi=new I,Ya=new Es,Lr=new I,Ir=new I,Nr=new I,Ns=new I,Ds=new I,sr=new I,wo=new I,Ka=new I,Ja=new I,rr=new I;function ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);const a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const tn=new I,Za=new ae;let r_=0;class Dt extends Sr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lg,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.array)}}class pg extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mg extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const o_=new Es,To=new I,hh=new I;class ts{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):o_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);const t=To.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(hh)),this.expandByPoint(To.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let a_=0;const ii=new Be,uh=new wt,Dr=new I,ei=new Es,Eo=new Es,dn=new I;class Rt extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ty(e)?mg:pg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ei.min,Eo.min),ei.expandByPoint(dn),dn.addVectors(ei.max,Eo.max),ei.expandByPoint(dn)):(ei.expandByPoint(Eo.min),ei.expandByPoint(Eo.max))}ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(e,c),dn.add(Dr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const h=new I,u=new I,f=new I,d=new ae,p=new ae,x=new ae,m=new I,g=new I;function v(A,R,P){c[A]=c[R]=c[P]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[A].add(m),a[R].add(m),a[P].add(m),l[A].add(g),l[R].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,R=M.length;A<R;++A){const P=M[A],D=P.start,z=P.count;for(let L=D,V=D+z;L<V;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new I,b=new I,w=new I,_=new I;function S(A){w.fromBufferAttribute(s,A),_.copy(w);const R=a[A];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(_,R);const D=b.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,R=n.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Dt(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class l_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lg,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=up(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function up(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Dn=new I;class Df{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Df(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.data.array)}}const fh=new I,c_=new I,h_=new Xe;class Bs{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=fh.subVectors(n,t).cross(c_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||h_.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let u_=0;class mi extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Ko,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=G0,this.blendDst=V0,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const cs=new I,dh=new I,ja=new I,Qa=new I;class bc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(dh);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ja),a=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dh).addScaledVector(ja,f),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);const n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let _,S,A,R,P,D,z,L,V,q,G,ee;if(y>=b&&y>=w?(A=l,D=u,V=p,ee=g,l>=0?(_=c,S=h,R=f,P=d,z=x,L=m,q=v,G=M):(_=h,S=c,R=d,P=f,z=m,L=x,q=M,G=v)):b>=w?(A=c,D=f,V=x,ee=v,c>=0?(_=h,S=l,R=d,P=u,z=m,L=p,q=M,G=g):(_=l,S=h,R=u,P=d,z=p,L=m,q=g,G=M)):(A=h,D=d,V=m,ee=M,h>=0?(_=l,S=c,R=u,P=f,z=p,L=x,q=g,G=v):(_=c,S=l,R=f,P=u,z=x,L=p,q=v,G=g)),A===0)return null;const W=_/A,Q=S/A,te=1/A,be=R-W*D,He=P-Q*D,J=z-W*V,ge=L-Q*V,we=q-W*ee,Ce=G-Q*ee,fe=we*ge-Ce*J,Fe=be*Ce-He*we,gt=J*He-ge*be;if(s){if(fe<0||Fe<0||gt<0)return null}else if((fe<0||Fe<0||gt<0)&&(fe>0||Fe>0||gt>0))return null;const ze=fe+Fe+gt;if(ze===0)return null;const ct=te*(fe*D+Fe*V+gt*ee);return(ze>0?ct<0:ct>0)?null:this.at(ct/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fp=new Be,or=new bc,el=new ts,dp=new I,tl=new I,nl=new I,il=new I,ph=new I,sl=new I,pp=new I,rl=new I;class Te extends wt{constructor(e=new Rt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ph.fromBufferAttribute(u,e),o?sl.addScaledVector(ph,h):sl.addScaledVector(ph.sub(t),h))}t.add(sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(el.containsPoint(or.origin)===!1&&(or.intersectSphere(el,dp)===null||or.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(fp.copy(r).invert(),or.copy(e.ray).applyMatrix4(fp),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){const w=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=ol(this,g,e,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=ol(this,o,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){const w=y,_=y+1,S=y+2;s=ol(this,g,e,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,M=m+1,y=m+2;s=ol(this,o,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function f_(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===bs,a),l===null)return null;rl.copy(a),rl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(rl);return c<t.near||c>t.far?null:{distance:c,point:rl.clone(),object:i}}function ol(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,tl),i.getVertexPosition(l,nl),i.getVertexPosition(c,il);const h=f_(i,e,t,n,tl,nl,il,pp);if(h){const u=new I;Si.getBarycoord(pp,tl,nl,il,u),s&&(h.uv=Si.getInterpolatedAttribute(s,a,l,c,u,new ae)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,l,c,u,new ae)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Si.getNormal(tl,nl,il,f.normal),h.face=f,h.barycoord=u}return h}const Ao=new bt,mp=new bt,gp=new bt,d_=new bt,xp=new Be,al=new I,mh=new ts,vp=new Be,gh=new bc;class gg extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xd,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Es),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ts),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),e.ray.intersectsSphere(mh)!==!1&&(vp.copy(s).invert(),gh.copy(e.ray).applyMatrix4(vp),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===py?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;mp.fromBufferAttribute(s.attributes.skinIndex,e),gp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ao.copy(t),t.set(0,0,0,0)):(Ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=gp.getComponent(r);if(o!==0){const a=mp.getComponent(r);xp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(d_.copy(Ao).applyMatrix4(xp),o)}}return t.isVector4&&(t.w=Ao.w),t.applyMatrix4(this.bindMatrixInverse)}}class xg extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Oa extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,h=jt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yp=new Be,p_=new Be;class wc{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:p_;yp.multiplyMatrices(a,t[r]),yp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new wc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Oa(t,e,e,fi,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new xg),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Yl extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ur=new Be,_p=new Be,ll=[],Mp=new Es,m_=new Be,Ro=new Te,Co=new ts;class Zs extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,m_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Mp.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Mp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Co.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),_p.multiplyMatrices(n,Ur),Ro.matrixWorld=_p,Ro.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){const l=ll[o];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,Tf,ui));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ar=new ts,g_=new ae(.5,.5),cl=new I;class ga{constructor(e=new Bs,t=new Bs,n=new Bs,s=new Bs,r=new Bs,o=new Bs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-p,b-v).normalize(),s[1].setComponents(c+o,d+h,g+p,b+v).normalize(),s[2].setComponents(c+a,d+u,g+x,b+M).normalize(),s[3].setComponents(c-a,d-u,g-x,b-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,b-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-y).normalize(),t===wi)s[5].setComponents(c+l,d+f,g+m,b+y).normalize();else if(t===pa)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);const t=g_.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sp=new Be;class Uf{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ga),n[s].setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ga),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Uf().copy(this)}}class vg extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kl=new I,Jl=new I,bp=new Be,Po=new bc,hl=new ts,xh=new I,wp=new I;let Of=class extends wt{constructor(e=new Rt,t=new vg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kl.distanceTo(Jl);e.setAttribute("lineDistance",new at(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;bp.copy(s).invert(),Po.copy(e.ray).applyMatrix4(bp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=h.getX(x),v=h.getX(x+1),M=ul(this,e,Po,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=ul(this,e,Po,l,x,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=ul(this,e,Po,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=ul(this,e,Po,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),Jl.fromBufferAttribute(a,r),t.distanceSqToSegment(Kl,Jl,xh,wp)>n)return;xh.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Tp=new I,Ep=new I;class x_ extends Of{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tp.distanceTo(Ep);e.setAttribute("lineDistance",new at(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class v_ extends Of{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ff extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ap=new Be,Uu=new bc,fl=new ts,dl=new I;class yg extends wt{constructor(e=new Rt,t=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Ap.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(Ap);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const m=c.getX(p);dl.fromBufferAttribute(u,m),Rp(dl,m,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)dl.fromBufferAttribute(u,p),Rp(dl,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Rp(i,e,t,n,s,r,o){const a=Uu.distanceSqToPoint(i);if(a<t){const l=new I;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class _g extends Qt{constructor(e=[],t=to,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class po extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vr extends Qt{constructor(e,t,n=ji,s,r,o,a=jt,l=jt,c,h=Js,u=1){if(h!==Js&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new If(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Mg extends vr{constructor(e,t=ji,n=to,s,r,o=jt,a=jt,l,c=Js){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sg extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dt extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(x,m,g,v,M,y,b,w,_,S,A){const R=y/_,P=b/S,D=y/2,z=b/2,L=w/2,V=_+1,q=S+1;let G=0,ee=0;const W=new I;for(let Q=0;Q<q;Q++){const te=Q*P-z;for(let be=0;be<V;be++){const He=be*R-D;W[x]=He*v,W[m]=te*M,W[g]=L,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(be/_),u.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let te=0;te<_;te++){const be=f+te+V*Q,He=f+te+V*(Q+1),J=f+(te+1)+V*(Q+1),ge=f+(te+1)+V*Q;l.push(be,He,ge),l.push(He,J,ge),ee+=6}a.addGroup(d,ee,A),d+=ee,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class jo extends Rt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,m=new I,g=new I;for(let v=0;v<=p;v++){let M=0,y=0,b=0,w=0;if(v<=n){const A=v/n,R=A*Math.PI/2;y=-h-e*Math.cos(R),b=e*Math.sin(R),w=-e*Math.cos(R),M=A*u}else if(v<=n+r){const A=(v-n)/r;y=-h+A*t,b=e,w=0,M=u+A*f}else{const A=(v-n-r)/n,R=A*Math.PI/2;y=h+e*Math.sin(R),b=e*Math.cos(R),w=e*Math.sin(R),M=u+f+A*u}const _=Math.max(0,Math.min(1,M/d));let S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let A=0;A<=s;A++){const R=A/s,P=R*Math.PI*2,D=Math.sin(P),z=Math.cos(P);g.x=-b*z,g.y=y,g.z=b*D,a.push(g.x,g.y,g.z),m.set(-b*z,w,b*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,_)}if(v>0){const A=(v-1)*x;for(let R=0;R<s;R++){const P=A+R,D=A+R+1,z=v*x+R,L=v*x+R+1;o.push(P,D,z),o.push(D,L,z)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zl extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new I,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _n extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(){const y=new I,b=new I;let w=0;const _=(t-e)/n;for(let S=0;S<=r;S++){const A=[],R=S/r,P=R*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,L=z*l+a,V=Math.sin(L),q=Math.cos(L);b.x=P*V,b.y=-R*n+m,b.z=P*q,u.push(b.x,b.y,b.z),y.set(V,_,q).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-R),A.push(p++)}x.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){const R=x[A][S],P=x[A+1][S],D=x[A+1][S+1],z=x[A][S+1];(e>0||A!==0)&&(h.push(R,P,z),w+=3),(t>0||A!==r-1)&&(h.push(P,D,z),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){const b=p,w=new ae,_=new I;let S=0;const A=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const P=p;for(let D=0;D<=s;D++){const L=D/s*l+a,V=Math.cos(L),q=Math.sin(L);_.x=A*q,_.y=m*R,_.z=A*V,u.push(_.x,_.y,_.z),f.push(0,R,0),w.x=V*.5+.5,w.y=q*.5*R+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){const z=b+D,L=P+D;y===!0?h.push(L,L+1,z):h.push(L+1,L,z),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zf extends _n{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new zf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kf extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new I,y=new I,b=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],b),l(M,y,b,v)}function l(v,M,y,b){const w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const A=v.clone().lerp(y,S/w),R=M.clone().lerp(y,S/w),P=w-S;for(let D=0;D<=P;D++)D===0&&S===w?_[S][D]=A:_[S][D]=A.clone().lerp(R,D/P)}for(let S=0;S<w;S++)for(let A=0;A<2*(w-S)-1;A++){const R=Math.floor(A/2);A%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function c(v){const M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const v=new I;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],y=o[v+2],b=o[v+4],w=Math.max(M,y,b),_=Math.min(M,y,b);w>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){const v=new I,M=new I,y=new I,b=new I,w=new ae,_=new ae,S=new ae;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),w.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),b.copy(v).add(M).add(y).divideScalar(3);const P=m(b);x(w,R+0,v,P),x(_,R+2,M,P),x(S,R+4,y,P)}}function x(v,M,y,b){b<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kf(e.vertices,e.indices,e.radius,e.detail)}}class ns{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new Be;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bf extends ns{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class y_ extends Bf{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Cp=new I,Pp=new I,vh=new Hf,yh=new Hf,_h=new Hf;class __ extends ns{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pp.subVectors(s[0],s[1]).add(s[0]),c=Pp);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cp),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),vh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vh.calc(l),yh.calc(l),_h.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Lp(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function M_(i,e){const t=1-i;return t*t*e}function S_(i,e){return 2*(1-i)*i*e}function b_(i,e){return i*i*e}function Qo(i,e,t,n){return M_(i,e)+S_(i,t)+b_(i,n)}function w_(i,e){const t=1-i;return t*t*t*e}function T_(i,e){const t=1-i;return 3*t*t*i*e}function E_(i,e){return 3*(1-i)*i*i*e}function A_(i,e){return i*i*i*e}function ea(i,e,t,n,s){return w_(i,e)+T_(i,t)+E_(i,n)+A_(i,s)}class bg extends ns{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class R_ extends ns{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y),ea(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wg extends ns{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C_ extends ns{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tg extends ns{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P_ extends ns{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y),Qo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends ns{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lp(a,l.x,c.x,h.x,u.x),Lp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ae().fromArray(s))}return this}}var Ip=Object.freeze({__proto__:null,ArcCurve:y_,CatmullRomCurve3:__,CubicBezierCurve:bg,CubicBezierCurve3:R_,EllipseCurve:Bf,LineCurve:wg,LineCurve3:C_,QuadraticBezierCurve:Tg,QuadraticBezierCurve3:P_,SplineCurve:Eg});class L_ extends ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ip[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ip[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Np extends L_{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wg(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Tg(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new bg(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Eg(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Bf(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $r extends Np{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Np().fromJSON(s))}return this}}function I_(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ag(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=F_(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xa(r,o,t,a,l,c,0),o}function Ag(i,e,t,n,s){let r;if(s===Y_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Dp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Dp(o/n|0,i[o],i[o+1],r);return r&&io(r,r.next)&&(ya(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(io(t,t.next)||Xt(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&G_(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?D_(i,n,s,r):N_(i)){e.push(l.i,i.i,c.i),ya(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=U_(yr(i),e),xa(i,e,t,n,s,r,2)):o===2&&O_(i,e,t,n,s,r):xa(yr(i),e,t,n,s,r,1);break}}}function N_(i){const e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ho(s,a,r,l,o,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D_(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Ou(d,p,e,t,n),v=Ou(x,m,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Ho(a,h,l,u,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Ho(a,h,l,u,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function U_(i,e){let t=i;do{const n=t.prev,s=t.next.next;!io(n,s)&&Cg(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),ya(t),ya(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function O_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X_(o,a)){let l=Pg(o,a);o=yr(o,o.next),l=yr(l,l.next),xa(o,e,t,n,s,r,0),xa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F_(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ag(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(W_(c))}s.sort(z_);for(let r=0;r<s.length;r++)t=k_(s[r],t);return t}function z_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function k_(i,e){const t=B_(i,e);if(!t)return e;const n=Pg(t,i);return yr(n,n.next),yr(t,t.next)}function B_(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(io(i,t))return t;do{if(io(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&H_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function H_(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function G_(i,e,t,n){let s=i;do s.z===0&&(s.z=Ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V_(s)}function V_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function W_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ho(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rg(i,e,t,n,s,r,o,a)}function X_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!q_(i,e)&&(va(i,e)&&va(e,i)&&$_(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||io(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function io(i,e){return i.x===e.x&&i.y===e.y}function Cg(i,e,t,n){const s=ml(Xt(i,e,t)),r=ml(Xt(i,e,n)),o=ml(Xt(t,n,i)),a=ml(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&pl(i,t,e)||r===0&&pl(i,n,e)||o===0&&pl(t,i,n)||a===0&&pl(t,e,n))}function pl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ml(i){return i>0?1:i<0?-1:0}function q_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function $_(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pg(i,e){const t=Fu(i.i,i.x,i.y),n=Fu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dp(i,e,t,n){const s=Fu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class K_{static triangulate(e,t,n=2){return I_(e,t,n)}}class ta{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ta.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Up(e),Op(n,e);let o=e.length;t.forEach(Up);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Op(n,t[l]);const a=K_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Up(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Op(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Gf extends kf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gf(e.radius,e.detail)}}class Vt extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let M=0;M<c;M++){const y=M*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;d.push(M,y,w),d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class so extends Rt{constructor(e=new $r([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;ta.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];ta.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=ta.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],M=v[0]+u,y=v[1]+u,b=v[2]+u;n.push(M,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return J_(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new so(n,e.curveSegments)}}function J_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ti extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],M=g/n,y=o+M*a,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b);let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const A=S/t,R=s+A*r;u.x=-w*Math.cos(R),u.y=b,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const M=h[g][v+1],y=h[g][v],b=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ro(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Fp(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fp(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){const e={};for(let t=0;t<i.length;t++){const n=ro(i[t]);for(const s in n)e[s]=n[s]}return e}function Fp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z_(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lg(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Xs={clone:ro,merge:Un};var j_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j_,this.fragmentShader=Q_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class eM extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qs extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pi extends Qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tM extends mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class hi extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=_f,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nM extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iM extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sM(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zp(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function rM(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class mo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class oM extends mo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$d,endingEnd:$d}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yd:r=e,a=2*t-n;break;case Kd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yd:o=e,l=2*n-t;break;case Kd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[c+b]+M*o[l+b]+y*o[u+b];return r}}class aM extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class lM extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class cM extends mo{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const x=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],M=u[g+1],y=e*f+p*2,b=h[y],w=h[y+1],_=uM(n,t,v,b,s);r[p]=Ig(_,x,M,w,m)}return r}}function Ig(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hM(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function uM(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=Ig(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const l=hM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Li{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new cM(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break;case qd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return $c;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(Bp(this.settings.inTangents,e),Bp(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ey(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$c,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function kp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=fa;class go extends Li{constructor(e,t,n){super(e,t,n)}}go.prototype.ValueTypeName="bool";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=ua;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;class Ng extends Li{constructor(e,t,n,s){super(e,t,n,s)}}Ng.prototype.ValueTypeName="color";class _a extends Li{constructor(e,t,n,s){super(e,t,n,s)}}_a.prototype.ValueTypeName="number";class fM extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Ma extends Li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fM(this.times,this.values,this.getValueSize(),e)}}Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends Li{constructor(e,t,n){super(e,t,n)}}xo.prototype.ValueTypeName="string";xo.prototype.ValueBufferType=Array;xo.prototype.DefaultInterpolation=ua;xo.prototype.InterpolantFactoryMethodLinear=void 0;xo.prototype.InterpolantFactoryMethodSmooth=void 0;class jl extends Li{constructor(e,t,n,s){super(e,t,n,s)}}jl.prototype.ValueTypeName="vector";class dM{constructor(e="",t=-1,n=[],s=my){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(mM(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Li.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=sM(l);l=zp(l,1,h),c=zp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _a(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function pM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _a;case"vector":case"vector2":case"vector3":case"vector4":return jl;case"color":return Ng;case"quaternion":return Ma;case"bool":case"boolean":return go;case"string":return xo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function mM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=pM(i.type);if(i.times===void 0){const n=[],s=[];rM(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Go(i.settings)&&(t.settings={inTangents:Hs(i.settings.inTangents,Float32Array),outTangents:Hs(i.settings.outTangents,Float32Array)}),t}const vs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hp(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class gM{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xM=new gM;class vo{constructor(e){this.manager=e!==void 0?e:xM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}vo.DEFAULT_MATERIAL_NAME="__DEFAULT";const hs={};class vM extends Error{constructor(e,t){super(e),this.response=t}}class Dg extends vo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=vs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=hs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let x=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,_=h.length;w<_;w++){const S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new vM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{vs.add(`file:${e}`,c);const h=hs[e];delete hs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=hs[e];if(h===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Or=new WeakMap;class yM extends vo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Or.get(o);u===void 0&&(u=[],Or.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=ma("img");function l(){h(),t&&t(this);const u=Or.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),vs.remove(`image:${e}`);const f=Or.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class _M extends vo{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,o=new yM(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Tc extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class MM extends Tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Mh=new Be,Gp=new I,Vp=new I;class Vf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gp),Vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gl=new I,xl=new pi,Ni=new I;class Ug extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,xl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gl,xl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Us=new I,Wp=new ae,Xp=new ae;class Fn extends Ug{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Wp,Xp),t.subVectors(Xp,Wp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class SM extends Vf{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=no*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class bM extends Tc{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new SM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class wM extends Vf{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}}class TM extends Tc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ec extends Ug{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class EM extends Vf{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dl extends Tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new EM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class na{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Sh=new WeakMap;class AM extends vo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Sh.has(o)===!0?(s&&s(Sh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Sh.set(l,c),vs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fr=-90,zr=1;class zu extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Fr,zr,e,t);s.layers=this.layers,this.add(s);const r=new Fn(Fr,zr,e,t);r.layers=this.layers,this.add(r);const o=new Fn(Fr,zr,e,t);o.layers=this.layers,this.add(o);const a=new Fn(Fr,zr,e,t);a.layers=this.layers,this.add(a);const l=new Fn(Fr,zr,e,t);l.layers=this.layers,this.add(l);const c=new Fn(Fr,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class RM extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Wf="\\[\\]\\.:\\/",CM=new RegExp("["+Wf+"]","g"),Xf="[^"+Wf+"]",PM="[^"+Wf.replace("\\.","")+"]",LM=/((?:WC+[\/:])*)/.source.replace("WC",Xf),IM=/(WCOD+)?/.source.replace("WCOD",PM),NM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),DM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),UM=new RegExp("^"+LM+IM+NM+DM+"$"),OM=["material","materials","bones","map"];class FM{constructor(e,t,n){const s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(CM,"")}static parseTrackName(e){const t=UM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);OM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=FM;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function qp(i,e,t,n){const s=zM(n);switch(t){case ng:return i*e;case Tf:return i*e/s.components*s.byteLength;case Ef:return i*e/s.components*s.byteLength;case xr:return i*e*2/s.components*s.byteLength;case Af:return i*e*2/s.components*s.byteLength;case ig:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case Rf:return i*e*4/s.components*s.byteLength;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:case au:return Math.max(i,16)*Math.max(e,8)/4;case su:case ou:return Math.max(i,8)*Math.max(e,8)/2;case lu:case cu:case uu:case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hu:case Wl:case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ru:case Cu:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case Nu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zM(i){switch(i){case Kn:case j0:return{byteLength:1,components:1};case ha:case Q0:case Mn:return{byteLength:2,components:1};case bf:case wf:return{byteLength:2,components:4};case ji:case Sf:case ui:return{byteLength:4,components:1};case eg:case tg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yf}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yf);function Og(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kM(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var BM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HM=`#ifdef USE_ALPHAHASH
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
#endif`,GM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qM=`#ifdef USE_AOMAP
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
#endif`,$M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YM=`#ifdef USE_BATCHING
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
#endif`,KM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QM=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c1=`#define PI 3.141592653589793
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
} // validated`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L1=`#ifdef USE_ENVMAP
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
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
#endif`,F1=`uniform sampler2D dfgLUT;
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
}`,z1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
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
#endif`,eS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tS=`#ifdef USE_MORPHTARGETS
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
#endif`,nS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lS=`#ifdef USE_NORMALMAP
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
#endif`,cS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_S=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wS=`float getShadowMask() {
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
}`,TS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ES=`#ifdef USE_SKINNING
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
#endif`,AS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RS=`#ifdef USE_SKINNING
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
#endif`,CS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NS=`#ifdef USE_TRANSMISSION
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
#endif`,DS=`#ifdef USE_TRANSMISSION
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
#endif`,US=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BS=`uniform sampler2D t2D;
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
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GS=`uniform float backgroundBlurriness;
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`#include <common>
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
}`,qS=`#if DEPTH_PACKING == 3200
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
}`,$S=`#define DISTANCE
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
}`,YS=`#define DISTANCE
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZS=`uniform float scale;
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
}`,jS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define MATCAP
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
}`,sb=`#define MATCAP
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
}`,rb=`#define NORMAL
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
}`,ob=`#define NORMAL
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
}`,ab=`#define PHONG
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
}`,lb=`#define PHONG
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
}`,cb=`#define STANDARD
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
}`,hb=`#define STANDARD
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
}`,ub=`#define TOON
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
}`,fb=`#define TOON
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
}`,db=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,xb=`uniform float rotation;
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
}`,vb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:BM,alphahash_pars_fragment:HM,alphamap_fragment:GM,alphamap_pars_fragment:VM,alphatest_fragment:WM,alphatest_pars_fragment:XM,aomap_fragment:qM,aomap_pars_fragment:$M,batching_pars_vertex:YM,batching_vertex:KM,begin_vertex:JM,beginnormal_vertex:ZM,bsdfs:jM,iridescence_fragment:QM,bumpmap_pars_fragment:e1,clipping_planes_fragment:t1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:s1,color_fragment:r1,color_pars_fragment:o1,color_pars_vertex:a1,color_vertex:l1,common:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:f1,emissivemap_fragment:d1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:x1,envmap_common_pars_fragment:v1,envmap_pars_fragment:y1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:L1,envmap_vertex:M1,fog_vertex:S1,fog_pars_vertex:b1,fog_fragment:w1,fog_pars_fragment:T1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:A1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:P1,lights_toon_fragment:I1,lights_toon_pars_fragment:N1,lights_phong_fragment:D1,lights_phong_pars_fragment:U1,lights_physical_fragment:O1,lights_physical_pars_fragment:F1,lights_fragment_begin:z1,lights_fragment_maps:k1,lights_fragment_end:B1,lightprobes_pars_fragment:H1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:V1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:$1,map_particle_fragment:Y1,map_particle_pars_fragment:K1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:j1,morphcolor_vertex:Q1,morphnormal_vertex:eS,morphtarget_pars_vertex:tS,morphtarget_vertex:nS,normal_fragment_begin:iS,normal_fragment_maps:sS,normal_pars_fragment:rS,normal_pars_vertex:oS,normal_vertex:aS,normalmap_pars_fragment:lS,clearcoat_normal_fragment_begin:cS,clearcoat_normal_fragment_maps:hS,clearcoat_pars_fragment:uS,iridescence_pars_fragment:fS,opaque_fragment:dS,packing:pS,premultiplied_alpha_fragment:mS,project_vertex:gS,dithering_fragment:xS,dithering_pars_fragment:vS,roughnessmap_fragment:yS,roughnessmap_pars_fragment:_S,shadowmap_pars_fragment:MS,shadowmap_pars_vertex:SS,shadowmap_vertex:bS,shadowmask_pars_fragment:wS,skinbase_vertex:TS,skinning_pars_vertex:ES,skinning_vertex:AS,skinnormal_vertex:RS,specularmap_fragment:CS,specularmap_pars_fragment:PS,tonemapping_fragment:LS,tonemapping_pars_fragment:IS,transmission_fragment:NS,transmission_pars_fragment:DS,uv_pars_fragment:US,uv_pars_vertex:OS,uv_vertex:FS,worldpos_vertex:zS,background_vert:kS,background_frag:BS,backgroundCube_vert:HS,backgroundCube_frag:GS,cube_vert:VS,cube_frag:WS,depth_vert:XS,depth_frag:qS,distance_vert:$S,distance_frag:YS,equirect_vert:KS,equirect_frag:JS,linedashed_vert:ZS,linedashed_frag:jS,meshbasic_vert:QS,meshbasic_frag:eb,meshlambert_vert:tb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:rb,meshnormal_frag:ob,meshphong_vert:ab,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:hb,meshtoon_vert:ub,meshtoon_frag:fb,points_vert:db,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:xb,sprite_frag:vb},ve={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Un([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Un([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Un([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Un([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Un([ve.lights,ve.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const vl={r:0,b:0,g:0},yb=new Be,Fg=new Xe;Fg.set(-1,0,0,0,1,0,0,0,1);function _b(i,e,t,n,s,r){const o=new Me(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1;const y=d(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Te(new dt(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ro(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fg),c.material.toneMapped=it.getTransfer(y.colorSpace)!==vt,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Te(new Vt(2,2),new mn({name:"BackgroundMaterial",uniforms:ro(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(vl,Lg(i)),t.buffers.color.setClear(vl.r,vl.g,vl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Mb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(P,D,z,L,V){let q=!1;const G=u(P,L,z,D);r!==G&&(r=G,c(r.object)),q=d(P,L,z,V),q&&p(P,L,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(P,D,z,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,D,z,L){const V=L.wireframe===!0;let q=n[D.id];q===void 0&&(q={},n[D.id]=q);const G=P.isInstancedMesh===!0?P.id:0;let ee=q[G];ee===void 0&&(ee={},q[G]=ee);let W=ee[z.id];W===void 0&&(W={},ee[z.id]=W);let Q=W[V];return Q===void 0&&(Q=f(l()),W[V]=Q),Q}function f(P){const D=[],z=[],L=[];for(let V=0;V<t;V++)D[V]=0,z[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,D,z,L){const V=r.attributes,q=D.attributes;let G=0;const ee=z.getAttributes();for(const W in ee)if(ee[W].location>=0){const te=V[W];let be=q[W];if(be===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(P,D,z,L){const V={},q=D.attributes;let G=0;const ee=z.getAttributes();for(const W in ee)if(ee[W].location>=0){let te=q[W];te===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));const be={};be.attribute=te,te&&te.data&&(be.data=te.data),V[W]=be,G++}r.attributes=V,r.attributesNum=G,r.index=L}function x(){const P=r.newAttributes;for(let D=0,z=P.length;D<z;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){const z=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;z[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),V[P]!==D&&(i.vertexAttribDivisor(P,D),V[P]=D)}function v(){const P=r.newAttributes,D=r.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==P[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function M(P,D,z,L,V,q,G){G===!0?i.vertexAttribIPointer(P,D,z,V,q):i.vertexAttribPointer(P,D,z,L,V,q)}function y(P,D,z,L){x();const V=L.attributes,q=z.getAttributes(),G=D.defaultAttributeValues;for(const ee in q){const W=q[ee];if(W.location>=0){let Q=V[ee];if(Q===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){const te=Q.normalized,be=Q.itemSize,He=e.get(Q);if(He===void 0)continue;const J=He.buffer,ge=He.type,we=He.bytesPerElement,Ce=ge===i.INT||ge===i.UNSIGNED_INT||Q.gpuType===Sf;if(Q.isInterleavedBufferAttribute){const fe=Q.data,Fe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,gt=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ze=0;ze<W.locationSize;ze++)g(W.location+ze,fe.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ze=0;ze<W.locationSize;ze++)m(W.location+ze);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ze=0;ze<W.locationSize;ze++)M(W.location+ze,be/W.locationSize,ge,te,Fe*we,(gt+be/W.locationSize*ze)*we,Ce)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)g(W.location+fe,Q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let fe=0;fe<W.locationSize;fe++)M(W.location+fe,be/W.locationSize,ge,te,be*we,be/W.locationSize*fe*we,Ce)}}else if(G!==void 0){const te=G[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}v()}function b(){A();for(const P in n){const D=n[P];for(const z in D){const L=D[z];for(const V in L){const q=L[V];for(const G in q)h(q[G].object),delete q[G];delete L[V]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const z in D){const L=D[z];for(const V in L){const q=L[V];for(const G in q)h(q[G].object),delete q[G];delete L[V]}}delete n[P.id]}function _(P){for(const D in n){const z=n[D];for(const L in z){const V=z[L];if(V[P.id]===void 0)continue;const q=V[P.id];for(const G in q)h(q[G].object),delete q[G];delete V[P.id]}}}function S(P){for(const D in n){const z=n[D],L=P.isInstancedMesh===!0?P.id:0,V=z[L];if(V!==void 0){for(const q in V){const G=V[q];for(const ee in G)h(G[ee].object),delete G[ee];delete V[q]}delete z[L],Object.keys(z).length===0&&delete n[D]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Sb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==ui&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function wb(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Bs,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,M=v*4;let y=g.clippingState||null;l.value=y,y=h(p,f,M,d);for(let b=0;b!==M;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class qf extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _g(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:$n});r.uniforms.tEquirect.value=t;const o=new Te(s,r),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=vn),new zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const $p=256,Tb=3,Eb=20,zg=256,kg=16,Ab=3,Rb=new I,Cb=new Me;class Sa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zu(1,10,null),this._boxMesh=new Te(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Rb}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cb));const m=new zu(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($p,hg(e))}_fromTexture(e,t){e.mapping===to||e.mapping===ca?this._setSize(e.image.length===0?$p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Yp(e,!1,!1),n=Math.log2(e)-Tb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===to||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pb(),this._integrationMaterial=Lb());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kg);for(let o=0;o<=n;o++){const a=Sa.lodToRoughness(o,n);if(o>n-Ab)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(zg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ib());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Yp(i,e,t){return new qf(i,{minFilter:$i,generateMipmaps:e,type:Mn,colorSpace:ti,depthBuffer:t})}function Fa(i,e,t){return new mn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Ln,blending:$n,depthTest:!1,depthWrite:!1})}function Pb(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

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
	`)}function Lb(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function Ib(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eb}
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
	`)}function Kp(){return Fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(){return Fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Xc||d===qc)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new qf(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Xc||d===qc,x=d===to||d===ca;if(p||x){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sa(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Sa(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Xc?f.mapping=to:d===qc&&(f.mapping=ca),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Db(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Xr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ub(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?mg:pg,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){const _=x.array;g=x.version;for(let S=0,A=0;S<v;S+=3){const R=_[S+0],P=_[S+1],D=_[S+2];b[A++]=R,b[A++]=P,b[A++]=P,b[A++]=D,b[A++]=D,b[A++]=R}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){const A=_+0,R=_+1,P=_+2;b[S++]=A,b[S++]=R,b[S++]=R,b[S++]=P,b[S++]=P,b[S++]=A}}y.version=g;const w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ob(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zb(i,e,t){const n=new WeakMap,s=new bt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*b*4*u),_=new ug(w,y,b,u);_.type=ui,_.needsUpdate=!0;const S=M*4;for(let R=0;R<u;R++){const P=m[R],D=g[R],z=v[R],L=y*b*4*R;for(let V=0;V<P.count;V++){const q=V*S;d===!0&&(s.fromBufferAttribute(P,V),w[L+q+0]=s.x,w[L+q+1]=s.y,w[L+q+2]=s.z,w[L+q+3]=0),p===!0&&(s.fromBufferAttribute(D,V),w[L+q+4]=s.x,w[L+q+5]=s.y,w[L+q+6]=s.z,w[L+q+7]=0),x===!0&&(s.fromBufferAttribute(z,V),w[L+q+8]=s.x,w[L+q+9]=s.y,w[L+q+10]=s.z,w[L+q+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ae(y,b)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kb(i,e,t,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const Bb={[W0]:"LINEAR_TONE_MAPPING",[X0]:"REINHARD_TONE_MAPPING",[q0]:"CINEON_TONE_MAPPING",[$0]:"ACES_FILMIC_TONE_MAPPING",[K0]:"AGX_TONE_MAPPING",[Mf]:"NEUTRAL_TONE_MAPPING",[Y0]:"CUSTOM_TONE_MAPPING"};function Hb(i,e,t,n,s,r){const o=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Rt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));const u=new eM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new Ec(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;const w=o.width,_=o.height;M.length>0&&a===null&&(a=new Sn(w,_,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(w,_,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new vr(w,_),r===!0&&(c.format=xs,c.type=gr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){const R=M[A];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===_s&&M.length===0)return!1;if(v=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=_s,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=g,m=!0;let _=o,S=a;for(let A=0;A<M.length;A++){const R=M[A];R.enabled!==!1&&(R.render(b,S,_,w),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},it.getTransfer(p)===vt&&(u.defines.SRGB_TRANSFER="");const A=Bb[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Bg=new Qt,Hg=new vr(1,1),Gg=new Mg(1),Vg=new ug,Wg=new Jy,Xg=new _g,Zp=[],jp=[],Qp=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);function yo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Xb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function qb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;tm.set(n),i.uniformMatrix2fv(this.addr,!1,tm),cn(t,n)}}function $b(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),cn(t,n)}}function Yb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),cn(t,n)}}function Kb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Zb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Qb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ew(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function nw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Rc(i){return i.version===0&&(i.compareFunction=ag,i.needsUpdate=!0),i}function iw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Hg):r=Bg,t.setTexture2D(e||r,s)}function sw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wg,s)}function rw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Gg):r=Xg,t.setTextureCube(e||r,s)}function ow(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vg,s)}function aw(i){switch(i){case 5126:return Gb;case 35664:return Vb;case 35665:return Wb;case 35666:return Xb;case 35674:return qb;case 35675:return $b;case 35676:return Yb;case 5124:case 35670:return Kb;case 35667:case 35671:return Jb;case 35668:case 35672:return Zb;case 35669:case 35673:return jb;case 5125:return Qb;case 36294:return ew;case 36295:return tw;case 36296:return nw;case 35678:case 36198:case 36298:case 36306:case 35682:return iw;case 35679:case 36299:case 36307:return sw;case 35680:case 36300:case 36308:case 36293:return rw;case 36289:case 36303:case 36311:case 36292:return ow}}function lw(i,e){i.uniform1fv(this.addr,e)}function cw(i,e){const t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function hw(i,e){const t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function uw(i,e){const t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function fw(i,e){const t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dw(i,e){const t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pw(i,e){const t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mw(i,e){i.uniform1iv(this.addr,e)}function gw(i,e){i.uniform2iv(this.addr,e)}function xw(i,e){i.uniform3iv(this.addr,e)}function vw(i,e){i.uniform4iv(this.addr,e)}function yw(i,e){i.uniform1uiv(this.addr,e)}function _w(i,e){i.uniform2uiv(this.addr,e)}function Mw(i,e){i.uniform3uiv(this.addr,e)}function Sw(i,e){i.uniform4uiv(this.addr,e)}function bw(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Hg):o=Bg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ww(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wg,r[o])}function Tw(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Gg):o=Xg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ew(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vg,r[o])}function Aw(i){switch(i){case 5126:return lw;case 35664:return cw;case 35665:return hw;case 35666:return uw;case 35674:return fw;case 35675:return dw;case 35676:return pw;case 5124:case 35670:return mw;case 35667:case 35671:return gw;case 35668:case 35672:return xw;case 35669:case 35673:return vw;case 5125:return yw;case 36294:return _w;case 36295:return Mw;case 36296:return Sw;case 35678:case 36198:case 36298:case 36306:case 35682:return bw;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return Ew}}class Rw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=aw(t.type)}}class Cw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Aw(t.type)}}class Pw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const bh=/(\w+)(\])?(\[|\.)?/g;function nm(i,e){i.seq.push(e),i.map[e.id]=e}function Lw(i,e,t){const n=i.name,s=n.length;for(bh.lastIndex=0;;){const r=bh.exec(n),o=bh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nm(t,c===void 0?new Rw(a,i,e):new Cw(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Pw(a),nm(t,u)),t=u}}}class Ul{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Lw(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function im(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Iw=37297;let Nw=0;function Dw(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const sm=new Xe;function Uw(i){it._getMatrix(sm,it.workingColorSpace,i);const e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ql:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rm(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dw(i.getShaderSource(e),a)}else return r}function Ow(i,e){const t=Uw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fw={[W0]:"Linear",[X0]:"Reinhard",[q0]:"Cineon",[$0]:"ACESFilmic",[K0]:"AgX",[Mf]:"Neutral",[Y0]:"Custom"};function zw(i,e){const t=Fw[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yl=new I;function kw(){it.getLuminanceCoefficients(yl);const i=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Hw(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gw(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function om(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(Vw,Ww)}function Ww(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ku(t)}const Xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(i){return i.replace(Xw,qw)}function qw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const $w={[Yo]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function Yw(i){return $w[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kw={[ca]:"ENVMAP_MODE_REFRACTION"};function Jw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zw={[_f]:"ENVMAP_BLENDING_MULTIPLY",[fy]:"ENVMAP_BLENDING_MIX",[dy]:"ENVMAP_BLENDING_ADD"};function jw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zw[i.combine]||"ENVMAP_BLENDING_NONE"}function Qw(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Yw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jw(t),u=jw(t),f=Bw(t),d=Hw(r),p=s.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(x=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?je.tonemapping_pars_fragment:"",t.toneMapping!==_s?zw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ow("linearToOutputTexel",t.outputColorSpace),kw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=ku(o),o=om(o,t),o=am(o,t),a=ku(a),a=om(a,t),a=am(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+o,M=g+m+a,y=im(s,s.VERTEX_SHADER,v),b=im(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",z=s.getShaderInfoLog(b)||"",L=P.trim(),V=D.trim(),q=z.trim();let G=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{const W=rm(s,y,"vertex"),Q=rm(s,b,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(V===""||q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new Ul(s,p),S=Gw(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Iw)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}let eT=0;class tT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new nT(e),t.set(e,n)),n}}class nT{constructor(e){this.id=eT++,this.code=e,this.usedTimes=0}}function iT(i){return i===xr||i===Wl||i===Xl}function sT(i,e,t,n,s,r){const o=new fg,a=new tT,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,A,R,P,D){const z=R.fog,L=P.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||V,q),ee=f[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Le("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0;let be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let He,J,ge,we;if(ee){const xe=Hi[ee];He=xe.vertexShader,J=xe.fragmentShader}else{He=_.vertexShader,J=_.fragmentShader;const xe=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,xe,xt),ge=xe.id,we=xt.id}const Ce=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,ze=!!_.map,ct=!!_.matcap,ut=!!G,Je=ut&&G.isPMREMTexture===!0,Jt=!!_.aoMap,Ht=!!_.lightMap,hn=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,Xn=!!_.displacementMap,$t=!!_.emissiveMap,bn=!!_.metalnessMap,wn=!!_.roughnessMap,Tn=_.anisotropy>0,F=_.clearcoat>0,En=_.diffuseRoughness>0,Mt=_.dispersion>0,St=_.retroreflectivity>0,ce=_.iridescence>0,Ut=_.sheen>0,Ie=_.transmission>0,ke=Tn&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,T=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,ne=En&&!!_.diffuseRoughnessMap,j=ce&&!!_.iridescenceMap,se=ce&&!!_.iridescenceThicknessMap,le=Ut&&!!_.sheenColorMap,$=Ut&&!!_.sheenRoughnessMap,K=!!_.specularMap,re=!!_.specularColorMap,N=!!_.specularIntensityMap,Z=Ie&&!!_.transmissionMap,Y=Ie&&!!_.thicknessMap,ue=!!_.gradientMap,oe=!!_.alphaMap,he=_.alphaTest>0,Ne=!!_.alphaHash,Ze=!!_.extensions;let ie=_s;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Ue=Je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:J,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ze,matcap:ct,envMap:ut,envMapMode:ut&&G.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ue.length-1:null,envMapSize:Je?Ue[0].width:null,aoMap:Jt,lightMap:Ht,bumpMap:hn,normalMap:Tt,displacementMap:Xn,emissiveMap:$t,normalMapObjectSpace:Tt&&_.normalMapType===vy,normalMapTangentSpace:Tt&&_.normalMapType===da,packedNormalMap:Tt&&_.normalMapType===da&&iT(_.normalMap.format),metalnessMap:bn,roughnessMap:wn,anisotropy:Tn,anisotropyMap:ke,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:En,diffuseRoughnessMap:ne,dispersion:Mt,retroreflection:St,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:se,sheen:Ut,sheenColorMap:le,sheenRoughnessMap:$,specularMap:K,specularColorMap:re,specularIntensityMap:N,transmission:Ie,transmissionMap:Z,thicknessMap:Y,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Ko&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Ne,combine:_.combine,mapUv:ze&&d(_.map.channel),aoMapUv:Jt&&d(_.aoMap.channel),lightMapUv:Ht&&d(_.lightMap.channel),bumpMapUv:hn&&d(_.bumpMap.channel),normalMapUv:Tt&&d(_.normalMap.channel),displacementMapUv:Xn&&d(_.displacementMap.channel),emissiveMapUv:$t&&d(_.emissiveMap.channel),metalnessMapUv:bn&&d(_.metalnessMap.channel),roughnessMapUv:wn&&d(_.roughnessMap.channel),anisotropyMapUv:ke&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:re&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:oe&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Tt||Tn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ze||oe),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ze&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)S.push(A),S.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const S=f[_.type];let A;if(S){const R=Hi[S];A=Xs.clone(R.uniforms)}else A=_.uniforms;return A}function M(_,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new Qw(i,S,_,s),c.push(A),h.set(S,A)),A}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function rT(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function oT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function um(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,m,g){const v=a(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||oT),n.length>1&&n.sort(d||hm),s.length>1&&s.sort(d||hm)}function u(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function aT(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new um,i.set(n,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Me};break;case"SpotLight":t={position:new I,direction:new I,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function cT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let hT=0;function uT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fT(i){const e=new lT,t=cT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Be,o=new Be;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,b=0,w=0,_=0,S=0,A=0,R=0;c.sort(uT);for(let D=0,z=c.length;D<z;D++){const L=c[D],V=L.color,q=L.intensity,G=L.distance;let ee=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xr?ee=L.shadow.map.texture:ee=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*q,u+=V.g*q,f+=V.b*q;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],q);R++}else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ee;const be=Q.getViewportCount();for(let He=0;He<be;He++)n.sunShadowMatrix[x+He]=Q.getMatrix(He),n.sunShadowCascade[x+He]=Q._cascadeData[He];x+=be,p++}n.sun[d]=W,d++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=W,m++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(V).multiplyScalar(q),W.distance=G,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const Q=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Q.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=Q.matrix,L.castShadow){const te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ee,_++}v++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(V).multiplyScalar(q),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=W,M++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(q),W.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=R,n.version=hT++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function fm(i){const e=new fT(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dT(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new fm(i),e.set(s,[a])):r>=o.length?(a=new fm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const pT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mT=`uniform sampler2D shadow_pass;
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
}`,gT=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],xT=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],dm=new Be,Lo=new I,wh=new I;function vT(i,e,t){let n=new ga;const s=new ae,r=new ae,o=new bt,a=new nM,l=new iM,c={},h=t.maxTextureSize,u={[bs]:Ln,[Ln]:bs,[an]:an},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:pT,fragmentShader:mT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Rt;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let g=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Zv&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);const A=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending($n),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=g!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=w.length;L<V;L++){const q=w[L],G=q.shadow;if(G===void 0){Le("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===zo){if(q.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Sn(s.x,s.y,{format:xr,type:Mn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new vr(s.x,s.y,ui),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Js,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt}else q.isPointLight?(G.map=new qf(s.x),G.map.depthTexture=new Mg(s.x,ji)):(G.map=new Sn(s.x,s.y),G.map.depthTexture=new vr(s.x,s.y,ji)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Js,this.type===Yo?(G.map.depthTexture.compareFunction=W?og:rg,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);const te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let be=0;be<Q;be++){const He=G.getCamera(be);if(q.isPointLight){const J=G.camera,ge=G.matrix,we=q.distance||J.far;we!==J.far&&(J.far=we,J.updateProjectionMatrix()),Lo.setFromMatrixPosition(q.matrixWorld),J.position.copy(Lo),wh.copy(J.position),wh.add(gT[be]),J.up.copy(xT[be]),J.lookAt(wh),J.updateMatrixWorld(),ge.makeTranslation(-Lo.x,-Lo.y,-Lo.z),dm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(dm,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,be),i.clear();else{be===0&&(i.setRenderTarget(G.map),i.clear());const J=G.getViewport(be);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=G.getFrustum(be),y(_,S,He,q,te,this.type)}G.isPointLightShadow!==!0&&this.type===zo&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,P)};function v(w,_){const S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Sn(s.x,s.y,{format:xr,type:Mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function M(w,_,S,A){let R=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=R.uuid,z=_.uuid;let L=c[D];L===void 0&&(L={},c[D]=L);let V=L[z];V===void 0&&(V=R.clone(),L[z]=V,_.addEventListener("dispose",b)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,A===zo?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=i.properties.get(R);D.light=S}return R}function y(w,_,S,A,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===zo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),V=w.material;if(Array.isArray(V)){const q=L.groups;for(let G=0,ee=q.length;G<ee;G++){const W=q[G],Q=V[W.materialIndex];if(Q&&Q.visible){const te=M(w,Q,A,P);w.onBeforeShadow(i,w,_,S,L,te,W),i.renderBufferDirect(S,null,L,te,w,W),w.onAfterShadow(i,w,_,S,L,te,W)}}}else if(V.visible){const q=M(w,V,A,P);w.onBeforeShadow(i,w,_,S,L,q,null),i.renderBufferDirect(S,null,L,q,w,null),w.onAfterShadow(i,w,_,S,L,q,null)}}const z=w.children;for(let L=0,V=z.length;L<V;L++)y(z[L],_,S,A,R,P)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const A=c[S],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function yT(i,e){function t(){let N=!1;const Z=new bt;let Y=null;const ue=new bt(0,0,0,0);return{setMask:function(oe){Y!==oe&&!N&&(i.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){N=oe},setClear:function(oe,he,Ne,Ze,ie){ie===!0&&(oe*=Ze,he*=Ze,Ne*=Ze),Z.set(oe,he,Ne,Ze),ue.equals(Z)===!1&&(i.clearColor(oe,he,Ne,Ze),ue.copy(Z))},reset:function(){N=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,Y=null,ue=null,oe=null;return{setReversed:function(he){if(Z!==he){const Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Z=he;const Ze=oe;oe=null,this.setClear(Ze)}},getReversed:function(){return Z},setTest:function(he){he?fe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(he){Y!==he&&!N&&(i.depthMask(he),Y=he)},setFunc:function(he){if(Z&&(he=Cy[he]),ue!==he){switch(he){case Zh:i.depthFunc(i.NEVER);break;case jh:i.depthFunc(i.ALWAYS);break;case Qh:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case eu:i.depthFunc(i.EQUAL);break;case tu:i.depthFunc(i.GEQUAL);break;case nu:i.depthFunc(i.GREATER);break;case iu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=he}},setLocked:function(he){N=he},setClear:function(he){oe!==he&&(oe=he,Z&&(he=1-he),i.clearDepth(he))},reset:function(){N=!1,Y=null,ue=null,oe=null,Z=!1}}}function s(){let N=!1,Z=null,Y=null,ue=null,oe=null,he=null,Ne=null,Ze=null,ie=null;return{setTest:function(Ue){N||(Ue?fe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ue){Z!==Ue&&!N&&(i.stencilMask(Ue),Z=Ue)},setFunc:function(Ue,Ye,xe){(Y!==Ue||ue!==Ye||oe!==xe)&&(i.stencilFunc(Ue,Ye,xe),Y=Ue,ue=Ye,oe=xe)},setOp:function(Ue,Ye,xe){(he!==Ue||Ne!==Ye||Ze!==xe)&&(i.stencilOp(Ue,Ye,xe),he=Ue,Ne=Ye,Ze=xe)},setLocked:function(Ue){N=Ue},setClear:function(Ue){ie!==Ue&&(i.clearStencil(Ue),ie=Ue)},reset:function(){N=!1,Z=null,Y=null,ue=null,oe=null,he=null,Ne=null,Ze=null,ie=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,_=null,S=new Me(0,0,0),A=0,R=!1,P=null,D=null,z=null,L=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ee>=2);let Q=null,te={};const be=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),J=new bt().fromArray(be),ge=new bt().fromArray(He);function we(N,Z,Y,ue){const oe=new Uint8Array(4),he=i.createTexture();i.bindTexture(N,he),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Y;Ne++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(Z+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return he}const Ce={};Ce[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(la),hn(!1),Tt(Gd),fe(i.CULL_FACE),Jt($n);function fe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,Z){return f[N]!==Z?(i.bindFramebuffer(N,Z),f[N]=Z,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Z),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function ze(N,Z){let Y=p,ue=!1;if(N){Y=d.get(Z),Y===void 0&&(Y=[],d.set(Z,Y));const oe=N.textures;if(Y.length!==oe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ne=oe.length;he<Ne;he++)Y[he]=i.COLOR_ATTACHMENT0+he;Y.length=oe.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function ct(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const ut={[Vi]:i.FUNC_ADD,[jv]:i.FUNC_SUBTRACT,[Qv]:i.FUNC_REVERSE_SUBTRACT};ut[ey]=i.MIN,ut[ty]=i.MAX;const Je={[ko]:i.ZERO,[ny]:i.ONE,[iy]:i.SRC_COLOR,[G0]:i.SRC_ALPHA,[ay]:i.SRC_ALPHA_SATURATE,[Jh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[sy]:i.ONE_MINUS_SRC_COLOR,[V0]:i.ONE_MINUS_SRC_ALPHA,[oy]:i.ONE_MINUS_DST_COLOR,[ry]:i.ONE_MINUS_DST_ALPHA,[ly]:i.CONSTANT_COLOR,[cy]:i.ONE_MINUS_CONSTANT_COLOR,[hy]:i.CONSTANT_ALPHA,[uy]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(N,Z,Y,ue,oe,he,Ne,Ze,ie,Ue){if(N===$n){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),N!==H0){if(N!==g||Ue!==R){if((v!==Vi||b!==Vi)&&(i.blendEquation(i.FUNC_ADD),v=Vi,b=Vi),Ue)switch(N){case Ko:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yh:i.blendFunc(i.ONE,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vd:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}M=null,y=null,w=null,_=null,S.set(0,0,0),A=0,g=N,R=Ue}return}oe=oe||Z,he=he||Y,Ne=Ne||ue,(Z!==v||oe!==b)&&(i.blendEquationSeparate(ut[Z],ut[oe]),v=Z,b=oe),(Y!==M||ue!==y||he!==w||Ne!==_)&&(i.blendFuncSeparate(Je[Y],Je[ue],Je[he],Je[Ne]),M=Y,y=ue,w=he,_=Ne),(Ze.equals(S)===!1||ie!==A)&&(i.blendColor(Ze.r,Ze.g,Ze.b,ie),S.copy(Ze),A=ie),g=N,R=!1}function Ht(N,Z){N.side===an?Fe(i.CULL_FACE):fe(i.CULL_FACE);let Y=N.side===Ln;Z&&(Y=!Y),hn(Y),N.blending===Ko&&N.transparent===!1?Jt($n):Jt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const ue=N.stencilWrite;a.setTest(ue),ue&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function hn(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Tt(N){N!==Kv?(fe(i.CULL_FACE),N!==D&&(N===Gd?i.cullFace(i.BACK):N===Jv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),D=N}function Xn(N){N!==z&&(G&&i.lineWidth(N),z=N)}function $t(N,Z,Y){N?(fe(i.POLYGON_OFFSET_FILL),(L!==Z||V!==Y)&&(L=Z,V=Y,o.getReversed()&&(Z=-Z,Y=-Y),i.polygonOffset(Z,Y))):Fe(i.POLYGON_OFFSET_FILL)}function bn(N){N?fe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function wn(N){N===void 0&&(N=i.TEXTURE0+q-1),Q!==N&&(i.activeTexture(N),Q=N)}function Tn(N,Z,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+q-1:Y=Q);let ue=te[Y];ue===void 0&&(ue={type:void 0,texture:void 0},te[Y]=ue),(ue.type!==N||ue.texture!==Z)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(N,Z||Ce[N]),ue.type=N,ue.texture=Z)}function F(){const N=te[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function En(){try{i.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function St(){try{i.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function ce(){try{i.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ke(){try{i.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function T(){try{i.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function k(){try{i.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function j(N,Z){u[N]!==Z&&(i.pixelStorei(N,Z),u[N]=Z)}function se(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function le(N){ge.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function $(N,Z){let Y=c.get(Z);Y===void 0&&(Y=new WeakMap,c.set(Z,Y));let ue=Y.get(N);ue===void 0&&(ue=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,ue,ue),Y.set(N,ue))}function K(N,Z,Y){const oe=c.get(Z).get(N);l[oe]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Y),l[oe]=Y)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,_=null,S=new Me(0,0,0),A=0,R=!1,P=null,D=null,z=null,L=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Fe,bindFramebuffer:gt,drawBuffers:ze,useProgram:ct,setBlending:Jt,setMaterial:Ht,setFlipSided:hn,setCullFace:Tt,setLineWidth:Xn,setPolygonOffset:$t,setScissorTest:bn,activeTexture:wn,bindTexture:Tn,unbindTexture:F,compressedTexImage2D:En,compressedTexImage3D:Mt,texImage2D:T,texImage3D:k,pixelStorei:j,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:ke,texStorage3D:C,texSubImage2D:St,texSubImage3D:ce,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ie,scissor:se,viewport:le,reset:re}}function _T(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):ma("canvas")}function v(C,T,k){let ne=1;const j=ke(C);if((j.width>k||j.height>k)&&(ne=k/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const se=Math.floor(ne*j.width),le=Math.floor(ne*j.height);f===void 0&&(f=g(se,le));const $=T?g(se,le):f;return $.width=se,$.height=le,$.getContext("2d").drawImage(C,0,0,se,le),Le("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+le+")."),$}else return"data"in C&&Le("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,T,k,ne,j,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le;ne&&(le=e.get("EXT_texture_norm16"),le||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&le&&($=le.R16_EXT),k===i.SHORT&&le&&($=le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),T===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&le&&($=le.RG16_EXT),k===i.SHORT&&le&&($=le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&le&&($=le.RGB16_EXT),k===i.SHORT&&le&&($=le.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),T===i.RGBA){const K=se?ql:it.getTransfer(j);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=K===vt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&le&&($=le.RGBA16_EXT),k===i.SHORT&&le&&($=le.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(C,T){let k;return C?T===null||T===ji||T===gr?k=i.DEPTH24_STENCIL8:T===ui?k=i.DEPTH32F_STENCIL8:T===ha&&(k=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===gr?k=i.DEPTH_COMPONENT24:T===ui?k=i.DEPTH_COMPONENT32F:T===ha&&(k=i.DEPTH_COMPONENT16),k}function S(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){const T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function R(C){const T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function P(C){z(C.target)}function D(C){L(C.target)}function z(C){C.removeEventListener("dispose",P),R(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",D),R(C),ee(C)}function V(){for(const C of p){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}p.clear(),u.clear()}function q(C){const T=n.get(C);if(T.__webglInit===void 0)return;const k=C.source,ne=d.get(k);if(ne){const j=ne[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(C),Object.keys(ne).length===0&&d.delete(k)}n.remove(C)}function G(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const k=C.source,ne=d.get(k);delete ne[T.__cacheKey],o.memory.textures--}function ee(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const k=C.depthTexture;if(k&&k.renderTarget===C&&z(k),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let se=0;se<T.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[j][se]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ne=C.textures;for(let j=0,se=ne.length;j<se;j++){const le=n.get(ne[j]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ne[j])}n.remove(C)}let W=0;function Q(){W=0}function te(){return W}function be(C){W=C}function He(){const C=W;return C>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function J(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ge(C,T){const k=n.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const ne=C.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function we(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ht(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Ce(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ht(k,C,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function fe(C,T){const k=n.get(C);if(C.version>0&&k.__version!==C.version){hn(k,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const Fe={[Wn]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},gt={[jt]:i.NEAREST,[Z0]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ze={[_y]:i.NEVER,[ag]:i.ALWAYS,[My]:i.LESS,[rg]:i.LEQUAL,[Sy]:i.EQUAL,[og]:i.GEQUAL,[by]:i.GREATER,[wy]:i.NOTEQUAL};function ct(C,T){if(T.type===ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Cl||T.magFilter===Bo||T.magFilter===$i||T.minFilter===vn||T.minFilter===Cl||T.minFilter===Bo||T.minFilter===$i)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Fe[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Fe[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Fe[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Bo&&T.minFilter!==$i||T.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ut(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),A(T));const ne=T.source;let j=d.get(ne);j===void 0&&(j={},d.set(ne,j));const se=J(T);if(se!==C.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[se].usedTimes++;const le=j[C.__cacheKey];le!==void 0&&(j[C.__cacheKey].usedTimes--,le.usedTimes===0&&G(T)),C.__cacheKey=se,C.__webglTexture=j[se].texture}return k}function Je(C,T,k){return Math.floor(Math.floor(C/k)/T)}function Jt(C,T,k,ne){const se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,ne,T.data);else{se.sort((N,Z)=>N.start-Z.start);let le=0;for(let N=1;N<se.length;N++){const Z=se[le],Y=se[N],ue=Z.start+Z.count,oe=Je(Y.start,T.width,4),he=Je(Z.start,T.width,4);Y.start<=ue+1&&oe===he&&Je(Y.start+Y.count-1,T.width,4)===oe?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++le,se[le]=Y)}se.length=le+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let N=0,Z=se.length;N<Z;N++){const Y=se[N],ue=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),he=ue%T.width,Ne=Math.floor(ue/T.width),Ze=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,he,Ne,Ze,ie,k,ne,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function Ht(C,T,k){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);const j=ut(C,T),se=T.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+k);const le=n.get(se);if(se.version!==le.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ie=it.getPrimaries(it.workingColorSpace),Ue=T.colorSpace===Ws?null:it.getPrimaries(T.colorSpace),Ye=T.colorSpace===Ws||ie===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=Ie(T,K);const re=r.convert(T.format,T.colorSpace),N=r.convert(T.type);let Z=w(T.internalFormat,re,N,T.normalized,T.colorSpace,T.isVideoTexture);ct(ne,T);let Y;const ue=T.mipmaps,oe=T.isVideoTexture!==!0,he=le.__version===void 0||j===!0,Ne=se.dataReady,Ze=S(T,K);if(T.isDepthTexture)Z=_(T.format===xs,T.type),he&&(oe?t.texStorage2D(i.TEXTURE_2D,1,Z,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,re,N,null));else if(T.isDataTexture)if(ue.length>0){oe&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,ue[0].width,ue[0].height);for(let ie=0,Ue=ue.length;ie<Ue;ie++)Y=ue[ie],oe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,N,Y.data):t.texImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,re,N,Y.data);T.generateMipmaps=!1}else oe?(he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,K.width,K.height),Ne&&Jt(T,K,re,N)):t.texImage2D(i.TEXTURE_2D,0,Z,K.width,K.height,0,re,N,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Z,ue[0].width,ue[0].height,K.depth);for(let ie=0,Ue=ue.length;ie<Ue;ie++)if(Y=ue[ie],T.format!==fi)if(re!==null)if(oe){if(Ne)if(T.layerUpdates.size>0){const Ye=qp(Y.width,Y.height,T.format,T.type);for(const xe of T.layerUpdates){const xt=Y.data.subarray(xe*Ye/Y.data.BYTES_PER_ELEMENT,(xe+1)*Ye/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,Y.width,Y.height,1,re,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Z,Y.width,Y.height,K.depth,0,Y.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,re,N,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Z,Y.width,Y.height,K.depth,0,re,N,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,Z,ue[0].width,ue[0].height);for(let ie=0,Ue=ue.length;ie<Ue;ie++)Y=ue[ie],T.format!==fi?re!==null?oe?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,Y.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,re,N,Y.data):t.texImage2D(i.TEXTURE_2D,ie,Z,Y.width,Y.height,0,re,N,Y.data)}else if(T.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Z,K.width,K.height,K.depth),Ne)if(T.layerUpdates.size>0){const ie=qp(K.width,K.height,T.format,T.type);for(const Ue of T.layerUpdates){const Ye=K.data.subarray(Ue*ie/K.data.BYTES_PER_ELEMENT,(Ue+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,K.width,K.height,1,re,N,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,N,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,re,N,K.data);else if(T.isData3DTexture)oe?(he&&t.texStorage3D(i.TEXTURE_3D,Ze,Z,K.width,K.height,K.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,N,K.data)):t.texImage3D(i.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,re,N,K.data);else if(T.isFramebufferTexture){if(he)if(oe)t.texStorage2D(i.TEXTURE_2D,Ze,Z,K.width,K.height);else{let ie=K.width,Ue=K.height;for(let Ye=0;Ye<Ze;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Z,ie,Ue,0,re,N,null),ie>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(T),ie.onpaint=Ue=>{const Ye=Ue.changedElements;for(const xe of u)Ye.includes(xe.image)&&(xe.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{const Ye=i.RGBA,xe=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,xe,xt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&he){const ie=ke(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ze,Z,ie.width,ie.height)}for(let ie=0,Ue=ue.length;ie<Ue;ie++)Y=ue[ie],oe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,re,N,Y):t.texImage2D(i.TEXTURE_2D,ie,Z,re,N,Y);T.generateMipmaps=!1}else if(oe){if(he){const ie=ke(K);t.texStorage2D(i.TEXTURE_2D,Ze,Z,ie.width,ie.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,N,K)}else t.texImage2D(i.TEXTURE_2D,0,Z,re,N,K);M(T)&&T.mipmapsAutoUpdate===!0&&y(ne),le.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function hn(C,T,k){if(T.image.length!==6)return;const ne=ut(C,T),j=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const se=n.get(j);if(j.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);const le=it.getPrimaries(it.workingColorSpace),$=T.colorSpace===Ws?null:it.getPrimaries(T.colorSpace),K=T.colorSpace===Ws||le===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,Z=[];for(let xe=0;xe<6;xe++)!re&&!N?Z[xe]=v(T.image[xe],!0,s.maxCubemapSize):Z[xe]=N?T.image[xe].image:T.image[xe],Z[xe]=Ie(T,Z[xe]);const Y=Z[0],ue=r.convert(T.format,T.colorSpace),oe=r.convert(T.type);let he=w(T.internalFormat,ue,oe,T.normalized,T.colorSpace);const Ne=T.isVideoTexture!==!0,Ze=se.__version===void 0||ne===!0,ie=j.dataReady;let Ue=S(T,Y);ct(i.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(he=_(T.format===xs,T.type),Ze)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,Y.width,Y.height,0,ue,oe,null)}else if(re){Ne&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,Y.width,Y.height);for(let xe=0;xe<6;xe++){Ye=Z[xe].mipmaps;for(let xt=0;xt<Ye.length;xt++){const un=Ye[xt];T.format!==fi?ue!==null?Ne?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt,0,0,un.width,un.height,ue,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt,he,un.width,un.height,0,un.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt,0,0,un.width,un.height,ue,oe,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt,he,un.width,un.height,0,ue,oe,un.data)}}}else{if(Ye=T.mipmaps,Ne&&Ze){Ye.length>0&&Ue++;const xe=ke(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(N){Ne?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Z[xe].width,Z[xe].height,ue,oe,Z[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,Z[xe].width,Z[xe].height,0,ue,oe,Z[xe].data);for(let xt=0;xt<Ye.length;xt++){const Rs=Ye[xt].image[xe].image;Ne?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt+1,0,0,Rs.width,Rs.height,ue,oe,Rs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt+1,he,Rs.width,Rs.height,0,ue,oe,Rs.data)}}else{Ne?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue,oe,Z[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,ue,oe,Z[xe]);for(let xt=0;xt<Ye.length;xt++){const un=Ye[xt];Ne?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt+1,0,0,ue,oe,un.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,xt+1,he,ue,oe,un.image[xe])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),se.__version=j.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Tt(C,T,k,ne,j,se){const le=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=w(k.internalFormat,le,$,k.normalized,k.colorSpace),re=n.get(T),N=n.get(k);if(N.__renderTarget=T,!re.__hasExternalTextures){const Z=Math.max(1,T.width>>se),Y=Math.max(1,T.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,K,Z,Y,T.depth,0,le,$,null):t.texImage2D(j,se,K,Z,Y,0,le,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,N.__webglTexture,0,St(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,N.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const ne=T.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,se=_(T.stencilBuffer,j),le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),se,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}else{const ne=T.textures;for(let j=0;j<ne.length;j++){const se=ne[j],le=r.convert(se.format,se.colorSpace),$=r.convert(se.type),K=w(se.internalFormat,le,$,se.normalized,se.colorSpace);ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),K,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(C,T,k){const ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const se=ne?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),ne?fe(T.depthTexture,0):ge(T.depthTexture,0);const le=j.__webglTexture,$=St(T),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,re=T.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Js)ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else if(T.depthTexture.format===xs)ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(C){const T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)$t(T.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],C,0):$t(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),Xn(T.__webglDepthbuffer[ne],C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xn(T.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(C,T,k){const ne=n.get(C);T!==void 0&&Tt(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&bn(C)}function Tn(C){const T=C.texture,k=n.get(C),ne=n.get(T);C.addEventListener("dispose",D),A(C);const j=C.textures,se=C.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),se){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[$][K]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(le)for(let $=0,K=j.length;$<K;$++){const re=n.get(j[$]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ce(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const K=j[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);const re=r.convert(K.format,K.colorSpace),N=r.convert(K.type),Z=w(K.internalFormat,re,N,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Y=St(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Z,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Tt(k.__webglFramebuffer[$][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Tt(k.__webglFramebuffer[$],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(le){for(let $=0,K=j.length;$<K;$++){const re=j[$],N=n.get(re);let Z=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,N.__webglTexture),ct(Z,re),Tt(k.__webglFramebuffer,C,re,i.COLOR_ATTACHMENT0+$,Z,0),M(re)&&y(Z)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),ct($,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Tt(k.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,$,K);else Tt(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,$,0);M(T)?y($):T.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&bn(C)}function F(C){const T=C.textures;for(let k=0,ne=T.length;k<ne;k++){const j=T[k];if(M(j)&&j.mipmapsAutoUpdate===!0){const se=b(C),le=n.get(j).__webglTexture;t.bindTexture(se,le),y(se),t.unbindTexture()}}}const En=[];function Mt(C){if(C.samples>0){if(ce(C)===!1){const T=C.textures,k=C.width,ne=C.height;let j=i.COLOR_BUFFER_BIT;const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(C),$=T.length>1;if($)for(let re=0;re<T.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<T.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const N=n.get(T[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,j,i.NEAREST),l===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&En.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<T.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const N=n.get(T[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function ce(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ie(C,T){const k=C.colorSpace,ne=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ti&&k!==Ws&&(it.getTransfer(k)===vt?(ne!==fi||j!==Kn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",k)),T}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=be,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=Ce,this.setTextureCube=fe,this.rebindTextures=wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ce,this.dispose=V}function MT(i,e){function t(n,s=Ws){let r;const o=it.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===bf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===j0)return i.BYTE;if(n===Q0)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===Sf)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ng)return i.ALPHA;if(n===ig)return i.RGB;if(n===fi)return i.RGBA;if(n===Js)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Tf)return i.RED;if(n===Ef)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===Af)return i.RG_INTEGER;if(n===Rf)return i.RGBA_INTEGER;if(n===Pl||n===Ll||n===Il||n===Nl)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===su||n===ru||n===ou||n===au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lu||n===cu||n===hu||n===uu||n===fu||n===Wl||n===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lu||n===cu)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uu)return r.COMPRESSED_R11_EAC;if(n===fu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wl)return r.COMPRESSED_RG11_EAC;if(n===du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pu||n===mu||n===gu||n===xu||n===vu||n===yu||n===_u||n===Mu||n===Su||n===bu||n===wu||n===Tu||n===Eu||n===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_u)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Su)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ru||n===Cu||n===Pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ru)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lu||n===Iu||n===Xl||n===Nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ST=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bT=`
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

}`;class wT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Sg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mn({vertexShader:ST,fragmentShader:bT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TT extends Sr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new wT,g={},v=t.getContextAttributes();let M=null,y=null;const b=[],w=[],_=new ae;let S=null,A=null;const R=new Fn;R.viewport=new bt;const P=new Fn;P.viewport=new bt;const D=[R,P],z=new RM;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=b[J];return ge===void 0&&(ge=new eh,b[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=b[J];return ge===void 0&&(ge=new eh,b[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=b[J];return ge===void 0&&(ge=new eh,b[J]=ge),ge.getHandSpace()};function q(J){const ge=w.indexOf(J.inputSource);if(ge===-1)return;const we=b[ge];we!==void 0&&(we.update(J.inputSource,J.frame,c||o),we.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<b.length;J++){const ge=w[J];ge!==null&&(w[J]=null,b[J].disconnect(ge))}L=null,V=null,m.reset();for(const J in g)delete g[J];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),A!==null){const J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ce=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?xs:Js,Ce=v.stencil?gr:ji);const Fe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Sn(f.textureWidth,f.textureHeight,{format:fi,type:Kn,depthTexture:new vr(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Sn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(J){for(let ge=0;ge<J.removed.length;ge++){const we=J.removed[ge],Ce=w.indexOf(we);Ce>=0&&(w[Ce]=null,b[Ce].disconnect(we))}for(let ge=0;ge<J.added.length;ge++){const we=J.added[ge];let Ce=w.indexOf(we);if(Ce===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=w.length){w.push(we),Ce=Fe;break}else if(w[Fe]===null){w[Fe]=we,Ce=Fe;break}if(Ce===-1)break}const fe=b[Ce];fe&&fe.connect(we)}}function W(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,we=J.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(we=m.depthFar)),z.near=P.near=R.near=ge,z.far=P.far=R.far=we,(L!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,V=z.far),z.layers.mask=J.layers.mask|6,R.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;const Ce=J.parent,fe=z.cameras;W(z,Ce);for(let Fe=0;Fe<fe.length;Fe++)W(fe[Fe],Ce);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,z,Ce)};function Q(J,ge,we){we===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=no*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return g[J]};let te=null;function be(J,ge){if(h=ge.getViewerPose(c||o),p=ge,h!==null){const we=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;we.length!==z.cameras.length&&(z.cameras.length=0,Ce=!0);for(let ze=0;ze<we.length;ze++){const ct=we[ze];let ut=null;if(d!==null)ut=d.getViewport(ct);else{const Jt=u.getViewSubImage(f,ct);ut=Jt.viewport,ze===0&&(e.setRenderTargetTextures(y,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(y))}let Je=D[ze];Je===void 0&&(Je=new Fn,Je.layers.enable(ze),Je.viewport=new bt,D[ze]=Je),Je.matrix.fromArray(ct.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ct.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ut.x,ut.y,ut.width,ut.height),ze===0&&(z.matrix.copy(Je.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ce===!0&&z.cameras.push(Je)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const ze=u.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<we.length;ze++){const ct=we[ze].camera;if(ct){let ut=g[ct];ut||(ut=new Sg,g[ct]=ut);const Je=u.getCameraImage(ct);ut.sourceTexture=Je}}}}for(let we=0;we<b.length;we++){const Ce=w[we],fe=b[we];Ce!==null&&fe!==void 0&&fe.update(Ce,ge,c||o)}te&&te(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}const He=new Og;He.setAnimationLoop(be),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const ET=new Be,qg=new Xe;qg.set(-1,0,0,0,1,0,0,0,1);function AT(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lg(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ET.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function RT(i,e,t,n){let s={},r={};function o(v,M){const y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(v,b);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,_=y.length;w<_;w++){const S=y[w];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)h(S[A],w,A,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,b){if(f(v,M,y,b)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let A=0;A<_.length;A++){const R=_[A],P=x(R,!0);u(R,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,b){const w=v.value,_=M+"_"+y;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);const S=b[_];let A=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(A=!0);return A}return d(w,b,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const b=16;for(let _=0,S=M.length;_<S;_++){const A=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,P=A.length;R<P;R++){const D=A[R],z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(M[_])||Array.isArray(D.value);let V=y;for(let G=0,ee=z.length;G<ee;G++){const W=z[G],Q=x(W,L),te=y%b,be=te%Q.boundary,He=te+be;y+=be,He!==0&&b-He<Q.storage&&(y+=b-He),G===0&&(V=y),y+=Q.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}const CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function PT(){return Di===null&&(Di=new Oa(CT,16,16,xr,Mn),Di.name="DFG_LUT",Di.minFilter=vn,Di.magFilter=vn,Di.wrapS=qi,Di.wrapT=qi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class LT{constructor(e={}){const{canvas:t=Ay(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=d,m=new Set([Rf,Af,Ef]),g=new Set([Kn,ji,ha,gr,bf,wf]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const _=[],S=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,D=null,z=null,L=null,V=null;this._outputColorSpace=Wt;let q=0,G=0,ee=null,W=-1,Q=null;const te=new bt,be=new bt;let He=null;const J=new Me(0);let ge=0,we=t.width,Ce=t.height,fe=1,Fe=null,gt=null;const ze=new bt(0,0,we,Ce),ct=new bt(0,0,we,Ce);let ut=!1;const Je=new ga,Jt=new Uf;let Ht=!1,hn=!1;const Tt=new Be,Xn=new I,$t=new bt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wn=!1;function Tn(){return ee===null?fe:1}let F=n;function En(E,U){return t.getContext(E,U)}let Mt,St,ce,Ut,Ie,ke,C,T,k,ne,j,se,le,$,K,re,N,Z,Y,ue,oe,he,Ne;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yf}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){const U="webgl2";if(F=En(U,E),F===null)throw En(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),We("WebGLRenderer: "+E.message),E}function Ze(){Mt=new Db(F),Mt.init(),oe=new MT(F,Mt),St=new bb(F,Mt,e,oe),ce=new yT(F,Mt),St.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),z=F.createFramebuffer(),L=F.createFramebuffer(),V=F.createFramebuffer(),Ut=new Fb(F),Ie=new rT,ke=new _T(F,Mt,ce,Ie,St,oe,Ut),C=new Nb(R),T=new kM(F),he=new Mb(F,T),k=new Ub(F,T,Ut,he),ne=new kb(F,k,T,he,Ut),Z=new zb(F,St,ke),K=new wb(Ie),j=new sT(R,C,Mt,St,he,K),se=new AT(R,Ie),le=new aT,$=new dT(Mt),N=new _b(R,C,ce,ne,p,l),re=new vT(R,ne,St),Ne=new RT(F,Ut,St,ce),Y=new Sb(F,Mt,Ut),ue=new Ob(F,Mt,Ut),Ut.programs=j.programs,R.capabilities=St,R.extensions=Mt,R.properties=Ie,R.renderLists=le,R.shadowMap=re,R.state=ce,R.info=Ut}x!==Kn&&(A=new Hb(x,t.width,t.height,a,s,r));const ie=new TT(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(we,Ce,!1))},this.getSize=function(E){return E.set(we,Ce)},this.setSize=function(E,U,X=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ce=U,t.width=Math.floor(E*fe),t.height=Math.floor(U*fe),X===!0&&(t.style.width=E+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(we*fe,Ce*fe).floor()},this.setDrawingBufferSize=function(E,U,X){we=E,Ce=U,fe=X,t.width=Math.floor(E*X),t.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===Kn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(ze)},this.setViewport=function(E,U,X,B){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,U,X,B),ce.viewport(te.copy(ze).multiplyScalar(Tn()).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,U,X,B){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,U,X,B),ce.scissor(be.copy(ct).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){ce.setScissorTest(ut=E)},this.setOpaqueSort=function(E){Fe=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let B=0;if(E){let H=!1;if(ee!==null){const pe=ee.texture.format;H=m.has(pe)}if(H){const pe=ee.texture.type,Ee=g.has(pe),de=N.getClearColor(),ye=N.getClearAlpha(),Pe=de.r,qe=de.g,st=de.b;Ee?(v[0]=Pe,v[1]=qe,v[2]=st,v[3]=ye,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Pe,M[1]=qe,M[2]=st,M[3]=ye,F.clearBufferiv(F.COLOR,0,M))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),N.dispose(),le.dispose(),$.dispose(),ke.dispose(),Ie.dispose(),C.dispose(),ne.dispose(),k.dispose(),he.dispose(),Ne.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",fd),ie.removeEventListener("sessionend",dd),er.stop()};function Ue(E){E.preventDefault(),$l("WebGLRenderer: Context Lost."),P=!0}function Ye(){$l("WebGLRenderer: Context Restored."),P=!1;const E=Ut.autoReset,U=re.enabled,X=re.autoUpdate,B=re.needsUpdate,H=re.type;Ze(),Ut.autoReset=E,re.enabled=U,re.autoUpdate=X,re.needsUpdate=B,re.type=H}function xe(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xt(E){const U=E.target;U.removeEventListener("dispose",xt),un(U)}function un(E){Rs(E),Ie.remove(E)}function Rs(E){const U=Ie.get(E).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,B,H,pe){U===null&&(U=bn);const Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=Wx(E,U,X,B,H);ce.setMaterial(B,Ee);let ye=X.index,Pe=1;if(B.wireframe===!0){if(ye=k.getWireframeAttribute(X),ye===void 0)return;Pe=2}const qe=X.drawRange,st=X.attributes.position;let Ae=qe.start*Pe,rt=(qe.start+qe.count)*Pe;pe!==null&&(Ae=Math.max(Ae,pe.start*Pe),rt=Math.min(rt,(pe.start+pe.count)*Pe)),ye!==null?(Ae=Math.max(Ae,0),rt=Math.min(rt,ye.count)):st!=null&&(Ae=Math.max(Ae,0),rt=Math.min(rt,st.count));const en=rt-Ae;if(en<0||en===1/0)return;he.setup(H,B,de,X,ye);let Ct,Et=Y;if(ye!==null&&(Ct=T.get(ye),Et=ue,Et.setIndex(Ct)),H.isMesh)B.wireframe===!0?(ce.setLineWidth(B.wireframeLinewidth*Tn()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(H.isLine){let An=B.linewidth;An===void 0&&(An=1),ce.setLineWidth(An*Tn()),H.isLineSegments?Et.setMode(F.LINES):H.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else H.isPoints?Et.setMode(F.POINTS):H.isSprite&&Et.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const An=H._multiDrawStarts,Re=H._multiDrawCounts,Nn=H._multiDrawCount,ft=ye?T.get(ye).bytesPerElement:1,tr=Ie.get(B).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)tr.setValue(F,"_gl_DrawID",Rn),Et.render(An[Rn]/ft,Re[Rn])}else if(H.isInstancedMesh)Et.renderInstances(Ae,en,H.count);else if(X.isInstancedBufferGeometry){const An=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,An);Et.renderInstances(Ae,en,Re)}else Et.render(Ae,en)};function ud(E,U,X,B){D!==null&&E.isNodeMaterial&&D.setObject(B,E),Ht===!0&&K.setState(E,X,!1),E.transparent===!0&&E.side===an&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,So(E,U,B),E.side=bs,E.needsUpdate=!0,So(E,U,B),E.side=an):So(E,U,B)}this.compile=function(E,U,X=null){X===null&&(X=E),D!==null&&D.renderStart(E,U,X),w=$.get(X),w.init(U),S.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),hn=this.localClippingEnabled,Ht=K.init(this.clippingPlanes,hn),Ht===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&re.render(w.state.shadowsArray,X,U);const B=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pe=H.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){const de=pe[Ee];ud(de,X,U,H),B.add(de)}else ud(pe,X,U,H),B.add(pe)}),w=S.pop(),D!==null&&D.renderEnd(),B},this.compileAsync=function(E,U,X=null){const B=this.compile(E,U,X);return new Promise(H=>{function pe(){if(B.forEach(function(Ee){const ye=Ie.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&B.delete(Ee)}),B.size===0){H(E);return}setTimeout(pe,10)}Mt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let zc=null;function Gx(E){zc&&zc(E)}function fd(){er.stop()}function dd(){er.start()}const er=new Og;er.setAnimationLoop(Gx),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(E){zc=E,ie.setAnimationLoop(E),E===null?er.stop():er.start()},ie.addEventListener("sessionstart",fd),ie.addEventListener("sessionend",dd),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(E,U);const X=ie.enabled===!0&&ie.isPresenting===!0,B=A!==null&&(ee===null||X)&&A.begin(R,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,ee),w=$.get(E,S.length),w.init(U),w.state.textureUnits=ke.getTextureUnits(),S.push(w),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Jt.setFromArrayCamera(U):Je.setFromProjectionMatrix(Tt,wi,U.reversedDepth),hn=this.localClippingEnabled,Ht=K.init(this.clippingPlanes,hn),b=le.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&kc(Ee,U,-1/0,R.sortObjects)}kc(E,U,0,R.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(Fe,gt),wn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,wn&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&K.beginShadows();const H=w.state.shadowsArray;if(re.render(H,E,U),Ht===!0&&K.endShadows(),(B&&A.hasRenderPass())===!1){const Ee=b.opaque,de=b.transmissive;if(w.setupLights(),U.isArrayCamera){const ye=U.cameras;if(de.length>0)for(let Pe=0,qe=ye.length;Pe<qe;Pe++){const st=ye[Pe];md(Ee,de,E,st)}wn&&N.render(E);for(let Pe=0,qe=ye.length;Pe<qe;Pe++){const st=ye[Pe];pd(b,E,st,st.viewport)}}else de.length>0&&md(Ee,de,E,U),wn&&N.render(E),pd(b,E,U)}ee!==null&&G===0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee)),B&&A.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),he.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(w=S[S.length-1],ke.setTextureUnits(w.state.textureUnits),Ht===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function kc(E,U,X,B){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Ee=U.isArrayCamera?Jt:Je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){B&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);const de=ne.update(E),ye=E.material;ye.visible&&b.push(E,de,ye,X,$t.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const Ee=U.isArrayCamera?Jt:Je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){const de=ne.update(E),ye=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),$t.copy(de.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(ye)){const Pe=de.groups;for(let qe=0,st=Pe.length;qe<st;qe++){const Ae=Pe[qe],rt=ye[Ae.materialIndex];rt&&rt.visible&&b.push(E,de,rt,X,$t.z,Ae,U)}}else ye.visible&&b.push(E,de,ye,X,$t.z,null,U)}}}const pe=E.children;for(let Ee=0,de=pe.length;Ee<de;Ee++)kc(pe[Ee],U,X,B)}function pd(E,U,X,B){const{opaque:H,transmissive:pe,transparent:Ee}=E;w.setupLightsView(X),Ht===!0&&K.setGlobalState(R.clippingPlanes,X),B&&ce.viewport(te.copy(B)),H.length>0&&ka(H,U,X),pe.length>0&&ka(pe,U,X),Ee.length>0&&ka(Ee,U,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function md(E,U,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){const Ae=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Sn(1,1,{generateMipmaps:!0,type:Ae?Mn:Kn,minFilter:$i,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const pe=w.state.transmissionRenderTarget[B.id],Ee=B.viewport||te;pe.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),ye=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(J),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),wn&&N.render(X);const qe=R.toneMapping;R.toneMapping=_s;const st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Ht===!0&&K.setGlobalState(R.clippingPlanes,B),ka(E,X,B),ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let rt=0,en=U.length;rt<en;rt++){const Ct=U[rt],{object:Et,geometry:An,material:Re,group:Nn}=Ct;if(Re.side===an&&Et.layers.test(B.layers)){const ft=Re.side;Re.side=Ln,Re.needsUpdate=!0,gd(Et,X,B,An,Re,Nn),Re.side=ft,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe))}R.setRenderTarget(de,ye,Pe),R.setClearColor(J,ge),st!==void 0&&(B.viewport=st),R.toneMapping=qe}function ka(E,U,X){const B=U.isScene===!0?U.overrideMaterial:null;for(let H=0,pe=E.length;H<pe;H++){const Ee=E[H],{object:de,geometry:ye,group:Pe}=Ee;let qe=Ee.material;qe.allowOverride===!0&&B!==null&&(qe=B),de.layers.test(X.layers)&&gd(de,U,X,ye,qe,Pe)}}function gd(E,U,X,B,H,pe){D!==null&&H.isNodeMaterial&&D.setObject(E,H),E.onBeforeRender(R,U,X,B,H,pe),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(R,U,X,B,E,pe),H.transparent===!0&&H.side===an&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,R.renderBufferDirect(X,U,B,H,E,pe),H.side=bs,H.needsUpdate=!0,R.renderBufferDirect(X,U,B,H,E,pe),H.side=an):R.renderBufferDirect(X,U,B,H,E,pe),E.onAfterRender(R,U,X,B,H,pe)}function xd(E){let U=0;for(const X of E)X.texture!==null&&U++;return U}function So(E,U,X){U.isScene!==!0&&(U=bn);const B=Ie.get(E),H=w.state.lights,pe=w.state.shadowsArray,Ee=H.state.version,de=j.getParameters(E,H.state,pe,U,X,w.state.lightProbeGridArray),ye=j.getProgramCacheKey(de);let Pe=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=C.get(E.envMap||B.environment,qe),B.envMapRotation=B.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",xt),Pe=new Map,B.programs=Pe,B.programVariants=new Map);let st=Pe.get(ye);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===Ee)return yd(E,de),st}else de.uniforms=j.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,X,de),E.onBeforeCompile(de,R),st=j.acquireProgram(de,ye),Pe.set(ye,st),B.uniforms=de.uniforms;const Ae=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=K.uniform),yd(E,de),B.needsLights=qx(E),B.lightsStateVersion=Ee,B.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=xd(w.state.lightProbeGridArray),B.currentProgram=st,B.uniformsList=null,st}function Vx(E,U,X,B,H){const pe=Ie.get(E),Ee=pe.currentProgram.id+","+B+","+H;let de=pe.programVariants.get(Ee);return de===void 0?(de=So(E,U,X),pe.programVariants.set(Ee,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=B,pe.toneMapping=H),de}function vd(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Ul.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function yd(E,U){const X=Ie.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Wx(E,U,X,B,H){U.isScene!==!0&&(U=bn),ke.resetTextureUnits();const pe=U.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,de=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,ye=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pe=C.get(B.envMap||Ee,ye),qe=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,st=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ae=!!X.morphAttributes.position,rt=!!X.morphAttributes.normal,en=!!X.morphAttributes.color;let Ct=_s;B.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ct=R.toneMapping);const Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,An=Et!==void 0?Et.length:0,Re=Ie.get(B),Nn=w.state.lights;if(Ht===!0&&(hn===!0||E!==Q)){const Gt=E===Q&&B.id===W;K.setState(B,E,Gt)}let ft=!1,tr=!1;B.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Nn.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Pe||B.fog===!0&&Re.fog!==pe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==K.numPlanes||Re.numIntersection!==K.numIntersection)||Re.vertexAlphas!==qe||Re.vertexTangents!==st||Re.morphTargets!==Ae||Re.morphNormals!==rt||Re.morphColors!==en||Re.morphTargetsCount!==An||Re.numLightProbeGrids!==xd(w.state.lightProbeGridArray)?ft=!0:(Re.outputColorSpace!==de||Re.toneMapping!==Ct)&&(tr=!0):(ft=!0,Re.__version=B.version);let Rn=Re.currentProgram;(ft===!0||tr===!0)&&(Rn=tr===!0?Vx(B,U,H,de,Ct):So(B,U,H),D&&B.isNodeMaterial&&D.onUpdateProgram(B,Rn,Re));let Ba=!1,Cs=!1,nr=!1;const ht=Rn.getUniforms(),gn=Re.uniforms;if(ce.useProgram(Rn.program)&&(Ba=!0,Cs=!0,nr=!0),B.id!==W&&(W=B.id,Cs=!0),Ba||Q!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(F,"projectionMatrix",E.projectionMatrix),ht.setValue(F,"viewMatrix",E.matrixWorldInverse);const fn=ht.map.cameraPosition;fn!==void 0&&fn.setValue(F,Xn.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ht.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Cs=!0,nr=!0)}if(Re.needsLights&&(Nn.state.sunShadowMap.length>0&&ht.setValue(F,"sunShadowMap",Nn.state.sunShadowMap,ke),Nn.state.directionalShadowMap.length>0&&ht.setValue(F,"directionalShadowMap",Nn.state.directionalShadowMap,ke),Nn.state.spotShadowMap.length>0&&ht.setValue(F,"spotShadowMap",Nn.state.spotShadowMap,ke),Nn.state.pointShadowMap.length>0&&ht.setValue(F,"pointShadowMap",Nn.state.pointShadowMap,ke)),H.isSkinnedMesh){ht.setOptional(F,H,"bindMatrix"),ht.setOptional(F,H,"bindMatrixInverse");const Gt=H.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ht.setValue(F,"boneTexture",Gt.boneTexture,ke))}H.isBatchedMesh&&(ht.setOptional(F,H,"batchingTexture"),ht.setValue(F,"batchingTexture",H._matricesTexture,ke),ht.setOptional(F,H,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",H._indirectTexture,ke),ht.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",H._colorsTexture,ke));const gi=X.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Z.update(H,X,Rn),(Cs||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,ht.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=PT()),Cs){if(ht.setValue(F,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Xx(gn,nr),pe&&B.fog===!0&&se.refreshFogUniforms(gn,pe),se.refreshMaterialUniforms(gn,B,fe,Ce,w.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){const Gt=y;let fn=0;for(const is of w.state.lightProbeGridArray)is.texture!==null&&(Gt.textures[fn]=is.texture,Gt.min[fn]=is.boundingBox.min,Gt.max[fn]=is.boundingBox.max,Gt.resolution[fn]=is.resolution,fn++);for(const is in Gt)Gt[is].length=fn;gn.probesSH.value=Gt.textures,gn.probesMin.value=Gt.min,gn.probesMax.value=Gt.max,gn.probesResolution.value=Gt.resolution}Ul.upload(F,vd(Re),gn,ke)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ul.upload(F,vd(Re),gn,ke),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ht.setValue(F,"center",H.center),ht.setValue(F,"modelViewMatrix",H.modelViewMatrix),ht.setValue(F,"normalMatrix",H.normalMatrix),ht.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const Gt=B.uniformsGroups;for(let fn=0,is=Gt.length;fn<is;fn++){const Md=Gt[fn];Ne.update(Md,Rn),Ne.bind(Md,Rn)}}return Rn}function Xx(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function qx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,U,X){const B=Ie.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ie.get(E.texture).__webglTexture=U,Ie.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const X=Ie.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){ee=E,q=U,G=X;let B=null,H=!1,pe=!1;if(E){const de=Ie.get(E);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),te.copy(E.viewport),be.copy(E.scissor),He=E.scissorTest,ce.viewport(te),ce.scissor(be),ce.setScissorTest(He),W=-1;return}else if(de.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(de.__hasExternalTextures)ke.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qe=E.depthTexture;if(de.__boundDepthTexture!==qe){if(qe!==null&&Ie.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}const ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);const Pe=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?B=Pe[U][X]:B=Pe[U],H=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?B=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[X]:B=Pe,te.copy(E.viewport),be.copy(E.scissor),He=E.scissorTest}else te.copy(ze).multiplyScalar(fe).floor(),be.copy(ct).multiplyScalar(fe).floor(),He=ut;if(X!==0&&(B=z),ce.bindFramebuffer(F.FRAMEBUFFER,B)&&ce.drawBuffers(E,B),ce.viewport(te),ce.scissor(be),ce.setScissorTest(He),H){const de=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,X)}else if(pe){const de=U;for(let ye=0;ye<E.textures.length;ye++){const Pe=Ie.get(E.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,X,de)}}else if(E!==null&&X!==0){const de=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,X)}W=-1};function _d(E){const U=Ie.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=St.textureFormatReadable(E.format),U.__typeReadable=St.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,B,H,pe,Ee,de=0){if(!(E&&E.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee],Array.isArray(ye)&&(ye=ye[0])),ye){ce.bindFramebuffer(F.FRAMEBUFFER,ye);try{const Pe=E.textures[de],qe=Pe.format,st=Pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Ae=_d(Pe);if(Ae.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-B&&X>=0&&X<=E.height-H&&F.readPixels(U,X,B,H,oe.convert(qe),oe.convert(st),pe)}finally{const Pe=ee!==null?Ie.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,B,H,pe,Ee,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=E.width-B&&X>=0&&X<=E.height-H){ce.bindFramebuffer(F.FRAMEBUFFER,ye);const Pe=E.textures[de],qe=Pe.format,st=Pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Ae=_d(Pe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(U,X,B,H,oe.convert(qe),oe.convert(st),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const en=ee!==null?Ie.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,en);const Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ry(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rt),F.deleteSync(Ct),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){const B=Math.pow(2,-X),H=Math.floor(E.image.width*B),pe=Math.floor(E.image.height*B),Ee=U!==null?U.x:0,de=U!==null?U.y:0;ke.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Ee,de,H,pe),ce.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,B=null,H=0,pe=0){let Ee,de,ye,Pe,qe,st,Ae,rt,en;const Ct=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(X!==null)Ee=X.max.x-X.min.x,de=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,qe=X.min.y,st=X.isBox3?X.min.z:0;else{const ht=Math.pow(2,-H);Ee=Math.floor(Ct.width*ht),de=Math.floor(Ct.height*ht),E.isDataArrayTexture?ye=Ct.depth:E.isData3DTexture?ye=Math.floor(Ct.depth*ht):ye=1,Pe=0,qe=0,st=0}B!==null?(Ae=B.x,rt=B.y,en=B.z):(Ae=0,rt=0,en=0);const Et=oe.convert(U.format),An=oe.convert(U.type);let Re;U.isData3DTexture?(ke.setTexture3D(U,0),Re=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ke.setTexture2DArray(U,0),Re=F.TEXTURE_2D_ARRAY):(ke.setTexture2D(U,0),Re=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Nn=ce.getParameter(F.UNPACK_ROW_LENGTH),ft=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),tr=ce.getParameter(F.UNPACK_SKIP_PIXELS),Rn=ce.getParameter(F.UNPACK_SKIP_ROWS),Ba=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(F.UNPACK_SKIP_ROWS,qe),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,st);const Cs=E.isDataArrayTexture||E.isData3DTexture,nr=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const ht=Ie.get(E),gn=Ie.get(U),gi=Ie.get(ht.__renderTarget),Gt=Ie.get(gn.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,gi.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let fn=0;fn<ye;fn++)Cs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,H,st+fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,pe,en+fn)),F.blitFramebuffer(Pe,qe,Pe+Ee,qe+de,Ae,rt,Ae+Ee,rt+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ie.has(E)){const ht=Ie.get(E),gn=Ie.get(U);ce.bindFramebuffer(F.READ_FRAMEBUFFER,L),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let gi=0;gi<ye;gi++)Cs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.__webglTexture,H,st+gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,H),nr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,pe,en+gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,pe),H!==0?F.blitFramebuffer(Pe,qe,Pe+Ee,qe+de,Ae,rt,Ae+Ee,rt+de,F.COLOR_BUFFER_BIT,F.NEAREST):nr?F.copyTexSubImage3D(Re,pe,Ae,rt,en+gi,Pe,qe,Ee,de):F.copyTexSubImage2D(Re,pe,Ae,rt,Pe,qe,Ee,de);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Re,pe,Ae,rt,en,Ee,de,ye,Et,An,Ct.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,pe,Ae,rt,en,Ee,de,ye,Et,Ct.data):F.texSubImage3D(Re,pe,Ae,rt,en,Ee,de,ye,Et,An,Ct):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Ae,rt,Ee,de,Et,An,Ct.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Ae,rt,Ct.width,Ct.height,Et,Ct.data):F.texSubImage2D(F.TEXTURE_2D,pe,Ae,rt,Ee,de,Et,An,Ct);ce.pixelStorei(F.UNPACK_ROW_LENGTH,Nn),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,tr),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,Ba),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Re),ce.unbindTexture()},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){q=0,G=0,ee=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class $g{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const IT=new Ec(-1,1,1,-1,0,1);class NT extends Rt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const DT=new NT;class Cc{constructor(e){this._mesh=new Te(DT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const _l={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Be},cameraProjectionMatrixInverse:{value:new Be},cameraWorldMatrix:{value:new Be},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},Ml={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Th={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function UT(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=OT(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Oa(s,e,e);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}function OT(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Sl={defines:{SAMPLES:16,SAMPLE_VECTORS:Yg(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraProjectionMatrixInverse:{value:new Be},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Yg(i,e,t){const n=FT(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function FT(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}const Yr={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zT{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,x=t-d;let m,g;p>x?(m=1,g=0):(m=0,g=1);const v=p-m+h,M=x-g+h,y=p-1+2*h,b=x-1+2*h,w=l&255,_=c&255,S=this.perm[w+this.perm[_]]%12,A=this.perm[w+m+this.perm[_+g]]%12,R=this.perm[w+1+this.perm[_+1]]%12;let P=.5-p*p-x*x;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[S],p,x));let D=.5-v*v-M*M;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[A],v,M));let z=.5-y*y-b*b;return z<0?r=0:(z*=z,r=z*z*this._dot(this.grad3[R],y,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,x=h-p,m=u-p,g=f-p,v=e-x,M=t-m,y=n-g;let b,w,_,S,A,R;v>=M?M>=y?(b=1,w=0,_=0,S=1,A=1,R=0):v>=y?(b=1,w=0,_=0,S=1,A=0,R=1):(b=0,w=0,_=1,S=1,A=0,R=1):M<y?(b=0,w=0,_=1,S=0,A=1,R=1):v<y?(b=0,w=1,_=0,S=0,A=1,R=1):(b=0,w=1,_=0,S=1,A=1,R=0);const P=v-b+d,D=M-w+d,z=y-_+d,L=v-S+2*d,V=M-A+2*d,q=y-R+2*d,G=v-1+3*d,ee=M-1+3*d,W=y-1+3*d,Q=h&255,te=u&255,be=f&255,He=this.perm[Q+this.perm[te+this.perm[be]]]%12,J=this.perm[Q+b+this.perm[te+w+this.perm[be+_]]]%12,ge=this.perm[Q+S+this.perm[te+A+this.perm[be+R]]]%12,we=this.perm[Q+1+this.perm[te+1+this.perm[be+1]]]%12;let Ce=.6-v*v-M*M-y*y;Ce<0?s=0:(Ce*=Ce,s=Ce*Ce*this._dot3(this.grad3[He],v,M,y));let fe=.6-P*P-D*D-z*z;fe<0?r=0:(fe*=fe,r=fe*fe*this._dot3(this.grad3[J],P,D,z));let Fe=.6-L*L-V*V-q*q;Fe<0?o=0:(Fe*=Fe,o=Fe*Fe*this._dot3(this.grad3[ge],L,V,q));let gt=.6-G*G-ee*ee-W*W;return gt<0?a=0:(gt*=gt,a=gt*gt*this._dot3(this.grad3[we],G,ee,W)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,p;const x=(e+t+n+s)*l,m=Math.floor(e+x),g=Math.floor(t+x),v=Math.floor(n+x),M=Math.floor(s+x),y=(m+g+v+M)*c,b=m-y,w=g-y,_=v-y,S=M-y,A=e-b,R=t-w,P=n-_,D=s-S,z=A>R?32:0,L=A>P?16:0,V=R>P?8:0,q=A>D?4:0,G=R>D?2:0,ee=P>D?1:0,W=z+L+V+q+G+ee,Q=o[W][0]>=3?1:0,te=o[W][1]>=3?1:0,be=o[W][2]>=3?1:0,He=o[W][3]>=3?1:0,J=o[W][0]>=2?1:0,ge=o[W][1]>=2?1:0,we=o[W][2]>=2?1:0,Ce=o[W][3]>=2?1:0,fe=o[W][0]>=1?1:0,Fe=o[W][1]>=1?1:0,gt=o[W][2]>=1?1:0,ze=o[W][3]>=1?1:0,ct=A-Q+c,ut=R-te+c,Je=P-be+c,Jt=D-He+c,Ht=A-J+2*c,hn=R-ge+2*c,Tt=P-we+2*c,Xn=D-Ce+2*c,$t=A-fe+3*c,bn=R-Fe+3*c,wn=P-gt+3*c,Tn=D-ze+3*c,F=A-1+4*c,En=R-1+4*c,Mt=P-1+4*c,St=D-1+4*c,ce=m&255,Ut=g&255,Ie=v&255,ke=M&255,C=a[ce+a[Ut+a[Ie+a[ke]]]]%32,T=a[ce+Q+a[Ut+te+a[Ie+be+a[ke+He]]]]%32,k=a[ce+J+a[Ut+ge+a[Ie+we+a[ke+Ce]]]]%32,ne=a[ce+fe+a[Ut+Fe+a[Ie+gt+a[ke+ze]]]]%32,j=a[ce+1+a[Ut+1+a[Ie+1+a[ke+1]]]]%32;let se=.6-A*A-R*R-P*P-D*D;se<0?h=0:(se*=se,h=se*se*this._dot4(r[C],A,R,P,D));let le=.6-ct*ct-ut*ut-Je*Je-Jt*Jt;le<0?u=0:(le*=le,u=le*le*this._dot4(r[T],ct,ut,Je,Jt));let $=.6-Ht*Ht-hn*hn-Tt*Tt-Xn*Xn;$<0?f=0:($*=$,f=$*$*this._dot4(r[k],Ht,hn,Tt,Xn));let K=.6-$t*$t-bn*bn-wn*wn-Tn*Tn;K<0?d=0:(K*=K,d=K*K*this._dot4(r[ne],$t,bn,wn,Tn));let re=.6-F*F-En*En-Mt*Mt-St*St;return re<0?p=0:(re*=re,p=re*re*this._dot4(r[j],F,En,Mt,St)),27*(h+u+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class _i extends $g{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=UT(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Sn(this.width,this.height,{type:Mn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new mn({defines:Object.assign({},_l.defines),uniforms:Xs.clone(_l.uniforms),vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new tM,this.normalMaterial.blending=$n,this.pdMaterial=new mn({defines:Object.assign({},Sl.defines),uniforms:Xs.clone(Sl.uniforms),vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new mn({defines:Object.assign({},Ml.defines),uniforms:Xs.clone(Ml.uniforms),vertexShader:Ml.vertexShader,fragmentShader:Ml.fragmentShader,blending:$n}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new mn({uniforms:Xs.clone(Yr.uniforms),vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Jh,blendDst:ko,blendEquation:Vi,blendSrcAlpha:Kh,blendDstAlpha:ko,blendEquationAlpha:Vi}),this.blendMaterial=new mn({uniforms:Xs.clone(Th.uniforms),vertexShader:Th.vertexShader,fragmentShader:Th.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:H0,blendSrc:Jh,blendDst:ko,blendEquation:Vi,blendSrcAlpha:Kh,blendDstAlpha:ko,blendEquationAlpha:Vi}),this._fsQuad=new Cc(null),this._originalClearColor=new Me,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new vr;s.format=xs,s.type=gr,this.normalRenderTarget=new Sn(this.width,this.height,{minFilter:jt,magFilter:jt,type:Mn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Yg(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case _i.OUTPUT.Off:break;case _i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new zT,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Oa(s,e,e,fi,Kn);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}}_i.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const kT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class oo extends $g{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,o,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Sn(r,o,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Sn(r,o,{type:Mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=kT;this.highPassUniforms=Xs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xs.clone(Yr.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,premultipliedAlpha:!0,blending:Yh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new zt,this._fsQuad=new Cc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=oo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=oo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}oo.BlurDirectionX=new ae(1,0);oo.BlurDirectionY=new ae(0,1);class BT extends _i{constructor(e,t,n){super(e,t,4,4),this.skip=n,this.output=_i.OUTPUT.Off,this.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1,scale:1.25,samples:8}),this.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,samples:8});const s=this,r=s._overrideVisibility.bind(s);s._overrideVisibility=()=>{r();for(const o of this.skip())o.visible&&(o.visible=!1,s._visibilityCache.push(o))}}skip;get result(){return this.pdRenderTarget.texture}}const HT=new ae(1,0),GT=new ae(0,1);class VT extends oo{constructor(){super(new ae(4,4),.16,.35,1.5),this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius}quad=new Cc;draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}from(e,t){const n=this.materialHighPassFilter;n.uniforms.tDiffuse.value=t,n.uniforms.luminosityThreshold.value=this.threshold,this.draw(e,n,this.renderTargetBright);let s=this.renderTargetBright;this.separableBlurMaterials.forEach((r,o)=>{r.uniforms.colorTexture.value=s.texture,r.uniforms.direction.value=HT,this.draw(e,r,this.renderTargetsHorizontal[o]),r.uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,r.uniforms.direction.value=GT,this.draw(e,r,this.renderTargetsVertical[o]),s=this.renderTargetsVertical[o]}),this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}get result(){return this.renderTargetsHorizontal[0].texture}}const WT=()=>new mn({uniforms:{picture:{value:null},shade:{value:null},glow:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D picture, shade, glow; varying vec2 u;
    void main(){
      gl_FragColor = vec4(texture2D(picture, u).rgb, 1.0);
      #ifdef FULL
        gl_FragColor.rgb = gl_FragColor.rgb * texture2D(shade, u).rgb + texture2D(glow, u).rgb;
      #endif
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb; float d = length((u - 0.5) * vec2(1.0, 0.85)); // slightly darker corners, and shadows that lean blue rather than grey
      c *= 1.0 - smoothstep(0.45, 0.95, d) * 0.14; float l = dot(c, vec3(0.3, 0.59, 0.11)); c += vec3(0.0, 0.004, 0.02) * (1.0 - l) * (1.0 - l); gl_FragColor.rgb = c; }`});class XT{constructor(e,t,n,s){this.gl=e,this.scene=t,this.cam=n,this.shading=new BT(t,n,s),this.setFull(!0)}gl;scene;cam;rt=new Sn(4,4,{type:Mn,samples:4});shading;glow=new VT;quad=new Cc(WT());full=!0;setFull(e){this.full=e;const t=this.quad.material;t.defines=e?{FULL:1}:{},t.needsUpdate=!0}setSize(e,t){this.rt.setSize(e,t),this.shading.setSize(e>>1,t>>1),this.glow.setSize(e>>2,t>>2)}render(){const{gl:e,rt:t}=this,n=this.quad.material.uniforms;e.setRenderTarget(t),e.clear(),e.render(this.scene,this.cam),n.picture.value=t.texture,this.full&&(this.shading.render(e,t,t,0,!1),this.glow.from(e,t.texture),n.shade.value=this.shading.result,n.glow.value=this.glow.result),e.setRenderTarget(null),this.quad.render(e)}}function It(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const p=pm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Dt(o,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function qT(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=e*.5,d=Math.log10(1/e),p=Math.pow(10,d),x=f*p;for(let g=0;g<r;g++){const v=n?n.getX(g):g;let M="";for(let y=0,b=a.length;y<b;y++){const w=a[y],_=i.getAttribute(w),S=_.itemSize;for(let A=0;A<S;A++)M+=`${Math.trunc(_[u[A]](v)*p+x)},`}M in t?h.push(t[M]):(l.push(v),t[M]=o,h.push(o),o++)}const m=i.clone();for(const g in i.attributes)m.setAttribute(g,gm(i.attributes[g],l,c));for(const g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(v=>gm(v,l,c));return m.setIndex(h),m}function mm(i,e){if(e===gy)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Du||e===sg){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Du)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function gm(i,e,t=new Map){const n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize;let o=n?t.get(s):void 0;if(o===void 0){const l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}const a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}const Kg="float low = min(outgoingLight.r, min(outgoingLight.g, outgoingLight.b)); outgoingLight += low < 0.04 ? sqrt(low / 6.25) - low : 0.04;";function Yi(i){const e=new hi({color:i.color??16777215,map:i.map??null,vertexColors:!!i.vertexColors,side:i.doubleSided?an:bs});return e.defines={...i.face&&{FACE:1},...i.gloss&&{GLOSS:1}},e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <envmap_fragment>",`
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
      ${Kg}`)},e.customProgramCacheKey=()=>"toon",e}const Bu=(()=>{const i=new zt({color:2497574,side:Ln});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * clamp(-(modelViewMatrix * vec4(position, 1.0)).z * 0.0006, 0.0014, 0.009);`)},i})();function $f(i){const e=new Rt;e.setAttribute("position",i.geometry.attributes.position),i.geometry.index&&e.setIndex(i.geometry.index);const t=qT(e,1e-4);t.computeVertexNormals();const n=new Te(t,Bu);return n.name="line",i.add(n),i}function Jg(i,e,t,n,s){const r=new hi;return r.onBeforeCompile=o=>{Object.assign(o.uniforms,t,{air:{value:new Me(i)},fade:{value:e}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${n}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 air; uniform float fade;`).replace("#include <envmap_fragment>","outgoingLight = mix(diffuseColor.rgb * mix(vec3(0.66, 0.62, 0.74), vec3(1.0), smoothstep(0.0, 0.25, dot(normal, normalize(vec3(-0.5, 0.62, 0.55))))), air, fade); "+Kg)},r.customProgramCacheKey=()=>`distant${s.length}`,r}const xn=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],xm=(i,e)=>{const t=i.map(xn),n=e?xn(e):null;return s=>n&&s.strip===1?n:t[s.face%t.length]},kr=xn("#f3f1ea"),ao={classic:{title:"Classic",panels:!0,color:i=>i.strip===1?[240,238,230]:(i.face+(i.up?0:1))%2?[28,62,128]:[238,190,48]},neon:{title:"Neon",panels:!0,color:xm(["#d8f51d"],"#c3e60f")},blaze:{title:"Blaze",panels:!0,color:i=>i.strip===1?xn("#ffd23f"):(i.face+(i.up?0:1))%2?xn("#e8361e"):xn("#ff7a1a")},retro:{title:"Retro",panels:!0,color:xm(["#f1ead8","#ece3cd","#f6f0e2"])},beach:{title:"Beach",panels:!1,color:i=>{if(Math.abs(i.d[1])>.955)return kr;const e=Math.floor((Math.atan2(i.d[2],i.d[0])/Math.PI+1)/2*6)%6;return[kr,xn("#e5352b"),kr,xn("#ffc81f"),kr,xn("#1f8fd6")][e]}},galaxy:{title:"Galaxy",panels:!0,color:i=>i.strip===1?xn("#f4e9ff"):(i.face+(i.up?0:1))%2?xn("#7a3ff2"):xn("#19c7c1")},stars:{title:"Stars",panels:!0,color:i=>{if(i.face!==1&&i.strip!==1)return i.strip===0?xn("#d42a30"):kr;if(i.face!==1)return xn("#2350a8");const e=Math.atan2(i.v,i.u),t=Math.hypot(i.u,i.v),n=(e/(Math.PI*2)*5%1+1)%1;return t<.34+.44*Math.abs(n*2-1)**1.6?kr:xn("#2350a8")}},melon:{title:"Melon",panels:!1,color:i=>{const e=Math.atan2(i.d[2],i.d[0]);return Math.sin(e*9+Math.sin(i.d[1]*14)*.5+Math.sin(i.d[1]*31+e*3)*.25)>.25?xn("#2f8f3e"):xn("#b9ec6a")}}};function $T(i){const e=i.map(Math.abs),t=e[0]>=e[1]&&e[0]>=e[2]?0:e[1]>=e[2]?1:2,n=Math.atan(i[(t+1)%3]/e[t])/(Math.PI/4),s=Math.atan(i[(t+2)%3]/e[t])/(Math.PI/4),r=(n+1)*1.5%1;return{d:i,face:t,up:i[t]>0,strip:Math.min(2,Math.floor((n+1)*1.5)),u:n,v:s,edge:Math.min(Math.min(r,1-r)/1.5,1-Math.abs(s),1-Math.abs(n))}}const Zg=(i,e)=>{const t=$T(e),n=i.panels?Math.min(1,t.edge/.035):1;return{c:i.color(t),seam:n}},Eh=new Map;function Ql(i="classic"){if(Eh.has(i))return Eh.get(i);const e=1024,t=512,n=document.createElement("canvas");n.width=e,n.height=t;const s=n.getContext("2d"),r=s.createImageData(e,t),o=ao[i];for(let c=0;c<t;c++)for(let h=0;h<e;h++){const u=h/e*Math.PI*2,f=(c+.5)/t*Math.PI,d=(c*e+h)*4,{c:p,seam:x}=Zg(o,[-Math.cos(u)*Math.sin(f),Math.cos(f),Math.sin(u)*Math.sin(f)]),m=.5+.5*Math.min(1,x*1.6);for(let g=0;g<3;g++)r.data[d+g]=p[g]*m;r.data[d+3]=255}s.putImageData(r,0,0);const a=new po(n);a.colorSpace=Wt,a.anisotropy=16;const l=Yi({map:a});return Eh.set(i,l),l}function jg(i,e){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),s=n.createImageData(e,e),r=e/2-1,[o,a,l,c]=[Math.cos(.5),Math.sin(.5),Math.cos(-.45),Math.sin(-.45)];for(let h=0;h<e;h++)for(let u=0;u<e;u++){const f=(u+.5-e/2)/r,d=-(h+.5-e/2)/r,p=Math.hypot(f,d);if(p>1.02)continue;const x=Math.sqrt(Math.max(0,1-p*p)),m=d*o-x*a,g=d*a+x*o,v=[f*l+g*c,m,-f*c+g*l],M=Math.hypot(...v)||1,{c:y,seam:b}=Zg(ao[i],v.map(A=>A/M)),w=.42+.68*Math.max(0,f*-.35+d*.7+x*.62),_=60*Math.max(0,f*-.3+d*.55+x*.78)**40,S=(h*e+u)*4;for(let A=0;A<3;A++)s.data[S+A]=Math.min(255,y[A]*(.6+.4*b)*w+_);s.data[S+3]=255*Math.min(1,Math.max(0,(1.02-p)*r*.8))}return n.putImageData(s,0,0),t}const Pt={x:19,front:24,back:23,y:12.5},Wi=(i,e=.8,t=0)=>new Qs({color:i,roughness:e,metalness:t});let vm=42;const Ft=()=>(vm=vm*16807%2147483647)/2147483647;function Bn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function zn(i){const e=new po(i);return e.colorSpace=Wt,e.anisotropy=16,e}const _r='"Helvetica Neue", Arial, sans-serif';function Pc(i,e,t,n,s){i.save(),i.translate(e,t),i.strokeStyle=s,i.lineWidth=n*.09,i.lineCap="round",i.beginPath(),i.arc(0,0,n,0,Math.PI*2),i.stroke(),i.clip();for(let r=0;r<3;r++){i.rotate(Math.PI*2/3);for(const o of[0,.34,.68])i.beginPath(),i.moveTo(o*n*.5,-o*n*.85),i.quadraticCurveTo(n*(.35+o*.5),-n*(.55+o*.4),n*1.05,-n*(.25+o)),i.stroke()}i.restore()}const ec={w:26,d:32};function YT(i){const[t,n]=Bn(ec.w*96,ec.d*96),s=t.width,r=t.height,o=.12*96,a=["#dcae78","#d8a870","#e0b47f"],l=i.width*96,c=i.halfLength*2*96,h=(s-l)/2,u=(r-c)/2;for(let d=0;d<s;d+=o)for(let p=-Ft()*2.34*96;p<r;){const x=(1.4+Ft()*2)*96;n.fillStyle=a[Math.floor(Ft()*3)],n.fillRect(d,p,o+1,x),n.fillStyle="rgba(140,88,48,.32)",n.fillRect(d,p,o,.0117*96),n.fillRect(d,p,.0094*96,x),p+=x}n.fillStyle="rgba(66,112,124,.94)",n.beginPath(),n.rect(0,0,s,r),n.rect(h,u,l,c),n.fill("evenodd"),n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(235,243,250,.8)",n.font=`800 ${.95*96}px ${_r}`;for(const d of[u-2.1*96,u+c+2.1*96])n.fillText("VOLLEYMYBALLS",s/2,d,l*.98);for(const d of[h-2.1*96,h+l+2.1*96])Pc(n,d,r/2,.95*96,"rgba(235,243,250,.75)");const f=.05*96;return n.strokeStyle="#f6f6f2",n.lineWidth=f,n.strokeRect(h+f/2,u+f/2,l-f,c-f),n.fillStyle="#f6f6f2",n.fillRect(h,r/2-f/2,l,f),zn(t)}class KT{mesh;target=new Sn(4,4,{type:Mn,samples:0});cam=new Fn;matrix=new Be;strength={value:1};constructor(e){const t=new Qs({map:YT(e),roughness:.8,envMapIntensity:.5});t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tMirror:{value:this.target.texture},mMirror:{value:this.matrix},uMirror:this.strength}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mMirror; varying vec4 vMirror;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMirror = mMirror * modelMatrix * vec4(position, 1.0);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMirror; uniform float uMirror; varying vec4 vMirror;`).replace("#include <opaque_fragment>",`
          if (uMirror > 0.0) { vec2 mu = vMirror.xy / vMirror.w; vec3 mir = vec3(0.0); float mw = 0.0;
          for (int i = -1; i <= 1; i++) for (int j = -2; j <= 2; j++) { // varnish blurs more up-down than sideways
            float w = exp(-float(i * i) * 0.95 - float(j * j) * 0.45);
            mir += min(texture2D(tMirror, mu + vec2(float(i) * 0.0021, float(j) * 0.006)).rgb, vec3(6.0)) * w; mw += w; }
          float fr = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0);
          outgoingLight += mir / mw * (0.05 + 0.34 * fr) * uMirror; }
          #include <opaque_fragment>`)},this.mesh=new Te(new Vt(ec.w,ec.d).rotateX(-Math.PI/2),t),this.mesh.receiveShadow=!0}resize(e,t){this.target.setSize(Math.max(4,Math.round(e/3)),Math.max(4,Math.round(t/3)))}render(e,t,n,s,r){if(this.strength.value=r?1:0,!r)return;n.updateMatrixWorld();const o=n.matrixWorld.elements,a=this.cam;a.position.set(o[12],-o[13],o[14]),a.up.set(o[4],-o[5],o[6]),a.lookAt(o[12]-o[8],-o[13]+o[9],o[14]-o[10]),a.updateMatrixWorld(),a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrix.elements[8]*=-1,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);const l=s.map(h=>h.visible);s.forEach(h=>h.visible=!1),this.mesh.visible=!1;const c=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.target),e.clear(),e.render(t,a),e.setRenderTarget(null),e.shadowMap.autoUpdate=c,this.mesh.visible=!0,s.forEach((h,u)=>h.visible=l[u])}}class Yf{group=new yn;sheet;geo;hits=[];still=!0;constructor(e,t={tape:15987695,mesh:1711392,pad:1520986}){const n=e.width+1,s=et.netDepth,[r,o]=Bn(64,64);o.strokeStyle="#fff",o.lineWidth=5,o.strokeRect(0,0,64,64);const a=zn(r);a.wrapS=a.wrapT=Wn,a.repeat.set(n*10,s*10),this.geo=new Vt(n,s,60,8);const l=new Te(this.geo,new Qs({map:a,color:t.mesh,transparent:!0,side:an,depthWrite:!1,roughness:.9}));l.position.y=et.netHeight-s/2,l.renderOrder=2,this.group.add(l),this.sheet=l;const c=(f,d,p)=>{const x=$f(new Te(It(f),Yi({color:d})));return x.castShadow=p,this.group.add(x),x},h=f=>[f(-1),f(1)],u=f=>f*(n/2+.12);c([[et.netHeight-.035,.07],[et.netHeight-s,.05]].map(([f,d])=>new dt(n,d,.012).translate(0,f,0)),t.tape,!0),c(h(f=>new dt(.05,s,.014).translate(f*e.width/2,et.netHeight-s/2,0)),t.tape,!1);for(const f of[0,1])c([-1,1].flatMap(d=>Array.from({length:9},(p,x)=>new _n(.008,.008,.1,8).translate(d*e.width/2,et.netHeight-.95+(x*2+1-f)*.1,.01))),f?13642274:16119285,!1);for(const f of[c(h(d=>new _n(.045,.045,2.62,20).translate(u(d),1.31,0)),11450562,!0),c(h(d=>new _n(.13,.13,1.9,24).translate(u(d),.95,0)),t.pad,!0),c(h(d=>new _n(.2,.24,.05,24).translate(u(d),.025,0)),3817544,!0)])f.receiveShadow=!0}hit(e,t,n){this.hits.push({x:e,y:t-et.netHeight+et.netDepth/2,t:0,a:Math.min(.3,n*.016)}),this.still=!1}update(e){if(this.still)return;this.hits.forEach(s=>s.t+=e),this.hits=this.hits.filter(s=>s.t<1.6);const t=this.geo.attributes.position,n=et.netDepth/2;for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s);let a=0;for(const l of this.hits){const c=Math.hypot(r-l.x,(o-l.y)*1.4);a-=l.a*Math.exp(-l.t*3.2-c*1.5)*Math.cos(l.t*15-c*4)*Math.min(1,l.t*18)*(1-(o/n)**4*.8)}t.setZ(s,a)}t.needsUpdate=!0,this.geo.computeVertexNormals(),this.still=this.hits.length===0}}const Qg=i=>({x:-i.width/2-1.35,y:1.05}),Io=new wt,ex=(i,e,t,n)=>{Io.position.set(t.x,t.y,t.z),Io.rotation.y=t.r,Io.scale.setScalar(n),Io.updateMatrix(),i.setMatrixAt(e,Io.matrix)};function tx(i,e,t,n=4874096,s=.3){const r=[],o=(M,y)=>M.setAttribute("arm",new Dt(new Float32Array(M.attributes.position.count).fill(y),1)),a=M=>[-1,1].map(M),l=It([o(new _n(.17,.135,.46,8,1,!0).scale(1.05,1,.66).translate(0,.3,0),0),...a(M=>o(new Ti(.075,6,4).scale(1.5,.8,1).translate(M*.125,.515,0),0)),...a(M=>o(new jo(.047,.22,1,5).rotateX(.3).rotateZ(M*.12).translate(M*.215,.37,.03),1)),...a(M=>o(new _n(.036,.042,.25,5,1,!0).rotateX(1.25).rotateY(-M*.3).translate(M*.2,.23,.15),1))]),c=It([...a(M=>o(new jo(.08,.32,1,5).rotateX(1.5).translate(M*.1,.07,.22),0)),...a(M=>o(new _n(.062,.052,.4,5,1,!0).translate(M*.11,-.16,.43),0))]),h=It([o(new Ti(.108,10,8).scale(.92,1.14,.98).translate(0,.735,.022),0),o(new _n(.045,.055,.12,5,1,!0).translate(0,.59,0),0),...a(M=>o(new Ti(.036,5,3).scale(.9,.8,1.3).translate(M*.16,.19,.28),1))]),u=It(a(M=>o(new dt(.022,.03,.012).translate(M*.036,.735,.122),0))),f=()=>new Ti(.128,9,5,0,Math.PI*2,0,1.8).scale(.95,1.1,1.02).rotateX(-.42).translate(0,.762,-.004),d=o(f(),0),p=It([o(f(),0),o(new jo(.1,.14,1,7).scale(1.1,1,.6).translate(0,.65,-.065),0)]),x={shirt:[14209992,6055539,9412782,11573874,8032126,5599372,9795718,13222064,4541528,8094605,12947306],legs:[4148322,3554117,6707534,5070712,8619916],skin:[15318426,13802614,10513482,7622715,15780266],hair:[3090216,4403755,7032118,10123858,2763315,8815231]},m=i.map(M=>{const y=Ft()<.34?M.side<0||M.side===0&&M.x<0?11883340:5209522:null,b=.94+Ft()*.08;return{q:M,fan:y,dim:b,size:.92+Ft()*.16,long:Ft()<.42}}),g=(M,y,b)=>{const w=Jg(n,s,{uT:e,uE:t},"uniform float uT, uE; attribute float arm;",`
            float id = instanceMatrix[3].x * 7.13 + instanceMatrix[3].z * 3.71 + instanceMatrix[3].y * 5.3;
            float up = smoothstep(0.08, 0.45, uE) * step(0.3, fract(id * 1.7)), beat = sin(uT * (7.0 + fract(id) * 3.0) + id);
            if (arm > 0.5) {
              float a = -up * (2.35 + 0.3 * beat), ca = cos(a), sa = sin(a);
              vec2 q = transformed.yz - vec2(0.5, 0.0);
              transformed.yz = vec2(q.x * ca - q.y * sa, q.x * sa + q.y * ca) + vec2(0.5, 0.0);
            }
            transformed.y += max(0.0, beat) * 0.2 * uE * step(0.3, fract(id * 1.7));
            transformed.x += sin(uT * (0.5 + fract(id * 2.3) * 0.5) + id) * 0.025 * position.y;`),_=new Zs(M,w,y.length);_.frustumCulled=!1,r.push(_),y.forEach((S,A)=>{ex(_,A,S.q,S.size),_.setColorAt(A,new Me(b(S)).multiplyScalar(S.dim))})},v=M=>M[Math.floor(Ft()*M.length)];return g(l,m,M=>M.fan??v(x.shirt)),g(c,m,()=>v(x.legs)),g(h,m,()=>v(x.skin)),g(u,m,()=>4862502),g(d,m.filter(M=>!M.long),()=>v(x.hair)),g(p,m.filter(M=>M.long),()=>v(x.hair)),r}function nx(){const[i,e]=Bn(4096,128);e.fillStyle="#27435f",e.fillRect(0,0,4096,128);for(let t=0;t<4;t++){const n=t*1024;t%2===1&&(e.fillStyle="#a34a42",e.fillRect(n,0,1024,128)),e.fillStyle="#f2b84b";for(let r=0;r<4;r++){const o=n+30+r*34;e.beginPath(),e.moveTo(o,20),e.lineTo(o+20,20),e.lineTo(o+48,64),e.lineTo(o+20,108),e.lineTo(o,108),e.lineTo(o+28,64),e.fill()}e.fillStyle="#f4f7fa",e.font=`800 82px ${_r}`,e.textAlign="left",e.textBaseline="middle",e.fillText("VOLLEYMYBALLS",n+200,69,690),Pc(e,n+955,64,42,"#f4f7fa")}return i}function ix(i,e,t){const n=Qg(i),s=(o,a,l,c,h,u)=>new dt(o,a,l).translate(c,h,u),r=n.x;t.push(s(.62,.06,.6,r,n.y-.03,0),s(.1,.9,.56,r+.33,.62,0));for(const o of[-1,1])for(const a of[-1,1])e.push(s(.045,a<0||o<0?n.y+.95:n.y,.045,r+o*.29,(a<0||o<0?n.y+.95:n.y)/2,a*.28));e.push(s(.6,.04,.04,r,n.y+.93,-.28),s(.04,.04,.56,r-.29,n.y+.93,0));for(const o of[.3,.62,.94])e.push(s(.5,.04,.08,r,o,.3))}class sx{group=new yn;board;constructor(){const[e,t]=Bn(1536,576),n=zn(e);this.board={g:t,t:n,last:""};const s=new Te(new Vt(9.6,3.6),new zt({map:n,color:14211288}));s.position.z=.22;const r=new Te(new dt(10,4,.4),Wi(1185565,.4,.4));this.group.add(r,s)}show(e,t,n){const s=e+t+n,{g:r,t:o}=this.board;if(s===this.board.last)return;this.board.last=s,r.fillStyle="#22354b",r.fillRect(0,0,1536,576),r.textAlign="center",r.textBaseline="middle";const a=(c,h,u,f,d,p=1400)=>{r.fillStyle=d,r.font=`800 ${f}px ${_r}`,r.fillText(c,h,u,p)};r.fillStyle="#f2b84b",r.fillRect(0,0,1536,112),a(e.toUpperCase(),768,60,78,"#0b1a2e");const l=/^(\d+) - (\d+)$/.exec(t);if(l)for(const[c,h]of["#b5312e","#3a72b4"].entries()){const u=60+c*728;r.fillStyle=h,r.fillRect(u,150,688,320),a(l[c+1],u+344,320,300,"#fff")}else a(t,768,310,270,"#fff");a(n,768,526,56,"#b9cbdc"),o.needsUpdate=!0}}class JT{constructor(e){this.court=e,this.floor=new KT(e),this.net=new Yf(e);const t=this.group;t.add(this.floor.mesh,this.net.group);const n=new Te(new Vt(Pt.x*2,60).rotateX(-Math.PI/2),Wi(4020840,.9));n.position.y=-.02,n.receiveShadow=!0,t.add(n),this.shell(),this.roof(),this.stands(),this.board.group.position.set(0,8.5,-24+.4),t.add(this.board.group),this.far=t.children.filter(s=>s!==this.floor.mesh&&s!==this.net.group&&s!==n),this.boards(),this.courtside(),t.traverse(s=>{s.updateMatrix(),s.matrixAutoUpdate=!1})}court;mood={sky:3360602,fog:[5993606,30,110],exposure:.92,env:.6,key:{color:16773338,power:2.3,at:[.8,14,1.5]},fills:[[-12,9,10,1.1,15134463],[9,9,-12,1.2,16773080]],hemi:[15003384,11569762,.9],marks:{main:16777215,guide:8381338},officials:4,sand:!1,crowd:!0};group=new yn;floor;net;time={value:0};excite={value:0};crowd=[];far=[];scroll=[];board=new sx;cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}update(e){this.time.value+=e;for(const t of this.scroll)t.offset.x=(t.offset.x+e*.012*t.repeat.x)%1;this.excite.value*=Math.exp(-e*.9),this.net.update(e)}shell(){const e=this.group,t=Pt.y+1,n=Pt.front+Pt.back,s=(f,d)=>{const p=1024/t,x=2048,m=x/f,[g,v]=Bn(x,1024),M=b=>1024-b*p,y=v.createLinearGradient(0,M(t),0,M(5.6));y.addColorStop(0,"#4c6676"),y.addColorStop(1,"#678594"),v.fillStyle=y,v.fillRect(0,0,x,1024),v.fillStyle="#5f5355",v.fillRect(0,M(5.6),x,1024),v.fillStyle="rgba(40,30,40,.22)";for(let b=0;b<f;b+=.9)v.fillRect(b*m,M(5.5),3,1024);v.fillStyle="#d9b98a",v.fillRect(0,M(5.72),x,.16*p),v.fillStyle="rgba(40,56,72,.35)";for(let b=5;b<f;b+=5)v.fillRect(b*m-3,0,6,M(5.72));if(d)for(let b=1.05;b<f-3.5;b+=5){v.fillStyle="#3d5363",v.fillRect((b-.12)*m,M(11.9+.12),(2.9+.24)*m,(11.9-9.9+.24)*p);const A=v.createLinearGradient(0,M(11.9),0,M(9.9));A.addColorStop(0,"#a9cbdc"),A.addColorStop(1,"#f3dcb4"),v.fillStyle=A,v.fillRect(b*m,M(11.9),2.9*m,(11.9-9.9)*p),v.fillStyle="#3d5363";for(const R of[1,2])v.fillRect((b+2.9*R/3-.05)*m,M(11.9),.1*m,(11.9-9.9)*p);v.fillRect(b*m,M(10.95),2.9*m,.08*p)}return new zt({map:zn(g)})},r=(f,d,p,x,m)=>{const g=new Te(new Vt(f,t),s(f,m));g.position.set(d,t/2,p),g.rotation.y=x,e.add(g)};r(Pt.x*2,0,-24,0,!1),r(Pt.x*2,0,Pt.back,Math.PI,!1),r(n,-19,-.5,Math.PI/2,!0),r(n,Pt.x,-.5,-Math.PI/2,!0);const[o,a]=Bn(512,384);a.fillStyle="#0c131c",a.fillRect(0,0,512,384);for(const f of[26,262]){const d=a.createLinearGradient(0,70,0,384);d.addColorStop(0,"#5a6f86"),d.addColorStop(1,"#33424f"),a.fillStyle=d,a.fillRect(f,78,224,306),a.fillStyle="#b9d2e6",a.fillRect(f+72,116,80,110),a.fillStyle="#c9d0d6",a.fillRect(f+20,262,184,12)}a.fillStyle="#0f8a4b",a.fillRect(186,12,140,52),a.fillStyle="#eafff2",a.font=`800 40px ${_r}`,a.textAlign="center",a.textBaseline="middle",a.fillText("EXIT",256,40);const l=new zt({map:zn(o),color:11579568});for(const[f,d,p]of[[-9,Pt.back-.05,Math.PI],[9,Pt.back-.05,Math.PI],[-15,-24+.05,0],[15,-24+.05,0]]){const x=new Te(new Vt(3.2,2.4),l);x.position.set(f,1.2,d),x.rotation.y=p,e.add(x)}const[c,h]=Bn(2048,256);h.fillStyle="#e9eff5",h.font=`800 210px ${_r}`,h.textAlign="center",h.textBaseline="middle",h.fillText("VOLLEYMYBALLS",1024,136,2e3);const u=new Te(new Vt(18,2.25),new hi({map:zn(c),transparent:!0}));u.position.set(0,7.8,Pt.back-.06),u.rotation.y=Math.PI,e.add(u)}roof(){const e=this.group,t=Pt.front+Pt.back,[n,s]=Bn(64,8),r=s.createLinearGradient(0,0,64,0);[["0","#4b6070"],[".48","#4b6070"],[".52","#40535f"],[".96","#40535f"],["1","#4b6070"]].forEach(([x,m])=>r.addColorStop(+x,m)),s.fillStyle=r,s.fillRect(0,0,64,8);const o=zn(n);o.wrapS=o.wrapT=Wn,o.repeat.set(76,1);const a=new Te(new Vt(Pt.x*2,t).rotateX(Math.PI/2),new zt({map:o}));a.position.set(0,Pt.y+.85,-.5),e.add(a);const l=[],c=[];for(let x=-20;x<=20;x+=5){for(const m of[Pt.y+.1,Pt.y-1])for(const g of[-.16,.16])l.push(new dt(Pt.x*2,.09,.09).translate(0,m,x+g));for(let m=0,g=-19;g<Pt.x;g+=1.4,m++)l.push(new dt(.055,1.5,.055).rotateZ(m%2?.82:-.82).translate(g+.7,Pt.y-.45,x))}for(let x=-15;x<=15;x+=5)l.push(new dt(.07,.07,t).translate(x,Pt.y+.2,-.5));for(const x of[-1,1]){c.push(new _n(.5,.5,t,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,Pt.y-.4,-.5));for(let m=-21;m<22;m+=1.75)c.push(new _n(.53,.53,.07,20,1,!0).rotateX(Math.PI/2).translate(x*11.6,Pt.y-.4,m))}e.add(new Te(It(l),new zt({color:8229793})),new Te(It(c),Yi({color:9413550})));const h=[],u=[];for(const x of[-10,-5,0,5,10])for(const m of[-7.5,-2.5,2.5,7.5]){for(const g of[-.45,.45])h.push(new dt(.8,.05,.62).translate(m+g,Pt.y-1.24,x));u.push(new dt(1.95,.2,.84).translate(m,Pt.y-1.1,x))}e.add(new Te(It(h),new zt({color:new Me(1.9,1.8,1.6)})),new Te(It(u),new zt({color:3820633})));const f=[["#a34a42","#f0d9ae"],["#3f688f","#e6e9ea"],["#cfa865","#3a4657"]].map(([x,m])=>{const[g,v]=Bn(256,512);return v.fillStyle=x,v.fillRect(0,0,256,512),v.fillStyle=m,v.fillRect(0,0,256,14),v.beginPath(),v.moveTo(0,400),v.lineTo(256,320),v.lineTo(256,360),v.lineTo(0,440),v.fill(),v.beginPath(),v.moveTo(0,460),v.lineTo(256,380),v.lineTo(256,396),v.lineTo(0,476),v.fill(),Pc(v,128,170,82,m),new zt({map:zn(g),side:an})}),d=[[],[],[]];let p=0;for(const x of[-1,1])for(let m=-17.5;m<=17.5;m+=5)d[p++%3].push(new Vt(1.5,3).rotateY(-x*Math.PI/2).translate(x*(Pt.x-.5),8.3,m));for(const x of[-13.5,-10.5,10.5,13.5])d[p++%3].push(new Vt(1.5,3).translate(x,8.3,-24+.5));d.forEach((x,m)=>e.add(new Te(It(x),f[m])))}boards(){const e=this.group,t=nx(),n=[],s=(r,o,a,l)=>{const c=zn(t);c.wrapS=Wn,c.repeat.x=r/26,this.scroll.push(c);const h=new Te(new Vt(r,.76),new zt({map:c}));h.position.set(o,.44,a),h.rotation.y=l,h.translateZ(.07),e.add(h),n.push(new dt(r+.06,.86,.12).rotateY(l).translate(o,.43,a))};s(16.4,0,-this.court.halfLength-5,0);for(const r of[-1,1])s(26,r*(this.court.width/2+4.6),0,-r*Math.PI/2);e.add(new Te(It(n),Yi({color:2898763})))}stands(){const e=[],t=[],n=[],s=[],r=[],o=[],h=new I(0,1,0),u=.95,f=(v,M,y,b)=>{const w=(S,A,R,P,D,z,L)=>S.push(new dt(A,R,P).translate(D,z,L).rotateY(y)),_=[];for(let S=-v/2+3.75;S<v/2;S+=7.5)_.push(S);w(e,v,u,.3,0,u/2,-(M-.95)),w(e,v,.1,.7,0,u-.05,-(M-.6));for(const S of[.42,.85])w(s,v,.035,.035,0,u+S,-(M-.95));for(let S=-v/2;S<=v/2+.01;S+=v/Math.round(v/1.9))w(s,.035,.87,.035,S,u+.43,-(M-.95));for(let S=0;S<9;S++){const A=u+.46*(S+1)-.3,R=-(M+S*.82);w(e,v,A,.82,0,A/2,R),w(t,v,.05,.03,0,A-.02,R+.82/2+.01);for(const P of _)w(n,.95,.46/2,.82/2,P,A+.46/4,R-.82/4),w(n,.95,.02,.82/2,P,A+.01,R+.82/4);for(let P=-v/2+.4;P<v/2-.3;P+=.6){if(_.some(z=>Math.abs(P-z)<.72))continue;const D=(z,L,V,q)=>{const G=new I(P+z,A+L,R+V).applyAxisAngle(h,y);return{x:G.x,y:G.y,z:G.z,r:y+q,row:S,side:b}};r.push(D(0,0,-.08,0)),Ft()>.13&&o.push(D((Ft()-.5)*.1,.4,-.08,(Ft()-.5)*.5))}}};f(22,this.court.halfLength+6.6,0,0),f(34,this.court.width/2+6.2,Math.PI/2,-1),f(34,this.court.width/2+6.2,-Math.PI/2,1);const d=(v,M)=>this.group.add(new Te(It(v),M)),p=v=>Yi({color:v});d(e,p(5927040)),d(t,p(9413550)),d(n,p(9675948)),d(s,p(12832210));const x=It([new dt(.48,.05,.42).translate(0,.38,.06),new dt(.48,.44,.05).rotateX(-.16).translate(0,.62,-.19),new dt(.07,.38,.2).translate(0,.19,-.05)]),m=new Zs(x,Jg(4874096,.3,{},"",""),r.length);m.frustumCulled=!1,this.crowd.push(m),this.group.add(m),r.forEach((v,M)=>{ex(m,M,v,1),m.setColorAt(M,new Me(4876934).multiplyScalar(.94+Ft()*.08))});const g=tx(o,this.time,this.excite);this.crowd.push(...g),this.group.add(...g)}courtside(){const e=this.group,t=this.court.width/2,n=(p,x)=>{const m=$f(new Te(It(p),Yi({color:x})));m.castShadow=!0,e.add(m)},s=(p,x,m,g,v,M)=>new dt(p,x,m).translate(g,v,M),r=[],o=[],a=[],l=[];ix(this.court,r,o);const c=t+3.95;o.push(s(.6,.72,2.6,c,.37,0)),l.push(s(.7,.04,2.7,c,.75,0)),a.push(s(.03,.24,.36,c-.05,.9,-.55),s(.24,.02,.36,c+.1,.78,-.55),s(.1,.2,.5,c-.1,.87,.5));for(const p of[-1,1])for(let x=0;x<4;x++){const m=p*(3.6+x*.62);(p>0?a:o).push(s(.44,.05,.46,c,.45,m),s(.05,.42,.46,c+.22,.7,m));for(const g of[-.18,.18])for(const v of[-.19,.19])r.push(s(.03,.44,.03,c+g,.22,m+v));x%2&&l.push(new _n(.035,.035,.2,10).translate(c-.3,.1,m))}const h=-t-3.7,u=-6.4;for(const p of[-.38,.38])for(const x of[-.3,.3])r.push(s(.03,.95,.03,h+p,.52,u+x));for(const p of[.45,.95]){for(const x of[-.3,.3])r.push(s(.78,.03,.03,h,p,u+x));for(const x of[-.38,.38])r.push(s(.03,.03,.62,h+x,p,u))}o.push(s(.76,.03,.6,h,.44,u));const f=new Zs(new Ti(.105,20,14),Ql(),11),d=new wt;for(let p=0;p<11;p++){const x=p<6?0:1,m=p-x*6;d.position.set(h-.24+m%3*.23,.57+x*.18,u-.12+Math.floor(m/3)*.23+x*.05),d.rotation.set(p,p*2,p*3),d.updateMatrix(),f.setMatrixAt(p,d.matrix)}e.add(f),n(r,11845574),n(o,3496316),n(a,3817290),n(l,15330282)}}const ym=-34,Ah=12375780;function Os(i){const e=Array.from({length:i*i},Ft),t=(s,r)=>e[(r%i+i)%i*i+(s%i+i)%i],n=s=>s*s*(3-2*s);return(s,r)=>{const o=Math.floor(s),a=Math.floor(r),l=n(s-o),c=n(r-a);return(t(o,a)*(1-l)+t(o+1,a)*l)*(1-c)+(t(o,a+1)*(1-l)+t(o+1,a+1)*l)*c}}class hr{static N=160;points;pos=new Float32Array(hr.N*3);vel=new Float32Array(hr.N*3);left=new Float32Array(hr.N);next=0;busy=!1;constructor(){this.pos.fill(-50);const e=new Rt;e.setAttribute("position",new Dt(this.pos,3)),this.points=new yg(e,new Ff({color:14467216,size:.05,transparent:!0,opacity:.85,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3}add(e,t,n){for(let s=0,r=Math.round(10+n*34);s<r;s++){const o=this.next++%hr.N,a=Math.random()*Math.PI*2,l=Math.random()*1.5*(.4+n);this.pos.set([e+Math.cos(a)*.1,.02,t+Math.sin(a)*.1],o*3),this.vel.set([Math.cos(a)*l,(.6+Math.random()*1.9)*(.5+n),Math.sin(a)*l],o*3),this.left[o]=1}this.busy=!0}update(e){if(!(!this.busy||e<=0)){this.busy=!1;for(let t=0;t<hr.N;t++)if(!(this.left[t]<=0)){this.busy=!0,this.left[t]-=e,this.vel[t*3+1]-=9.8*e;for(let n=0;n<3;n++)this.pos[t*3+n]+=this.vel[t*3+n]*e;this.pos[t*3+1]<0&&(this.left[t]=0,this.pos[t*3+1]=-50)}this.points.geometry.attributes.position.needsUpdate=!0}}}class Kf{constructor(e){this.size=e,this.net=new Yf(e,Kf.LOOK);const t=this.group;t.add(this.net.group),this.skyAndSea(),this.sand(),this.palms(),this.shoreLife(),this.stands(),this.far=t.children.filter(n=>n!==this.net.group),this.court(),t.add(this.spray.points),this.far.push(this.spray.points)}size;group=new yn;net;static LOOK={tape:15909424,mesh:2106924,pad:1462412};floor=null;crowd=[];far=[];mood={sky:5216207,fog:[Ah,60,420],exposure:.86,env:.62,key:{color:16773590,power:3.5,at:[2.6,14,3.2]},fills:[[-10,8,12,.55,13624575],[6,6,-14,.6,15003903]],hemi:[12573951,14860428,.75],marks:{main:864087,guide:686666},officials:2,sand:!0,crowd:!0};time={value:0};excite={value:0};board=new sx;spray=new hr;update(e){this.time.value+=e,this.excite.value*=Math.exp(-e*.9),this.net.update(e),this.spray.update(e)}cheer(e){this.excite.value=Math.max(this.excite.value,e)}scoreboard(e,t,n){this.board.show(e,t,n)}puff(e,t,n){this.spray.add(e,t,n)}skyAndSea(){const[e,t]=Bn(2048,1024),n=t.createLinearGradient(0,0,0,512);[[0,"#1d64ad"],[.45,"#3f8cc9"],[.8,"#86bde0"],[1,"#cfe5ef"]].forEach(([f,d])=>n.addColorStop(f,d)),t.fillStyle=n,t.fillRect(0,0,2048,1024);const s=t.getImageData(0,300,2048,212),r=Os(16),o=Os(32),a=Os(64),l=Os(128);for(let f=0;f<212;f++)for(let d=0;d<2048;d++){const p=d/128,x=f/128*2.6,m=r(p,x)*.52+o(p*2,x*2)*.26+a(p*4,x*4)*.14+l(p*8,x*8)*.08,g=Yn.smoothstep(f,40,130)*(1-Yn.smoothstep(f,188,212)),v=Yn.smoothstep(m,.54,.7)*g*.85,M=(f*2048+d)*4;for(let y=0;y<3;y++)s.data[M+y]+=([250,251,252][y]-(1-Yn.smoothstep(m,.56,.78))*14-s.data[M+y])*v}t.putImageData(s,0,300);const c=new Te(new Ti(640,48,24),new zt({map:zn(e),side:Ln,fog:!1}));this.group.add(c);const h=new Te(new Vt(1300,640).rotateX(-Math.PI/2).translate(0,0,ym-316),new mn({transparent:!0,uniforms:{uT:this.time,haze:{value:new Me(Ah)}},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`varying vec3 vP; uniform float uT; uniform vec3 haze;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec3 v = cameraPosition - vP; float dist = length(v); v /= dist; float d = ${ym.toFixed(1)} - vP.z, calm = 1.0 / (1.0 + dist * 0.018);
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
          gl_FragColor = vec4(col, smoothstep(-0.1, 0.8, edge)); }`}));h.position.y=-.34,h.renderOrder=-1,this.group.add(h);const u=(f,d,p,x,m)=>{const g=new $r;g.moveTo(-p,-2);for(let M=0;M<=24;M++){const y=M/24;g.lineTo(-p+2*p*y,x*Math.sin(Math.PI*y)**.7*(.75+.25*Math.sin(y*17+f))-1)}g.lineTo(p,-2);const v=new Te(new so(g),new zt({color:m,fog:!1}));v.position.set(f,0,d),this.group.add(v)};u(-190,-330,130,26,8826559),u(-250,-300,90,17,7182757),u(230,-340,120,19,9418181);for(const[f,d,p]of[[-62,-170,1],[38,-230,1.2],[96,-190,.9]]){const x=new $r([[0,1],[0,11],[5.4,1.4]].map(([M,y])=>new ae(M*p,y*p))),m=new $r([[-.4,1.4],[-.4,9.4],[-3.8,1.4]].map(([M,y])=>new ae(M*p,y*p))),g=new Te(new so([x,m]),new zt({color:15988212,side:an})),v=new Te(new dt(7*p,1.1*p,1.6*p),new zt({color:3493994}));g.position.set(f,-.3,d),v.position.set(f,0,d),this.group.add(g,v)}}sand(){const[t,n]=Bn(512,512),[s,r]=Bn(512,512),o=n.createImageData(512,512),a=r.createImageData(512,512),l=Os(6),c=Os(24),h=Os(128);for(let v=0;v<512;v++)for(let M=0;M<512;M++){const y=M/512,b=v/512,w=l(y*6,b*6),_=c(y*24,b*24),S=h(y*128,b*128),A=(v*512+M)*4,R=.8+.09*w+.09*_+.05*S+.05*Ft();o.data.set([232*R,203*R,156*R,255],A);const P=255*(.3*w+.5*_+.2*S);a.data.set([P,P,P,255],A)}n.putImageData(o,0,0),r.putImageData(a,0,0);const u=zn(t),f=new po(s);for(const v of[u,f])v.wrapS=v.wrapT=Wn,v.repeat.set(60,45);const d=new Vt(320,180,128,96).rotateX(-Math.PI/2).translate(0,0,40),p=d.attributes.position,x=new Float32Array(p.count*3),m=Os(9);for(let v=0;v<p.count;v++){const M=p.getX(v),y=p.getZ(v),b=Yn.smoothstep(Math.max(Math.abs(M)-15,y-17,0),0,26),w=Yn.smoothstep(-y,25,46);p.setY(v,b*(1-w)*m(M*.07+20,y*.07+20)*(2.4+Math.max(0,y-25)*.05)-w*1.5);const _=1-.42*Yn.smoothstep(-y,30.5,34);x.set([_,_*.98,_*.95],v*3)}d.setAttribute("color",new Dt(x,3)),d.computeVertexNormals();const g=new Te(d,new Qs({map:u,bumpMap:f,bumpScale:5,roughness:1,vertexColors:!0,envMapIntensity:.6}));g.receiveShadow=!0,this.group.add(g)}court(){const e=this.size.width/2,t=this.size.halfLength,n=[],s=(l,c,h,u)=>n.push(new dt(l,.012,c).translate(h,.008,u));for(const l of[-1,1])s(.06,t*2,l*(e-.03),0),s(e*2,.06,0,l*(t-.03));const r=new Te(It(n),Wi(1397408,.7));r.receiveShadow=!0,this.group.add(r),this.far.push(r);const o=[],a=[];ix(this.size,o,a);for(const[l,c]of[[o,Wi(15265007,.5,.2)],[a,Wi(1727132,.6)]]){const h=new Te(It(l),c);h.castShadow=h.receiveShadow=!0,this.group.add(h)}}palms(){const e=[],t=[],s=u=>1.1*u*u;for(let u=0;u<12;u++){const f=u/12,d=new _n(.17-.07*(f+1/12),.21-.07*f,7.2/12+.02,9);d.rotateZ(-Math.atan((s(f+1/12)-s(f))/(7.2/12))).translate((s(f)+s(f+1/12))/2,7.2*(f+1/24),0),e.push(d)}const r=new I(s(1),7.2,0);for(let u=0;u<15;u++){const f=u/15*Math.PI*2+Ft()*.3,d=.15+Ft()*.75,p=2.9+Ft()*.7,x=g=>new I(r.x+Math.cos(f)*p*g,r.y+d*g*1.7-2.7*g*g,Math.sin(f)*p*g),m=new I(-Math.sin(f),0,Math.cos(f));for(let g=1;g<34;g++){const v=g/34,M=x(v),y=x(v+.02),b=.8*Math.sin(Math.PI*Math.min(1,v*.86+.13));for(const w of[-1,1]){const _=y.clone().addScaledVector(m,w*b*.85);_.x+=Math.cos(f)*.42,_.z+=Math.sin(f)*.42,_.y-=b*(.6+Ft()*.35),t.push(M.x,M.y,M.z,y.x,y.y,y.z,_.x,_.y,_.z)}}}const o=new Rt;o.setAttribute("position",new at(t,3)),o.computeVertexNormals();const a=[[-17,-19,1],[-20,-8,1.15],[-18.5,3,.95],[-21,12,1.1],[17.5,-20,1.05],[19,-10,.92],[21,1,1.12],[18,11,1],[-26,-15,1.2],[27,-16,1.15],[-29,4,1.1],[30,7,1.2],[-9,27,1.1],[3,30,1.2],[13,26,1],[-22,24,1.15],[25,24,1.1]],l=new wt,c=new Zs(It(e),new hi({color:9203534}),a.length),h=new Zs(o,new hi({color:5929532,emissive:1054730,side:an}),a.length);a.forEach(([u,f,d],p)=>{l.position.set(u,-.1,f),l.rotation.y=Ft()*6.3,l.scale.setScalar(d),l.updateMatrix(),c.setMatrixAt(p,l.matrix),h.setMatrixAt(p,l.matrix)}),c.frustumCulled=h.frustumCulled=!1,this.group.add(c,h)}shoreLife(){const e=(h,u)=>{const f=new Me(u),d=h.attributes.position.count,p=new Float32Array(d*3);for(let x=0;x<d;x++)p.set([f.r,f.g,f.b],x*3);return h.setAttribute("color",new Dt(p,3)),h},t=[],n=(h,u,f,d,p,x,m)=>t.push(e(new dt(h,u,f).translate(d,p,x),m)),s=[14176319,3111095,15184700,3906703];[[-13.5,-21],[-7.5,-24.5],[8.5,-23],[14,-25.5],[-22,-25],[23,-24],[1.5,-27]].forEach(([h,u],f)=>{const d=s[f%4];t.push(e(new _n(.03,.03,2.3,6).translate(h,1.15,u),15328472));for(let p=0;p<8;p++)t.push(e(new zf(1.35,.55,2,1,!0,p*Math.PI/4,Math.PI/4).translate(h,2.25,u),p%2?16052454:d));n(.75,.03,1.8,h-.6,.04,u+.4,s[(f+1)%4]),n(.75,.03,1.8,h+.55,.04,u+.5,15789280)});const r=-14.5,o=-29;for(const h of[-1,1])for(const u of[-1,1])n(.16,2.2,.16,r+h*1.1,.9,o+u*.9,15262160);n(3,.12,2.6,r,2,o,14273972),n(2.1,1.7,1.7,r,2.9,o-.2,14176319),n(1.5,.7,.05,r,3.1,o+.67,2376271),n(2.7,.12,2.5,r,3.85,o,16052454);for(const h of[-1,1])n(.06,.8,.06,r+h*1.45,2.45,o+1.25,16052454);n(3,.06,.06,r,2.85,o+1.25,16052454),this.group.add(new Te(It(t.map(h=>h.index?h.toNonIndexed():h)),new hi({vertexColors:!0,side:an})));const a=nx(),l=(h,u,f,d)=>{const p=zn(a);p.wrapS=Wn,p.repeat.x=h/26;const x=new Te(new Vt(h,.72),new hi({map:p}));x.position.set(u,.38,f),x.rotation.y=d,this.group.add(x)};l(16.4,0,-13,0);for(const h of[-1,1])l(22,h*8.6,-2,-h*Math.PI/2);this.board.group.scale.setScalar(.5),this.board.group.position.set(-11.6,3.3,-16),this.board.group.rotation.y=.35,this.group.add(this.board.group);const c=new Te(It([-1,1].map(h=>new dt(.1,2.3,.1).translate(-11.6+h*1.7*Math.cos(.35),1.1,-16.1-h*1.7*Math.sin(.35)))),Wi(15265007,.5));this.group.add(c);for(const[h,u]of[[-7.6,14176319],[6.9,3111095]]){const[f,d]=Bn(128,512);d.fillStyle=`#${u.toString(16)}`,d.fillRect(0,0,128,512),d.save(),d.translate(64,256),d.rotate(-Math.PI/2),d.fillStyle="#fff",d.font=`800 58px ${_r}`,d.textAlign="center",d.textBaseline="middle",d.fillText("VOLLEYMYBALLS",0,4,470),d.restore();const p=new Te(new Vt(.7,2.8),new hi({map:zn(f),side:an}));p.position.set(h+.37,2,-14.2);const x=new Te(new _n(.03,.03,3.5,8),Wi(15265007));x.position.set(h,1.75,-14.2),this.group.add(p,x)}}stands(){const e=[],t=[];for(const n of[-1,1])for(const s of[-5.5,4.5])for(let r=0;r<4;r++){const o=n*(10.4+r*.8),a=.45+r*.42;e.push(new dt(.42,.06,8.6).translate(o,a,s),new dt(.42,.05,8.6).translate(o-n*.42,a-.4,s));for(const l of[-4,0,4])e.push(new dt(.08,a,.08).translate(o,a/2,s+l));for(let l=-4;l<=4;l+=.62)Ft()>.2&&t.push({x:o+n*.04,y:a+.03,z:s+l+(Ft()-.5)*.12,r:-n*Math.PI/2+(Ft()-.5)*.6,row:r,side:n})}this.group.add(new Te(It(e),new hi({color:13218956}))),this.crowd=tx(t,this.time,this.excite,Ah,.12),this.group.add(...this.crowd)}}const nn={x:12,front:18,back:17,y:10};class Jf{constructor(e){this.court=e,this.net=new Yf(e,Jf.LOOK);const t=this.group;t.add(this.net.group),this.room(),this.far=t.children.filter(n=>n!==this.net.group),this.kit()}court;group=new yn;net;static LOOK={tape:15987695,mesh:1316892,pad:2765629};floor=null;crowd=[];far=[];mood={sky:2765885,fog:[2765885,60,160],exposure:1.05,env:.7,key:{color:16777215,power:1.9,at:[.3,14,.6]},fills:[[-10,5,9,.9,16777215],[10,5,-9,.9,16777215]],hemi:[16777215,14673644,1.15],marks:{main:16777215,guide:9306032},officials:0,sand:!1,crowd:!1};update(e){this.net.update(e)}cheer(){}scoreboard(){}room(){const e=this.group,t=nn.front+nn.back,n=(nn.back-nn.front)/2,s=96,r=nn.x*2*s,o=t*s,[a,l]=Bn(r,o),c=r/2,h=nn.front*s,u=this.court.width*s,f=this.court.halfLength*s;l.fillStyle="#39454f",l.fillRect(0,0,r,o),l.fillStyle="#566673",l.fillRect(c-u/2,h-f,u,f*2);for(let v=0;v<26e3;v++)l.fillStyle=Ft()<.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.05)",l.fillRect(Ft()*r,Ft()*o,2,2);l.strokeStyle="#eef2f4",l.lineWidth=.05*s,l.strokeRect(c-u/2+2.4,h-f+2.4,u-4.8,f*2-4.8),l.fillStyle="#eef2f4",l.fillRect(c-u/2,h-2.4,u,4.8);const d=new Te(new Vt(nn.x*2,t).rotateX(-Math.PI/2),new Qs({map:zn(a),roughness:.85,envMapIntensity:.5}));d.position.z=n,d.receiveShadow=!0,e.add(d);const p=(v,M,y,b,w)=>{const[_,S]=Bn(2048,1024),A=D=>1024*(1-D/nn.y),R=2048/v;S.fillStyle="#46535f",S.fillRect(0,0,2048,1024),S.fillStyle="#33404b",S.fillRect(0,A(2),2048,1024),S.fillStyle="rgba(0,0,0,.35)";for(let D=0;D<v;D+=1.2)S.fillRect(D*R,A(2),3,1024);S.fillStyle="#61717f",S.fillRect(0,A(2.06),2048,7),w&&(Pc(S,1024-4.05*R,A(1.1),.42*102,"#8c9baa"),S.fillStyle="#8c9baa",S.font=`800 ${.62*102}px ${_r}`,S.textAlign="left",S.textBaseline="middle",S.fillText("VOLLEYMYBALLS TRAINING",1024-3.3*R,A(1.08),7.6*R));const P=new Te(new Vt(v,nn.y),new hi({map:zn(_)}));P.position.set(M,nn.y/2,y),P.rotation.y=b,e.add(P)};p(nn.x*2,0,-18,0,!0),p(nn.x*2,0,nn.back,Math.PI,!1),p(t,-12,n,Math.PI/2,!1),p(t,nn.x,n,-Math.PI/2,!1);const x=new Te(new Vt(nn.x*2,t).rotateX(Math.PI/2),new hi({color:3819090,emissive:1120028}));x.position.set(0,nn.y,n),e.add(x);const m=[],g=[];for(let v=-15;v<=15;v+=5)m.push(new dt(nn.x*2,.35,.18).translate(0,nn.y-.18,v));for(const v of[-1,1])for(let M=-15;M<=14;M+=3.6)g.push(new dt(.3,.06,2.8).translate(v*(nn.x-.9),nn.y-.5,M));e.add(new Te(It(m),new hi({color:4872035})),new Te(It(g),new zt({color:new Me(1.5,1.52,1.55)})))}kit(){const e=this.group,t=[],n=[],s=[],r=(c,h,u,f,d,p)=>new dt(c,h,u).translate(f,d,p),o=[];for(const[c,h]of[[-10.8,-8],[-10.8,6.5],[10.8,-3]]){for(const u of[-.45,.45])for(const f of[-.32,.32])t.push(r(.035,.95,.035,c+u,.52,h+f));for(const u of[.45,.72,.98]){for(const f of[-.32,.32])t.push(r(.93,.025,.025,c,u,h+f));for(const f of[-.45,.45])t.push(r(.025,.025,.64,c+f,u,h))}n.push(r(.9,.03,.64,c,.44,h));for(let u=0;u<20;u++){const f=u<12?0:1,d=u-f*12;o.push([c-.32+d%4*.21,.57+f*.18,h-.2+Math.floor(d/4)*.2+f*.08])}}for(const c of[0,2.4])n.push(r(.42,.07,1.9,11.2,.45,c),r(.3,.42,.08,11.2,.21,c-.7),r(.3,.42,.08,11.2,.21,c+.7));for(let c=0;c<5;c++)s.push(r(1.3,.1,2.2,-11,.06+c*.11,-1+c%2*.05));for(let c=0;c<3;c++)n.push(r(.9-c*.12,.3,.7,11,.15+c*.3,7));const a=new Zs(new Ti(.105,18,12),Ql("retro"),o.length),l=new wt;o.forEach((c,h)=>{l.position.set(...c),l.rotation.set(h,h*2,h*3),l.updateMatrix(),a.setMatrixAt(h,l.matrix)}),e.add(a);for(const[c,h]of[[t,Wi(10134958,.4,.6)],[n,Wi(2041389,.7)],[s,Wi(3231851,.8)]]){const u=new Te(It(c),h);u.receiveShadow=!0,e.add(u)}}}const fr={gym:{title:"Arena",note:"Crowd and officials",best:"Retro or Neon",make:i=>new JT(i)},beach:{title:"Beach",note:"Sand, sea and sun",best:"Blaze or Neon",make:i=>new Kf(i)},training:{title:"Training",note:"Easiest to see the ball",best:"Retro or Beach",make:i=>new Jf(i)}};function rx(i){const e=new Map,t=new Map,n=i.clone();return ox(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ox(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ox(i.children[n],e.children[n],t)}class ZT extends vo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nE(t)}),this.register(function(t){return new iE(t)}),this.register(function(t){return new sE(t)}),this.register(function(t){return new dE(t)}),this.register(function(t){return new pE(t)}),this.register(function(t){return new mE(t)}),this.register(function(t){return new oE(t)}),this.register(function(t){return new aE(t)}),this.register(function(t){return new lE(t)}),this.register(function(t){return new cE(t)}),this.register(function(t){return new tE(t)}),this.register(function(t){return new hE(t)}),this.register(function(t){return new rE(t)}),this.register(function(t){return new fE(t)}),this.register(function(t){return new uE(t)}),this.register(function(t){return new QT(t)}),this.register(function(t){return new _m(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _m(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gE(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=na.extractUrlBase(e);o=na.resolveURL(c,this.path)}else o=na.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Dg(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ax){try{o[nt.KHR_BINARY_GLTF]=new xE(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new PE(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new eE;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new vE(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new yE;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new _E;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function jT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class QT{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ti);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Dl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new TM(h),c.distance=u;break;case"spot":c=new bM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class eE{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){const s=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ti),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}}class tE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class nE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}}class iE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class sE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class rE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class oE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ti)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class aE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class lE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],ti),Promise.all(s)}}class cE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class hE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],ti),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(s)}}class uE{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class fE{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){const n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class dE{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class pE{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class mE{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class _m{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class gE{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const x=new Be,m=new I,g=new pi,v=new I(1,1,1),M=new Zs(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,x.compose(m,g,v));let y=null;for(const b in l)if(b==="_COLOR_0"){const w=l[b];M.instanceColor=new Yl(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){const _=M.geometry;y=new Rt,y.name=_.name;for(const S in _.attributes)y.setAttribute(S,_.attributes[S]);for(const S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}const w=l[b];y.setAttribute(b,new Yl(w.array,w.itemSize,w.normalized))}wt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const ax="glTF",No=12,Mm={JSON:1313821514,BIN:5130562};class xE{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,No),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ax)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-No,r=new DataView(e,No);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Mm.JSON){const c=new Uint8Array(e,No+o,a);this.content=n.decode(c)}else if(l===Mm.BIN){const c=No+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class vE{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Hu[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Hu[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Kr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},a,c,ti,f)})})}}class yE{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class _E{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class lx extends mo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,M=g-f+u;for(let y=0;y!==a;y++){const b=o[x+y+a],w=o[x+y+l]*h,_=o[p+y+a],S=o[p+y]*h;r[y]=v*b+M*w+m*_+g*S}return r}}const ME=new pi;class SE extends lx{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return ME.fromArray(r).normalize().toArray(r),r}}const oi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sm={9728:jt,9729:vn,9984:Z0,9985:Cl,9986:Bo,9987:$i},bm={33071:qi,33648:Vl,10497:Wn},Rh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bE={CUBICSPLINE:void 0,LINEAR:fa,STEP:ua},Ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bs})),i.DefaultMaterial}function lr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function EE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AE(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ph(t.attributes):e=i.indices+":"+Ph(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ph(i.targets[n]);return e}function Ph(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const CE=new Be;class PE{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _M(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new AM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Fi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(na.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Rh[s.type],a=Kr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Dt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Rh[s.type],c=Kr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(v);M||(x=new c(a,g*d,s.count*d/h),M=new l_(x,d/h),t.cache.add(v,M)),m=new Df(M,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new Dt(x,l,p);if(s.sparse!==void 0){const g=Rh.SCALAR,v=Kr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new v(o[1],M,s.sparse.count*g),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=b.length;_<S;_++){const A=b[_];if(m.setX(A,w[_*l]),l>=2&&m.setY(A,w[_*l+1]),l>=3&&m.setZ(A,w[_*l+2]),l>=4&&m.setW(A,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Sm[f.magFilter]||vn,h.minFilter=Sm[f.minFilter]||$i,h.wrapS=bm[f.wrapS]||Wn,h.wrapT=bm[f.wrapT]||Wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==vn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){const g=new Qt(m);g.needsUpdate=!0,d(g)}),t.load(na.resolveURL(f,r.path),x,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Fi(f,o),f.userData.mimeType=o.mimeType||RE(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ff,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new vg,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qs}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ti),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=an);const h=r.alphaMode||Ch.OPAQUE;if(h===Ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){const u=r.emissiveFactor;a.emissive=new Me().setRGB(u[0],u[1],u[2],ti)}return r.emissiveTexture!==void 0&&o!==zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wm(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=AE(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=wm(new Rt,c,t),c.mode===oi.TRIANGLE_STRIP?f=f.then(d=>mm(d,sg)):c.mode===oi.TRIANGLE_FAN&&(f=f.then(d=>mm(d,Du))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?wE(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],m=o[d];let g;const v=c[d];if(m.mode===oi.TRIANGLES||m.mode===oi.TRIANGLE_STRIP||m.mode===oi.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new gg(x,v):new Te(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===oi.LINES)g=new x_(x,v);else if(m.mode===oi.LINE_STRIP)g=new Of(x,v);else if(m.mode===oi.LINE_LOOP)g=new v_(x,v);else if(m.mode===oi.POINTS)g=new yg(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&EE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Fi(g,r),m.extensions&&lr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];const f=new yn;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Fn(Yn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ec(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Be;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wc(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,y=f.length;M<y;M++){const b=f[M],w=d[M],_=p[M],S=x[M],A=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const R=n._createAnimationTracks(b,w,_,S,A);if(R)for(let P=0;P<R.length;P++)g.push(R[P])}const v=new dM(r,void 0,g);return Fi(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,CE)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new xg:c.length>1?h=new yn:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&lr(n,h,r),r.matrix!==void 0){const u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new yn;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&lr(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(rx(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof mi||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fs[r.path]===Fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Fs[r.path]){case Fs.weights:h=_a;break;case Fs.rotation:h=Ma;break;case Fs.translation:case Fs.scale:h=jl;break;default:n.itemSize===1?h=_a:h=jl;break}const u=s.interpolation!==void 0?bE[s.interpolation]:fa,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const x=new h(l[d]+"."+Fs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ma?SE:lx;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function LE(i,e,t){const n=e.attributes,s=new Es;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=Gu(Kr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const x=Gu(Kr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ts;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function wm(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Hu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Fi(i,e),LE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?TE(i,e.targets,t):i})}const Ei=(i=0,e=0,t=0)=>new I(i,e,t),Tm=.05,IE=.86,NE=.9,cx=.26;function DE(i){const e=[];i.traverse(u=>{u.isSkinnedMesh&&e.push(u)});const t=e[0].skeleton.bones,n=new Map(t.map(u=>{const f=Ei();for(let d=u;d?.isBone;d=d.parent)f.add(d.position);return[u.name,f]})),s=n.get("root").y,r=n.get("neck01").y,o=(r-s-Tm)/(r-s),a=new Map;for(const u of t){const f=u.position.clone(),d=u.name,p=u.parent;d==="root"?f.y+=Tm:/^(spine|neck|clavicle)/.test(d)&&(f.y*=o),/^upperarm/.test(d)&&(f.x*=IE);const x=p.isBone?a.get(p.name).clone().add(f):f;d.startsWith("lowerleg")&&(x.y+=(a.get("root").y-s)*-.5),d.startsWith("foot")&&x.copy(n.get(d)),a.set(d,x),u.position.copy(p.isBone?x.clone().sub(a.get(p.name)):x)}const l=t.map(u=>{const f=n.get(u.name),d=a.get(u.name),p=new Be,x={upperleg01:["lowerleg01",.92],lowerleg01:["foot",.9],upperarm01:["lowerarm01",.94],lowerarm01:["wrist",.94]}[u.name.slice(0,-2)];if(x){const m=x[0]+u.name.slice(-2),g=n.get(m).clone().sub(f),v=a.get(m).distanceTo(d)/g.length(),M=x[1];g.normalize();const[y,b,w]=g.toArray(),_=v-M;p.set(M+_*y*y,_*y*b,_*y*w,0,_*y*b,M+_*b*b,_*b*w,0,_*y*w,_*b*w,M+_*w*w,0,0,0,0,1)}else u.name.startsWith("neck")?p.makeScale(.8,1,.84):/^(root|spine|clavicle)/.test(u.name)?p.makeScale(u.name==="root"?.95:NE,o,.9):u.name.startsWith("wrist")&&p.makeScale(1.04,1.04,1.04);return new Be().makeTranslation(d).multiply(p).multiply(new Be().makeTranslation(f.clone().negate()))});e[0].skeleton.boneInverses.forEach((u,f)=>u.makeTranslation(a.get(t[f].name).clone().negate()));const c=(u,f)=>u==="jersey"?.006+.009*fs(-f,-1.4,-1.22):u==="shorts"?.014*fs(-f,-1.1,-.95):0,h=t.findIndex(u=>u.name==="head");for(const u of e){u.skeleton.boneInverses=e[0].skeleton.boneInverses;const f=u.geometry,d=f.attributes.position,p=f.attributes.normal,x=f.attributes.skinIndex,m=f.attributes.skinWeight,g=new Float32Array(d.count*3),v=Ei(),M=Ei(),y=Ei(),b=new Uint8Array(d.count);for(let w=0;w<d.count;w++){y.set(0,0,0);let _=0;v.fromBufferAttribute(d,w);for(let S=0;S<4;S++){const A=m.getComponent(w,S),R=x.getComponent(w,S);A&&(_+=A,y.addScaledVector(M.copy(v).applyMatrix4(l[R]),A),R===h&&A>.5&&(b[w]=1))}y.divideScalar(_||1).addScaledVector(M.fromBufferAttribute(p,w),c(u.name,v.y)).toArray(g,w*3)}if(u.name==="shoes"||u.name==="shorts"){const w=new Float32Array(d.count*2);for(let _=0;_<d.count;_++)w.set(u.name==="shoes"?[.5,(d.getY(_)+.02)/cx]:[.5,(d.getY(_)-.76)/.4],_*2);f.setAttribute("uv",new Dt(w,2))}if(f.setAttribute("position",new Dt(g,3)),f.boundingBox=null,u.name==="jersey"&&UE(f),u.name==="skin"){const w=f.index,_=[];for(let S=0;S<w.count;S+=3){const A=[w.getX(S),w.getX(S+1),w.getX(S+2)];A.every(R=>b[R])||_.push(...A)}f.setIndex(_)}}for(const u of e)["hair","brows","eyes"].includes(u.name)&&u.removeFromParent()}function UE(i){const e=[...i.index.array],t=i.attributes.uv1,n=[...Array(t.count).keys()],s=n.map(a=>t.getX(a)>.5),r=new Map;for(let a=0;a<e.length;a+=3){const l=[0,1,2].filter(c=>s[e[a+c]]).length>1;for(let c=0;c<3;c++){const h=e[a+c];if(s[h]===l)continue;let u=r.get(h);u===void 0&&(r.set(h,u=n.length),n.push(h)),e[a+c]=u}}const o=t.count;for(const[a,l]of Object.entries(i.attributes)){const c=new l.array.constructor(n.length*l.itemSize),h=new Dt(c,l.itemSize,l.normalized);n.forEach((u,f)=>{for(let d=0;d<l.itemSize;d++)h.setComponent(f,d,a==="uv1"&&d===0&&f>=o?1-l.getComponent(u,d):l.getComponent(u,d))}),i.setAttribute(a,h)}i.setIndex(e)}function OE(i,e){const t=i.clone(),n=t.attributes.position,s=t.attributes.normal,r=new Float32Array(n.count*3),o=new Me(e),a=new Me(1909812);for(let l=0;l<n.count;l++){const c=n.getY(l)<1.06&&Math.abs(n.getX(l))<.32&&n.getZ(l)<.2;(c?a:o).toArray(r,l*3),c&&n.setXYZ(l,n.getX(l)+s.getX(l)*.022,n.getY(l),n.getZ(l)+s.getZ(l)*.022)}return t.setAttribute("color",new Dt(r,3)),t}const zs=[[-.1,.004,.106,.094],[-.096,.024,.117,.07],[-.078,.046,.12,.018],[-.05,.0625,.118,-.035],[-.015,.0725,.116,-.066],[.02,.08,.116,-.084],[.055,.0845,.118,-.094],[.09,.084,.114,-.094],[.12,.074,.1,-.082],[.145,.054,.075,-.056],[.16,.029,.045,-.024],[.165,5e-4,.013,.012]],hx=.165,Em=-.1;function FE(i){let e=1;for(;e<zs.length-2&&zs[e+1][0]<i;)e++;i<zs[1][0]&&(e=0);const t=zs[e],n=zs[e+1],s=Yn.clamp((i-t[0])/(n[0]-t[0]),0,1),r=(o,a)=>{const l=zs[Math.max(0,o-1)],c=zs[Math.min(zs.length-1,o+1)];return(c[a]-l[a])/(c[0]-l[0])*(n[0]-t[0])};return[1,2,3].map(o=>{const a=s*s,l=a*s;return(2*l-3*a+1)*t[o]+(l-2*a+s)*r(e,o)+(3*a-2*l)*n[o]+(l-a)*r(e+1,o)})}function ux(i,e,t=0){const[n,s,r]=FE(e),o=(s+r)/2,a=Math.sin(i),l=Math.cos(i),c=Ei(Math.sign(a)*Math.abs(a)**.9*n,e,o+l*(s-o));return t&&c.add(c.clone().sub(Ei(0,.045,.012)).normalize().multiplyScalar(t)),c}function Zf(i,e,t){const n=[],s=[],r=e+1;for(let l=0;l<=i;l++)for(let c=0;c<=e;c++)n.push(...t(c/e,l/i).toArray());for(let l=0;l<i;l++)for(let c=0;c<e;c++){const h=l*r+c;s.push(h,h+1,h+r,h+1,h+r+1,h+r)}const o=new Rt;o.setAttribute("position",new at(n,3)),o.setIndex(s),o.computeVertexNormals();const a=o.attributes.normal;for(let l=0;l<=i;l++){const c=l*r,h=c+e,u=Ei().fromBufferAttribute(a,c).add(Ei().fromBufferAttribute(a,h)).normalize();a.setXYZ(c,u.x,u.y,u.z),a.setXYZ(h,u.x,u.y,u.z)}return o}const Vu=.2,fx=-.11;function zE(i){const e=a=>(a-.5)*Math.PI*2,t=Zf(36,48,(a,l)=>{const c=Em+(hx-Em)*(.5-.5*Math.cos(Math.PI*l)),h=ux(e(a),c),u=fs(-c,0,.06);return h.z>.05&&(h.z+=.015*Math.exp(-((h.x/.009)**2))*Math.exp(-(((c+.024)/(c>-.024?.022:.008))**2))),h.x*=1+(i.jaw-1)*u,h.y=c<0?c*i.chin:c,h}),n=t.attributes.position,s=new Float32Array(n.count*2),r=.012;for(let a=0;a<n.count;a++){const l=n.getZ(a)>r;s[a*2]=l?.5+n.getX(a)/Vu:.01,s[a*2+1]=l?(n.getY(a)-fx)/Vu:.01}t.setAttribute("uv",new Dt(s,2));const o=(i.hair==="bob"?[]:[-1,1]).map(a=>{const l=new Ti(1,12,10).scale(.009,.027,.017).rotateX(-.15).rotateY(a*.35).translate(a*.083,.002,.005),c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,.01,.01);return l});return It([t,...o])}function kE(i){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d"),n=512/Vu,s=d=>256+d*n,r=d=>512-(d-fx)*n,o="#2a1d22",a="#"+new Me(i.hairColor).multiplyScalar(.6).getHexString(),l="#"+new Me(i.skin).multiply(new Me(.55,.4,.4)).getHexString(),c=17*i.open,h=9*i.slant;t.fillStyle=i.skin,t.fillRect(0,0,512,512),t.lineCap=t.lineJoin="round";for(const d of[-1,1]){t.save(),t.translate(s(d*.034),r(.01)),t.scale(d*1.1,1.1);const p=()=>{t.beginPath(),t.moveTo(-36,7),t.quadraticCurveTo(-20,-c,4,-c-1),t.quadraticCurveTo(30,-c,40,-h)};p(),t.quadraticCurveTo(30,c*.75,4,c*.78),t.quadraticCurveTo(-24,c*.75,-36,7),t.closePath(),t.fillStyle="#f6f4f5",t.fill(),t.save(),t.clip(),t.fillStyle=o,t.beginPath(),t.ellipse(2,-2,13.5,17,0,0,7),t.fill(),t.fillStyle=i.eyes,t.beginPath(),t.ellipse(2,0,10.5,14,0,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.ellipse(2,-2,5.5,7.5,0,0,7),t.fill(),t.fillStyle="rgba(42,29,34,.35)",t.fillRect(-50,-c-4,100,9),t.restore(),t.fillStyle="#fff",t.beginPath(),t.arc(2-d*5,-6,3,0,7),t.fill(),t.strokeStyle=o,t.lineWidth=6.5,p(),t.stroke(),t.strokeStyle=l,t.lineWidth=3,t.beginPath(),t.moveTo(-6,c*.8+1),t.quadraticCurveTo(16,c*.8+1,30,c*.42),t.stroke(),t.fillStyle=a,t.beginPath(),t.moveTo(-36,-c-15),t.quadraticCurveTo(8,-c-31-h,52,-c-18-h),t.quadraticCurveTo(8,-c-19-h,-35,-c-4),t.closePath(),t.fill(),t.restore()}const u=-.058*i.chin;t.strokeStyle=l,t.lineWidth=4,t.beginPath(),t.moveTo(s(-.004),r(-.034)),t.lineTo(s(.006),r(-.034)),t.stroke(),t.strokeStyle=o,t.lineWidth=4.5,t.beginPath(),t.moveTo(s(-.015),r(u)),t.quadraticCurveTo(s(0),r(u-.0025),s(.015),r(u)),t.stroke();const f=new po(e);return f.colorSpace=Wt,f.anisotropy=8,f}const fs=Yn.smoothstep,Lh=Yn.lerp,BE={spiky:{front:.07,side:.012,back:-.05,thick:.015,lift:.006,clumps:11,points:.026,lean:.12,flare:.026,layers:[.22,.5,.74]},swept:{front:.05,side:.004,back:-.055,thick:.017,lift:.008,clumps:10,points:.028,lean:.55,flare:.006,layers:[.4]},messy:{front:.042,side:-.016,back:-.068,thick:.021,lift:.006,clumps:12,points:.03,lean:-.18,flare:.015,layers:[.25,.55]},crop:{front:.082,side:.02,back:-.04,thick:.007,lift:.002,clumps:16,points:.006,lean:0,flare:0,layers:[]},curls:{front:.078,side:.012,back:-.045,thick:.027,lift:.012,clumps:15,points:.008,lean:0,curl:.011,flare:0,layers:[]},parted:{front:.036,side:-.004,back:-.06,thick:.018,lift:.006,clumps:10,points:.024,lean:0,part:.22,flare:.005,layers:[.35]},tied:{front:.084,side:.016,back:-.035,thick:.009,lift:.004,clumps:14,points:.005,lean:0,bun:!0,flare:0,layers:[]},bob:{front:.046,side:-.062,back:-.085,thick:.017,lift:.005,clumps:13,points:.022,lean:.3,part:-.35,flare:.007,layers:[.24,.52]},tail:{front:.08,side:.006,back:-.04,thick:.011,lift:.005,clumps:13,points:.008,lean:0,tail:!0,flare:0,layers:[]}};function Am(i,e,t=0){const n=Math.PI*2,s=Array.from({length:i.clumps},()=>1+e(.35)),r=s.reduce((a,l)=>a+l),o=[0];for(const a of s)o.push(o[o.length-1]+a/r);return Zf(18,144,(a,l)=>{const c=(a-.5)*n,h=Math.abs(c);let u=0;for(;u<i.clumps-1&&o[u+1]<a;)u++;const f=Math.abs((a-o[u])/(o[u+1]-o[u])*2-1);let d=Lh(Lh(i.front,i.side,fs(h,.85,1.4)),i.back,fs(h,1.6,2.3))+i.points*(f**1.4-.4)*(h<1.7?1:.7);i.part!==void 0&&(d+=.052*Math.exp(-(((c-i.part)/.3)**2))),t&&(d=Lh(d,.15,t)+i.points*(f**1.4-.4)*.8),d=Math.max(d,-.085);const p=d+(hx-d)*Math.sin(l*Math.PI/2),x=1-l;let m=.004+i.thick*(.3+.7*fs(l,0,.4))+i.lift*fs(p,.08,.15)-.0055*(i.thick/.017)*f**5*x**.6;t&&(m=i.thick+i.lift*fs(p,.08,.15)+.0025+t*.002-.004*f**4*x+i.flare*x**2.2*(1-f*f)*(.65+.35*Math.cos(c-.5))),i.curl&&(m+=i.curl*Math.abs(Math.sin(c*6.5+Math.sin(p*60))*Math.cos(p*85+Math.sin(c*5)*.8))*fs(p,d-.01,d+.02)*Math.min(1,x*4));const g=ux(c+i.lean*x**1.6*(h<1.9?1:.4),Math.max(p,h>1.5?-.025:-1),m);return h>1.5&&p<-.025&&(g.y+=p+.025),g})}const Rm=new Map;function HE(i){const e=Rm.get(i);if(e)return e;let t=11;const n=(a=1)=>((t=t*16807%2147483647)/2147483647-.5)*2*a,s=BE[i],r=[Am(s,n),...s.layers.map(a=>Am(s,n,a))];s.bun&&r.push(GE(new Gf(.03,3).scale(1,.9,.9).translate(0,.095,-.118))),s.tail&&r.push(Zf(16,18,(a,l)=>{const c=1-l,h=(a-.5)*Math.PI*2,u=.004+.03*Math.sin(Math.PI*Math.min(1,c*.8+.12))**.8*(1-c**5);return Ei(0,.092-.02*c-.2*c*c,-.098-.075*Math.sin(Math.PI*Math.min(1,c*.75))).add(Ei(Math.sin(h)*u,Math.cos(h)*u*.35,Math.cos(h)*u*.8))}));const o=It(r);return Rm.set(i,o),o}function GE(i){i.setIndex([...Array(i.attributes.position.count).keys()]),i.deleteAttribute("uv");const e=i.attributes.position;i.computeBoundingSphere();const t=i.boundingSphere.center,n=Ei();for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s).sub(t).normalize(),i.attributes.normal.setXYZ(s,n.x,n.y,n.z);return i}const mt=(i=0,e=0,t=0)=>new I(i,e,t),Do=mt(1),Ih=mt(0,1),Nh=mt(0,0,1),si=(i,e,t)=>{const n=me((t-i)/(e-i),0,1);return n*n*(3-2*n)},lt=Yn.lerp,Cm=i=>new Me(i.shirt).getHSL({h:0,s:0,l:0},Wt).l>.75?i.trim:"#f4f2ee";function VE(i){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.fillStyle=i.shirt,t.fillRect(0,0,1024,512);for(const s of[0,512]){if(!i.number){t.fillStyle=i.trim,t.beginPath(),t.moveTo(s+218,30),t.lineTo(s+256,s?62:108),t.lineTo(s+294,30),t.lineTo(s+294,0),t.lineTo(s+218,0),t.fill();continue}const r=s>0;for(const a of[-1,1])for(const[l,c]of[[0,"#f4f2ee"],[9,i.trim]]){const h=(u,f)=>t.lineTo(s+256+a*u,f);t.fillStyle=c,t.beginPath(),h(34+l,0),h(40+l,60),h(72+l*.8,150),h(90,240),h(256,300),h(256,0),t.fill()}for(const[a,l]of[[0,"#f4f2ee"],[9,i.trim]])t.fillStyle=l,t.beginPath(),t.moveTo(s+208,0),t.lineTo(s+216,56-a),t.lineTo(s+256,(r?74:122)-a*1.6),t.lineTo(s+296,56-a),t.lineTo(s+304,0),t.fill();t.fillStyle=i.trim,t.fillRect(s,452,512,60);const o=r&&!!i.name;if(o){const a=i.name.toLocaleUpperCase();t.save(),t.translate(s+256,166),t.scale(.76,1),t.fillStyle=Cm(i),t.textAlign="center",t.textBaseline="middle";let l=46;const c=()=>t.font=`700 ${l}px "Avenir Next Condensed", "Helvetica Neue", Arial, sans-serif`;for(c();l>20&&t.measureText(a).width>186;)l-=2,c();t.fillText(a,0,0,190),t.restore()}t.save(),t.translate(s+256,r?o?288:262:232),t.scale(.76,1),t.fillStyle=Cm(i),t.textAlign="center",t.textBaseline="middle",t.font=`700 ${r?o?178:196:92}px "Avenir Next Condensed", "Helvetica Neue", Arial, sans-serif`,t.fillText(String(i.number),0,0),t.restore()}const n=new po(e);return n.flipY=!1,n.channel=1,n.colorSpace=Wt,n.anisotropy=8,n}function dx(i){const t=document.createElement("canvas");t.width=4,t.height=256;const n=t.getContext("2d");for(const[r,o]of i)n.fillStyle=o,n.fillRect(0,0,4,256-r*256);const s=new po(t);return s.colorSpace=Wt,s}const cr=i=>(i+.02)/cx,WE=i=>dx([[0,i.trim],[cr(.012),"#eeedea"],[cr(.034),i.trim],[cr(.043),"#eeedea"],[cr(.195),i.trim],[cr(.204),"#eeedea"],[cr(.213),i.trim],[cr(.222),"#eeedea"]]),XE=i=>dx(i.number?[[0,i.shirt],[.065,"#f4f2ee"],[.085,i.shorts]]:[[0,i.shorts]]),Pm=()=>({pelvis:mt(),pitch:0,spine:0,twist:0,hl:mt(.3,.95,.1),hr:mt(-.3,.95,.1),pl:mt(.5,-.3,-.8),pr:mt(-.5,-.3,-.8),fl:mt(.17,0,0),fr:mt(-.17,0,0),tl:0,tr:0,wrist:0}),Dh=new Qt;let qE;const $E=()=>qE??=new ZT().loadAsync("./models/player-a.glb").then(i=>(DE(i.scene),i.scene),()=>{throw new Error("player model is missing")});class tc{root=new yn;lines=[];b={};g=Pm();phase=0;gait=0;yaw=null;land=0;wasGrounded=!0;follow=0;followKind="pass";clock=Math.random()*9;sole=0;rest=new Map;static async load(e){const t=new tc;t.official=!e.number;const n=rx(await $E()),s=[];t.root.add(n),n.traverse(r=>{r.isBone&&(t.b[r.name]=r),r.isSkinnedMesh&&s.push(r)}),t.skeleton=s[0].skeleton,t.skeleton.update=()=>{};for(const r of s){r.skeleton=t.skeleton,r.castShadow=!t.official,r.receiveShadow=!0,r.frustumCulled=!1,r.name==="kneepads"?(r.material=Yi({color:2303535,doubleSided:!0}),r.visible=!t.official):r.material=Yi({map:r.name==="skin"?void 0:Dh,doubleSided:r.name==="jersey"||r.name==="shorts",vertexColors:r.name==="skin"&&t.official}),r.name==="shoes"&&(r.geometry.computeBoundingBox(),t.sole=-r.geometry.boundingBox.min.y),r.name==="skin"&&t.official&&(r.geometry=OE(r.geometry,e.skin));const o=new gg(r.geometry,Bu);o.name=`${r.name} line`,o.bind(t.skeleton,r.bindMatrix),o.frustumCulled=!1,o.visible=r.visible,r.parent.add(o),t.lines.push(o),t.parts[r.name]=[r,o]}for(const r of["head","hair"]){const o=new Te(new Rt,Yi(r==="head"?{map:Dh,face:!0}:{gloss:!0,doubleSided:!0})),a=new Te(o.geometry,Bu);o.castShadow=!t.official,o.frustumCulled=a.frustumCulled=!1,t.b.head.add(o,a),t.lines.push(a),t.parts[r]=[o,a]}return t.wear(e),t.restLimb("upperarm01_L","lowerarm01_L","wrist_L"),t.restLimb("upperarm01_R","lowerarm01_R","wrist_R"),t.restLimb("upperleg01_L","lowerleg01_L","foot_L",Nh),t.restLimb("upperleg01_R","lowerleg01_R","foot_R",Nh),t}parts={};kit=null;made={};wear(e){if(e===this.kit)return;this.kit=e;const t=r=>this.parts[r][0].material,n=(r,...o)=>{const a=JSON.stringify(o);return this.made[r]===a?!1:(this.made[r]=a,!0)},s=(r,o)=>{const a=t(r);a.map!==Dh&&a.map?.dispose(),a.map=o};if(n("jersey",e.shirt,e.trim,e.number,e.name)&&s("jersey",VE(e)),n("team",e.shirt,e.trim,e.shorts)&&(s("shorts",XE(e)),s("shoes",WE(e))),this.official||t("skin").color.set(e.skin),t("hair").color.set(e.hairColor),n("face",e.skin,e.hairColor,e.eyes,e.chin,e.open,e.slant)&&s("head",kE(e)),n("head",e.chin,e.jaw,e.hair==="bob")){const r=zE(e);this.parts.head[0].geometry.dispose();for(const o of this.parts.head)o.geometry=r}if(n("hair",e.hair))for(const r of this.parts.hair)r.geometry=HE(e.hair);for(const r of[...this.parts.head,...this.parts.hair])r.scale.setScalar(e.head)}dress(e){this.root.traverse(t=>{const n=t;n.name==="shoes"&&n.material.color.set(e?3817808:16777215),n.name.startsWith("kneepads")&&!this.official&&(n.visible=!e)})}official=!1;basis(e,t){const n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new pi().setFromRotationMatrix(new Be().makeBasis(e,n,e.clone().cross(n)))}restLimb(e,t,n,s){const r=this.b[t].position.clone().normalize(),o=this.b[n].position.clone().normalize(),a=s?s.clone().cross(r.clone().add(o)).normalize():r.clone().cross(o).normalize();this.rest.set(e,{q1:this.basis(r,a).invert(),q2:this.basis(o,a).invert(),h:a})}reach(e,t,n,s,r){const[o,a,l]=n.map(_=>this.b[_]),c=this.rest.get(n[0]),h=o.position.clone().applyQuaternion(e).add(t),u=a.position.length(),f=l.position.length(),d=s.clone().sub(h),p=me(d.length(),Math.abs(u-f)+.03,(u+f)*.997);d.normalize();const x=r.clone().addScaledVector(d,-r.dot(d));x.lengthSq()<1e-6&&x.set(0,0,1),x.normalize();const m=me((u*u+p*p-f*f)/(2*u*p),-1,1),g=Math.sqrt(1-m*m),v=h.clone().addScaledVector(d,u*m).addScaledVector(x,u*g),M=h.clone().addScaledVector(d,p),y=x.clone().cross(d),b=this.basis(v.clone().sub(h).normalize(),y).multiply(c.q1),w=this.basis(M.sub(v).normalize(),y).multiply(c.q2);return o.quaternion.copy(e).invert().multiply(b),a.quaternion.copy(b).invert().multiply(w),w}headAt(e){return this.root.updateMatrixWorld(!0),this.b.head.getWorldPosition(e)}skeleton;send(e){const t=this.skeleton;t&&(t.boneTexture||t.computeBoneTexture(),this.root.updateMatrixWorld(),wc.prototype.update.call(t),e.initTexture(t.boneTexture))}showHead(e){this.b.neck01.scale.setScalar(e?1:.001)}touch(e){this.follow=.32,this.followKind=e}update(e,t,n,s){const r=Math.atan2(e.face.x,e.face.z);this.yaw??=r,this.yaw+=Math.atan2(Math.sin(r-this.yaw),Math.cos(r-this.yaw))*(1-Math.exp(-s*14)),this.root.position.set(e.pos.x,e.pos.y+this.sole,e.pos.z),this.root.rotation.y=this.yaw,this.clock+=s,this.follow=Math.max(0,this.follow-s),e.grounded&&!this.wasGrounded&&(this.land=1),this.wasGrounded=e.grounded,this.land*=Math.exp(-s*7);const o=(m,g=!1)=>{const v=m.x-(g?0:e.pos.x),M=m.z-(g?0:e.pos.z),y=Math.cos(this.yaw),b=Math.sin(this.yaw);return mt(v*y-M*b,m.y-(g?0:e.pos.y),v*b+M*y)},a=o(t),l=o(e.vel,!0);l.y=0;const c=l.length(),h=Pm();let u=13;const f=Math.sin(this.clock*1.7)*.006;if(e.pose==="platform"){u=22,h.pelvis.set(0,-.27,-.12),h.pitch=.28,h.spine=.42;const m=mt(0,Nt.height,Nt.forward+.12),g=1-si(.35,.9,a.distanceTo(m)),v=mt(me(a.x,-.35,.35)*g,lt(.8,me(a.y-.13,.55,1.15),g),lt(.62,me(a.z+.1,.45,.72),g));h.hl.copy(v).add(mt(.035)),h.hr.copy(v).add(mt(-.035)),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.fl.set(.34,0,.08),h.fr.set(-.34,0,-.06),h.wrist=.25}else if(e.pose==="hands"){const m=Math.max(0,-o({x:e.dir.x,y:0,z:e.dir.z},!0).z);u=24,h.pelvis.set(0,-.13,-.03+.07*m),h.pitch=.03,h.spine=-.08-.26*m;const g=mt(0,Ve.height,Ve.forward),v=1-si(.3,.8,a.distanceTo(g)),M=mt(me(a.x,-.3,.3)*v,lt(1.86,me(a.y-.2,1.7,2.12),v),lt(Ve.forward+.04,me(a.z-.02,.05,.5),v));h.hl.copy(M).add(mt(.13)),h.hr.copy(M).add(mt(-.13)),h.pl.set(1,-.35,.45),h.pr.set(-1,-.35,.45),h.fl.set(.2,0,.1),h.fr.set(-.2,0,-.1),h.wrist=-.35}else if(e.pose==="serve"){const m=e.poseTime/sn.contactAt;if(h.pelvis.set(0,-.05,0),h.fl.set(.14,0,.18),h.fr.set(-.16,0,-.16),h.pr.set(-1,.1,-.5),u=16,m<=0){const g=Math.min(1,e.charge*4);h.hl.set(.07,1,.36),h.pl.set(.5,-1,-.2),h.twist=-.45*g,h.spine=.06-.14*g,h.hr.set(lt(-.12,-.4,g),lt(1.08,1.72,g),lt(.36,-.2,g))}else m<.72?(u=22,h.hl.set(.1,lt(1.2,2.05,m/.72),.4),h.hr.set(-.42,1.78,-.24),h.twist=-.5,h.spine=-.16):m<1.1?(u=46,h.hr.copy(a.distanceTo(mt(0,sn.reach,sn.hold.forward))<.6?a.clone().add(mt(0,-.08,-.13)):mt(-.05,sn.reach-.08,.3)),h.hl.set(.3,1.25,.2),h.twist=.3,h.wrist=.2):(u=15,h.hr.set(.02,1.05,.46),h.hl.set(.34,1.05,.05),h.twist=.4,h.spine=.3,h.pelvis.z=.08)}else if(e.pose==="dive"){const m=si(.55,.95,e.poseTime);u=e.poseTime<.3?26:12,h.pelvis.set(0,lt(-.72,-.3,m),lt(.05,-.05,m)),h.pitch=lt(1.32,.4,m),h.spine=lt(-.12,.35,m),h.hl.set(.06,lt(.34,.8,m),lt(.98,.5,m)),h.hr.set(-.06,lt(.34,.8,m),lt(.98,.5,m)),h.pl.set(.6,-.4,.2),h.pr.set(-.6,-.4,.2),h.fl.set(.16,lt(.16,0,m),lt(-.84,.05,m)),h.fr.set(-.14,lt(.26,0,m),lt(-.72,-.1,m)),h.tl=h.tr=lt(1.2,0,m)}else if(e.pose==="block")u=26,h.hl.set(.17,qs.reach-.08,.3),h.hr.set(-.17,qs.reach-.08,.3),h.pl.set(1,0,.2),h.pr.set(-1,0,.2),h.spine=.08,h.wrist=.25,h.fl.set(.13,.1,-.12),h.fr.set(-.13,.1,-.12),h.tl=h.tr=.7;else if(e.squat>=0)u=34,h.pelvis.set(0,-.32,-.12),h.pitch=.35,h.spine=.4,h.hl.set(.38,.95,-.42),h.hr.set(-.38,.95,-.42),h.fl.set(.2,0,.12),h.fr.set(-.2,0,-.1),h.tl=h.tr=.25;else if(e.grounded)if(e.serve==="jump"&&n&&e.poseTime<.4){const m=si(0,.22,e.poseTime);u=24,h.hl.set(.08,lt(1.1,2.1,m),.4),h.pl.set(.5,-1,-.2),h.hr.set(-.3,.95,-.15),h.spine=lt(.15,-.14,m),h.fl.set(.14,0,.18),h.fr.set(-.16,0,-.16)}else n?(h.pelvis.set(0,-.15+f,-.07),h.pitch=.16,h.spine=.26+f,h.hl.set(.25,1,.36),h.hr.set(-.25,1,.36),h.fl.set(.25,0,.05),h.fr.set(-.25,0,-.04)):(h.pelvis.set(.02,-.02,0),h.spine=.05+f*1.5,h.hl.set(.3,.86,.09),h.hr.set(-.3,.86,.09));else{const m=e.pose==="swing"?e.poseTime/Ke.contactAt:-1;if(h.fl.set(.13,.2,-.32),h.fr.set(-.15,.3,-.42),h.tl=h.tr=.75,m<.3)u=15,h.spine=-.28,h.pitch=-.08,h.twist=-.6,h.hr.set(-.42,1.78,-.2),h.pr.set(-.8,.5,-.5),h.hl.set(.12,2.02,.4),h.pl.set(.8,-.5,0),e.vel.y<-2.4&&m<0&&(h.spine=.1,h.twist=0,h.hl.set(.4,1.35,.25),h.hr.set(-.4,1.35,.25),h.fl.set(.17,.06,0),h.fr.set(-.17,.06,0),h.tl=h.tr=.4);else if(m<1.12){u=48;const g=mt(-.06,Ke.reach,Ke.forward),v=a.distanceTo(g)<Ke.radius+.15?a.clone():g;h.hr.copy(v).add(mt(0,-.1,-.13)),h.pr.set(-.9,.2,-.2),h.spine=.05,h.pitch=.05,h.twist=.32,h.hl.set(.32,1.25,.18),h.wrist=.2}else u=19,h.spine=.5,h.pitch=.1,h.twist=.5,h.hr.set(.1,1,.42),h.pr.set(-.8,.1,.3),h.hl.set(.4,1.05,-.15),h.fl.set(.15,.1,-.02),h.fr.set(-.16,.12,.02),h.tl=h.tr=.45,h.wrist=.5}if(this.follow>0&&e.pose!=="swing"&&e.pose!=="serve"&&e.pose!=="dive"&&e.grounded){const m=si(0,.1,this.follow);u=20;const g=o({x:e.dir.x,y:0,z:e.dir.z},!0),v=Math.max(0,-g.z);if(this.followKind==="set"){h.hl.set(.15,lt(1.7,2.14,m),.24),h.hr.set(-.15,lt(1.7,2.14,m),.24),h.pl.set(1,-.3,.3),h.pr.set(-1,-.3,.3),h.pelvis.set(0,.03*m,.02),h.spine=-.05-.3*v*m,h.tl=h.tr=.45*m;for(const M of[h.hl,h.hr])M.x+=g.x*.16,M.z=.24-.16*Math.abs(g.x)-.36*v}this.followKind==="pass"&&(h.hl.set(.035,1.05,.66),h.hr.set(-.035,1.05,.66),h.pl.set(.35,-1,.1),h.pr.set(-.35,-1,.1),h.pelvis.y=-.14,h.spine=.3)}if(this.gait+=((e.grounded&&e.squat<0&&e.pose!=="dive"?si(.25,1.2,c):0)-this.gait)*(1-Math.exp(-s*14)),this.gait>.01&&c>.05){const m=1.25+c*.11,g=lt(.6,.34,si(1,5.5,c));this.phase=(this.phase+s*m)%1;const v=l.clone().normalize(),M=Math.abs(v.x),y=Math.min(c*g/m,M>.6?.62:1.15),b=si(2,5,c),w=(D,z)=>{const L=(this.phase+D)%1;let V,q=0,G=0;if(L<g){const ee=L/g;V=.5-ee,G=si(.55,1,ee)*.6,q=G*.12}else{const ee=(L-g)/(1-g);V=-.5+si(0,1,ee),q=Math.sin(Math.PI*ee)*lt(.1,.3,b)*(1-ee*.4)+.07*(1-ee),G=lt(.9,-.2,si(0,.8,ee))}return{v:mt(z*lt(.17,.1,b)+v.x*V*y,q,v.z*V*y-.03),toe:G}},_=w(0,1),S=w(.5,-1),A=this.gait;h.fl.lerp(_.v,A),h.fr.lerp(S.v,A),h.tl=lt(h.tl,_.toe,A),h.tr=lt(h.tr,S.toe,A);const R=Math.cos(this.phase*2*Math.PI),P=Math.cos(this.phase*4*Math.PI)*.025;if(e.pose==="ready"&&this.follow<=0){h.pelvis.lerp(mt(0,-.09-.03*b+P,0),A),h.pitch=lt(h.pitch,.06+.1*b*Math.max(0,v.z),A),h.spine=lt(h.spine,.14,A),h.twist=-R*.16*A;const D=(z,L)=>mt(z*(.27-.07*Math.max(0,L)),1.1+.16*L*b,.14+.32*L*lt(.5,1,b));h.hl.lerp(D(1,-R),A),h.hr.lerp(D(-1,R),A)}else h.pelvis.y+=P*.5;u=Math.max(u,24)}h.pelvis.y-=this.land*.2,h.spine+=this.land*.3;const d=1-Math.exp(-s*u),p=this.g,x=Math.max(d,1-Math.exp(-s*40)*(this.gait>.5?1:0)-(this.gait>.5?0:1));for(const m of["pelvis","hl","hr","pl","pr"])p[m].lerp(h[m],d);for(const m of["pitch","spine","twist","wrist"])p[m]+=(h[m]-p[m])*d;p.fl.lerp(h.fl,x),p.fr.lerp(h.fr,x),p.tl+=(h.tl-p.tl)*x,p.tr+=(h.tr-p.tr)*x,this.solve(p,a)}solve(e,t){const n=this.b,s=()=>new pi,r=n.root.userData.rest??=n.root.position.clone();n.root.position.copy(r).add(e.pelvis);const o=s().setFromAxisAngle(Ih,e.twist*.3).multiply(s().setFromAxisAngle(Do,e.pitch));n.root.quaternion.copy(o);const a=s().setFromAxisAngle(Ih,e.twist*.35).multiply(s().setFromAxisAngle(Do,e.spine*.5));n.spine04.quaternion.copy(a),n.spine02.quaternion.copy(a);const l=n.spine04.position.clone().applyQuaternion(o).add(n.root.position),c=o.clone().multiply(a),h=n.spine02.position.clone().applyQuaternion(c).add(l),u=c.clone().multiply(a);for(const[g,v,M,y]of[["L",1,e.hl,e.pl],["R",-1,e.hr,e.pr]]){const b=n[`clavicle_${g}`],w=b.position.clone().applyQuaternion(u).add(h);b.quaternion.setFromAxisAngle(Nh,v*.55*si(1.35,2.25,M.y));const _=u.clone().multiply(b.quaternion);this.reach(_,w,[`upperarm01_${g}`,`lowerarm01_${g}`,`wrist_${g}`],M,y),n[`wrist_${g}`].quaternion.setFromAxisAngle(this.rest.get(`upperarm01_${g}`).h,e.wrist)}for(const[g,v,M,y]of[["L",1,e.fl,e.tl],["R",-1,e.fr,e.tr]]){const b=mt(M.x,M.y+.079+Math.max(0,y)*.1,M.z+.01),w=this.reach(o,n.root.position,[`upperleg01_${g}`,`lowerleg01_${g}`,`foot_${g}`],b,mt(v*.22,0,1));n[`foot_${g}`].quaternion.copy(w).invert().multiply(s().setFromAxisAngle(Do,y)),n[`toe1-1_${g}`]?.quaternion.setFromAxisAngle(Do,-Math.max(0,y)*(M.y<.12?.8:0))}const f=mt(0,1.72,.05).add(e.pelvis),d=t.clone().sub(f),p=me(Math.atan2(d.x,Math.max(.05,d.z)),-1.1,1.1),x=me(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-.75,.6),m=u.clone().invert().multiply(s().setFromAxisAngle(Ih,p).multiply(s().setFromAxisAngle(Do,x*.85)));this.look.slerp(m,.18),n.neck01.quaternion.identity().slerp(this.look,.4),n.head.quaternion.copy(n.neck01.quaternion).invert().multiply(this.look)}look=new pi}const Wu=6,YE=5,Wo="#f0b58c",Xo="#d8956a",Xu="#9a6242",qu="#6b4230",Br={shirt:"#b5312e",trim:"#2b2431",shorts:"#2b2431"},Hr={shirt:"#3a72b4",trim:"#1c3357",shorts:"#e4e6ea"},$u=[{...Br,number:7,skin:Wo,hair:"spiky",hairColor:5190951,eyes:"#80573a",head:1.02,chin:.9,jaw:1,open:1.05,slant:.7},{...Br,number:11,skin:qu,hair:"curls",hairColor:2498080,eyes:"#5e4030",head:1,chin:.94,jaw:1.06,open:.95,slant:.4},{...Br,number:5,skin:Xo,hair:"swept",hairColor:2828852,eyes:"#505a6c",head:.99,chin:.98,jaw:.95,open:.8,slant:1.1},{...Br,number:14,skin:Xu,hair:"crop",hairColor:2760477,eyes:"#5f4630",head:1.03,chin:.96,jaw:1.12,open:.85,slant:.5},{...Br,number:3,skin:Wo,hair:"parted",hairColor:11044442,eyes:"#5c7a68",head:1,chin:.88,jaw:.96,open:1,slant:.2},{...Br,shirt:"#e4e1db",trim:"#b5312e",number:1,skin:Xo,hair:"messy",hairColor:6175278,eyes:"#73523a",head:1.04,chin:.86,jaw:1,open:1.15,slant:.4},{...Hr,number:4,skin:Wo,hair:"swept",hairColor:2896442,eyes:"#666472",head:1,chin:.97,jaw:.96,open:.82,slant:1},{...Hr,number:9,skin:Xo,hair:"messy",hairColor:8215102,eyes:"#62704f",head:1.03,chin:.88,jaw:1.02,open:1.05,slant:.4},{...Hr,number:2,skin:qu,hair:"crop",hairColor:2235423,eyes:"#5e4030",head:1,chin:1,jaw:1.1,open:.85,slant:.6},{...Hr,number:12,skin:Wo,hair:"tied",hairColor:7764611,eyes:"#5c6a7c",head:.98,chin:.95,jaw:.94,open:.75,slant:.9},{...Hr,number:8,skin:Xo,hair:"spiky",hairColor:3155754,eyes:"#80573a",head:1.02,chin:.92,jaw:1.06,open:.95,slant:.8},{...Hr,shirt:"#3f9c90",trim:"#1c3357",number:1,skin:Xu,hair:"curls",hairColor:3285791,eyes:"#5e4030",head:1.04,chin:.88,jaw:1,open:1.1,slant:.3}],KE=[[qu,"crop",1841179],[Xo,"parted",2828852],[Wo,"tied",5914672],[Xu,"crop",2759706]].map(([i,e,t])=>({skin:i,hair:e,hairColor:t,eyes:"#5a4030",head:1,chin:.94,jaw:1,open:.9,slant:.3,shirt:"#dfe2e6",trim:"#24364f",shorts:"#1d2434",number:0})),Yu=(i,e,t=n=>n)=>new Map(i.flatMap((n,s)=>n?[[t(s),{who:n,rank:s===e?-1:s}]]:[]));function px(i,e=[],t=new Map){const n=[0,Wu],s=i.map((r,o)=>{const a=e.includes(o)?r*Wu+YE:n[r]++,l=t.get(o);return{slot:a,kit:l?{...$u[a],...Mv(l.who),number:l.who.number,name:l.who.name}:{...$u[a]}}});for(const r of[0,1]){const o=i.map((h,u)=>u).filter(h=>i[h]===r),a=o.filter(h=>t.has(h)).sort((h,u)=>t.get(h).rank-t.get(u).rank),l=o.filter(h=>!t.has(h)),c=new Set;for(const h of[...a,...l]){const u=s[h].kit,f=u.number,d=p=>c.has(p)||p!==f&&l.some(x=>x!==h&&s[x].kit.number===p);for(;d(u.number);)u.number=u.number%99+1;c.add(u.number)}}return s}const Ol=(i,e)=>new zt({color:i,transparent:!0,opacity:e,depthWrite:!1});function JE(i,e=96){const t=[],n=[],s=[],r=e+1;i.forEach(([a,l],c)=>{for(let h=0;h<=e;h++){const u=h/e*Math.PI*2;if(t.push(Math.cos(u)*a,Math.sin(u)*a,0),n.push(1,1,1,l),c&&h){const f=c*r+h;s.push(f-r-1,f-1,f,f-r-1,f,f-r)}}});const o=new Rt;return o.setAttribute("position",new at(t,3)),o.setAttribute("color",new at(n,4)),o.setIndex(s),o}const Ku=(i,e,t=0)=>JE([...t?[[i*.35,0],[i-e*2,t]]:[[i-e*2,0]],[i-e*1.4,1],[i-e*.6,1],[i,0]]);function nc(i,e){const t=Ol(i,e);return t.vertexColors=!0,t}function Uo(i,e,t,n,s=0){const r=new Te(Ku(i,e,s).rotateX(-Math.PI/2),nc(t,n));return r.position.y=.015,r.renderOrder=3,r}class Lm{constructor(e,t){this.most=e,this.pos=new Float32Array(e*12),this.col=new Float32Array(e*16);const n=new Rt,s=[];n.setAttribute("position",new Dt(this.pos,3).setUsage(Jd)),n.setAttribute("color",new Dt(this.col,4).setUsage(Jd));for(let o=0;o<e-1;o++)for(let a=0;a<3;a++){const l=o*4+a;s.push(l,l+1,l+4,l+1,l+5,l+4)}n.setIndex(s);const r=nc(16777215,1);r.side=an,r.depthTest=!1,this.mesh=new Te(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t}most;mesh;pos;col;a=new I;b=new I;side=new I;last=new I;draw(e,t,n){const s=Math.min(e.length,this.most),r=2*Math.tan(Yn.degToRad(t.fov/2))/n,o=t.position;this.mesh.geometry.setDrawRange(0,Math.max(0,s-1)*18),this.last.setFromMatrixColumn(t.matrixWorld,0);for(let a=0;a<s;a++){const l=e[a],c=l.at,h=e[Math.max(0,a-1)].at,u=e[Math.min(s-1,a+1)].at;this.a.set(u.x-h.x,u.y-h.y,u.z-h.z),this.b.set(o.x-c.x,o.y-c.y,o.z-c.z);const f=this.b.length(),d=this.a.length()*f;this.side.crossVectors(this.a,this.b),this.side.length()>d*.004&&this.last.copy(this.side.normalize());const p=l.width/2*r*f,x=p+1.1*r*f,m=l.alpha*me((f-.25)/.35,0,1);[x,p,-p,-x].forEach((g,v)=>{const M=(a*4+v)*3,y=(a*4+v)*4;this.pos[M]=c.x+this.last.x*g,this.pos[M+1]=c.y+this.last.y*g,this.pos[M+2]=c.z+this.last.z*g,this.col[y]=l.color.r,this.col[y+1]=l.color.g,this.col[y+2]=l.color.b,this.col[y+3]=v===0||v===3?0:m})}for(const a of["position","color"])this.mesh.geometry.attributes[a].needsUpdate=!0}}const Lc={close:{title:"Close",fov:50},first:{title:"First person",fov:74},wide:{title:"Wide",fov:62}},Im=1.75,Nm=2.3,Dm=.75,mx=.0022;class ZE{yaw=0;pitch=-.05;sensitivity=mx;up=0;away=1;reset(){this.yaw=0,this.pitch=-.05}turn(e,t){this.yaw=Math.atan2(Math.sin(this.yaw+e*this.sensitivity),Math.cos(this.yaw+e*this.sensitivity)),this.pitch=me(this.pitch-t*this.sensitivity,-1.35,1.4)}track(e,t,n,s,r){const o=this.camera(e,n),a=t.x-o.x,l=t.z-o.z,c=1-Math.exp(-s*10),h=(r??Math.atan2(a,-l))-this.yaw;this.yaw+=Math.atan2(Math.sin(h),Math.cos(h))*c,this.pitch+=(me(Math.atan2(t.y-o.y,Math.hypot(a,l))+(n==="close"?this.tilt:0),-.6,1.1)-this.pitch)*c}get dir(){const e=Math.cos(this.pitch);return{x:Math.sin(this.yaw)*e,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*e}}get tilt(){return Math.atan(this.up/9)}move(e,t,n=this.yaw){const s=Math.sin(n),r=Math.cos(n);return{mx:e*r+t*s,mz:e*s-t*r}}camera(e,t){if(t==="first")return{x:e.x,y:e.y+Im,z:e.z};const n=this.dir,s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Nm*this.away*Math.max(.8,Math.cos(this.pitch));return{x:e.x-s*o+r*Dm,y:e.y+Im+.25+this.up-n.y*Nm*(n.y>0?.5:.7),z:e.z+r*o+s*Dm}}}class Gs{static N=12;mesh;pts=[];pos=new Float32Array(Gs.N*6);col=new Float32Array(Gs.N*8);amount=0;hot=0;constructor(){const e=new Rt,t=[];e.setAttribute("position",new Dt(this.pos,3)),e.setAttribute("color",new Dt(this.col,4));for(let n=0;n<Gs.N-1;n++)t.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);e.setIndex(t),this.mesh=new Te(e,new zt({vertexColors:!0,transparent:!0,depthWrite:!1,side:an})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}clear(){this.pts=[],this.amount=0}update(e,t,n,s,r){if((!s||this.pts[0]&&this.pts[0].distanceTo(e)>3)&&(this.pts=[]),r>0&&(this.pts.unshift(e.clone()),this.pts.length=Math.min(this.pts.length,Gs.N)),this.amount+=(me((t-11)/10,0,1)-this.amount)*Math.min(1,r*12),this.mesh.visible=this.pts.length>2&&this.amount>.02,!!this.mesh.visible){for(let o=0;o<Gs.N;o++){const a=this.pts[Math.min(o,this.pts.length-1)],l=this.pts[Math.min(o+1,this.pts.length-1)],c=1-o/(Gs.N-1),h=a.clone().sub(o+1<this.pts.length?l:this.pts[this.pts.length-2]).cross(n.clone().sub(a)).normalize().multiplyScalar(De.radius*.85*c);o+1>=this.pts.length&&h.set(0,0,0),this.pos.set([a.x+h.x,a.y+h.y,a.z+h.z,a.x-h.x,a.y-h.y,a.z-h.z],o*6);const u=c*c*.42*this.amount*me((a.distanceTo(n)-1.5)/3,0,1),f=this.hot,d=[1,.97-.38*f,.88-.78*f,u*(1+f*.7)];this.col.set([...d,...d],o*8)}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.color.needsUpdate=!0}}}const jE=.16,QE=i=>{const e=Qg(i),t=i.width/2+1.6,n=-i.halfLength-1.4;return[[e.x,e.y,0,Math.PI/2],[-e.x,0,0,-Math.PI/2],[-t,0,n,.6],[t,0,n,-.6]].map(([s,r,o,a])=>({x:s,y:r,z:o,yaw:a}))},Um=i=>({pos:{x:i.x,y:i.y,z:i.z},vel:{x:0,y:0,z:0},face:{x:Math.sin(i.yaw),y:0,z:Math.cos(i.yaw)},dir:{x:0,y:0,z:1},grounded:!0,pose:"ready",poseTime:0,squat:-1,charge:0});function e2(i){i.floor?.target.dispose(),i.group.traverse(e=>{const t=e;t.geometry?.dispose();for(const n of[t.material??[]].flat()){for(const s of Object.values(n))s instanceof Qt&&s.dispose();n.dispose()}e instanceof Zs&&e.dispose()})}class ic{scene=new s_;cam=new Fn(62,1,.1,90);gl;showLanding=!0;high=!0;ready;venue;court=et;built=new Map;key;fills;hemi=new MM;overlays;hero=!1;studio=null;frame={near:0,turn:0};drift=0;grounded=[];athletes=[];asked=new Map;bodies=[];officials=[];stage=new yn;beat=0;post;ball;blob;landing=Uo(.34,.022,16777215,.95,.14);target=Uo(El,.06,16738842,1,.34);aim=new yn;aimMat=new zt({color:16777215,transparent:!0,opacity:.95,depthTest:!1});showFlight=!1;flight=new Lm(300,4);meet=new Te(Ku(De.radius*1.3,De.radius*.1,.12),nc(8381338,1));tint={path:new Me,now:new Me};pathApex=null;path=new Lm(100,4);pathEnd=new Te(Ku(De.radius*1.1,De.radius*.1,.12),nc(16766586,1));gold=new Me(16766586);cover=Uo(Jn.reach,.022,16766586,.85);runway=new yn;takeoff=Uo(.36,.03,8381338,1,.2);closing=Uo(1,.022,16777215,.9);steps=[];arrow=new yn;streak=new Gs;look=new I(0,2,-2);shake=0;slowFrames=0;constructor(){const e=this.gl=new LT({antialias:!1,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Yo,e.toneMapping=Mf,document.body.prepend(e.domElement);const t=this.scene;t.add(this.stage);const n=this.key=new Dl;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=5,n.shadow.normalBias=.025,n.shadow.bias=-2e-4,Object.assign(n.shadow.camera,{left:-9,right:9,top:14,bottom:-14,near:1,far:18}),t.add(n),this.fills=[new Dl,new Dl],t.add(...this.fills,this.hemi),this.ball=new Te(new Ti(De.radius,48,32),Ql()),$f(this.ball),this.ball.castShadow=!0,t.add(this.ball),this.blob=new Te(new Zl(1,40).rotateX(-Math.PI/2),Ol(0,.45)),this.blob.position.y=.012,this.blob.renderOrder=3,t.add(this.blob),t.add(this.landing,this.target,this.streak.mesh,this.cover);const s=(c,h,u,f)=>{const d=new Te(new Vt(c,h).rotateX(-Math.PI/2),this.aimMat);d.position.set(u,0,f),d.renderOrder=5,this.aim.add(d)};for(const c of[-1,1])s(.2,.028,c*.25,0),s(.028,.2,0,c*.25);const r=new Te(new Zl(.035,20).rotateX(-Math.PI/2),this.aimMat);r.renderOrder=5,this.aim.add(r),this.aim.position.y=.03,t.add(this.aim);const o=new $r([[-.02,.5],[.02,.5],[.02,1.55],[.11,1.55],[0,1.8],[-.11,1.55],[-.02,1.55]].map(([c,h])=>new ae(c,h))),a=new Te(new so(o).rotateX(-Math.PI/2),Ol(16777215,.75));a.renderOrder=3,this.arrow.add(a),t.add(this.arrow);const l=new so(new $r([[-.18,-.08],[0,.1],[.18,-.08],[.18,-.03],[0,.15],[-.18,-.03]].map(([c,h])=>new ae(c,h)))).rotateX(-Math.PI/2);for(let c=0;c<4;c++){const h=new Te(l,Ol(8381338,.35+c*.15));h.renderOrder=3,this.steps.push(h),this.runway.add(h)}this.runway.add(this.takeoff,this.closing),t.add(this.runway);for(const c of[this.meet,this.pathEnd])c.material.depthTest=!1,c.renderOrder=5;t.add(this.path.mesh,this.flight.mesh,this.meet,this.pathEnd),this.cam.position.set(0,3,10),this.overlays=[this.landing,this.target,this.aim,this.arrow,this.path.mesh,this.pathEnd,this.flight.mesh,this.meet,this.runway,this.cover],this.post=new XT(e,t,this.cam,()=>[...this.venue.crowd,...this.venue.far,this.venue.net.sheet,this.stage,this.blob,this.streak.mesh,...this.athletes.flatMap(c=>c.lines),...this.overlays]),this.ready=this.need(2).then(()=>Promise.all(KE.map(c=>tc.load(c)))).then(c=>{this.officials=c,c.forEach(h=>{this.stage.add(h.root),h.send(e)}),this.dress()}),addEventListener("resize",()=>this.resize())}need(e){const t=n=>{let s=this.asked.get(n);return s||this.asked.set(n,s=tc.load($u[n]).then(r=>{this.athletes[n]=r,r.root.visible=!1,r.dress(this.venue?.mood.sand??!1),this.scene.add(r.root)})),s};return Promise.all([0,Wu].flatMap(n=>Array.from({length:e},(s,r)=>t(n+r)))).then(()=>{})}inset=0;mode="close";head=new I;cut=!0;setMode(e){this.mode=e,this.cut=!0,this.cam.fov=Lc[e].fov,this.cam.near=e==="first"?.05:.1,this.resize()}sharp=1.35;resize(){const e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,this.high?this.sharp:1);this.gl.setPixelRatio(n),this.gl.setSize(e,t),this.post.setSize(Math.floor(e*n),Math.floor(t*n)),this.venue.floor?.resize(e*n,t*n),this.cam.aspect=e/t,this.cam.setViewOffset(e,t,-this.inset/2,0,e,t),this.cam.updateProjectionMatrix()}setQuality(e){this.high=e,e&&(this.sharp=1.35),this.slowFrames=0,this.post.setFull(e),this.resize()}setCourt(e,t=this.court){const n=this.scene;if(this.venue&&n.remove(this.venue.group),t!==this.court){for(const a of this.built.values())e2(a.venue),a.env.dispose();this.built.clear(),this.court=t}let s=this.built.get(e);const r=s?.venue??fr[e].make(t),o=r.mood;this.venue=r,n.add(r.group),n.background=new Me(o.sky),n.fog=new Nf(...o.fog),this.gl.toneMappingExposure=o.exposure,this.key.color.set(o.key.color),this.key.intensity=o.key.power,this.key.position.set(...o.key.at),o.fills.forEach(([a,l,c,h,u],f)=>{this.fills[f].position.set(a,l,c),this.fills[f].intensity=h,this.fills[f].color.set(u)}),this.hemi.color.set(o.hemi[0]),this.hemi.groundColor.set(o.hemi[1]),this.hemi.intensity=o.hemi[2];for(const a of[this.landing,this.closing,this.arrow.children[0]])a.material.color.set(o.marks.main);this.aimMat.color.set(o.marks.main),this.tint.path.set(o.marks.main),this.tint.now.set(o.sand?o.marks.guide:1032778),this.meet.material.color.copy(this.tint.now);for(const a of[this.takeoff,...this.steps])a.material.color.set(o.marks.guide);if(this.steps.forEach((a,l)=>a.material.opacity=o.sand?.75+l*.08:.55+l*.15),this.blob.material.opacity=o.sand?.6:.45,!s){const a=[this.ball,this.blob,this.stage,this.streak.mesh,...this.overlays,...this.athletes.filter(Boolean).map(h=>h.root)],l=a.map(h=>h.visible);a.forEach(h=>h.visible=!1),n.environment=null;const c=new Sa(this.gl);s={venue:r,env:c.fromScene(n,.03,.1,600,{position:new I(0,2.2,2)}).texture},c.dispose(),a.forEach((h,u)=>h.visible=l[u]),this.built.set(e,s)}n.environment=s.env,n.environmentIntensity=o.env,this.cam.far=o.sand?700:90,this.dress(),this.resize()}dress(){const e=this.venue.mood;this.athletes.forEach(t=>t.dress(e.sand)),this.officials.forEach((t,n)=>t.root.visible=n<e.officials)}setBall(e){this.ball.material=Ql(e)}bump(e){this.shake=Math.max(this.shake,e)}onEvent(e){e.type==="touch"&&(this.bodies[e.player]?.touch(e.kind),this.streak.clear(),this.streak.hot=e.kind==="spike"?e.used:0),e.type==="surface"&&e.surface==="net"&&this.venue.net.hit(e.pos.x,e.pos.y,e.speed),e.type==="surface"&&e.surface==="floor"&&this.venue.puff?.(e.pos.x,e.pos.z,Math.min(1,e.speed/14))}cheer(e){this.venue.cheer(e)}draw(e,t,n,s,r,o,a){const l=t.ball,c=t.players[0],h={x:l.pos.x+l.vel.x*r,y:Math.max(De.radius,l.pos.y+l.vel.y*r),z:l.pos.z+l.vel.z*r},u=t.live||t.held!==null;this.ball.visible=this.blob.visible=u,this.ball.position.set(h.x,h.y,h.z);const f=ys(l.spin),d=f>.1?new I(l.spin.x/f,l.spin.y/f,l.spin.z/f):new I(1,0,0);this.ball.rotateOnWorldAxis(d,(f>.1?f:1.2)*s),this.blob.position.x=h.x,this.blob.position.z=h.z,this.blob.scale.setScalar(.11+h.y*.02);const p=t.live&&this.showLanding?e.standSpot(a.yaw):null,x=this.showLanding&&c.grounded?e.spikeGuide():null;if(this.runway.visible=!!x,x){const y=-Math.atan2(x.takeoff.x-x.start.x,-(x.takeoff.z-x.start.z));this.steps.forEach((b,w)=>{const _=w/4;b.position.set(x.start.x+(x.takeoff.x-x.start.x)*_,.016,x.start.z+(x.takeoff.z-x.start.z)*_),b.rotation.y=y});for(const b of[this.takeoff,this.closing])b.position.x=x.takeoff.x,b.position.z=x.takeoff.z;this.closing.visible=x.jumpIn>0&&x.jumpIn<2,this.closing.visible&&this.closing.scale.set(.36+x.jumpIn*1.6,1,.36+x.jumpIn*1.6)}if(this.landing.visible=!!p&&!x,p){this.landing.position.x=p.x,this.landing.position.z=p.z;const y=l.wobble?Ot(l,Nt.height)?.t??0:0;this.landing.scale.setScalar(1+Math.min(1.6,y*1.4)*Math.min(1.5,Math.abs(l.wobble)))}this.target.visible=!!e.target,e.target&&(this.target.position.x=e.target.x,this.target.position.z=e.target.z),this.cover.visible=t.live&&h.z<0&&cc(c),this.cover.position.x=c.pos.x,this.cover.position.z=c.pos.z,this.aim.visible=!!n,n&&(this.aim.position.x=n.x,this.aim.position.z=n.z,this.aim.scale.setScalar(n.loose?1.8:1)),this.arrow.visible=this.mode==="wide",this.arrow.position.set(c.pos.x,.02,c.pos.z),this.arrow.rotation.y=-(c.pose==="hands"?ff(c.pos,c.team,c.dir,c.power):a.yaw);const m=this.cast(t.players.map(y=>y.team),e.liberos);this.bodies=m.map(y=>this.athletes[y.slot]),this.bodies.forEach((y,b)=>y?.wear(m[b].kit));const g=this.studio&&this.bodies[0];this.athletes.forEach(y=>y.root.visible=g?y===g:this.bodies.includes(y)),this.stage.visible=!g,this.bodies.forEach((y,b)=>{const w=t.players[b];y&&(!g||y===g)&&(g?this.pose(y,s):y.update(w,u?h:{x:0,y:1.6,z:-3},t.live,s),y.send(this.gl))});const v=this.beat++%Math.max(1,this.officials.length),M=this.officials[v];M&&(M.update(Um(QE(this.court)[v]),u?h:{x:0,y:1.5,z:0},!1,this.beat<=8?1:s*this.officials.length),M.send(this.gl)),t.players.forEach((y,b)=>{y.grounded&&this.grounded[b]===!1&&this.venue.puff?.(y.pos.x,y.pos.z,.3),y.pose==="dive"&&y.poseTime<.5&&y.grounded&&this.beat%5===0&&this.venue.puff?.(y.pos.x+y.face.x*.5,y.pos.z+y.face.z*.5,.25),this.grounded[b]=y.grounded}),this.venue.update(s),this.venue.scoreboard(o,e.board.big,e.board.small),this.mode==="wide"?this.wideCamera(t,h,a,s):this.lookCamera(c,a,s),this.debug&&(this.cam.position.set(...this.debug.from),this.cam.lookAt(...this.debug.to)),this.drawPath(t,c),this.drawFlight(t,c,e.next,h),this.studio?this.portrait():this.hero?this.showcase(s):this.ball.castShadow=!this.venue.mood.sand,this.streak.update(this.ball.position,ys(l.vel),this.cam.position,t.live,s),this.venue.floor?.render(this.gl,this.scene,this.cam,[...this.overlays,this.blob,this.streak.mesh,this.stage,...this.venue.crowd,...this.hero?[this.ball]:[]],this.high),this.mode==="first"&&!this.hero&&!this.studio&&(this.bodies[0]?.showHead(!1),this.bodies[0]?.send(this.gl)),this.post.render(),this.bodies[0]?.showHead(!0)}offscreen(){if(!this.ball.visible)return null;const e=this.ball.position.clone().applyMatrix4(this.cam.matrixWorldInverse),t=e.z>-.1,n=this.ball.position.clone().project(this.cam),s=this.inset,r=innerWidth,o=innerHeight,a=(n.x+1)/2*r,l=(1-n.y)/2*o;if(!t&&a>s+8&&a<r-8&&l>8&&l<o-8)return null;const c=(s+r)/2,h=o/2;let u=e.x,f=-e.y;t&&Math.abs(u)<.3&&Math.abs(f)<.3&&(f=1);const d=Math.min(((r-s)/2-46)/Math.abs(u||1e-6),(o/2-46)/Math.abs(f||1e-6));return{x:c+u*d,y:h+f*d,angle:Math.atan2(f,u)}}people=new Map;roles={key:"",list:[]};cast(e,t=[]){const n=JSON.stringify([e,t,[...this.people]]);return n!==this.roles.key&&(this.roles={key:n,list:px(e,t,this.people)}),this.roles.list}static SPOT={x:0,z:4.2};pose(e,t){const n=this.studio,s=ic.SPOT,r=1-Math.exp(-t*7);this.frame.turn+=(n.turn-this.frame.turn)*r,this.frame.near+=((n.face?1:0)-this.frame.near)*r;const o=this.frame.turn;e.update(Um({...s,y:0,yaw:o}),{x:s.x+Math.sin(o)*4,y:1.72,z:s.z+Math.cos(o)*4},!1,t)}portrait(){const e=this.frame.near,t=this.cam,n=ic.SPOT,s=4.7+(1.75-4.7)*e,r=1.02+(1.7-1.02)*e;t.fov!==30&&(t.fov=30,t.updateProjectionMatrix()),t.position.set(n.x,r+.12,n.z+s),t.up.set(0,1,0),t.lookAt(n.x,r,n.z),t.updateMatrixWorld(),this.ball.visible=!1;for(const o of[this.blob,this.streak.mesh,...this.overlays])o.visible=!1}setStudio(e){!!this.studio!==e&&(this.studio=e?{turn:.4,face:!1}:null,this.frame={near:0,turn:.4},this.setMode(this.mode))}showcase(e){this.drift+=e;const t=.5+Math.sin(this.drift*.11)*.55,n=this.cam;n.fov!==48&&(n.fov=48,n.updateProjectionMatrix()),n.position.set(Math.sin(t)*13.5,3.1+Math.sin(this.drift*.17)*.4,Math.cos(t)*13.5),n.up.set(0,1,0),n.lookAt(0,1.75,-1),n.updateMatrixWorld(),this.ball.visible=!0,this.ball.castShadow=!1,this.ball.position.copy(n.localToWorld(new I(.36,-.17,-1.05))),this.ball.rotateOnWorldAxis(new I(.25,1,0).normalize(),e*.7);for(const s of[this.blob,this.streak.mesh,...this.overlays])s.visible=!1}setHero(e){this.hero=e,this.setMode(this.mode),e&&this.streak.clear()}drawFlight(e,t,n,s){const r=this.showFlight&&!this.hero&&(t.pose!=="serve"||n==="float"&&!t.swung&&t.poseTime<sn.contactAt-At.swing)?Yv(e,t,n):null,o=r?.points.at(-1)?.at,a=!!r&&!!o&&(n!==null||o.z>0);if(this.flight.mesh.visible=a,this.meet.visible=a&&!!r.meet,!a)return;const l=[];for(const c of r.points){const h=Math.hypot(c.at.x-s.x,c.at.y-s.y,c.at.z-s.z)-De.radius*1.2,u=Math.hypot(c.at.x-o.x,c.at.y-o.y,c.at.z-o.z),f=me(h/.5,0,1)*me(u/.6,0,1);l.push(c.now?{at:c.at,color:this.tint.now,width:4.2,alpha:me(h/.1,0,1)}:{at:c.at,color:this.tint.path,width:1.8,alpha:f*(n&&!c.after?.9:.35)})}this.flight.draw(l,this.cam,innerHeight),r.meet&&this.face(this.meet,r.meet)}face(e,t){e.position.set(t.x,t.y,t.z),e.quaternion.copy(this.cam.quaternion),e.scale.setScalar(me(e.position.distanceTo(this.cam.position)/2.2,.12,1.2))}drawPath(e,t){const n=this.pathApex!==null&&e.live&&t.pose==="hands"&&t.cooldown<=0;if(this.path.mesh.visible=this.pathEnd.visible=n,!n)return;const s=jx(e,t,this.pathApex,.025);this.path.draw(s.map((r,o)=>({at:r,color:this.gold,width:2.4,alpha:.95*me(o/6,0,1)})),this.cam,innerHeight),this.face(this.pathEnd,s[s.length-1])}lookCamera(e,t,n){const s=this.cam,r=t.dir;this.shake*=Math.exp(-n*14);const o=this.shake*.35*Math.sin(performance.now()*.09);if(this.mode==="first"){const a=e.pose==="dive"?-.14:jE,l=this.bodies[0]?.headAt(new I)??new I(e.pos.x,e.pos.y+1.7,e.pos.z);l.sub(new I(e.pos.x,e.pos.y,e.pos.z)),this.head.lerp(l,this.cut?1:1-Math.exp(-n*12)),s.position.set(e.pos.x+this.head.x-Math.sin(t.yaw)*a,e.pos.y+this.head.y+(e.pose==="dive"?.24:.1),e.pos.z+this.head.z+Math.cos(t.yaw)*a)}else{const a=t.camera(e.pos,this.mode);s.position.set(a.x,a.y,a.z)}this.cut=!1,this.mode==="close"&&(r.y-=t.tilt),s.up.set(0,1,0),s.lookAt(s.position.x+r.x+o*.2,s.position.y+r.y+o*.15,s.position.z+r.z)}wideCamera(e,t,n,s){const r=e.players[0],o=e.ball,a=this.cut?1:1-Math.exp(-s*9),l=this.cam.position,c=e.live&&ys(o.vel)>1?me(t.z+3.2-(r.pos.z+5),0,5):0,h=new I(r.pos.x*.92,2.9+n.up+r.pos.y*.45+c*.12,r.pos.z+5*n.away+c);l.lerp(h,c>0?1-Math.exp(-s*6):a);const u=Yn.degToRad(this.cam.fov/2),f=10,d=-.1-n.tilt;let p=d,x=me(n.yaw*.2,-.15,.15);if(e.live&&t.z<l.z-.6){const g=l.z-t.z,v=Math.atan2(t.y-l.y,Math.hypot(g,t.x-l.x)),M=Math.atan2(t.x-l.x,g);p=me(Math.max(p,v-u*.78),d,.42);const y=Math.atan(Math.tan(u)*this.cam.aspect)*.8;x=me(x,M-y,M+y)}this.look.lerp(new I(Math.tan(x)*f,Math.tan(p)*f,-f),1-Math.exp(-s*7)),this.shake*=Math.exp(-s*14);const m=this.shake*Math.sin(performance.now()*.09);this.cam.lookAt(l.x+this.look.x+m,l.y+this.look.y+m*.7,l.z+this.look.z),this.cut=!1}debug=null;pace=1/60;trial=null;capped=!1;get framePace(){return this.pace}watch(e){if(this.pace+=(e-this.pace)*.03,this.trial){if(this.high)return this.trial=null,!1;if(++this.trial.frames<120)return!1;const t=this.pace<this.trial.before*.85;return this.trial=null,t?!1:(this.capped=!0,this.setQuality(!0),!0)}return!this.high||this.capped||(this.slowFrames=e>.019?this.slowFrames+1:Math.max(0,this.slowFrames-2),this.slowFrames<150)?!1:(this.slowFrames=0,this.sharp>1.1&&devicePixelRatio>1?(this.sharp=1.1,this.resize(),!1):(this.trial={before:this.pace,frames:0},this.setQuality(!1),!0))}}const O=i=>document.getElementById(i),jn=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},jf=i=>{try{return localStorage.getItem(i)}catch{return null}},gx=i=>jf(i)??"",As=(i,e,t)=>{const n=jf(i);return n!==null&&Object.hasOwn(e,n)?n:t},Qf=i=>{try{const e=JSON.parse(jf(i)??"{}");return e&&typeof e=="object"?e:{}}catch{return{}}},ds=i=>[...document.querySelectorAll(`#${i} button`)],Kt=(i,e,t)=>ds(i).forEach(n=>n.setAttribute("aria-pressed",String(n.dataset[e]===t))),Zt=(i,e="")=>Object.assign(document.createElement(i),{textContent:e});function Vn(i,e,t,n,...s){const r=Zt("button");r.append(...s),r.dataset[e]=t,r.onclick=n,O(i).append(r)}const sc={easy:"Easy",normal:"Normal",hard:"Hard"},Om={face:"Face",front:"Front",back:"Back"};class t2{constructor(e,t){this.view=e,this.onChange=t;const n=(o,a)=>{for(const[l,c]of Object.entries(a))Vn(`p-${o}`,"k",l,()=>this.pick(o,l),typeof c=="string"?c:c.title)},s=(o,a)=>{for(const[l,c]of Object.entries(a)){const h=Zt("i");h.style.background=c.color,Vn(`p-${o}`,"k",l,()=>this.pick(o,l),h);const u=ds(`p-${o}`).at(-1);u.title=c.title,u.setAttribute("aria-label",c.title)}};n("hair",Bl),s("hairColor",aa),s("skin",gc),s("eyeColor",xc),n("face",vc),n("eyes",yc);for(const o of Object.keys(Om))Vn("p-side","s",o,()=>this.look(o),Om[o]);this.name.oninput=()=>{const o=b0(this.name.value);o!==this.name.value&&(this.name.value=o),this.look("back"),this.set({...this.now,name:o.trimEnd()})},this.number.oninput=()=>{this.number.value=this.number.value.replace(/\D/g,"").slice(0,2);const o=w0(this.number.value);this.look("back"),o&&this.set({...this.now,number:o})},this.number.onblur=()=>{this.number.value=String(this.now.number)},this.name.onfocus=this.number.onfocus=()=>this.look("back"),O("p-random").onclick=()=>{this.set(_v(this.now)),this.look("face")};const r=e.gl.domElement;r.addEventListener("pointerdown",o=>{e.studio&&r.setPointerCapture(o.pointerId)}),r.addEventListener("pointermove",o=>{e.studio&&r.hasPointerCapture(o.pointerId)&&(e.studio.turn+=o.movementX*.012,Kt("p-side","s",""))}),this.show()}view;onChange;now=gs({...ks,...Qf("player")});name=O("p-name");number=O("p-number");opened(){this.name.value=this.now.name,this.number.value=String(this.now.number),this.look("front"),ds("p-side")[1].focus()}pick(e,t){this.set(gs({...this.now,[e]:t})),this.look("face")}set(e){this.now=e,jn("player",JSON.stringify(e)),this.show(),this.onChange(e)}show(){for(const r of["hair","hairColor","skin","eyeColor","face","eyes"])Kt(`p-${r}`,"k",this.now[r]);const{name:e,number:t,hair:n,hairColor:s}=this.now;O("badge").textContent=String(t),O("badge").style.borderColor=aa[s].color,O("playername").textContent=`Your player: ${e?`${e}, `:""}no. ${t}, ${Bl[n].toLowerCase()} hair`}look(e){const t=this.view.studio;if(!t)return;Kt("p-side","s",e);const n=e==="back"?Math.PI+.25:.35;t.face=e==="face",t.turn+=Math.atan2(Math.sin(n-t.turn),Math.cos(n-t.turn))}}const Fm=[["Points","Kills, aces, blocks and anything else that won a point",g0],["Kills","Attacks that won the point, out of all attacks",i=>i.attacks?`${i.kills}/${i.attacks}`:0],["Aces","Serves that won the point",i=>i.aces],["Blocks","Blocks that won the point",i=>i.blocks],["Digs","Attacks kept off the floor",i=>i.digs],["Assists","Sets and passes that led straight to a kill",i=>i.assists],["Errors","Points lost by their own touch",i=>i.errors]],Uh=i=>i.n?`${Math.round(100*i.quality/i.n)}%`:"-",zm=i=>i?l0(i):"-";function n2(i,e,t,n,s){const r=e.lines[0],o=(f,d)=>{const p=Zt("div");return p.append(Zt("b",String(f)),Zt("span",d)),p},a=Zt("div");a.className="tiles",a.append(o(g0(r),"points"),o(r.attacks?`${r.kills} of ${r.attacks}`:"-","spikes won"),o(r.digs,"digs"),o(Uh(r.contact.spike),"spike contact"),o(Uh(r.contact.pass),"pass contact"),o(Uh(r.contact.set),"set contact"),o(zm(r.fastest.spike),"fastest spike"),o(zm(r.fastest.serve),"fastest serve"));const l=Zt("table");for(const f of[0,1]){const d=Zt("tbody"),p=Zt("tr"),x=Zt("th",`${n[f]}  ${s[f]}`);x.scope="rowgroup",d.className=f?"them":"us",p.append(x);for(const[g,v]of Fm){const M=Zt("th",g);M.title=v,M.scope="col",p.append(M)}d.append(p);const m=(g,v,M)=>{const y=Zt("tr"),b=Zt("th",g);b.scope="row",y.className=M,y.append(b,...Fm.map(([,,w])=>Zt("td",String(w(v))))),d.append(y)};e.lines.forEach((g,v)=>{v<e.lines.length/2==(f===0)&&m(t(v),g,v?"":"me")}),m("Team",e.team(f),"sum"),l.append(d)}const c=`Longest rally: ${e.longest} touches.`,h=`Points from the other side's mistakes: ${e.given[0]} for you, ${e.given[1]} for them.`,u=Zt("p",(e.partial?"Counted since you joined. ":"")+(e.rallies?`${c} ${h}`:"Stats fill in as points are played."));i.replaceChildren(a,l,u)}class i2{last=null;swing=null;air=null;tried=null;now=null;near=null;ghost=null;over=!1;ballAge=0;reset(){this.last=this.swing=this.air=null,this.clear(),this.over=!1,this.ghost=null}clear(){this.tried=this.now=this.near=null}before(e,t,n,s){!t.easy||!e.live||t.pose==="serve"||e.held===t.id?this.ghost=null:(!this.ghost||t.grounded&&(t.cooldown>0||!this.tried&&t.pose!=="platform"&&t.pose!=="hands"))&&(this.ghost=structuredClone(t)),this.look(e,t,n),this.ghost&&tv(e,this.ghost,s,kn)}look(e,t,n){const s=this.ghost?{x:t.pos.x-this.ghost.pos.x,z:t.pos.z-this.ghost.pos.z}:void 0,r=e.ball,o=r.vel;if(r.t<this.ballAge-.5&&(this.over=!1),this.ballAge=r.t,t.pose==="swing"&&!t.swung&&t.poseTime<=Ke.contactAt+kn){const g=Hh(t);this.swing={x:r.pos.x-g.x,z:r.pos.z-g.z,clean:jr(e,t)/ci(t),reach:Ke.radius/ci(t),yaw:t.aim,help:s}}if(t.grounded)this.air=null;else if(t.charge>0&&e.live){const g=Hh(t),v=Math.hypot(r.pos.x-g.x,r.pos.y-g.y,r.pos.z-g.z);(!this.air||v<this.air.d)&&(this.air={x:r.pos.x-g.x,z:r.pos.z-g.z,d:v,clean:jr(e,t)/ci(t),reach:Ke.radius/ci(t),yaw:n,help:s})}if(!e.live||this.over)return this.clear();if(t.cooldown>0)return;const a=t.pose==="platform"||t.pose==="hands"||t.pose==="dive";if(a&&(this.tried=t.pose==="platform"?"pass":t.pose==="hands"?"set":"dive"),!this.tried||!t.grounded)return;const l=this.tried==="pass"?Nt:this.tried==="set"?Ve:On,c=r.pos.x+o.x*kn-t.pos.x,h=r.pos.y+o.y*kn-l.height,u=r.pos.z+o.z*kn-t.pos.z,f=Math.hypot(c,u),d=this.tried==="pass"&&f>.3,p=d?c/f:t.face.x,x=d?u/f:t.face.z;this.now={x:c-p*l.forward,z:u-x*l.forward,clean:(hf(e,t)+.02)/ci(t),reach:l.radius/ci(t),yaw:n,help:s};const m=Math.hypot(this.now.x,h,this.now.z);(!this.near||m<this.near.d)&&(this.near={...this.now,d:m,up:a})}after(e){let t=null;for(const n of e)if(!(n.type==="touch"&&n.fix)){if(n.type==="touch"){const s=n.kind==="serve"&&!!this.swing,r=n.kind==="spike"||n.kind==="tip"||s,o=r?this.swing:this.now;n.player===0&&o&&(r||n.kind==="pass"||n.kind==="set")&&(this.last={...o,kind:n.note==="Diving save"?"dive":s?"jump serve":n.kind,quality:n.quality,note:n.note}),n.player===0&&(this.swing=null),this.clear(),this.over=!1}else if(n.type==="whiff"&&n.player===0&&this.swing)this.last={...this.swing,kind:"spike",quality:0,note:n.note,miss:n.note},this.swing=null;else if(n.type==="unreleased"&&n.player===0&&this.air)this.last={...this.air,kind:"spike",quality:0,note:"",miss:"Never released"};else if(n.type==="surface"&&n.surface==="floor"){if(this.tried&&this.near&&n.pos.z>0&&!this.over){const s=this.near,r=Math.hypot(s.x,s.z)<s.reach,o=r&&!s.up?"Arms down too soon":"Missed";this.last=t={...s,kind:this.tried,quality:0,note:"",miss:o}}this.clear(),this.over=!0}}return t}}let $e=null,ba,Ss,xx=1;function s2(i){xx=i,$e&&Ss.gain.setTargetAtTime(i,$e.currentTime,.02)}function vx(){if($e){$e.resume();return}$e=new AudioContext,Ss=$e.createGain(),Ss.gain.value=xx,Ss.connect($e.destination),ba=$e.createBuffer(1,$e.sampleRate*1.5,$e.sampleRate);const i=ba.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}function Fl(i,e,t,n=.12,s=0){if(!$e)return;const r=$e.createStereoPanner();r.pan.value=s,r.connect(Ss);const o=$e.currentTime,a=$e.createOscillator(),l=$e.createGain();if(a.frequency.setValueAtTime(e*1.8,o),a.frequency.exponentialRampToValueAtTime(e,o+.05),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(l).connect(r),a.start(o),a.stop(o+n),t<=0)return;const c=$e.createBufferSource(),h=$e.createBiquadFilter(),u=$e.createGain();c.buffer=ba,h.type="bandpass",h.frequency.value=1500,h.Q.value=.7,u.gain.setValueAtTime(t,o),u.gain.exponentialRampToValueAtTime(.001,o+.07),c.connect(h).connect(u).connect(r),c.start(o),c.stop(o+.08)}function r2(i){$e&&(i>1.2?[660,990]:[660]).forEach((e,t)=>{const n=$e.currentTime+.04+t*.09,s=$e.createOscillator(),r=$e.createGain();s.type="sine",s.frequency.value=e,r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.06*Math.min(1,i),n+.015),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),s.connect(r).connect(Ss),s.start(n),s.stop(n+.36)})}function yx(i){if(!$e)return;const e=$e.currentTime,t=$e.createBufferSource(),n=$e.createBiquadFilter(),s=$e.createGain();t.buffer=ba,t.loop=!0,n.type="bandpass",n.frequency.setValueAtTime(700,e),n.frequency.linearRampToValueAtTime(1100,e+.4),n.Q.value=.6,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13*i,e+.25),s.gain.exponentialRampToValueAtTime(.001,e+1.2+i),t.connect(n).connect(s).connect(Ss),t.start(e),t.stop(e+1.3+i)}let Gr=null;function o2(i){if(!$e)return;if(!i){Gr&&(Gr.g.gain.setTargetAtTime(0,$e.currentTime,.2),Gr.s.stop($e.currentTime+1),Gr=null);return}if(Gr)return;const e=$e.createBufferSource(),t=$e.createBiquadFilter(),n=$e.createGain(),s=$e.createGain(),r=$e.createOscillator(),o=$e.createGain();e.buffer=ba,e.loop=!0,t.type="lowpass",t.frequency.value=520,s.gain.value=.6,r.frequency.value=.12,o.gain.value=.4,r.connect(o).connect(s.gain),n.gain.setValueAtTime(0,$e.currentTime),n.gain.setTargetAtTime(.05,$e.currentTime,.8),e.connect(t).connect(s).connect(n).connect(Ss),e.start(),r.start(),Gr={s:e,g:n}}function a2(){if(!$e)return;const i=$e.currentTime,e=$e.createGain(),t=$e.createOscillator(),n=$e.createGain();e.connect(Ss),e.gain.setValueAtTime(1e-4,i),e.gain.exponentialRampToValueAtTime(.05,i+.02),e.gain.setValueAtTime(.05,i+.22),e.gain.exponentialRampToValueAtTime(1e-4,i+.32),t.frequency.value=38,n.gain.value=90,t.connect(n),t.start(i),t.stop(i+.33);for(const s of[2350,2790]){const r=$e.createOscillator();r.type="triangle",r.frequency.value=s,n.connect(r.frequency),r.connect(e),r.start(i),r.stop(i+.33)}}class l2{constructor(e){this.host=e;for(const t of Object.keys(sc))Vn("cpus","c",t,()=>{const n=this.host();n&&(n.setLevel(t),jn("cpu",t))},sc[t]);for(const t of[2,3])Vn("teamsize","n",String(t),()=>{this.held=null,this.host()?.setSize(t),jn("onlinesize",String(t))},`${t}v${t}`);ds("ease2").forEach(t=>t.onclick=()=>this.host()?.setEasy(t.dataset.e==="1")),ds("locks").forEach(t=>t.onclick=()=>this.host()?.setFree(t.dataset.f==="1")),O("shuffle").onclick=()=>{this.held=null,this.host()?.shuffle()}}host;held=null;shown=null;reset(){this.held=null}draw(e,t){this.shown={room:e,title:t};const{size:n,seats:s,you:r,host:o,free:a,level:l,easy:c}=e.lobby,h=this.host(),u=!!h||a;this.held!==null&&!s[this.held]&&(this.held=null),O("lobbytitle").textContent=t,O("bigcode").textContent=e.code;const f=d=>Zt("h3",`Team ${d+1}${Ri(r,n)===d?" (yours)":""}`);O("seats").replaceChildren(f(0),f(1),...s.map((d,p)=>p%2*n+(p>>1)).map(d=>this.seat(e,d,h,u))),O("seathint").textContent=this.held!==null?`Moving ${s[this.held]}. Click where they should go.`:h?"Click a player, then their new spot. Or click an open spot to move there.":u?"Click any spot to move there.":"Only the host can change teams.",O("shuffle").hidden=O("lockrow").hidden=!h,Kt("locks","f",a?"1":"0"),Kt("cpus","c",l),Kt("ease2","e",c?"1":"0");for(const d of[...ds("cpus"),...ds("ease2")])d.disabled=!h;O("lobby").classList.toggle("six",n>2),Kt("teamsize","n",String(n));for(const d of ds("teamsize"))d.disabled=!h||s.filter(Boolean).length>+d.dataset.n*2;O("begin").hidden=!h,O("lobbywait").textContent=h?"The CPU plays any empty spots. Friends can join late.":`Waiting for ${s[o]??"the host"} to start.`}seat(e,t,n,s){const{seats:r,you:o,pings:a}=e.lobby,l=r[t],c=Zt("button"),{held:h}=this;return c.append(t===o?`${l} (you)`:l??"CPU",Zt("span",h!==null?t===h?"Click again to cancel":l?`Swap with ${l}`:"Put them here":this.status(e,t,!!n,s,a[t]))),c.classList.toggle("held",t===h),c.disabled=!s||!n&&t===o,c.setAttribute("aria-pressed",String(t===o)),c.onclick=()=>{if(!n)return e.move(t);if(h===null&&l)this.held=t;else{const u=h??o;if(this.held=null,u!==t)return n.arrange(u,t)}this.shown&&this.draw(this.shown.room,this.shown.title)},c}status(e,t,n,s,r){const{seats:o,players:a,you:l,host:c}=e.lobby;if(!o[t])return s?"Click to move here":"Open spot";const u=t!==l&&!n&&s?"Click to swap":t!==c&&"Joined";return[`No. ${px(o.map((d,p)=>Ri(p,e.lobby.size)),[],Yu(a,c))[t].kit.number}`,t===c&&"Host",u,r!==null&&`${r} ms`].filter(Boolean).join(". ")}}const Oh=i=>`${Math.round(i)}%`;class c2{constructor(e,t){this.onUnits=t;for(const r of Object.keys(Hc))Vn("units","u",r,()=>{jn("units",r),this.measure(r),this.onUnits()},Hc[r]);const n=As("units",Hc,"metric");Ed(n),Kt("units","u",n),this.options={height:{min:-.4,max:1.6,usual:0,show:r=>Math.abs(r)<.05?"Normal":`${Qr(Math.abs(r))} ${r>0?"higher":"lower"}`,set:r=>{e.up=r}},distance:{min:70,max:200,usual:100,show:Oh,set:r=>{e.away=r/100}},mouse:{min:25,max:350,usual:100,show:Oh,set:r=>{e.sensitivity=mx*r/100}},sound:{min:0,max:100,usual:100,show:r=>r<1?"Off":Oh(r),set:r=>s2((r/100)**2)}};const s=Qf("options");for(const r of this.names){const o=s[r];this.set(r,typeof o=="number"&&isFinite(o)?o:this.options[r].usual,!1),O(`o-${r}`).oninput=a=>{vx(),this.set(r,+a.target.value)}}O("o-sound").onchange=()=>Fl(.5,105,.3),O("defaults").onclick=()=>this.names.forEach(r=>this.set(r,this.options[r].usual))}onUnits;options;now={};get names(){return Object.keys(this.options)}set(e,t,n=!0){const s=this.options[e],r=O(`o-${e}`),o=me(t,s.min,s.max);this.now[e]=o,s.set(o),r.value=String(o),O(`v-${e}`).textContent=s.show(o),r.setAttribute("aria-valuetext",s.show(o)),n&&jn("options",JSON.stringify(this.now))}measure(e){Ed(e),Kt("units","u",e),this.set("height",this.now.height,!1)}mouseSpeed(e){this.set("mouse",this.now.mouse*e)}opened(e){this.camera(e),O(e?"o-mouse":"o-height").focus()}camera(e){for(const t of["height","distance"])O(`o-${t}`).disabled=e;O("firstnote").hidden=!e}}const _e=new ic,_x=Object.keys(oa);let Se,ot=null,Ge=null,Lt=Bt(),Ic=!1,Ji=!1,Hn=!1,Gn=!0;const ps=new Set,Mr=new Set,_t=()=>!!Ge?.game&&Se===Ge.game,Nc=new Set;function Qi(){O("title").textContent=Se.title,O("goal").textContent=Se.goal,x2(),O("score").hidden=!!ot,O("match").hidden=!ot,ot?(O("us").textContent=String(ot.score[0]),O("them").textContent=String(ot.score[1]),O("usdot").hidden=ot.server>=ot.size,O("themdot").hidden=ot.server<ot.size):O("score").innerHTML=`<b>${Se.board.big}</b><br>${Se.board.small.replace(/ {2,}/g,", ")}`,Mx(),O("foot").textContent=[`Set height ${Qr(r0(Lt.apex))}`,Ic&&!_t()&&"Half speed",_t()&&Ge.ping!==null&&`Ping ${Ge.ping} ms${Ge instanceof Ua&&Ge.unsteady?", unsteady connection":""}`,!_e.high&&"Fast graphics (G for full)",ot&&(Ix()?"All aids on (L to turn off)":"L for all aids"),(_t()?Ge.lobby.easy:za)&&"Easy contact",Ji&&"Demo playing (B to take over)",_t()?"Esc for menu":"Esc to pause"].filter(Boolean).join("   ")}let ur=null;function Mx(){const i=ot?.formation??[];if(O("spots").hidden=!ot||!i.length&&!ur,O("spots").classList.toggle("live",ot?.phase==="rally"),!ot)return;const{width:e,halfLength:t}=Se.w.court,n=12,s=1.6,r=e/2+s,o=t+s,a=x=>[(x.x+r)*n,(x.z+o)*n].map(m=>+m.toFixed(1)),l=O("spotmap");l.setAttribute("viewBox",`0 0 ${2*r*n} ${2*o*n}`),O("spots").classList.toggle("big",i.length>5);const c=i.find(x=>x.id===0),[h,u]=a({x:-e/2,z:-t}),f=a({x:0,z:0})[1],d=c?.then?`<path class="then" d="M${a(c)}L${a(c.then)}"/><circle class="then" r="18" cx="${a(c.then)[0]}" cy="${a(c.then)[1]}"/>`:"";l.innerHTML=`<rect x="${h}" y="${u}" width="${e*n}" height="${2*t*n}"/><path class="net" d="M${h-6} ${f}H${h+e*n+6}"/>${d}`+i.map(x=>{const m=x.id===0?"you":Se.liberos?.includes(x.id)?"lib":"",g=x.id===0?"You":x.role??Sx(x.id);return`<g transform="translate(${a(x)})" class="${m}"><circle r="15"/><text>${g}</text></g>`}).join("")+(ur?h2(ur,a,r-.8,o-.8):"");const p=ur?u2(ur):"";O("landed").textContent=p,l.setAttribute("aria-label",`The court from above${p&&`. Last ball, ${p}`}`)}function h2({path:i,winner:e},t,n,s){const r=i[i.length-1],o=`M${i.map(t).join("L")}`,[a,l]=t({x:me(r.x,-n,n),z:me(r.z,-s,s)}),c=i.slice(0,-1).map(u=>`<circle r="4" cx="${t(u)[0]}" cy="${t(u)[1]}"/>`).join(""),h=`M${a-6} ${l-6}l12 12m0 -12l-12 12`;return`<g class="shot ${e===0?"won":"lost"}"><path class="edge" d="${o}"/><path d="${o}"/>${c}<path class="edge cross" d="${h}"/><path class="cross" d="${h}"/></g>`}function u2({reason:i,by:e,path:t}){const n=Se.w.court,s=t[t.length-1],r=Math.max(Math.abs(s.x)-n.width/2,Math.abs(s.z)-n.halfLength)-De.radius,o=(i==="Out"||i==="Serve out")&&r>0?`${i} by ${kl(r)}`:i;return e<0?o:`${bx(e)}: ${o}`}const Sx=i=>_e.cast(Se.w.players.map(e=>e.team),Se.liberos)[i].kit.number;function bx(i){const e=ot,t=Sx(i),n=_t()?Ge.lobby.seats:null,s=e.roleOf?.(i);return i===0?"You":n?n[m0(i,Ge.lobby.host,Ge.lobby.you,e.size)]??`CPU ${t}`:`${s?eo[s].title:"No."} ${t}`}function _o(){O("spots").style.left=O("keys").hidden?"20px":"288px",O("spots").style.top=O("keys").hidden?"76px":"14px",_e.inset=Gn||Dc?innerWidth<900?0:520:O("keys").hidden||innerWidth<900?0:280,O("call").style.paddingLeft=O("match").style.paddingLeft=O("say").style.paddingLeft=`${_e.inset}px`,O("foot").style.left=_e.inset?"288px":"20px",O("radar").style.left=`calc(50% + ${_e.inset/2-370}px)`,O("cue").style.left=`calc(50% + ${_e.inset/2}px)`,O("height").style.right=`calc(50% - ${_e.inset/2+160}px)`,O("boost").style.left=O("last").style.left=`calc(50% + ${_e.inset/2+300}px)`,O("power").style.right=`calc(50% - ${_e.inset/2+290}px)`,O("meter").style.left=`calc(50% + ${_e.inset/2+310}px)`,_e.venue&&_e.resize()}addEventListener("resize",_o);_o();const rc=new i2,ai=new qv;let js=!0,Ts=!0,wx=0;const Fh={early:.42,late:.16},Oo=i=>me((i+Fh.early)/(Fh.early+Fh.late),0,1)*100,f2=i=>i.clean?"good":i.percent>=50?"ok":"bad",Ju=i=>{if(i.held)return"Held too long";const e=Math.round(Math.abs(i.error)*1e3);return e<8?"Perfect":`${e} ms ${i.error<0?"early":"late"}`};function d2(){const i=ai.result,e=ai.toIdeal!==null&&Se.involved;if(O("meter").classList.toggle("off",!js||!(e||i||ai.jumpedEarly)),O("meter").classList.toggle("past",!e),!e&&!i){ai.jumpedEarly&&(O("read").className="bad",O("pct").textContent="",O("ms").textContent="Jumped too early");return}const t=Oo(e?-ai.toIdeal:i.error);O("fill").style.height=O("needle").style.bottom=`${t}%`,O("ideal").style.bottom=`${Oo(0)}%`,O("zone").style.bottom=`${Oo(-ai.clean)}%`,O("zone").style.height=`${Oo(ai.clean)-Oo(-ai.clean)}%`,O("read").className=i&&!e?f2(i):"",O("pct").textContent=i&&!e?`${i.percent}%`:"",O("ms").textContent=i&&!e?Ju(i):""}const rn=new ZE,zl=Object.keys(Lc);function ed(i){_e.setMode(i),jn("view",i),Kt("views","v",i)}const oc=new c2(rn,()=>{Qi(),ms(),ot&&sd()});let Dc=null;function br(i){Dc=i;const e=i!==null;for(const t of["settings","guide","looks","player"])O(t).hidden=t!==i;document.body.classList.toggle("setting",e),document.body.classList.toggle("making",i==="player"),_e.setHero(Gn&&(!e||i==="looks")),_e.setStudio(i==="player"),O("pause").hidden=e||Hn||Gn,O("home").hidden=e||!Gn||!!Ge,O("lobby").hidden=e||!Gn||!Ge,_o(),i==="guide"&&O("guide").querySelector("summary").focus(),i==="settings"&&oc.opened(_e.mode==="first"),i==="player"&&Oc.opened()}function p2(){const{team:i,level:e,from:t}=Se.w.boost,n=i===0&&e>.15&&Se.w.live;O("boost").classList.toggle("off",!n),n&&(O("b1").style.width=`${Math.min(1,e)*100}%`,O("b2").style.width=`${Math.max(0,e-1)*100}%`,O("btext").textContent=`${t==="pass"?"Set":"Spike"} boost${e>1.2?" x2":""}`)}let km=0;function $s(i,e,t){O("word").textContent=i,O("word").className=t,O("detail").textContent=e,O("call").classList.add("on"),clearTimeout(km),km=window.setTimeout(()=>O("call").classList.remove("on"),1100)}let Yt=null;function ms(){O("last").hidden=!Yt,Yt&&(O("lkind").textContent=`Last ${Yt.kind}`,O("lout").textContent=Yt.outcome,O("lout").className=Yt.tone,O("llines").replaceChildren(...Yt.lines.map(i=>Zt("div",typeof i=="string"?i:i()))))}let Ui="",zi=null;async function m2(){const i=O("play"),e=Zi(In)?Xi:2,t=()=>e===(Zi(In)?Xi:2),n=Promise.all([_e.ready,_e.need(e)]),s=setTimeout(()=>{t()&&(i.disabled=!0,i.textContent="Loading...")},0);try{await n,t()&&(i.disabled=!1,i.textContent="Play")}catch(r){i.disabled=!0,i.textContent=`Could not load: ${r instanceof Error?r.message:"try again"}`}finally{clearTimeout(s)}}const Zi=i=>i==="easy"||i==="normal"||i==="hard";let In="easy",td="easy";const Zu={match:"Match",practice:"Practice",online:"Online"};function wa(i){for(const e of Object.keys(Zu))O(`${e}mode`).hidden=e!==i;Kt("modes","m",i),O("play").hidden=i==="online"}function g2(i){wa(i),i==="match"&&!Zi(In)&&ni(td),i==="practice"&&Zi(In)&&ni("spike")}const Tx=Object.fromEntries(v0.map(i=>[i,`${i}v${i}`])),ju={rotate:"Take turns setting",setter:"Always setter"};let Xi=+As("size",Tx,"2"),nd=As("role",eo,"outside"),id=As("job",ju,"rotate"),za=As("contact",{easy:1,normal:1},"normal")==="easy";function sd(i=!!ot){if(O("stats").hidden=!i,O("box").classList.toggle("wide",i),!i||!ot)return;const e=ot;for(const t of["stats","results"])n2(O(t),e.tally,bx,["Your team",_t()?"Their team":"CPU"],e.score)}const rd=(i,e)=>{O("headline").textContent=i,O("resume").textContent=e},Ta={drill:{spot:!0,path:!0},match:{spot:!1,path:!1}};{const i=Qf("aids");for(const e of["drill","match"])for(const t of["spot","path"]){const n=i[e]?.[t];typeof n=="boolean"&&(Ta[e][t]=n)}typeof i.meter=="boolean"&&(js=i.meter)}const Ex=["meter","path","spot","slow"],Qu=i=>O(`a-${i}`);function x2(){const i={meter:js,path:Ts,spot:_e.showLanding,slow:Ic};for(const e of Ex)Qu(e).checked=i[e];O("aidsfor").textContent=ot?"Aids in matches":"Aids in drills"}for(const i of Ex)Qu(i).onchange=()=>{const e=Qu(i).checked;i==="meter"&&(js=tf=e),i==="path"&&(Ts=e),i==="spot"&&(_e.showLanding=e),i==="slow"&&(Ic=e),Ax(),Qi()};function Ax(){Ta[ot?"match":"drill"]={spot:_e.showLanding,path:Ts},jn("aids",JSON.stringify({...Ta,meter:js}))}function ni(i){if(In=i,O("rolerow").hidden=Xi!==6||!Zi(i),O("jobrow").hidden=Xi<3||Xi>5||!Zi(i),m2(),Zi(i)){td=i;const e=new S0(i,Math.random,Xi,Xi===6?nd:id==="setter"?"setter":"outside");ef(e,e)}else{const e=new hv(i);e.onResult=t=>{zi=t},ef(e,null)}}function ef(i,e){Se&&(Ta[ot?"match":"drill"]={spot:_e.showLanding,path:Ts}),Se=i,ot=e,ur=null,Uc(),_t()||(i.w.players[0].easy=za),e&&(e.onPoint=M2),e&&(e.onFake=(n,s)=>$s(n>1?"Both blockers bit!":n?"Blocker bit!":"They didn't bite",s<.45?"They expect fakes from you now. Hit one for real":"",n?"good":"ok")),document.body.classList.toggle("online",_t()),O("esclabel").textContent=_t()?"Menu":"Pause",zx();const t=Ta[ot?"match":"drill"];_e.showLanding=t.spot,Ts=t.path,_e.venue&&_e.court!==i.w.court&&_e.setCourt(lo.now,i.w.court),Ui="",zi=null,Ji=!1,Se.w.sand=_e.venue.mood.sand,rd(_t()?"Menu":"Paused",_t()?"Back to the match":"Resume"),O("pausenote").textContent=_t()?"The match carries on. The CPU plays for you until you come back.":"",O("restart").hidden=_t()&&!Ge.hosting,O("report").hidden=!(_t()&&Ge instanceof Ua),O("restart").textContent=_t()?"End match, change teams":"Start over",O("gohome").textContent=_t()?"Leave game":"Home",ai.reset(),qo=null,O("call").classList.remove("on"),rc.reset(),Yt=null,ms(),rn.reset(),Kt("drills","d",In),Kt("levels","d",In),Qi()}for(const i of["easy","normal","hard"])Vn("levels","d",i,()=>ni(i),sc[i]);for(const i of Object.keys(eo))Vn("roles","r",i,()=>{nd=i,jn("role",i),Kt("roles","r",i),ni(Zi(In)?In:"easy")},eo[i].title);Kt("roles","r",nd);for(const i of Object.keys(ju))Vn("jobs","j",i,()=>{id=i,jn("job",i),Kt("jobs","j",i),ni(Zi(In)?In:"easy")},ju[i]);Kt("jobs","j",id);for(const i of v0)Vn("sizes","n",String(i),()=>{Xi=i,jn("size",String(i)),Kt("sizes","n",String(i)),ni(Zi(In)?In:"easy")},Tx[i]);Kt("sizes","n",String(Xi));_x.forEach(i=>Vn("drills","d",i,()=>ni(i),oa[i].title,Zt("span",oa[i].goal)));for(const i of Object.keys(Zu))Vn("modes","m",i,()=>g2(i),Zu[i]);wa("match");const lo={now:As("court",fr,"gym")},ac={now:As("ball",ao,"classic")};function Rx(i){lo.now=i,_e.setCourt(i),Se.w.sand=_e.venue.mood.sand,jn("court",i),Kt("courts","court",i),O("balltip").textContent=`Easiest to see on this court: ${fr[i].best}`,Px()}function Cx(i){ac.now=i,_e.setBall(i),jn("ball",i),Kt("balls","ball",i),Px()}function Px(){O("lookcourt").src=`./courts/${lo.now}.jpg`,O("lookball").replaceChildren(jg(ac.now,76)),O("lookname").textContent=`${fr[lo.now].title}, ${ao[ac.now].title} ball`}for(const i of Object.keys(fr)){const e=new Image;e.src=`./courts/${i}.jpg`,e.alt="",Vn("courts","court",i,()=>Rx(i),e,fr[i].title,Zt("span",fr[i].note))}for(const i of Object.keys(ao))Vn("balls","ball",i,()=>Cx(i),jg(i,84),ao[i].title);function Uc(){const i=_t()?Ge.lobby:null;_e.people=i?Yu(i.players,i.host,e=>p0(e,i.host,i.you,i.size)):Yu([Oc.now],0)}const Oc=new t2(_e,i=>{Uc(),Mx(),Ge?.dress(i)});Uc();function Lx(i){za=i,jn("contact",i?"easy":"normal"),_t()||(Se.w.players[0].easy=i),Kt("ease","e",i?"1":"0")}ds("ease").forEach(i=>i.onclick=()=>Lx(i.dataset.e==="1"));function Mo(i){Hn=i,Dc&&br(null),!i&&!Gn&&sd(),O("pause").hidden=i||Gn,o2(i&&_e.venue.mood.sand),i||(ps.clear(),Mr.clear(),document.exitPointerLock?.())}function co(i){Gn=i,O("home").hidden=!i||!!Ge,O("lobby").hidden=!i||!Ge,O("results").hidden=!i||!Ge||ho==="Online game",document.body.classList.toggle("home",i),_e.setHero(i),i&&ni(In),Mo(!1),_o()}async function Fc(){Gn&&!_t()&&co(!1),ot?.phase==="over"&&!_t()&&ni(In),vx(),Mo(!0);try{await _e.gl.domElement.requestPointerLock()}catch{}}O("opensettings").onclick=O("menusettings").onclick=()=>br("settings");O("openguide").onclick=O("menuguide").onclick=()=>br("guide");O("openlooks").onclick=()=>br("looks");O("openplayer").onclick=O("lobbyplayer").onclick=()=>br("player");O("settingsdone").onclick=O("playerdone").onclick=O("looksdone").onclick=O("guidedone").onclick=()=>br(null);O("resume").onclick=Fc;O("restart").onclick=()=>{if(Ge instanceof Da){ho="Online game",Ge.finish();return}ni(In),Fc()};O("gohome").onclick=()=>{Ge?od():co(!0)};O("play").onclick=Fc;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Gn&&Mo(!1)});addEventListener("blur",()=>{ps.clear(),Mr.clear()});let tf=!0;const Ix=()=>_e.showLanding&&Ts&&js;function v2(){const i=!Ix();i&&(tf=js),_e.showLanding=Ts=i,js=i||tf}const nf=i=>{Lt.apex=me(Lt.apex+i,Ve.apexMin,Ve.apexMax),wx=performance.now()+1800,Qi()};addEventListener("keydown",i=>{if(i.code==="Escape"){if(Dc)return br(null);Gn||Mo(!1)}if(!(i.repeat||i.metaKey||i.ctrlKey||i.target instanceof HTMLInputElement)){if(!Ge){const e="12345".indexOf(i.key);e>=0&&i.key&&(wa("practice"),ni(_x[e])),i.key==="6"&&(wa("match"),ni(td))}Hn&&(i.code==="Space"&&i.preventDefault(),ps.add(i.code),Nc.add(i.code),i.code==="KeyH"&&(O("keys").hidden=!O("keys").hidden,_o()),i.code==="KeyV"&&ed(zl[(zl.indexOf(_e.mode)+1)%zl.length]),i.code==="Minus"&&oc.mouseSpeed(1/1.2),i.code==="Equal"&&oc.mouseSpeed(1.2),i.code==="KeyG"&&_e.setQuality(!_e.high),i.code==="KeyL"&&(v2(),Ax()),i.code==="KeyB"&&!_t()&&(Ji=!Ji),i.code==="KeyQ"&&nf(-.4),i.code==="KeyE"&&nf(.4),Qi())}});addEventListener("keyup",i=>ps.delete(i.code));addEventListener("mousedown",i=>{if(Hn){const e=i.ctrlKey?2:i.button;Mr.add(e),Nc.add("m"+e)}});addEventListener("mouseup",i=>{Mr.delete(i.button),i.button===0&&Mr.delete(2)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{Hn&&nf(-Math.sign(i.deltaY)*.1)},{passive:!0});addEventListener("mousemove",i=>{!Hn||Ji||rn.turn(i.movementX,_e.mode==="wide"?0:i.movementY)});let bl=null;function y2(){const i=n=>ps.has(n)?1:0;Lt.mx=i("KeyD")-i("KeyA"),Lt.mz=i("KeyS")-i("KeyW");const e=Math.hypot(Lt.mx,Lt.mz);e>1&&(Lt.mx/=e,Lt.mz/=e),Lt.sprint=ps.has("ShiftLeft")||ps.has("ShiftRight");const t=(n,s)=>s||Nc.has(n);return Lt.jump=t("Space",ps.has("Space")),Lt.hit=t("m0",Mr.has(0)),Lt.set=t("m2",Mr.has(2))||t("KeyF",ps.has("KeyF")),bl=Lt.set?bl??(_e.mode==="wide"?0:Math.round(rn.yaw/(Math.PI/2))*Math.PI/2):null,bl!==null&&Se.w.players[0].grounded?Object.assign(Lt,rn.move(Lt.mx,-Lt.mz,bl)):_e.mode!=="wide"&&Object.assign(Lt,rn.move(Lt.mx,-Lt.mz)),Lt.yaw=rn.yaw,Lt}function _2(i){if(_e.mode==="wide")return 0;const e=Se.w.players[0].pos,t=i.x-e.x,n=i.z-e.z,s=Math.hypot(t,n);return s<.8?0:me((t*Math.cos(rn.yaw)+n*Math.sin(rn.yaw))/s,-1,1)*.8}function M2(i){const{winner:e,reason:t,by:n}=i,s=ot,r=e===0,o=n===0;if(a2(),ur=i,Qi(),r){const h=o||t==="Block"?.9:.5;_e.cheer(h),_e.venue.mood.crowd&&yx(h)}if(o&&Yt&&!Yt.outcome&&(Yt.outcome=t,Yt.tone=r?"good":"bad",ms()),$s(r?"Your point":"Their point",t,r?"good":"bad"),(!Hn||s.phase==="over")&&sd(),s.phase!=="over")return;const[a,l]=s.score,c=`${r?"You won":"You lost"} ${a} to ${l}`;if(_t()){$s(c,t,r?"good":"bad"),ho=c,setTimeout(()=>{ot===s&&Ge instanceof Da&&Ge.finish()},4e3);return}rd(c,"Play again"),O("restart").hidden=!0,setTimeout(()=>{ot===s&&(document.exitPointerLock?.(),Mo(!1))},1800)}function S2(i){for(const e of i){if(e.type==="touch"&&e.fix){Yt&&(Yt.lines=Yt.lines.map(n=>typeof n=="string"&&n.startsWith("Contact")?`Contact ${Math.round(e.quality*100)}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`:n),ms());continue}const t=_2(e.type==="surface"?e.pos:Se.w.players[e.player].pos);if(_e.onEvent(e),e.type==="touch"&&Se.w.players[e.player].team===0&&e.gave>.3&&r2(e.gave),e.type==="surface"&&Fl(me(e.speed/22,.05,.5),e.surface!=="floor"?130:_e.venue.mood.sand?48:75,e.surface!=="floor"?.03:_e.venue.mood.sand?.02:e.speed/60,.12,t),e.type==="touch"){const n=()=>l0(e.speed);if(e.kind==="spike"||e.kind==="serve"||e.kind==="block"?(Fl(.55+e.quality*.3,95,.35+e.quality*.5,.16,t),e.player===0&&_e.bump(.12+.3*e.quality)):Fl(.3,e.kind==="pass"?120:170,.08,.12,t),e.player===0){const s=e.kind==="serve"&&!e.note.endsWith("serve"),r=e.note.endsWith("loat serve"),o=s||r||e.kind==="spike"||e.kind==="tip"||(e.kind==="pass"||e.kind==="set")&&e.note!=="Diving save",a=Math.round(e.quality*100),l=o?ai.result:null;Ui=e.kind==="serve"&&!s?`${l?`Timing ${l.percent}%, `:""}${n()}`:e.kind==="block"?"You blocked it":e.kind==="spike"||s?`${l?`Timing ${l.percent}%, `:""}contact ${a}%, ${n()}`:`${e.kind==="tip"?"Tip":e.kind==="set"?"Set":"Pass"} ${a}%${e.quality>.88?"":`, ${e.note.toLowerCase()}`}`;const c=[`Power ${Math.round(Se.w.players[0].power*100)}%`];(e.kind==="spike"||s)&&Ys!==null&&c.unshift(rf(Ys)),l&&c.push(`Timing ${l.percent}%, ${Ju(l).toLowerCase()}`),e.kind==="block"&&(c.length=0),e.used>.15&&c.push(`Had ${Math.round(e.used*100)}% boost`),(e.kind==="pass"||e.kind==="set")&&e.gave>.15&&c.push(`Gave ${e.kind==="pass"?"set":"spike"} boost${e.gave>1.2?" x2":""}`),(e.kind!=="serve"||s)&&c.push(`Contact ${a}%${e.quality>.92?"":`, ${e.note.toLowerCase()}`}`),(e.kind==="spike"||e.kind==="serve")&&c.push(n),Yt={kind:e.kind==="set"?`${n0(Se.w.players[0])} set`:s?"jump serve":r?"float serve":e.kind==="serve"?e.note.toLowerCase():e.kind,lines:c,outcome:"",tone:"ok"},ms(),(e.kind!=="serve"||s||r||!ot)&&$s(e.note,Ui,e.quality>.88?"good":e.quality>.5?"ok":"bad")}}if(e.type==="unreleased"&&e.player===0&&Se.w.live&&(Ui="Let go of the button to swing",Yt={kind:"spike",lines:[Ui],outcome:"Never released",tone:"bad"},ms(),$s("Never released",Ui,"bad")),e.type==="whiff"&&e.player===0){Ui=`Missed: ${e.note.toLowerCase()}`;const n=ai.result;Yt={kind:bi(Se.w)?"float serve":"spike",lines:[...Ys!==null?[rf(Ys)]:[],`Power ${Math.round(Se.w.players[0].power*100)}%`,...n?[`Timing ${n.percent}%, ${Ju(n).toLowerCase()}`]:[],e.note],outcome:"Missed",tone:"bad"},ms(),$s("Missed",e.note,"bad")}}if(zi){if(zi.good){const e=zi.text==="Bullseye"?1:.45;_e.cheer(e),_e.venue.mood.crowd&&yx(e)}$s(zi.text,Ui,zi.good?"good":"bad"),Yt&&Ui&&!Yt.outcome&&(Yt.outcome=zi.text,Yt.tone=zi.good?"good":"bad",ms()),zi=null,Ui="",Qi()}}function Nx(){const i=Se.w.players[0];if(Se.w.held===i.id)return i.charge>0?{kind:"serve",power:Math.min(1,i.charge/on.serve.full)}:null;if(bi(Se.w)===i)return i.charge>0?{kind:"float",power:Math.min(1,i.charge/on.float.full)}:null;if(i.holding&&i.latched==="platform"&&Ia(Se.w,i))return null;if(i.holding){const e=i.latched==="platform"?"pass":"set";return{kind:e,power:Math.min(1,i.charge/on[e].full)}}return(!i.grounded||i.squat>=0)&&i.charge>0?{kind:Gi(Se.w)===i?"jump":i.swing,power:Math.min(1,i.charge/on[i.swing].full)}:null}let qo=null;function b2(){const i=Nx(),e=Se.w.players[0];if(i&&(qo={kind:i.kind,need:Se.needed(i.kind)}),O("power").classList.toggle("off",!qo),O("power").classList.toggle("past",!i),!qo)return;const t=i?i.power:e.power,n=qo.need;O("pfill").style.height=`${t*100}%`,O("ppct").textContent=`${Math.round(t*100)}%`,O("pneed").hidden=n===null,n!==null&&(O("pneed").style.bottom=`${me(n*100,1,99)}%`)}const Bm=7,Dx=()=>Ji?Ve.apexDefault:Lt.apex;function w2(){const i=Se.w.players[0],e=r0(Dx()),t=i.pose==="hands"||performance.now()<wx;O("height").classList.toggle("off",!t),O("hfill").style.height=O("hread").style.bottom=`${e/Bm*100}%`,O("hval").textContent=Qr(e),O("hnet").style.bottom=`${et.netHeight/Bm*100}%`}const T2=document.querySelectorAll("#keys [data-k]");function E2(){const i=Se.w.players[0],e=Math.hypot(i.vel.x,i.vel.z),t={move:e>.3&&i.grounded,sprint:e>Qe.run+.3&&i.grounded,jump:!i.grounded,pass:i.pose==="platform",block:i.pose==="block",set:i.pose==="hands",setdir:i.holding&&i.latched==="hands"&&Math.hypot(Lt.mx,Lt.mz)>.3,spike:i.pose==="swing"&&i.swing==="spike",tip:i.pose==="swing"&&i.swing==="tip"};document.body.classList.toggle("serving",Se.w.held===0||Gi(Se.w)===i||bi(Se.w)===i),T2.forEach(n=>n.classList.toggle("on",!!t[n.dataset.k]))}let Ys=null,sf=0,Hm=!0;const rf=i=>Math.abs(i)<=.06?"Good jump":`Jumped ${Math.round(Math.abs(i)*1e3)} ms ${i<0?"early":"late"}`;function A2(){const i=Se.w.players[0],e=_e.showLanding?Se.spikeGuide():null,t=i.grounded&&i.squat<0;let n="",s=-1,r="";if(!t||!e)_e.showLanding&&Ys!==null&&sf>0&&(n=rf(Ys),r=Math.abs(Ys)<=.06?"good":"ok");else if(e.jumpIn===1/0)n=Math.hypot(i.pos.x-e.start.x,i.pos.z-e.start.z)<.5?"Wait here":"Get to the arrows";else{const a=c0(Se.w,me(Math.hypot(i.vel.x,i.vel.z)/Qe.sprint,0,1))??e.jumpIn,l=me((.5-e.jumpIn)/.3,0,1),c=e.jumpIn+(a-e.jumpIn)*l;s=Math.max(0,c),n=c<=.03?c<-.2?"Too late":"Jump!":mc(i,e,lv)?"Run in":"Wait here",r=c<=.03?c<-.2?"bad":"good":""}if(O("cue").classList.toggle("off",!n),!n)return;O("cueword").textContent=n,O("cueword").className=r;const o=O("cuering");o.style.opacity=s>=0?"1":"0",o.setAttribute("r",String(20+Math.min(.75,Math.max(0,s))*50)),O("cuedot").style.opacity=s>=0?"1":"0"}const zh=(i,e=_e.mode==="wide"?0:rn.yaw)=>{const t=Math.sin(e),n=Math.cos(e);return{right:i.x*n+i.z*t,fwd:i.x*t-i.z*n}};function R2(){const i=Se.w.players[0],e=!i.grounded,t=e||i.cooldown>0?null:Se.myspot(rn.yaw),n=!_e.showLanding||!Se.involved?null:e?i.pose==="swing"&&i.swung?null:k0(Se.w,i):t&&{x:t.x-i.pos.x,z:t.z-i.pos.z},s=!n&&_e.showLanding?rc.last:null;O("radar").classList.toggle("off",!_e.showLanding),O("radar").classList.toggle("past",!n),O("rlast").hidden=!!n,O("rball").style.display=n||s?"":"none",!n&&!s&&(O("rlast").textContent="Last contact",O("rword").textContent="None yet",O("rword").className="",O("rreach").setAttribute("r",String(i.easy?Nt.radius/ci(i)*24:Nt.radius*42)));const r=s?.help,o=r?Math.hypot(r.x,r.z):0,a=!!r&&o>=.05;if(O("rhelp").textContent=a?`Helped ${kl(o)}`:"",O("rghost").style.display=O("rline").style.display=a?"":"none",!n&&!s)return;const{right:l,fwd:c}=s?zh(s,_e.mode==="wide"?0:s.yaw):zh(n),h=Math.hypot(l,c),u=ci(i),f=u<1?24:42,d=Math.min(f,52/(h||1)),p=s?s.clean:(e?jr(Se.w,i):hf(Se.w,i)+.02)/u,x=s?s.reach:(e?Ke.radius:i.latched==="hands"?Ve.radius:Nt.radius)/u;O("rlast").textContent=s?`Last ${s.kind}${s.miss?": missed":""}`:"";const m=s?.miss?"bad":h<p?s&&s.quality<.88?"ok":"good":h<x?"ok":"bad";if(O("rreach").setAttribute("r",String(x*f)),O("rball").setAttribute("cx",String(60+l*d)),O("rball").setAttribute("cy",String(60-c*d)),O("rball").setAttribute("class",m),O("rword").className=m,a){const y=zh({x:s.x+r.x,z:s.z+r.z},_e.mode==="wide"?0:s.yaw),b=Math.min(f,52/(Math.hypot(y.right,y.fwd)||1)),w=String(60+y.right*b),_=String(60-y.fwd*b);O("rghost").setAttribute("cx",w),O("rghost").setAttribute("cy",_),O("rline").setAttribute("d",`M${w} ${_}L${60+l*d} ${60-c*d}`)}const g=Math.abs(l)>Math.abs(c),v=s?.miss,M=kl(h);v==="Never released"||v==="Ball over the net"||v==="Arms down too soon"?O("rword").textContent=v:s?O("rword").textContent=v&&s.kind==="spike"&&(h<p||v==="Early"||v==="Late")?`Swung ${v==="Late"?"late":"early"}`:h<p&&!v?m==="good"?"Well placed":s.note:`Ball ${M} ${g?l>0?"right":"left":c>0?"ahead":"behind"}`:O("rword").textContent=m==="good"?"In position":`${e?"Drift":"Step"} ${Math.abs(l)>Math.abs(c)?l>0?"right":"left":c>0?"forward":"back"}`}function Gm(i){const e=Se.w.players[0];rc.before(Se.w,e,rn.yaw,i);const t=Se.tick(i,kn),n=Se.w.players[0],s=n.grounded&&n.squat<0;if(sf-=kn,Hm&&!s){const o=(Se.spikeGuide()?.t??1/0)<1/0?c0(Se.w,n.runUp):null;Ys=o===null?null:-o,sf=.9}Hm=s,ai.tick(Se.w,Se.w.players[0]);const r=rc.after(t);if(r){const o=Math.hypot(r.x,r.z);Yt={kind:r.kind,lines:[r.miss==="Missed"?()=>`Ball ${kl(o)} from your ${r.kind==="set"?"hands":"arms"}`:r.miss],outcome:"Missed",tone:"bad"},ms()}S2(t)}let of,ia=performance.now(),Vm=ia,$o=0;function Ux(i){const e=_t()?Ge.game:null,t=me((i-ia)/1e3,0,.1)*(e instanceof L0?e.rate:Ic&&!e?.5:1);if(ia=Math.max(ia,i),e&&(e.away=!Hn),Hn||e){$o+=t;const n=$o>=kn;for(;$o>=kn;){if(Ji){const s=Se.demoInput();Gm(s),of=s.hit||s.set||!Se.w.players[0].grounded||Se.w.players[0].latch>0?s.yaw:void 0}else Gm(Hn?y2():{...Bt(),yaw:rn.yaw,apex:Lt.apex});$o-=kn}n&&Nc.clear(),E2(),p2(),d2(),b2(),w2(),A2(),R2()}return t}function Ox(i){const e=Ux(i),t=Hn||_t();Ji&&Hn&&Se.w.live&&rn.track(Se.w.players[0].pos,Se.w.ball.pos,_e.mode,e,of);const n=Nx(),s=Se.w.players[0],r=n?pr(n.kind,s.pos,s.team,n.kind==="set"?ff(s.pos,s.team,s.dir,n.power):Ji?of??rn.yaw:rn.yaw,n.power,Se.w.court):null;_e.pathApex=Ts?Dx():null,_e.showFlight=Ts,_e.draw(Se,Se.seen??Se.w,Gn?null:r&&{...r,loose:n?.kind==="float"},t||Gn?e:0,t?$o:0,Se.title,rn);const o=Hn?_e.offscreen():null,a=O("pointer");a.classList.toggle("off",!o),o&&(a.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${o.angle}rad)`),O("say").classList.toggle("high",_e.showLanding);const l=Ge instanceof Ua&&_t()&&Ge.silence>1.5?"Connection trouble...":ot?.say??"";O("say").textContent!==l&&(O("say").textContent=l),ot?.walking&&Hn&&!Ji&&(rn.yaw*=Math.exp(-e*3),rn.pitch+=(-.05-rn.pitch)*(1-Math.exp(-e*3))),ot&&(O("usdot").hidden!==ot.server>=ot.size||O("spots").classList.contains("live")!==(ot.phase==="rally"))&&Qi(),Hn&&document.hasFocus()&&_e.watch((i-Vm)/1e3)&&Qi(),Vm=i,requestAnimationFrame(Ox)}const Fx=new l2(()=>Ge instanceof Da?Ge:null);let af=()=>{},ho="Online game",kh=!1;const Ea=O("name"),Jr=O("code");function zx(){const i=_t()?Ge.lobby:null,e=t=>{const n=Oi(t,i.size).filter(s=>s).map(s=>i.seats[m0(s,i.host,i.you,i.size)]??"CPU");return[...n.filter(s=>s!=="CPU"),...n.includes("CPU")?["CPU"]:[]]};O("usname").textContent=i?["You",...e(0)].join(" + "):"You",O("themname").textContent=i?e(1).join(" + "):"CPU"}const C2=()=>{Ge&&Fx.draw(Ge,ho)};function kx(i,e){Fx.reset(),Ge=i,af=e,ho="Online game",O("lobbynote").textContent="",i.onNews=t=>{O("lobbynote").textContent=t,_t()&&$s(t,"","ok")},i.onEnd=t=>{Ge===i&&(od(),O("netmsg").textContent=t)},i.onChange=()=>{Ge===i&&(C2(),Uc(),_e.need(i.lobby.size).catch(()=>{}),i.game&&Se!==i.game?(ef(i.game,i.game),Gn=!1,O("home").hidden=O("lobby").hidden=!0,document.body.classList.remove("home"),_e.setHero(!1),ho="Online game",i.hosting?Fc():(rd("The match is on","Click to play"),Mo(!1)),_o()):!i.game&&!Gn&&co(!0),zx())},co(!0),i.onChange()}function od(){const i=Ge,e=af;Ge=null,af=()=>{},i?.leave(),setTimeout(e,600),history.replaceState(null,"",location.pathname+location.search),O("netmsg").textContent="",co(!0)}async function Bx(i,e){if(kh)return;const t=Ea.value.trim();if(!t){O("netmsg").textContent="Enter your name first.",Ea.focus();return}kh=!0,jn("name",t);const n=["host","join","play"].map(s=>O(s));n.forEach(s=>s.disabled=!0),O("netmsg").textContent=i;try{await e(t),O("netmsg").textContent=""}catch(s){O("netmsg").textContent=s instanceof Error?s.message:"Something went wrong. Try again."}kh=!1,n.forEach(s=>s.disabled=!1)}O("host").onclick=()=>Bx("Setting up your game...",async i=>{let e=null;const t=await F0(n=>e?.accept(n));e=new Da(t.code,i,As("cpu",sc,"normal"),void 0,Oc.now),e.lobby.easy=za,e.setSize(+gx("onlinesize")||2),kx(e,t.close)});O("join").onclick=()=>{const i=xf(Jr.value);if(Jr.value=i,i.length!==Gl){O("netmsg").textContent=`Enter the ${Gl}-letter code from the host.`,Jr.focus();return}Bx("Connecting...",async e=>{const t=await Wv(i),n=new Ua(i,e,t.wire,void 0,Oc.now);try{await new Promise((s,r)=>{const o=setTimeout(()=>r(new Error("The host did not answer. Try again.")),8e3);n.onEnd=a=>{clearTimeout(o),r(new Error(a))},n.onChange=()=>{n.seated&&(clearTimeout(o),s())}})}catch(s){throw n.leave(),setTimeout(t.close,600),s}history.replaceState(null,"",`#join=${i}`),kx(n,t.close)})};for(const i of[Ea,Jr])i.onkeydown=e=>{e.key==="Enter"&&O(xf(Jr.value)?"join":"host").click()};O("begin").onclick=()=>{Ge instanceof Da&&!Ge.game&&Ge.start()};O("report").onclick=async()=>{if(!(Ge instanceof Ua))return;const i=`${Ge.report()}
Screen: ${Math.round(1/_e.framePace)} frames a second`,e=O("report");try{await navigator.clipboard.writeText(i),e.textContent="Copied. Paste it to the host"}catch{O("pausenote").textContent=i}setTimeout(()=>e.textContent="Copy connection report",2500)};O("leave").onclick=od;O("copy").onclick=async()=>{const i=`${location.origin}${location.pathname}#join=${Ge.code}`,e=O("copy");try{await navigator.clipboard.writeText(i),e.textContent="Copied"}catch{e.textContent="Copy failed. Use the code"}setTimeout(()=>e.textContent="Copy link",1800)};addEventListener("pagehide",()=>Ge?.leave());Ea.value=gx("name");function Hx(){const i=xf(location.hash.startsWith("#join=")?location.hash:"");!i||Ge||(wa("online"),Jr.value=i,O("netmsg").textContent=`You're invited to game ${i}. ${Ea.value?"Click Join.":"Enter your name, then click Join."}`)}Hx();addEventListener("hashchange",Hx);const P2=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 8)"],{type:"text/javascript"})));let Wm=0;P2.onmessage=()=>{if(!Ge)return;Ge.beat();const i=performance.now();_t()&&i-ia>20&&Ux(i),_t()&&i-Wm>1e3&&(Wm=i,Qi())};document.title="Volley my balls";for(const i of zl)Vn("views","v",i,()=>{ed(i),oc.camera(i==="first")},Lc[i].title);_e.setCourt(lo.now,uo(Xi));ni("easy");Rx(lo.now);Cx(ac.now);ed(As("view",Lc,"close"));Lx(za);co(!0);requestAnimationFrame(Ox);for(const i of["host","join"])O(i).disabled=!0;_e.ready.then(()=>{for(const i of["host","join"])O(i).disabled=!1},()=>{});
