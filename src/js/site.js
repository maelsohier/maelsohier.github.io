/* Cœur du site : terrain ASCII (canvas #f), palette et thème, trace de l’accueil (#mt) et parcours (#tn),
   paragraphe mot à mot, carrousel du cursus, glisser de la pellicule, aperçu des projets au survol, bande de montagnes, porte d’entrée.
   Ces parties partagent des variables (dirty, build…) : elles restent dans le même fichier. */
(function(){
var R=document.documentElement,cv=document.getElementById('f'),cx=cv.getContext('2d'),
W,H,CW,CH,cols,rows,col={},px=-999,py=-999,lx=-999,ly=-999,dirty=1,last=0,
rm=matchMedia('(prefers-reduced-motion:reduce)').matches,qs=[].slice.call(document.querySelectorAll('.q')); /* seuls le nom et le portrait creusent le terrain ; les blocs de texte le laissent visible derrière eux */
function hs(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function vn(x,y){var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
return hs(xi,yi)*(1-u)*(1-v)+hs(xi+1,yi)*u*(1-v)+hs(xi,yi+1)*(1-u)*v+hs(xi+1,yi+1)*u*v}
function ht(x,y){return vn(x,y)*.6+vn(x*2.1,y*2.1)*.3+vn(x*4.3,y*4.3)*.1}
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
function loop(t){requestAnimationFrame(loop);if(!dirty&&(rm||t-last<90))return;last=t;dirty=0;draw(t)}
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
var home=document.getElementById('home');
var mt=document.getElementById('mt'),mp=document.getElementById('mp'),mh=document.getElementById('mh'),ML=0,tk=0,SG=[],TB=[],sc=-1,rv=document.getElementById('rv'),ws;
rv.innerHTML=rv.textContent.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');ws=rv.querySelectorAll('.w');
/* trace tirée au hasard à chaque visite ; gardée pour l'onglet, pour ne pas changer au retour d'une autre page */
var RD=null;try{RD=JSON.parse(sessionStorage.getItem('ms-trace'))}catch(e){}
if(!Array.isArray(RD)||RD.length!==3||!RD.every(isFinite)){RD=[0,0,0].map(function(){return +(Math.random()*6.2832).toFixed(3)});try{sessionStorage.setItem('ms-trace',JSON.stringify(RD))}catch(e){}}
/* parties à parcourir : lues dans Parcours.astro (#tn). ST : hauteur de chaque étape ; WP : son point sur la trace */
var tn=document.getElementById('tn'),TL=[].slice.call(tn.querySelectorAll('a')),TP=tn.querySelector('.tn-f'),ST=[],WP=[],wn=-1,mn=document.getElementById('mn'),pbx=document.getElementById('photo');
/* position sur la trace : [x, y, longueur], cherchée par hauteur (c=0) ou par longueur (c=2) */
function at(v,c){var lo=0,hi=TB.length-1,m,A,B,f;while(hi-lo>1){m=(lo+hi)>>1;if(TB[m][c]<v)lo=m;else hi=m}
A=TB[lo];B=TB[hi];f=Math.max(0,Math.min(1,(v-A[c])/((B[c]-A[c])||1)));return[A[1]+(B[1]-A[1])*f,A[0]+(B[0]-A[0])*f,A[2]+(B[2]-A[2])*f]}
/* un point par partie, posé dans l'espace libre juste au-dessus d'elle ; puis la même trace en réduit au bord de l'écran */
function points(o){var last=TL.length-1,w=tn.clientWidth,h=tn.clientHeight,d='',X=[];mn.textContent='';WP=[];ST=[];wn=-1;TL.forEach(function(a,j){var el=document.querySelector(a.getAttribute('href')),y=0,p,r,g;
if(j){y=el.getBoundingClientRect().top-o.top-(o.width>760?70:32);p=at(y,0);r=p[0]<o.width/2;g=document.createElementNS('http://www.w3.org/2000/svg','g');
g.setAttribute('class','wp');g.setAttribute('transform','translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+')');
g.innerHTML='<circle class="pg" r="15"/><circle r="15"/><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/><text x="'+(r?26:-26)+'" y="5" text-anchor="'+(r?'start':'end')+'">['+a.dataset.nom+'] <tspan>'+j+'/'+last+'</tspan></text>';
mn.appendChild(g);WP.push(g)}else p=at(0,0);
ST.push(y);X.push([w/2+(p[0]/o.width-.5)*w*.45,h*(j+.5)/TL.length]);a.style.top=X[j][1]+'px';a.firstElementChild.style.left=X[j][0]+'px'});
X.forEach(function(q,j){var b=X[j-1];d+=j?'C'+b[0]+' '+(b[1]+q[1])/2+' '+q[0]+' '+(b[1]+q[1])/2+' '+q[0]+' '+q[1]:'M'+q[0]+' '+q[1]});
tn.querySelectorAll('path').forEach(function(e){e.setAttribute('d',d)});tn.classList.add('rdy')}
function build(){var o=home.getBoundingClientRect(),W=o.width,H=o.height,N=Math.max(8,Math.round(H/110)),P=[],i,x,k,a,b,c,e,d;
mt.setAttribute('viewBox','0 0 '+W+' '+H);
for(i=0;i<=N;i++){x=W*(.5+.2*Math.sin(i*.83+RD[0])+.11*Math.sin(i*2.17+RD[1])+.07*Math.sin(i*4.1+RD[2]))+W*.05*(((Math.sin(i*91.7)*43758.5)%1+1)%1-.5);P.push([Math.min(W*.9,Math.max(W*.1,x)),i*H/N])}
/* la trace est découpée en tronçons : seul le tronçon en cours est redessiné au défilement (une seule grande courbe coûtait cher sur une page longue) */
mp.textContent='';SG=[];TB=[];sc=-1;ML=0;
function pth(g,v){var t=document.createElementNS('http://www.w3.org/2000/svg','path');t.setAttribute('d',v);g.appendChild(t);return t}
for(k=0;k<N;k++){if(k%4===0)d='M'+b4(P[k]);a=P[Math.max(0,k-1)];b=P[k];c=P[k+1];e=P[Math.min(N,k+2)];
d+='C'+(b[0]+(c[0]-a[0])/6)+' '+(b[1]+(c[1]-a[1])/6)+' '+(c[0]-(e[0]-b[0])/6)+' '+(c[1]-(e[1]-b[1])/6)+' '+b4(c);
if(k%4===3||k===N-1){var t=pth(mp,d),l=t.getTotalLength(),j,q;t.style.visibility='hidden';
/* table des positions (hauteur → point et longueur), pour ne plus interroger la courbe à chaque image */
for(j=SG.length?1:0;j<=32;j++){q=t.getPointAtLength(l*j/32);TB.push([q.y,q.x,ML+l*j/32])}
SG.push({e:t,a:ML,l:l});ML+=l}}
points(o);upd();
function b4(v){return v[0]+' '+v[1]}}
/* la trace court après le visiteur : elle vise les deux tiers de l'écran et se dessine dans le temps (LN = longueur dessinée), au lieu d'être figée au défilement */
var LN=0,run=0,tl=0;
function show(){var P=at(LN,2),y=P[1],k=0,w=0,q,h=tn.clientHeight;
while(k<SG.length-1&&SG[k+1].a<=LN)k++;
if(k!==sc){SG.forEach(function(s,j){s.e.style.visibility=j<=k?'':'hidden';s.e.style.strokeDasharray=j===k?s.l+' '+(s.l+9):'';s.e.style.strokeDashoffset=''});sc=k}
SG[k].e.style.strokeDashoffset=SG[k].l-(LN-SG[k].a);mh.setAttribute('transform','translate('+P[0]+' '+y+')');
while(w<ST.length-1&&ST[w+1]<=y+.5)w++;
if(w!==wn){WP.forEach(function(g,j){g.classList.toggle('on',j<w);g.classList.toggle('ici',j===w-1)});
TL.forEach(function(a,j){a.classList.toggle('on',j<=w);if(j===w)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
document.querySelectorAll('header nav a').forEach(function(a){a.classList.toggle('ici',a.getAttribute('href')===TL[w].getAttribute('href'))});wn=w}
q=w<ST.length-1?(y-ST[w])/(ST[w+1]-ST[w]):0;TP.style.clipPath='inset(-9px -9px '+(h-h*(w+.5+Math.max(0,Math.min(1,q)))/TL.length)+'px -9px)'}
function step(t){var top=-home.getBoundingClientRect().top,T=at(top+innerHeight*.66,0)[2],dt=Math.min(60,t-tl);tl=t;
if(R.classList.contains('gating')){run=0;return}
LN=rm?T:LN+(T-LN)*(1-Math.exp(-dt/420));
/* grand saut (menu, parcours) : on la voit entrer par le bord de l'écran, sans attendre */
LN=Math.max(at(top-20,0)[2],Math.min(at(top+innerHeight+20,0)[2],LN));
if(Math.abs(T-LN)<.5)LN=T;show();if(LN!==T)requestAnimationFrame(step);else run=0}
function upd(){if(!ML)return;var i,r,q,n=ws.length;if(!run){run=1;tl=performance.now();requestAnimationFrame(step)}
r=pbx.getBoundingClientRect();q=tn.getBoundingClientRect();i=(q.top+q.bottom)/2;tn.classList.toggle('nuit',r.top<i&&r.bottom>i);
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

size();requestAnimationFrame(loop);build();
})();
