/* Lettres 3D de l'accueil : chaque lettre du nom (h1) devient un vrai volume (Three.js, TextGeometry).
   Les volumes sont extrudés depuis les contours exacts de la police Inter 800 (src/assets/fonts, licence OFL) :
   une même lettre est toujours identique, et la face avant se superpose au titre normal.
   - à l'arrivée (après la porte), les lettres se relèvent une à une comme des dominos ;
   - le nom pivote doucement en suivant la souris, la lumière glisse sur les côtés ;
   - en descendant la page, les lettres basculent en arrière et s'effacent.
   Le vrai titre reste dans la page (lecteurs d'écran, référencement), rendu transparent pendant l'effet.
   Mouvement réduit, WebGL absent ou erreur : le titre normal reste affiché. */
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import typo from '../assets/fonts/inter-800.typeface.json';

(function(){
var R=document.documentElement,h1=document.querySelector('.hero h1');
if(!h1||matchMedia('(prefers-reduced-motion:reduce)').matches)return;

var font=new FontLoader().parse(typo),renderer,scene,cam,group,front,side,sun,cv,
W=0,H=0,M=0,fs=0,D=0,letters=[],geos={},geoFs=0,vis=true,raf=0,t0=0,
mx=.5,my=.5,ry=0,rx=0,hh=1;

function cols(){var s=getComputedStyle(R),fg=s.getPropertyValue('--acc').trim()||s.getPropertyValue('--fg').trim()||'#fff',bg=s.getPropertyValue('--bg').trim()||'#000';
front.color.set(fg);side.color.set(fg).lerp(new THREE.Color(bg),.5)}

/* une géométrie par caractère et par taille : la même lettre partage le même volume */
function geo(ch){if(geoFs!==fs){for(var k in geos)geos[k].dispose();geos={};geoFs=fs}
if(geos[ch])return geos[ch];
/* le format « typeface » compte en points (72 par pouce) et non en pixels (100) : size = fs × 0,72 donne la taille CSS exacte */
var g=new TextGeometry(ch,{font:font,size:fs*.72,depth:D,curveSegments:10,bevelEnabled:false});
g.computeBoundingBox();var b=g.boundingBox,cx=(b.min.x+b.max.x)/2;
g.translate(-cx,0,-D);g.userData.cx=cx; /* pivot : milieu de la lettre, sur la ligne de base ; face avant à z = 0 */
return geos[ch]=g}

/* place chaque lettre là où le navigateur l'a mise (espacement, retour à la ligne, taille : tout vient du vrai titre) */
function layout(){
var r=h1.getBoundingClientRect();if(!r.width)return false;
var cs=getComputedStyle(h1);fs=parseFloat(cs.fontSize);D=fs*.2;M=Math.round(fs*.5);
W=Math.round(r.width+2*M);H=Math.round(r.height+2*M);
renderer.setSize(W,H,false);cv.style.width=W+'px';cv.style.height=H+'px';cv.style.left=-M+'px';cv.style.top=-M+'px';
var fov=22;cam.fov=fov;cam.aspect=W/H;cam.position.set(0,0,(H/2)/Math.tan(fov*Math.PI/360));cam.near=10;cam.far=cam.position.z*3;cam.updateProjectionMatrix();
var x2=document.createElement('canvas').getContext('2d');x2.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
letters.forEach(function(l){group.remove(l.m)});letters=[];
var w=document.createTreeWalker(h1,NodeFilter.SHOW_TEXT),n,i,rg=document.createRange(),cr,k=0;
while((n=w.nextNode()))for(i=0;i<n.length;i++){var ch=n.data[i];if(!ch.trim())continue;
rg.setStart(n,i);rg.setEnd(n,i+1);cr=rg.getBoundingClientRect();
var mt=x2.measureText(ch),asc=mt.fontBoundingBoxAscent||cr.height*.8,g=geo(ch),m=new THREE.Mesh(g,[front,side]);
m.position.set(cr.left-r.left+M+g.userData.cx-W/2,H/2-(cr.top-r.top+M+asc),0);
group.add(m);letters.push({m:m,i:k++,y:m.position.y})}
hh=document.querySelector('.hero').offsetHeight||innerHeight;return letters.length>0}

function ease(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
function frame(t){raf=0;if(!vis)return;raf=requestAnimationFrame(frame);
if(!t0)t0=t;var a=(t-t0)/1000,sp=Math.max(0,Math.min(1,scrollY/(hh*.7)));
if(sp>=1){cv.style.opacity=0;return}
ry+=((mx-.5)*.42+Math.sin(a*.45)*.05-ry)*.06;rx+=((my-.5)*.22+Math.cos(a*.37)*.03-rx)*.06;
group.rotation.set(rx,ry,0);
sun.position.set((mx-.5)*-1.6+.6,(my-.5)*1.2+.9,1);
var N=letters.length;
letters.forEach(function(l){
var e=ease((a-.08*l.i)/.9),             /* arrivée : la lettre se relève */
s=ease((sp*1.6)-(l.i/N)*.6);            /* défilement : elle bascule en arrière, de gauche à droite */
l.m.rotation.x=-(1-e)*Math.PI*.5-s*Math.PI*.42;
l.m.position.y=l.y-(1-e)*fs*.1;
l.m.position.z=-s*fs*.6});
cv.style.opacity=String(1-sp*sp);
renderer.render(scene,cam)}

function start(){
try{cv=document.createElement('canvas');cv.className='l3dc';cv.setAttribute('aria-hidden','true');
renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});}catch(e){return}
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.setClearColor(0x000000,0);
scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(22,1,10,5000);group=new THREE.Group();scene.add(group);
front=new THREE.MeshBasicMaterial();                 /* face avant : couleur pleine, comme le titre */
side=new THREE.MeshLambertMaterial();                /* côtés : éclairés, pour lire l'épaisseur */
sun=new THREE.DirectionalLight(0xffffff,2.2);scene.add(new THREE.AmbientLight(0xffffff,1.1),sun);
cols();h1.style.position='relative';h1.appendChild(cv);
/* la classe l3d coupe l'animation d'entrée du titre : les lettres sont mesurées à leur place finale */
R.classList.add('l3d');
if(!layout()){R.classList.remove('l3d');cv.remove();return}
new MutationObserver(cols).observe(R,{attributes:true,attributeFilter:['data-theme','data-palette']});
new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(h1);
var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(layout,150)});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
cv.addEventListener('webglcontextlost',function(){R.classList.remove('l3d');cv.remove();vis=false});
raf=requestAnimationFrame(frame)}

function go(){document.fonts.ready.then(start).catch(function(){})}
/* on attend que la porte se lève (sinon les lettres se forment derrière elle) */
if(R.classList.contains('gating')){var mo=new MutationObserver(function(){if(!R.classList.contains('gating')){mo.disconnect();setTimeout(go,200)}});mo.observe(R,{attributes:true,attributeFilter:['class']})}else go();
})();
