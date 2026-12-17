'use strict';
// Enhancements to the storefront: no third-party scripts, payments or external tracking.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const hero=$('.hero');
let autoPaused=reduceMotion.matches,heroVisible=true,heroHover=false,heroFocused=false,swipeStart=null,heroTimer=0;
const pauseIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5v14M15 5v14"/></svg>';
const playIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m8 5 12 7-12 7Z"/></svg>';
function updatePlay(){const b=$('#slide-auto');b.innerHTML=autoPaused?playIcon:pauseIcon;b.setAttribute('aria-label',autoPaused?'Reproduzir destaques automáticos':'Pausar destaques automáticos');b.setAttribute('aria-pressed',String(autoPaused));b.title=b.getAttribute('aria-label')}
function animateHero(){hero.classList.remove('hero-enter');void hero.offsetWidth;hero.classList.add('hero-enter');heroTimer=Date.now()}
function animateClass(el,cls){if(reduceMotion.matches||!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function bumpCart(){animateClass($('#cart-count'),'badge-bump');animateClass($('#dock-cart-count'),'badge-bump')}
const addTimeouts=new WeakMap();
function animateAdd(b){
 b.classList.add('added');b.innerHTML=icon('check')+' Adicionado!';
 clearTimeout(addTimeouts.get(b));addTimeouts.set(b,setTimeout(()=>{if(b.isConnected){b.classList.remove('added');b.innerHTML=icon('bag')+' Adicionar à sacola'}},1250));
}
$('#slide-auto').addEventListener('click',()=>{autoPaused=!autoPaused;heroTimer=Date.now();updatePlay()});
hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')heroHover=true});
hero.addEventListener('pointerleave',()=>{heroHover=false;heroTimer=Date.now()});
hero.addEventListener('focusin',()=>heroFocused=true);
hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){heroFocused=false;heroTimer=Date.now()}});
hero.addEventListener('touchstart',e=>{if(e.target.closest('button,a'))return;const t=e.changedTouches[0];swipeStart=[t.clientX,t.clientY]},{passive:true});
hero.addEventListener('touchend',e=>{if(!swipeStart)return;const t=e.changedTouches[0],dx=t.clientX-swipeStart[0],dy=t.clientY-swipeStart[1];swipeStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)setSlide(slideIndex+(dx<0?1:-1));},{passive:true});
hero.addEventListener('touchcancel',()=>swipeStart=null,{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;heroTimer=Date.now()},{threshold:0.25}).observe(hero);
document.addEventListener('visibilitychange',()=>{heroTimer=Date.now()});
reduceMotion.addEventListener?.('change',e=>{if(e.matches){autoPaused=true;updatePlay()}});
setInterval(()=>{if(!autoPaused&&!heroHover&&!heroFocused&&heroVisible&&!document.hidden&&!document.querySelector('dialog[open]')&&Date.now()-heroTimer>=7200)setSlide(slideIndex+1)},450);
updatePlay();animateHero();

// Swipeable collection shelf, also usable using keyboard and navigation buttons.
const rail=$('#collection-cards');
function railState(){
 $('#collection-prev').disabled=rail.scrollLeft<4;
 $('#collection-next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4;
}
function shiftRail(direction){rail.scrollBy({left:direction*Math.max(220,rail.clientWidth*0.76),behavior:reduceMotion.matches?'auto':'smooth'})}
$('#collection-prev').addEventListener('click',()=>shiftRail(-1));$('#collection-next').addEventListener('click',()=>shiftRail(1));
rail.addEventListener('scroll',railState,{passive:true});window.addEventListener('resize',railState,{passive:true});railState();

// Quick product suggestions from the local catalog.
const suggestions=$('#search-suggestions');
function hideSuggestions(){suggestions.hidden=true;suggestions.replaceChildren()}
function showSuggestions(){
 const q=$('#query').value.trim();if(q.length<2){hideSuggestions();return}
 const list=products.filter(p=>matchesQuery(p,q)).slice(0,5);
 suggestions.innerHTML=list.length?'<p class="suggestion-title">Sugestões</p>'+list.map(raw=>{const p=markup(raw);return '<button type="button" class="search-result" data-detail="'+p.id+'"><img src="'+AS+p.image+'" alt=""><span><strong>'+p.name+'</strong><small>'+esc(labels[p.category])+' · '+money(p.price)+'</small></span></button>'}).join('')+'<button type="submit" class="suggestion-all">Ver resultados no catálogo</button>':'<p class="suggestion-empty">Nenhum produto encontrado. Tente outro termo.</p>';
 suggestions.hidden=false;
}
$('#query').addEventListener('input',showSuggestions);$('#query').addEventListener('focus',showSuggestions);
$('#search-form').addEventListener('keydown',e=>{if(e.key==='Escape'){hideSuggestions();$('#query').focus()}});
document.addEventListener('pointerdown',e=>{if(!$('#search-form').contains(e.target))hideSuggestions()});
$('#search-form').addEventListener('focusout',e=>{if(!$('#search-form').contains(e.relatedTarget))hideSuggestions()});

// Recently viewed products are only stored on the visitor's own browser.
const recentSaved=stored('dokmos-recent-v1',[]);
let recentIds=Array.isArray(recentSaved)?[...new Set(recentSaved.filter(id=>productById[id]))].slice(0,8):[];
function renderRecent(){
 $('#recent').hidden=!recentIds.length;
 $('#recent-products').innerHTML=recentIds.map(id=>{const p=markup(productById[id]);return '<button class="recent-card" data-detail="'+p.id+'"><img src="'+AS+p.image+'" alt="" loading="lazy"><span><strong>'+p.name+'</strong><small>'+money(p.price)+'</small></span></button>'}).join('');
}
function rememberProduct(id){
 recentIds=[id,...recentIds.filter(x=>x!==id)].slice(0,8);try{localStorage.setItem('dokmos-recent-v1',JSON.stringify(recentIds))}catch{}renderRecent();
}
$('#clear-recent').addEventListener('click',()=>{recentIds=[];try{localStorage.removeItem('dokmos-recent-v1')}catch{}renderRecent();showToast('Histórico de produtos limpo')});renderRecent();

// A preference-based selector; recommendations are not medical advice or an automatic order.
let suggestionIds=[];
function renderRitual(){
 const focus=$('#ritual-focus').value,budget=Number($('#ritual-budget').value);
 const available=products.filter(p=>p.category===focus&&p.price<=budget);
 const counts=new Map();
 for(const p of available)if(p.collection)counts.set(p.collection,(counts.get(p.collection)||0)+1);
 const best=[...counts].sort((a,b)=>b[1]-a[1])[0]?.[0];
 const selected=available.map((p,i)=>({p,i})).sort((a,b)=>Number(b.p.collection===best)-Number(a.p.collection===best)||a.i-b.i).slice(0,3).map(x=>x.p);
 suggestionIds=selected.map(p=>p.id);
 $('#ritual-count').textContent=selected.length+' '+(selected.length===1?'produto':'produtos');
 $('#ritual-products').innerHTML=selected.length?selected.map(raw=>{const p=markup(raw);return '<button type="button" class="ritual-product" data-detail="'+p.id+'"><span class="ritual-photo"><img src="'+AS+p.image+'" alt="" loading="lazy"></span><span class="ritual-name">'+p.name+'</span><strong>'+money(p.price)+'</strong></button>'}).join(''):'<p class="ritual-empty">Nenhum produto nesta faixa. Escolha outro valor ou cuidado.</p>';
 $('#ritual-summary').hidden=!selected.length;$('#ritual-total').textContent=money(selected.reduce((sum,p)=>sum+p.price,0));
 animateClass($('#ritual-products'),'ritual-enter');
}
$('#ritual-focus').addEventListener('change',renderRitual);$('#ritual-budget').addEventListener('change',renderRitual);
$('#ritual-add').addEventListener('click',()=>{
 if(!suggestionIds.length)return;
 for(const id of suggestionIds)cart[id]=Math.min(99,(cart[id]||0)+1);
 persist();updateCart();bumpCart();showToast('Seleção adicionada à sacola');openDialog('cart-dialog')
});renderRitual();

// Surface transitions activate on entry, without hiding anything if JS or motion is disabled.
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const sections=document.querySelectorAll('.categories,.collections,.ritual,.catalog,.feature,.order-guide,.community');
 const appear=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('section-enter');appear.unobserve(e.target)}},{threshold:.12});
 sections.forEach(el=>appear.observe(el));
}
