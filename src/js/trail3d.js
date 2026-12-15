/* Relief 3D (Three.js) : page trail en plein écran et aperçu derrière le lien « Trail » de l’accueil. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';
const S=.01,K=1.7,SEG=300,RAD=6,H=document.documentElement,NS='http://www.w3.org/2000/svg';
const th=(x,y)=>window.__th(x,y),css=n=>getComputedStyle(H).getPropertyValue(n).trim()||'#888';
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const W=(x,y)=>new THREE.Vector3((x-500)*S,th(x,y)*K,(y-312.5)*S);
const VS='attribute float aH;varying float vH;varying float vD;varying vec2 vW;void main(){vH=aH;vW=position.xz;vec4 m=modelViewMatrix*vec4(position,1.);vD=-m.z;gl_Position=projectionMatrix*m;}';
const FS='uniform vec3 uAcc;uniform vec3 uMut;uniform vec2 uHalf;varying float vH;varying float vD;varying vec2 vW;float ln(float v){return 1.-smoothstep(0.,1.3,abs(fract(v-.5)-.5)/max(fwidth(v),.0001));}void main(){float a=ln(vH*34.);float b=ln(vH*34./5.);vec3 c=mix(uMut,uAcc,b);float al=max(a*.5,b)*exp(-vD*.045)*smoothstep(.0004,.003,fwidth(vH));al*=1.-smoothstep(.62,1.,max(abs(vW.x)/uHalf.x,abs(vW.y)/uHalf.y));gl_FragColor=vec4(c,al);}';
function route(){const q=document.createElementNS(NS,'path'),s=document.createElementNS(NS,'svg');q.setAttribute('d',document.getElementById('gp').getAttribute('d'));
s.appendChild(q);s.style.cssText='position:absolute;width:0;height:0;visibility:hidden';document.body.appendChild(s);
const L=q.getTotalLength(),a=[];for(let i=0;i<=140;i++){const p=q.getPointAtLength(L*i/140);a.push(W(p.x,p.y).add(new THREE.Vector3(0,.035,0)))}s.remove();return a}
/* terrain en courbes de niveau + trace (partagé par la page trail et l'aperçu de l'accueil) */
function scene(accVar,big){
const sc=new THREE.Scene(),curve=new THREE.CatmullRomCurve3(route()),pw=big?32:18,pd=big?22:11;
const g=new THREE.PlaneGeometry(pw,pd,big?320:200,big?220:130);g.rotateX(-Math.PI/2);
const pos=g.attributes.position,hh=new Float32Array(pos.count);
for(let i=0;i<pos.count;i++){const h=th(pos.getX(i)/S+500,pos.getZ(i)/S+312.5);hh[i]=h;pos.setY(i,h*K)}
g.setAttribute('aH',new THREE.BufferAttribute(hh,1));
const fill=new THREE.Mesh(g,new THREE.MeshBasicMaterial({polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
const u={uAcc:{value:new THREE.Color()},uMut:{value:new THREE.Color()},uHalf:{value:new THREE.Vector2(pw/2,pd/2)}};
const lines=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:VS,fragmentShader:FS}));
const tg=new THREE.TubeGeometry(curve,SEG,big?.016:.022,RAD,false);tg.setDrawRange(0,0);const tubeM=new THREE.MeshBasicMaterial();
const ghost=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(260)),new THREE.LineDashedMaterial({dashSize:.05,gapSize:.07,transparent:true,opacity:.7}));ghost.computeLineDistances();
const head=new THREE.Mesh(new THREE.SphereGeometry(big?.055:.07,20,14),new THREE.MeshBasicMaterial());
sc.add(fill,lines,new THREE.Mesh(tg,tubeM),ghost,head);
const o={sc,curve,cA:null,cM:null,
colors(){const c=n=>new THREE.Color(css(n));o.cA=c(accVar);o.cM=c('--mut');fill.material.color.copy(c('--bg'));u.uAcc.value.copy(o.cA);u.uMut.value.copy(o.cM);ghost.material.color.copy(o.cM);tubeM.color.copy(o.cA);head.material.color.copy(o.cA)},
draw(p){tg.setDrawRange(0,Math.floor(p*SEG)*RAD*6);head.position.copy(curve.getPointAt(Math.min(.9999,p)))}};
o.colors();return o}
const mkRen=()=>{const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.domElement.setAttribute('aria-hidden','true');return r};
const watch=fn=>new MutationObserver(fn).observe(H,{attributes:true,attributeFilter:['data-theme','data-palette']});

/* A. page trail : le relief occupe toute la fenêtre, la caméra suit la trace */
const tv=document.getElementById('trailv');
if(tv&&window.__th){
let ren,o,cam,ready=0,P=0;const mk=[],OV=new THREE.Vector3(),OL=new THREE.Vector3(),look=new THREE.Vector3(),f=new THREE.Vector3(),v=new THREE.Vector3();
const labels=[0,1,2].map(i=>document.getElementById('c'+i)),tin=document.getElementById('tin');
const col=()=>{if(!ready)return;o.colors();mk.forEach(m=>m[1].material.color.copy(P>=m[0]?o.cA:o.cM));render()};
function size(){if(!ready)return;const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const k=Math.max(1,1.75/cam.aspect);
/* écran portrait : vue plus proche et plus plongeante pour que le relief remplisse l'écran (les bords latéraux sont rognés) */
if(cam.aspect<1){const q=Math.max(1,Math.pow(1.75/cam.aspect,.72));OV.set(0,10.2*q,4.6*q)}else OV.set(0,8.4*k,7.8*k);update(P)}
function render(){if(!ready||tv.hidden)return;mk.forEach((m,i)=>{v.copy(m[1].position).project(cam);const e=labels[i];if(e){e.style.left=(v.x*.5+.5)*100+'%';e.style.top=(-v.y*.5+.5)*100+'%';e.style.visibility=v.z>1?'hidden':''}});ren.render(o.sc,cam)}
function update(p){P=p;if(!ready)return;
const t=o.curve.getPointAt(Math.min(.9999,p)),k=sm(0,.1,p)*(1-sm(.9,1,p)),yaw=p*1.3+.5;
f.set(t.x+Math.sin(yaw)*2.7,t.y+2.1,t.z+Math.cos(yaw)*2.7);f.y=Math.max(f.y,th(f.x/S+500,f.z/S+312.5)*K+.7);
cam.position.lerpVectors(OV,f,k);look.lerpVectors(OL,t,k);cam.lookAt(look);o.draw(p);
mk.forEach(m=>m[1].material.color.copy(p>=m[0]?o.cA:o.cM));render()}
function init(){ren=mkRen();const cv=ren.domElement;cv.className='t3';tv.insertBefore(cv,tv.firstChild);
const lab=document.createElement('div');lab.id='t3lab';labels.concat([tin]).forEach(e=>e&&lab.appendChild(e));tv.appendChild(lab);
cam=new THREE.PerspectiveCamera(40,1.6,.1,100);o=scene('--acc',true);
[.2,.5,.82].forEach(a=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.09),new THREE.MeshBasicMaterial());m.position.copy(o.curve.getPointAt(a));o.sc.add(m);mk.push([a,m])});
ready=1;tv.classList.add('d3');o.colors();size()}
window.__trail3d={update};
const go=()=>{if(ready||!window.__trailPts)return;try{init();update(window.__smp?window.__smp.p:0)}catch(e){console.warn('Trail 3D indisponible :',e)}};
addEventListener('trail-ready',go);go();addEventListener('resize',size);watch(col);
}

/* B. accueil : aperçu 3D vivant derrière le lien « Trail » */
const tb=document.getElementById('tlink');
if(tb&&window.__th){try{
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,box=document.createElement('div');box.className='t3b';box.setAttribute('aria-hidden','true');
const ren=mkRen(),cam=new THREE.PerspectiveCamera(36,2,.1,80),o=scene('--tg',false);box.appendChild(ren.domElement);tb.insertBefore(box,tb.firstChild);tb.classList.add('d3');
let vis=0,t0=0,px=0;
const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame(performance.now())};
function frame(t){const e=rm?9:(t-t0)/1000,p=sm(0,1,Math.min(1,e/5)),yaw=e*.07+px*.5;
o.draw(p);cam.position.set(Math.sin(yaw)*6,3.6,Math.cos(yaw)*6);cam.lookAt(0,.5,0);ren.render(o.sc,cam)}
function loop(t){requestAnimationFrame(loop);if(vis&&!rm)frame(t)}
new ResizeObserver(size).observe(box);
new IntersectionObserver(es=>{const n=es[0].isIntersecting;if(n&&!vis)t0=performance.now();vis=n}).observe(tb);
addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5},{passive:true});
watch(()=>{o.colors();frame(performance.now())});
requestAnimationFrame(loop);
}catch(e){console.warn('Aperçu 3D indisponible :',e)}}
