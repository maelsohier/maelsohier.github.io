/* Pages secondaires (projets, english) : palettes et clair/sombre, mémorisés comme sur l'accueil. Pas de porte, pas de terrain ni d'animations. */
(function(){
var R=document.documentElement;
function set(k,v){R.setAttribute('data-'+k,v);
document.querySelectorAll(k==='palette'?'#pal button':'#thm button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-'+(k==='palette'?'p':'t'))===v))})}
function keep(k,v){try{localStorage.setItem('ms-'+k,v)}catch(x){}}
function recall(k,ok){try{var v=localStorage.getItem('ms-'+k);return ok.indexOf(v)>-1?v:null}catch(x){return null}}
document.getElementById('pal').addEventListener('click',function(e){var p=e.target.closest('[data-p]');if(p){set('palette',p.dataset.p);keep('palette',p.dataset.p)}});
document.getElementById('thm').addEventListener('click',function(e){var t=e.target.closest('[data-t]');if(t){set('theme',t.dataset.t);keep('theme',t.dataset.t)}});
set('palette',recall('palette',['mono','bleu','bordeaux'])||R.getAttribute('data-palette'));
set('theme',recall('theme',['light','dark'])||'dark');
})();
