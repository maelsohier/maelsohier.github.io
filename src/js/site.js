/* Cœur du site : terrain ASCII (canvas #f), palette et thème, page trail 2D (route #trail), trace de l’accueil (#mt),
   paragraphe mot à mot, carrousel du cursus, glisser de la pellicule, aperçu des projets au survol, bande de montagnes, porte d’entrée.
   Ces parties partagent des variables (dirty, build, jump…) : elles restent dans le même fichier. */
import { gsap, ScrollTrigger } from './gsap.js';
(function(){
var R=document.documentElement,cv=document.getElementById('f'),cx=cv.getContext('2d'),
W,H,CW,CH,cols,rows,col={},px=-999,py=-999,lx=-999,ly=-999,dirty=1,last=0,
rm=matchMedia('(prefers-reduced-motion:reduce)').matches,qs=[].slice.call(document.querySelectorAll('.q')); /* seuls le nom, le portrait et l'aperçu du trail creusent le terrain ; les blocs de texte le laissent visible derrière eux */
function hs(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function vn(x,y){var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
return hs(xi,yi)*(1-u)*(1-v)+hs(xi+1,yi)*u*(1-v)+hs(xi,yi+1)*(1-u)*v+hs(xi+1,yi+1)*u*v}
function ht(x,y){return vn(x,y)*.6+vn(x*2.1,y*2.1)*.3+vn(x*4.3,y*4.3)*.1}
function th(x,y){var v=(Math.pow(ht(x*.0035+3.1,y*.0035+1.7),1.6)-.06)/.55;return 1/(1+Math.exp(-4.6*(v-.5)))}
window.__th=th;var PT=[];
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;CW=W<700?8:9;CH=W<700?13:15;
cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';cols=Math.ceil(W/CW);rows=Math.ceil(H/CH);
cx.setTransform(d,0,0,d,0,0);cx.font='11px "JetBrains Mono",ui-monospace,Menlo,monospace';cx.textBaseline='top';dirty=1}
function cols_(){var s=getComputedStyle(R);col.fg=s.getPropertyValue('--fg').trim();col.acc=s.getPropertyValue('--acc').trim();dirty=1}
function draw(t){
cx.clearRect(0,0,W,H);
/* zones creusées (seulement celles visibles) : bord en « rivage » ondulé qui bouge lentement, au lieu d'un rectangle net */
var M=CW*11,rc=qs.map(function(e){var r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom,r.height]}).filter(function(q){return q[4]&&q[3]+M>0&&q[1]-M<H});
var sy=scrollY*.4,tt=rm?0:t*.00002;
if(px<-900){lx=px;ly=py}else{lx+=(px-lx)*.15;ly+=(py-ly)*.15;if(Math.abs(px-lx)+Math.abs(py-ly)>2)dirty=1}
for(var r=0;r<rows;r++){var y=r*CH;
for(var c=0;c<cols;c++){var x=c*CW,i,q,dd=1e9,fa=1;
for(i=0;i<rc.length;i++){q=rc[i];var ex=Math.max(q[0]-x,0,x-q[2]),ey=Math.max(q[1]-y,0,y-q[3]);if(ex<M&&ey<M){ex=Math.sqrt(ex*ex+ey*ey);if(ex<dd)dd=ex}}
if(dd<M){var e=Math.max(CW*.5,CW*4.2+(vn(x*.0085+tt*40,(y+sy)*.0085-tt*28)-.5)*CW*9+(vn(x*.03,(y+sy)*.03+tt*60)-.5)*CW*2.5);
if(dd<e)continue;
if(dd<e+CH*.7){if((c*7+r*3)%5<3){cx.globalAlpha=.55;cx.fillStyle=col.acc;cx.fillText('~',x,y)}continue}
fa=Math.min(1,(dd-e)/(CW*4))}
var v=ht(x*.0042+tt,(y+sy)*.0042+tt*.7),dx=x-lx,dy=y-ly,b=Math.exp(-(dx*dx+dy*dy)/32000);
v+=b*.28;
var lv=v*13,fr=lv-Math.floor(lv),mj=Math.floor(lv)%4===0,ch,a;
if(fr<.17){ch=mj?'#':'+';a=mj?.5:.2}else if(fr<.3){ch='.';a=.15}else continue;
if(b>.15)a=Math.min(1,a+b*.6);
cx.globalAlpha=a*fa;cx.fillStyle=(mj||b>.15)?col.acc:col.fg;cx.fillText(ch,x,y)}}
cx.globalAlpha=1}
function loop(t){requestAnimationFrame(loop);if(cv.hidden)return;if(!dirty&&(rm||t-last<90))return;last=t;dirty=0;draw(t)}
function set(k,v){R.setAttribute('data-'+k,v);
document.querySelectorAll(k==='palette'?'#pal button':'#thm button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-'+(k==='palette'?'p':'t'))===v))});
cols_()}
function keep(k,v){try{localStorage.setItem('ms-'+k,v)}catch(x){}}
function recall(k,ok){try{var v=localStorage.getItem('ms-'+k);return ok.indexOf(v)>-1?v:null}catch(x){return null}}
document.getElementById('pal').addEventListener('click',function(e){var p=e.target.closest('[data-p]');if(p){set('palette',p.dataset.p);keep('palette',p.dataset.p)}});
document.getElementById('thm').addEventListener('click',function(e){var t=e.target.closest('[data-t]');if(t){set('theme',t.dataset.t);keep('theme',t.dataset.t)}});
addEventListener('scroll',function(){dirty=1},{passive:true});
addEventListener('resize',size);
addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;dirty=1},{passive:true});
document.addEventListener('pointerleave',function(){px=py=-999;dirty=1});
/* choix mémorisés (localStorage) ; sinon palette par défaut et thème sombre (site pensé d'abord dans le noir) */
set('palette',recall('palette',['mono','bleu','bordeaux'])||R.getAttribute('data-palette'));
set('theme',recall('theme',['light','dark'])||'dark');
var sv=null,lh=location.hash,boot=1; /* boot : premier routage, au chargement de la page */
/* jump : Lenis garde en mémoire la hauteur de la page ; elle change entre l'accueil et la page trail, on la remesure avant de sauter (sinon le retour est bloqué à la hauteur de la page trail) */
function jump(y){if(window.__lenis){window.__lenis.resize();window.__lenis.scrollTo(y,{immediate:true,force:true})}else scrollTo({top:y,behavior:'instant'})}
var home=document.getElementById('home'),tv=document.getElementById('trailv'),pal=document.getElementById('pal'),trr=document.getElementById('tr'),inT=false,cur,ok=0,gp,ep,hd,L,cp=[],CPS=[.2,.5,.82];
function init(){ok=1;gp=document.getElementById('gp');ep=document.getElementById('ep');hd=document.getElementById('hd');L=gp.getTotalLength();
var d='',N=140,i,pt,sv=document.getElementById('cts'),NS='http://www.w3.org/2000/svg';
for(i=0;i<=N;i++){pt=gp.getPointAtLength(L*i/N);PT.push([pt.x,pt.y]);d+=(i?'L':'M')+(i/N*1000).toFixed(1)+' '+(110-th(pt.x,pt.y)*90).toFixed(1)}
ep.setAttribute('d',d);document.getElementById('egh').setAttribute('d',d);window.__trailPts=PT;dispatchEvent(new Event('trail-ready'));
[[300,450],[620,250],[780,130]].forEach(function(c){for(var k=1;k<=5;k++){var e=document.createElementNS(NS,'ellipse');e.setAttribute('cx',c[0]);e.setAttribute('cy',c[1]);e.setAttribute('rx',k*40);e.setAttribute('ry',k*26);e.setAttribute('transform','rotate(-18 '+c[0]+' '+c[1]+')');e.setAttribute('class','ct');sv.appendChild(e)}});
CPS.forEach(function(a,j){var p=gp.getPointAtLength(L*a),el=document.getElementById('c'+j),mk=document.getElementById('k'+j);
el.style.left=p.x/10+'%';el.style.top=p.y/6.25+'%';el.style.transform='translate('+(p.x<500?'14px':'calc(-100% - 14px)')+',-50%)';
mk.setAttribute('transform','translate('+p.x+' '+p.y+') rotate(45)');cp.push([a,el,mk])})}
var smp={p:0};window.__smp=smp;
function tick(){if(!ok)return;var r=trr.getBoundingClientRect(),raw=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){gsap.to(smp,{p:raw,duration:.8,ease:'power3.out',overwrite:true,onUpdate:function(){drw(smp.p)}})}else drw(raw)}
function drw(p){var pt=gp.getPointAtLength(L*p);
gp.style.strokeDashoffset=1-p;ep.style.strokeDashoffset=1-p;hd.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
cp.forEach(function(c){var on=p>=c[0];c[1].classList.toggle('on',on);c[2].classList.toggle('on',on)});
document.getElementById('tin').style.opacity=Math.max(0,1-p*8);
document.getElementById('tp').textContent=Math.round(p*100)+' %';
document.getElementById('ta').textContent=Math.round(th(pt.x,pt.y)*100);
document.getElementById('ts').textContent=p<.01?'départ : défile pour avancer':p>.985?'arrivée':'en cours';if(window.__trail3d)window.__trail3d.update(p)}
function route(){var tr=location.hash==='#trail';
if(tr&&!inT){inT=true;sv={b:!boot,y:scrollY,h:(window.__lh!==undefined?window.__lh:lh),c:car.scrollLeft,f:fl.scrollLeft};cur=R.getAttribute('data-palette');R.setAttribute('data-palette','trail');home.hidden=true;cv.hidden=true;tv.hidden=false;pal.style.visibility='hidden';jump(0);if(!ok)init();tick()}
else if(!tr&&inT){inT=false;R.setAttribute('data-palette',cur);tv.hidden=true;home.hidden=false;cv.hidden=false;pal.style.visibility='';cols_();dispatchEvent(new Event('resize')); /* terrain, trace et scènes se recalculent (utile si on est arrivé directement sur #trail) */ScrollTrigger.refresh();var el=null;try{el=location.hash.length>1&&document.querySelector(location.hash)}catch(e){}
if(sv&&location.hash===sv.h){car.scrollLeft=sv.c;fl.scrollLeft=sv.f;jump(sv.y)}else if(el){jump(el.getBoundingClientRect().top+scrollY-70)}else{jump(0)}}lh=location.hash;window.__lh=undefined}
var mt=document.getElementById('mt'),mp=document.getElementById('mp'),mgh=document.getElementById('mgh'),mh=document.getElementById('mh'),ML=0,tk=0,SG=[],TB=[],sc=-1,rv=document.getElementById('rv'),ws;
rv.innerHTML=rv.textContent.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');ws=rv.querySelectorAll('.w');
function build(){if(home.hidden)return;var o=home.getBoundingClientRect(),W=o.width,H=o.height,N=Math.max(8,Math.round(H/110)),P=[],i,x,k,a,b,c,e,d;
mt.setAttribute('viewBox','0 0 '+W+' '+H);
for(i=0;i<=N;i++){x=W*(.5+.2*Math.sin(i*.83+1)+.11*Math.sin(i*2.17+.5)+.07*Math.sin(i*4.1))+W*.05*(((Math.sin(i*91.7)*43758.5)%1+1)%1-.5);P.push([Math.min(W*.9,Math.max(W*.1,x)),i*H/N])}
/* la trace est découpée en tronçons : seul le tronçon en cours est redessiné au défilement (une seule grande courbe coûtait cher sur une page longue) */
mgh.textContent=mp.textContent='';SG=[];TB=[];sc=-1;ML=0;
function pth(g,v){var t=document.createElementNS('http://www.w3.org/2000/svg','path');t.setAttribute('d',v);g.appendChild(t);return t}
for(k=0;k<N;k++){if(k%4===0)d='M'+b4(P[k]);a=P[Math.max(0,k-1)];b=P[k];c=P[k+1];e=P[Math.min(N,k+2)];
d+='C'+(b[0]+(c[0]-a[0])/6)+' '+(b[1]+(c[1]-a[1])/6)+' '+(c[0]-(e[0]-b[0])/6)+' '+(c[1]-(e[1]-b[1])/6)+' '+b4(c);
if(k%4===3||k===N-1){pth(mgh,d);var t=pth(mp,d),l=t.getTotalLength(),j,q;t.style.visibility='hidden';
/* table des positions (hauteur → point et longueur), pour ne plus interroger la courbe à chaque image */
for(j=SG.length?1:0;j<=32;j++){q=t.getPointAtLength(l*j/32);TB.push([q.y,q.x,ML+l*j/32])}
SG.push({e:t,a:ML,l:l});ML+=l}}
function b4(v){return v[0]+' '+v[1]}
upd()}
function upd(){if(home.hidden||!ML)return;var ty=innerHeight*.55-home.getBoundingClientRect().top,lo=0,hi=TB.length-1,m,i,r,q,n=ws.length,A,B,f,l,k;
while(hi-lo>1){m=(lo+hi)>>1;if(TB[m][0]<ty)lo=m;else hi=m}
A=TB[lo];B=TB[hi];f=Math.max(0,Math.min(1,(ty-A[0])/((B[0]-A[0])||1)));l=A[2]+(B[2]-A[2])*f;
for(k=0;k<SG.length-1&&SG[k+1].a<=l;)k++;
if(k!==sc){SG.forEach(function(s,j){s.e.style.visibility=j<=k?'':'hidden';s.e.style.strokeDasharray=j===k?s.l+' '+(s.l+9):'';s.e.style.strokeDashoffset=''});sc=k}
SG[k].e.style.strokeDashoffset=SG[k].l-(l-SG[k].a);mh.setAttribute('transform','translate('+(A[1]+(B[1]-A[1])*f)+' '+(A[0]+(B[0]-A[0])*f)+')');
r=rv.getBoundingClientRect();q=Math.max(0,Math.min(1,(innerHeight*.88-r.top)/(innerHeight*.5)));
for(i=0;i<n;i++)ws[i].classList.toggle('on',i<q*n)}
addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;upd()})}},{passive:true});
addEventListener('resize',build);addEventListener('load',build);if(document.fonts)document.fonts.ready.then(build);
var car=document.getElementById('car'),cn=document.getElementById('cn');
function cw(){return car.firstElementChild.offsetWidth+16}
document.getElementById('cprev').onclick=function(){car.scrollBy({left:-cw(),behavior:'smooth'})};
document.getElementById('cnext').onclick=function(){car.scrollBy({left:cw(),behavior:'smooth'})};
/* compteur juste jusqu'à la dernière carte + flèches désactivées aux extrémités */
function cix(){var mx=car.scrollWidth-car.clientWidth,n=car.children.length;return car.scrollLeft>=mx-4?n:Math.min(n,Math.round(car.scrollLeft/cw())+1)}
function cup(){var mx=car.scrollWidth-car.clientWidth,v=[],cr=car.getBoundingClientRect();[].forEach.call(car.children,function(c,k){var r=c.getBoundingClientRect();if(r.left>=cr.left-1&&r.right<=cr.right+1)v.push(k+1)});if(!v.length)v=[cix()];cn.textContent='0'+v[0]+(v.length>1?'–0'+v[v.length-1]:'');document.getElementById('cprev').disabled=car.scrollLeft<=4;document.getElementById('cnext').disabled=car.scrollLeft>=mx-4}
car.addEventListener('scroll',cup,{passive:true});addEventListener('resize',cup);cup();
var fl=document.getElementById('film'),fpb=document.getElementById('fp'),dg=0,dx,dl;
fl.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'){dg=1;dx=e.clientX;dl=fl.scrollLeft;fl.classList.add('dg')}});
addEventListener('pointermove',function(e){if(dg)fl.scrollLeft=dl-(e.clientX-dx)});
addEventListener('pointerup',function(){dg=0;fl.classList.remove('dg')});
fl.addEventListener('scroll',function(){fpb.style.width=(fl.scrollLeft/((fl.scrollWidth-fl.clientWidth)||1)*100)+'%'},{passive:true});
var pv=document.getElementById('pv');
document.querySelectorAll('.rw').forEach(function(r){
r.addEventListener('pointerenter',function(){if(r.closest('.stg'))return;pv.firstElementChild.textContent=r.querySelector('.g').textContent;pv.classList.add('on')});
r.addEventListener('pointerleave',function(){pv.classList.remove('on')});
r.addEventListener('pointermove',function(e){
/* l'aperçu suit le curseur dans l'espace libre de la ligne : jamais sur le texte, jamais sur les colonnes d'infos */
function tw(el){var g=document.createRange();g.selectNodeContents(el);return g.getBoundingClientRect().right}
var rr=r.getBoundingClientRect(),w=pv.offsetWidth,h=pv.offsetHeight,lo=Math.max(tw(r.querySelector('h2')),tw(r.querySelector('p')))+32,mt=r.querySelector('span.m:nth-of-type(2)'),hi=(mt?mt.getBoundingClientRect().left:innerWidth)-w-24,x=hi>lo?Math.min(Math.max(e.clientX+26,lo),hi):lo;x=Math.min(x,innerWidth-w-16);
pv.style.transform='translate('+x+'px,'+(rr.top+rr.height/2-h/2)+'px)'})});
(function(){var w=150,a=6.2832/w,h=[],s=[],r,i,t,tp;
for(i=0;i<w;i++)h.push(Math.round(2.6+1.9*Math.sin(a*3*i)+1.3*Math.sin(a*7*i+1)+.6*Math.sin(a*13*i)));
for(r=0;r<6;r++){t='';for(i=0;i<w;i++){tp=6-h[i];t+=r<tp?' ':r===tp?'^':r===tp+1?':':'.'}s.push(t)}
document.querySelectorAll('.mq pre').forEach(function(p){p.textContent=s.join('\n')})})();
/* retour : « page précédente » seulement si on est venu de l'accueil ; arrivé directement sur #trail (lien partagé), le lien mène à #accueil au lieu de quitter le site */
document.getElementById('tback').addEventListener('click',function(e){if(sv&&sv.b){e.preventDefault();history.back()}});
function pad(n,l){n=String(n);while(n.length<l)n='0'+n;return n}
/* ===== 0. Porte d'entrée ===== */
var gate=document.getElementById('gate');
if(gate&&R.classList.contains('gating')){(function(){
var gOK=0,gP=0,gLast=0,gDone=0,ty0=null,gpct=document.getElementById('gpct'),galt=document.getElementById('galt'),g0=document.getElementById('gr0'),g1=document.getElementById('gr1');
function ridge(){var n=Math.ceil(innerWidth/6.6)+4,rw=innerWidth<700?9:13,h=[],s=[],i,r,t,tp,a=6.2832/n,ch;
for(i=0;i<n;i++)h.push(Math.max(1,Math.min(rw-1,Math.round((rw-1)*(.42+.3*(i/n)+.2*Math.sin(a*1.6*i+2.4)+.1*Math.sin(a*4.3*i+.4)+.04*Math.sin(a*11*i))))));
for(r=0;r<rw;r++){t='';for(i=0;i<n;i++){tp=rw-h[i];
if(r<tp)ch=' ';
else if(r===tp){var pv_=h[i-1]||h[i],nx=h[i+1]||h[i];ch=(h[i]>pv_&&h[i]>=nx)||(h[i]>=pv_&&h[i]>nx)?'^':nx>h[i]?'/':nx<h[i]?'\\':'-'}
else if(r===tp+1)ch=':';
else ch=((i*3+r*5)%7<3)?'.':' ';
t+=ch}s.push(t)}
g0.textContent=g1.textContent=s.join('\n')}
function gSet(){gP=Math.max(0,Math.min(1,gP));gate.style.setProperty('--p',gP.toFixed(4));galt.textContent=pad(Math.round(gP*100),3);if(gP>=1)enter()}
function enter(){if(gDone||!gOK)return;gDone=1;gP=1;gate.style.setProperty('--p',1);galt.textContent='100';
try{sessionStorage.setItem('ms-gate','1')}catch(e){}
gate.classList.add('out');
setTimeout(function(){R.classList.remove('gating');dirty=1;build()},rm?0:380);
setTimeout(function(){gate.parentNode&&gate.parentNode.removeChild(gate)},rm?450:1350)}
ridge();addEventListener('resize',function(){if(!gDone)ridge()});
/* chargement court (un peu d'attente), puis l'action est demandée */
var t0=performance.now(),dur=rm?250:1700;
(function ld(t){var l=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-l,3);gate.style.setProperty('--l',e.toFixed(4));gpct.textContent=pad(Math.round(e*100),3);
if(l<1)requestAnimationFrame(ld);else{gOK=1;gate.classList.add('rdy');try{document.getElementById('gbtn').focus({preventScroll:true})}catch(x){}}})(t0);
/* molette : on « monte » la crête ; elle redescend doucement si on s'arrête */
gate.addEventListener('wheel',function(e){e.preventDefault();if(!gOK||gDone)return;var d=Math.abs(e.deltaY)*(e.deltaMode===1?30:1);gP+=Math.min(d,120)/900;gLast=Date.now();gSet()},{passive:false});
gate.addEventListener('touchstart',function(e){ty0=e.touches[0].clientY},{passive:true});
gate.addEventListener('touchmove',function(e){e.preventDefault();if(!gOK||gDone||ty0===null)return;var y=e.touches[0].clientY;gP+=Math.abs(ty0-y)/520;ty0=y;gLast=Date.now();gSet()},{passive:false});
gate.addEventListener('click',enter);
document.addEventListener('keydown',function(e){if(gDone)return;if(['Enter',' ','ArrowDown','PageDown'].indexOf(e.key)>-1){e.preventDefault();enter()}});
(function dc(){if(gDone)return;requestAnimationFrame(dc);if(gOK&&gP>0&&gP<1&&Date.now()-gLast>450){gP-=.012;gSet()}})();
})()}else if(gate){gate.parentNode.removeChild(gate)}

addEventListener('hashchange',route);addEventListener('scroll',function(){if(inT)tick()},{passive:true});
size();requestAnimationFrame(loop);route();boot=0;build();
})();
