/* Lettres 3D de l'accueil : le nom (h1) devient un volume fait de points (face avant + épaisseur).
   - à l'arrivée (après la porte), les points convergent depuis le terrain et forment les lettres ;
   - le volume pivote doucement en suivant la souris, une bande de lumière balaie la trame ;
   - en descendant la page, les lettres se dissolvent en poussière.
   Le vrai titre reste dans la page (lecteurs d'écran, référencement) mais devient invisible pendant l'effet.
   Mouvement réduit, écran sans canvas ou erreur : le titre normal reste affiché. */
(function(){
var R=document.documentElement,h1=document.querySelector('.hero h1');
if(!h1||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var cv=document.createElement('canvas'),cx=cv.getContext('2d');if(!cx)return;
cv.className='l3dc';cv.setAttribute('aria-hidden','true');
var P=[],W=0,H=0,dpr=1,M=0,fs=0,g=6,col={fg:'#fff',acc:'#fff'},t0=0,vis=true,raf=0,ok=false,
mx=.5,my=.5,ry=0,rx=0,hh=1,started=false;
function cols(){var s=getComputedStyle(R);col.fg=s.getPropertyValue('--fg').trim()||'#fff';col.acc=s.getPropertyValue('--acc').trim()||col.fg}
function rnd(i){var n=Math.sin(i*12.9898+78.233)*43758.5453;return n-Math.floor(n)}
/* échantillonne le nom lettre par lettre : chaque lettre est lue sur SA grille (calée sur son origine),
   donc deux lettres identiques (e et ë, les deux e…) donnent exactement le même dessin, point pour point */
function build(){
var r=h1.getBoundingClientRect();if(!r.width)return;
var cs=getComputedStyle(h1);fs=parseFloat(cs.fontSize);g=Math.max(3,Math.round(fs/24));M=Math.round(fs*.45);
W=Math.round(r.width+2*M);H=Math.round(r.height+2*M);dpr=Math.min(2,devicePixelRatio||1);
cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';cv.style.left=-M+'px';cv.style.top=-M+'px';
cx.setTransform(dpr,0,0,dpr,0,0);
var font=cs.fontWeight+' '+fs+'px '+cs.fontFamily,cache={},w=document.createTreeWalker(h1,NodeFilter.SHOW_TEXT),n,rg=document.createRange(),i,j,cr,G,k=0;
P=[];
while((n=w.nextNode()))for(i=0;i<n.length;i++){var ch=n.data[i];if(!ch.trim())continue;rg.setStart(n,i);rg.setEnd(n,i+1);cr=rg.getBoundingClientRect();
G=cache[ch]||(cache[ch]=glyph(ch,font,cr.width,cr.height));
var lx=cr.left-r.left+M,ly=(cr.top+cr.bottom)/2-r.top+M;
for(j=0;j<G.length;j++)P.push(pt(lx+G[j][0],ly+G[j][1],G[j][2],G[j][3],k++))}
/* ordre de dessin : l'épaisseur d'abord (du plus profond au plus proche), la face avant en dernier, sinon des points gris masquent la face (« trous ») */
P.sort(function(p,q){return q.z-p.z});
hh=document.querySelector('.hero').offsetHeight||innerHeight;ok=P.length>0}
/* une lettre -> liste de points [x, y, profondeur, face avant] relatifs à son origine (gauche, milieu) */
function glyph(ch,font,cw,chh){
var pad=Math.ceil(fs*.25),pw=Math.ceil(cw+2*pad),ph=Math.ceil(chh+2*pad),c=document.createElement('canvas');c.width=pw;c.height=ph;
var o=c.getContext('2d');o.font=font;o.textBaseline='middle';o.fillText(ch,pad,ph/2);
var d=o.getImageData(0,0,pw,ph).data,A=function(x,y){return d[(y*pw+x)*4+3]>140};
/* points détachés (ë, i…) : repérés, retirés de la lettre, puis refaits en rond de 12 points (4 au centre + 2 par côté) */
var seen=new Uint8Array(pw*ph),comps=[],q,t,st,cm;
for(t=0;t<pw*ph;t++){if(seen[t]||!A(t%pw,(t/pw)|0))continue;st=[t];seen[t]=1;cm={n:0,sx:0,sy:0,x0:pw,x1:0,y0:ph,y1:0,px:[]};
while(st.length){q=st.pop();var qx=q%pw,qy=(q/pw)|0;cm.n++;cm.sx+=qx;cm.sy+=qy;cm.px.push(q);if(qx<cm.x0)cm.x0=qx;if(qx>cm.x1)cm.x1=qx;if(qy<cm.y0)cm.y0=qy;if(qy>cm.y1)cm.y1=qy;
[q-1,q+1,q-pw,q+pw].forEach(function(v){if(v>=0&&v<pw*ph&&!seen[v]&&A(v%pw,(v/pw)|0)&&Math.abs((v%pw)-qx)<=1){seen[v]=1;st.push(v)}})}
comps.push(cm)}
var big=Math.max.apply(0,comps.map(function(c){return c.n})),dots=[],mask=new Uint8Array(pw*ph);
comps.forEach(function(c){var bw=c.x1-c.x0+1,bh=c.y1-c.y0+1;
if(c.n<big*.4&&bw/bh>.6&&bw/bh<1.6)dots.push([c.sx/c.n,c.sy/c.n]);else c.px.forEach(function(v){mask[v]=1})});
/* grille propre à la lettre : colonnes et lignes à (n + ½)·g de son origine */
var i0=-Math.floor(pad/g),i1=Math.floor((pw-pad)/g)-1,j0=-Math.floor(ph/2/g),j1=Math.floor(ph/2/g)-1,
raw=function(a,b){if(a<i0||a>i1||b<j0||b>j1)return false;var x=Math.round(pad+(a+.5)*g),y=Math.round(ph/2+(b+.5)*g);return x>=0&&y>=0&&x<pw&&y<ph&&mask[y*pw+x]===1},
/* fente d'une case (pointe des creux du M) ou poche fermée sur 3 côtés : remplie, sinon elle se lit comme un point manquant */
on=function(a,b){if(raw(a,b))return true;var l=raw(a-1,b),rr=raw(a+1,b);return (l&&rr)||(l+rr+raw(a,b-1)+raw(a,b+1))>=3},
out=[],D=fs*.2,L=5,a,b,l,u,v,e;
for(b=j0;b<=j1;b++)for(a=i0;a<=i1;a++){if(!on(a,b))continue;u=(a+.5)*g;v=(b+.5)*g;out.push([u,v,0,1]);
if(!on(a+1,b)||!on(a-1,b)||!on(a,b+1)||!on(a,b-1))for(l=1;l<=L;l++)out.push([u,v,D*l/L,0])}
dots.forEach(function(p){var ux=p[0]-pad,vy=p[1]-ph/2;for(a=-1.5;a<=1.5;a++)for(b=-1.5;b<=1.5;b++){if(Math.abs(a)==1.5&&Math.abs(b)==1.5)continue;
out.push([ux+a*g,vy+b*g,0,1]);e=Math.abs(a)==1.5||Math.abs(b)==1.5;if(e)for(l=1;l<=L;l++)out.push([ux+a*g,vy+b*g,D*l/L,0])}});
return out}
function pt(x,y,z,front,i){var a=rnd(i)*6.2832,b=rnd(i+.5),sp=.4+rnd(i+.9);
return{x:x-W/2,y:y-H/2,z:z,f:front,
sx:Math.cos(a)*W*.7*b,sy:Math.sin(a)*H*1.1*b+H*.4,sz:(rnd(i+.3)-.5)*900, /* départ : éparpillé dans le terrain */
dx:Math.cos(a)*sp,dy:Math.sin(a)*sp-.4,dz:(rnd(i+.7)-.5)*2, /* direction de dispersion */
xn:x/W,dl:rnd(i+.2)*.35}}
function ease(t){return 1-Math.pow(1-t,3)}
function frame(t){raf=0;if(!vis||!ok)return;raf=requestAnimationFrame(frame);
if(!t0)t0=t;var a=Math.min(1,(t-t0)/1600),sp=Math.max(0,Math.min(1,scrollY/(hh*.75)));
if(sp>=1){cx.clearRect(0,0,W,H);return}
ry+=((mx-.5)*.55+Math.sin(t*.00045)*.07-ry)*.06;rx+=(-(my-.5)*.32+Math.cos(t*.00037)*.04-rx)*.06;
var cy=Math.cos(ry),sy=Math.sin(ry),cxr=Math.cos(rx),sxr=Math.sin(rx),f=1400,
sw=((t*.00012)%1.5)-.25,base=g*.6,dist=sp*sp*Math.max(W,H)*.9,fade=1-sp,i,p,px,py,pz,e,X,Y,Z,s,sz;
cx.clearRect(0,0,W,H);
for(i=0;i<P.length;i++){p=P[i];
e=ease(Math.max(0,Math.min(1,(a*1.5-p.xn*.35-p.dl))));
px=p.sx+(p.x-p.sx)*e+p.dx*dist;py=p.sy+(p.y-p.sy)*e+p.dy*dist;pz=p.sz+(p.z-p.sz)*e+p.dz*dist;
X=px*cy+pz*sy;Z=-px*sy+pz*cy;Y=py*cxr-Z*sxr;Z=py*sxr+Z*cxr;
s=f/(f+Z);
if(p.f){sz=base*(1+.22*Math.exp(-Math.pow(p.xn-sw,2)/.012));cx.fillStyle=col.acc;cx.globalAlpha=(.55+.45*e)*fade}
else{sz=base*.55;cx.fillStyle=col.fg;cx.globalAlpha=(.16+.22*(1-p.z/(fs*.2)))*e*fade}
sz*=s;cx.fillRect(W/2+X*s-sz/2,H/2+Y*s-sz/2,sz,sz)}
cx.globalAlpha=1}
function go(){if(started)return;started=true;
document.fonts.ready.then(function(){
R.classList.add('l3d');h1.style.position='relative';h1.appendChild(cv);cols();build();
if(!ok){R.classList.remove('l3d');cv.remove();return}
new MutationObserver(cols).observe(R,{attributes:true,attributeFilter:['data-theme','data-palette']});
new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(h1);
var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){build()},150)});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
raf=requestAnimationFrame(frame)}).catch(function(){R.classList.remove('l3d')})}
/* on attend que la porte se lève (sinon les lettres se forment derrière elle) */
if(R.classList.contains('gating')){var mo=new MutationObserver(function(){if(!R.classList.contains('gating')){mo.disconnect();setTimeout(go,250)}});mo.observe(R,{attributes:true,attributeFilter:['class']})}else go();
})();
