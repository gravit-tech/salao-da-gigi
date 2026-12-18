(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
requestAnimationFrame(function(){requestAnimationFrame(function(){document.querySelector('.hero').classList.add('go')})});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.35});
$$('.rv,#cards').forEach(function(el){io.observe(el)});
/* antes e depois */
var cmp=$('#cmp'),rng=$('#rng');
function setP(v){cmp.style.setProperty('--p',v+'%')}
rng.addEventListener('input',function(){setP(rng.value)});
var pal=[['#8a5a2e','#c79a5b','#e0bd86','#cfc7bd','#ece6dc','#f7f3ec'],['#3b2416','#5a3822','#7a4c2e','#8e3f1f','#b8602f','#d98a52'],['#c9a56a','#dcc08a','#ecd9ab','#2c1810','#3d2415','#4f2f1c']];
$$('#tabs button').forEach(function(b,i){b.addEventListener('click',function(){
 $$('#tabs button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 ['a','b','c','d','e','f'].forEach(function(k,j){cmp.style.setProperty('--'+k,pal[i][j])})})});
var swept=false,so=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!swept){swept=true;var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1800),v=50+Math.sin(k*Math.PI*2)*38*(1-k*.4);setP(v);rng.value=v;if(k<1)requestAnimationFrame(f);else{setP(50);rng.value=50}})(t0)}},{threshold:.6});
so.observe(cmp);
/* rolagem: paralaxe, painel que cresce, rodapé que revela a capa */
var panel=$('#panel'),foot=$('#foot'),fc=$('.fcard',foot),par=$$('[data-s]'),tk=false;
function upd(){tk=false;var vh=innerHeight;
 par.forEach(function(el){var r=el.getBoundingClientRect();el.style.translate='0 '+(-(r.top+r.height/2-vh/2)*parseFloat(el.dataset.s)).toFixed(1)+'px'});
 var pr=panel.getBoundingClientRect();panel.style.setProperty('--k',(.93+.07*Math.min(1,Math.max(0,(vh-pr.top)/(vh*.8)))).toFixed(3));
 var fr=foot.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh-fr.top)/Math.max(1,fr.height)));
 fc.style.setProperty('--o',(1-Math.max(0,p-.55)/.45*.78).toFixed(2))}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
/* formulário */
$('#f').addEventListener('submit',function(e){e.preventDefault();var d=new FormData(e.target);
 var t='Olá, Salão da Gigi! Sou '+d.get('n')+'. Quero agendar: '+d.get('s')+', de preferência à '+d.get('p')+'.'+(d.get('m')?' '+d.get('m'):'')+(d.get('t')?' Meu WhatsApp: '+d.get('t'):'');
 window.open('https://wa.me/5519900000000?text='+encodeURIComponent(t),'_blank')});
})();
