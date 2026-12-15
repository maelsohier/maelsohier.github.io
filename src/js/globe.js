/* Partie « English » : globe en trame de points (halftone) qui tourne, avec un satellite en orbite.
   Les points grossissent du côté éclairé et rétrécissent dans l'ombre ; le défilement accélère la rotation.
   Dessiné seulement quand le globe est visible. Mouvement réduit : une image fixe. */
(function(){
var cv=document.getElementById('globe');if(!cv)return;
var cx=cv.getContext('2d'),R=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var N=1100,P=[],i,ga=Math.PI*(3-Math.sqrt(5));
for(i=0;i<N;i++){var y=1-(i+.5)/N*2,r=Math.sqrt(1-y*y),t=ga*i;P.push([Math.cos(t)*r,y,Math.sin(t)*r])}
var W=0,H=0,dpr=1,col={fg:'#fff',acc:'#fff',mut:'#888'},ang=0,last=0,vis=false,raf=0;
function cols(){var s=getComputedStyle(R);col.fg=s.getPropertyValue('--fg').trim()||'#fff';col.acc=s.getPropertyValue('--acc').trim()||col.fg;col.mut=s.getPropertyValue('--mut').trim()||'#888';draw()}
function size(){var b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);draw()}
var L=[-.55,.5,.67],tilt=.38,ct=Math.cos(tilt),st=Math.sin(tilt);
function draw(){if(!W)return;cx.clearRect(0,0,W,H);
var rad=Math.min(W,H)*.4,ox=W/2,oy=H/2,ca=Math.cos(ang),sa=Math.sin(ang),k,p,x,y,z,y2,z2,l,s;
cx.fillStyle=col.fg;
for(k=0;k<N;k++){p=P[k];x=p[0]*ca+p[2]*sa;z=-p[0]*sa+p[2]*ca;y=p[1];
y2=y*ct-z*st;z2=y*st+z*ct;
l=Math.max(0,x*L[0]+y2*L[1]+z2*L[2]);
if(z2<-.05){cx.globalAlpha=.12;s=.6}else{cx.globalAlpha=.35+.65*l;s=.45+2.3*l*l}
cx.beginPath();cx.arc(ox+x*rad,oy-y2*rad,s,0,6.2832);cx.fill()}
/* orbite en pointillés + satellite */
var orx=rad*1.32,ory=rad*.36,a2=ang*1.9,n,j;cx.fillStyle=col.mut;
for(j=0;j<90;j++){n=j/90*6.2832;var oz=Math.sin(n);if(oz<0&&Math.abs(Math.cos(n))<.75)continue;cx.globalAlpha=.55;cx.fillRect(ox+Math.cos(n)*orx-.6,oy+Math.sin(n)*ory-.6,1.2,1.2)}
var sx=ox+Math.cos(a2)*orx,sy=oy+Math.sin(a2)*ory,front=Math.sin(a2)>0||Math.abs(Math.cos(a2))>.75;
if(front){cx.globalAlpha=1;cx.fillStyle=col.acc;cx.fillRect(sx-4,sy-4,8,8);cx.globalAlpha=.5;cx.fillRect(sx-13,sy-1,6,2);cx.fillRect(sx+7,sy-1,6,2)
/* signal : trois arcs qui partent du satellite vers le globe */
cx.strokeStyle=col.acc;cx.lineWidth=1;var ph=(last/700)%1;for(j=0;j<3;j++){var rr=10+((j/3+ph)%1)*28;cx.globalAlpha=.6*(1-((j/3+ph)%1));cx.beginPath();cx.arc(sx,sy,rr,Math.PI*.15,Math.PI*.85);cx.stroke()}}
cx.globalAlpha=1}
function loop(t){raf=0;if(!vis)return;var dt=last?Math.min(64,t-last):16;last=t;
var v=window.__lenis?Math.abs(window.__lenis.velocity||0):0;ang+=dt*(.00022+Math.min(v,60)*.00004);draw();raf=requestAnimationFrame(loop)}
new ResizeObserver(size).observe(cv);
new MutationObserver(cols).observe(R,{attributes:true,attributeFilter:['data-theme','data-palette']});
if(!rm)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf){last=0;raf=requestAnimationFrame(loop)}}).observe(cv);
cols();
})();
