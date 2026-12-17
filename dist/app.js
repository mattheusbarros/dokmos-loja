'use strict';
const iconPaths={
shield:'<path d="M12 22s7-4 7-11V5l-7-3-7 3v6c0 7 7 11 7 11Z"/><path d="m9 12 2 2 4-4"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
moon:'<path d="M20.9 13.1A9 9 0 0 1 10.9 3.1a9 9 0 1 0 10 10Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>',
bag:'<path d="M5 7h14l2 14H3L5 7Z"/><path d="M9 9V5a3 3 0 0 1 6 0v4"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
sparkles:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2ZM19 2v4m-2-2h4"/>',
arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',down:'<path d="m6 9 6 6 6-6"/>',
message:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v5m0-8h.01"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',trash:'<path d="M3 6h18M8 6V3h8v3m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',check:'<path d="m4 12 5 5L20 6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(iconPaths[n]||'')+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)});
const AS='assets/';
const WHATSAPP_NUMBER='5582993922831';
function whatsAppUrl(message){return 'https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(message)}
const GENERAL_MESSAGE='Olá! Vim pela vitrine de cosméticos Dokmos e gostaria de informações sobre os produtos.';
document.querySelectorAll('[data-contact]').forEach(a=>{a.href=whatsAppUrl(GENERAL_MESSAGE)});
const products=[
 {id:'pistache-splash',name:'Body Splash Pistache',category:'Corpo',size:'215 ml',price:59.90,image:'body-splash-pistache-215ml.png',badge:'Destaque',desc:'A fragrância da linha corporal Pistache para perfumar os seus momentos de autocuidado.',url:'body-splash-pistache-215ml',fresh:true},
 {id:'pistache-creme',name:'Hidratante Desodorante Pistache',category:'Corpo',size:'230 g',price:49.90,image:'hidratante-desodorante-pistache-230g.png',badge:'Destaque',desc:'Hidratante desodorante corporal da coleção Pistache. Incorpore à sua rotina de cuidados com a pele.',url:'hidratante-desodorante-pistache-230g',fresh:true},
 {id:'pure',name:'Kit Facial Pure Bliss',category:'Facial',size:'Kit de cuidados faciais',price:139.90,image:'kit-facial-pure-bliss.png',badge:'Kit',desc:'Uma seleção de produtos da linha Pure Bliss para compor uma rotina de autocuidado facial.',url:'kit-facial-pure-bliss'},
 {id:'manga',name:'Kit Capilar Manga Larga',category:'Cabelos',size:'Kit completo',price:150.00,image:'kit-manga-larga.png',badge:'Kit',desc:'Kit de tratamento capilar Manga Larga, com shampoo, condicionador, máscara e gloss sem enxágue.',url:'kit-manga-larga'},
 {id:'rosa-agua',name:'Água Micelar Rosa Mosqueta',category:'Facial',size:'115 ml',price:39.90,image:'agua-micelar-rosa-mosqueta.png',desc:'Água micelar da linha Rosa Mosqueta para complementar a limpeza facial.',url:'agua-micelar-rosa-mosqueta'},
 {id:'cereja',name:'Body Splash Desodorante Cereja',category:'Perfumaria',size:'215 ml',price:59.90,image:'body-splash-desodorante-cereja-215ml.png',badge:'Destaque',desc:'Body splash desodorante da linha corporal Cereja para uma rotina perfumada.',url:'body-splash-desodorante-cereja-215ml',fresh:true},
 {id:'cachonei',name:'Linha Cachonei',category:'Cabelos',size:'Kit capilar',price:169.90,image:'linha-cachonei.png',badge:'Kit',desc:'Linha de cuidados capilares da Dokmos, desenvolvida para compor a rotina de quem tem cabelos cacheados.',url:'linha-cachonei'},
 {id:'rosa-oleo',name:'Óleo de Rosa Mosqueta',category:'Facial',size:'10 ml',price:39.90,image:'oleo-de-rosa-mosqueta.png',desc:'Óleo de rosa mosqueta para integrar sua rotina de cuidados. Consulte as indicações e o modo de uso da embalagem.',url:'oleo-de-rosa-mosqueta'},
 {id:'argila',name:'Máscara Facial de Argila Verde',category:'Facial',size:'70 g',price:39.90,image:'mascara-argila-verde.png',desc:'Máscara facial de argila verde para uma rotina de cuidados com a pele.',url:'mascara-argila-verde'},
 {id:'murumuru',name:'Kit Botox Murumuru',category:'Cabelos',size:'Kit capilar',price:159.90,image:'kit-botox-murumuru.png',badge:'Kit',desc:'Linha de tratamento capilar Botox Murumuru com ácido hialurônico: shampoo, bálsamo e gloss.',url:'kit-botox-murumuru'},
 {id:'fluido',name:'Fluído Mágico 20 Benefícios',category:'Cabelos',size:'120 ml',price:54.90,image:'fluido-magico-20-beneficios.png',desc:'Fluído capilar da linha de produtos especiais Dokmos. Consulte o modo de aplicação na embalagem.',url:'fluido-magico-20-beneficios'},
 {id:'asafy',name:'Asafy Supreme',category:'Perfumaria',size:'50 ml',price:119.90,image:'asafy.webp',badge:'Novidade',desc:'Fragrância Asafy Supreme da coleção de perfumaria Dokmos.',fresh:true},
 {id:'dolce-shampoo',name:'Shampoo Dolce Milk',category:'Cabelos',size:'230 ml',price:49.90,image:'dolce-shampoo.webp',badge:'Novidade',desc:'Shampoo da linha Dolce Milk, presente no catálogo Dokmos.',fresh:true},
 {id:'dolce-splash',name:'Body Splash Dolce Milk',category:'Perfumaria',size:'215 ml',price:59.90,image:'dolce-splash.webp',badge:'Novidade',desc:'Body splash da linha Dolce Milk para perfumar a sua rotina.',fresh:true},
 {id:'infantil',name:'Condicionador Infantil Dokinha',category:'Infantil',size:'120 g',price:29.90,image:'condicionador-infantil.png',desc:'Condicionador da linha infantil Dokmos. Consulte a faixa etária e indicações da embalagem.',url:'condicionador-infantil'}
];
const productById=Object.assign(Object.create(null),Object.fromEntries(products.map(p=>[p.id,p])));
const slides=[
 {eyebrow:'LINHA CORPORAL',title:'O seu momento<br>de <em>cuidar de si.</em>',desc:'Transforme sua rotina em um ritual de bem-estar com a delicadeza e o perfume da linha Pistache.',cta:'Conhecer a linha',category:'Corpo',watermark:'PISTACHE',art:'',images:['hero-body-splash-pistache-215ml.webp','hero-hidratante-desodorante-pistache-230g.webp'],caption:'Linha Pistache',small:'Corpo & banho',tag:'DESPERTE OS SENTIDOS'},
 {eyebrow:'CUIDADOS FACIAIS',title:'Sua pele merece<br><em>esse carinho.</em>',desc:'Encontre seus novos queridinhos da linha Rosa Mosqueta e crie um ritual que é só seu.',cta:'Explorar cuidados faciais',category:'Facial',watermark:'ROSA',art:'rose',images:['hero-agua-micelar-rosa-mosqueta.webp','hero-oleo-de-rosa-mosqueta.webp'],caption:'Rosa Mosqueta',small:'Autocuidado facial',tag:'SUA ROTINA, SEU TEMPO'},
 {eyebrow:'BELEZA E AUTOCUIDADO',title:'Cuide da sua<br><em>melhor versão.</em>',desc:'Conheça o Kit Facial Pure Bliss e descubra os produtos que fazem sentido para o seu dia a dia.',cta:'Ver produtos faciais',category:'Facial',watermark:'PURE BLISS',art:'care',images:['hero-kit-facial-pure-bliss.webp'],caption:'Pure Bliss',small:'Cuidados faciais',tag:'UM MOMENTO PARA VOCÊ'}
];
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n);
const normalized=s=>s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const categories=['Todos','Cabelos','Facial','Corpo','Perfumaria','Infantil','Novidades'];
const labels={Todos:'Todos',Cabelos:'Cabelos',Facial:'Facial',Corpo:'Corpo & banho',Perfumaria:'Perfumaria',Infantil:'Infantil',Novidades:'Novidades',Favoritos:'Favoritos'};
function stored(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function persist(){try{localStorage.setItem('dokmos-cart-v1',JSON.stringify(cart));localStorage.setItem('dokmos-favorites-v1',JSON.stringify([...favorites]))}catch{}}
let cart=stored('dokmos-cart-v1',{}); if(!cart||typeof cart!=='object'||Array.isArray(cart))cart={};
cart=Object.fromEntries(Object.entries(cart).filter(([id,q])=>productById[id]&&Number.isInteger(q)&&q>0).map(([id,q])=>[id,Math.min(q,99)]));
let savedFav=stored('dokmos-favorites-v1',[]);let favorites=new Set(Array.isArray(savedFav)?savedFav.filter(id=>productById[id]):[]);
let category='Todos',query='',limit=8,slideIndex=0,detailId=null,detailQty=1,toastTimeout;
function showToast(message){const t=$('#toast');t.innerHTML=icon('check');t.append(document.createTextNode(message));t.classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.classList.remove('visible'),2200)}
function renderSlide(){
 const s=slides[slideIndex];
 $('#hero-eyebrow').innerHTML='<span></span> '+s.eyebrow;$('#hero-title').innerHTML=s.title;$('#hero-desc').textContent=s.desc;$('#hero-shop').textContent=s.cta;
 $('#hero-art').className='hero-art '+s.art;$('#hero-watermark').textContent=s.watermark;
 const w=$('#hero-products');w.className='hero-product-wrap'+(s.images.length===1?' single':'');w.replaceChildren(...s.images.map(file=>{const i=new Image();i.src=AS+file;i.alt=s.caption+' — produto Dokmos';return i}));
 $('#hero-caption').innerHTML='<span>'+s.tag+'</span><strong>'+s.caption+'</strong><small>'+s.small+'</small>';
 $('#slide-dots').innerHTML=slides.map((_,i)=>'<button class="dot '+(i===slideIndex?'active':'')+'" aria-label="Destaque '+(i+1)+'" aria-pressed="'+(i===slideIndex)+'" data-slide="'+i+'"></button>').join('');
}
function setSlide(i){slideIndex=(i+slides.length)%slides.length;renderSlide()}
function catalogScroll(){document.getElementById('catalogo').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
function setCategory(c,scroll=true,clear=true){category=c;limit=8;if(clear){query='';$('#query').value=''}render();if(scroll)catalogScroll();$('#nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}
function getFiltered(){let list=products.filter(p=>(category==='Todos'||category==='Favoritos'&&favorites.has(p.id)||category==='Novidades'&&p.fresh||p.category===category)&&(!query||normalized([p.name,p.category,p.size,p.desc].join(' ')).includes(normalized(query))));const s=$('#sort').value;if(s==='low')list.sort((a,b)=>a.price-b.price);if(s==='high')list.sort((a,b)=>b.price-a.price);if(s==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));return list}
function card(p){return '<article class="product-card"><div class="card-photo"><button class="product-image-btn" data-detail="'+p.id+'" aria-label="Ver detalhes de '+p.name+'"><img src="'+AS+p.image+'" alt="'+p.name+'" loading="lazy" decoding="async"></button>'+(p.badge?'<span class="product-badge">'+p.badge+'</span>':'')+'<button class="favorite" data-favorite="'+p.id+'" aria-pressed="'+favorites.has(p.id)+'" aria-label="'+(favorites.has(p.id)?'Remover dos favoritos: ':'Favoritar: ')+p.name+'">'+icon('heart')+'</button></div><div class="card-copy"><span class="card-category">'+labels[p.category]+'</span><button class="product-name" data-detail="'+p.id+'">'+p.name+'</button><span class="product-size">'+p.size+'</span><div class="product-price">'+money(p.price)+'</div><button class="add-btn" data-add="'+p.id+'">'+icon('bag')+' Adicionar à sacola</button></div></article>'}
function render(){
 const list=getFiltered(),displayed=list.slice(0,limit);
 $('#filters').innerHTML=[...categories,...(category==='Favoritos'?['Favoritos']:[])].map(c=>'<button class="filter '+(category===c?'active':'')+'" data-filter="'+c+'" aria-pressed="'+(category===c)+'">'+labels[c]+'</button>').join('');
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('selected',b.dataset.filter===category));
 $('#catalog-title').textContent=category==='Favoritos'?'Seus favoritos':query?'Resultados da busca':category==='Todos'?'Descubra nossos produtos':labels[category];
 $('#catalog-subtitle').textContent=category==='Favoritos'?'Salve os produtos que você mais gosta.':query?'Produtos encontrados para “'+query+'”.':category==='Todos'?'Autocuidado em todas as suas formas.':'Descubra os produtos dessa categoria.';
 $('#result-count').textContent=list.length+' '+(list.length===1?'produto':'produtos');
 $('#products').innerHTML=displayed.map(card).join('');
 $('#empty').hidden=list.length>0;$('#view-more').hidden=list.length<=limit;
 $('#fav-count').textContent=favorites.size;$('#fav-count').hidden=!favorites.size;$('#fav-toggle').setAttribute('aria-pressed',String(category==='Favoritos'));
 updateCart();
}
function updateCart(){
 const count=Object.values(cart).reduce((a,b)=>a+b,0);$('#cart-count').textContent=count;$('#dock-cart-count').textContent=count;$('#drawer-count').textContent='('+count+')';
 const entries=Object.entries(cart);
 $('#cart-content').innerHTML=entries.length?entries.map(([id,q])=>{const p=productById[id];return '<div class="cart-line"><img src="'+AS+p.image+'" alt="'+p.name+'"><div class="cart-info"><div class="cart-line-name"><span>'+p.name+'</span><button class="remove" data-remove="'+id+'" aria-label="Remover '+p.name+'">'+icon('trash')+'</button></div><span class="cart-line-price">'+money(p.price*q)+'</span><div class="quantity"><button data-cart-qty="'+id+'" data-delta="-1" aria-label="Diminuir quantidade de '+p.name+'">'+icon('minus')+'</button><output>'+q+'</output><button data-cart-qty="'+id+'" data-delta="1" aria-label="Aumentar quantidade de '+p.name+'" '+(q>=99?'disabled':'')+'>'+icon('plus')+'</button></div></div></div>'}).join(''):'<div class="cart-empty">'+icon('bag')+'<h3>Sua sacola está vazia</h3><p>Escolha seus produtos e comece um novo ritual.</p><button class="btn primary" data-close="cart-dialog">Explorar produtos</button></div>';
 $('#subtotal').textContent=money(entries.reduce((s,[id,q])=>s+productById[id].price*q,0));$('#cart-footer').hidden=!count;
}
function add(id,q=1){if(!productById[id])return;cart[id]=Math.min(99,(cart[id]||0)+q);persist();updateCart();showToast(productById[id].name+' adicionado à sacola')}
function toggleFav(id){if(!productById[id])return;const was=favorites.has(id);if(was)favorites.delete(id);else favorites.add(id);persist();if(category==='Favoritos')render();else{document.querySelectorAll('[data-favorite="'+id+'"]').forEach(b=>{b.setAttribute('aria-pressed',String(!was));b.setAttribute('aria-label',(!was?'Remover dos favoritos: ':'Favoritar: ')+productById[id].name)});$('#fav-count').textContent=favorites.size;$('#fav-count').hidden=!favorites.size}if(!$('#product-dialog').open)showToast(was?'Removido dos favoritos':'Adicionado aos favoritos')}
function openDialog(id){const d=document.getElementById(id);if(!d.open)d.showModal();document.body.style.overflow='hidden'}
function closeDialog(id){const d=document.getElementById(id);if(d.open)d.close();if(!document.querySelector('dialog[open]'))document.body.style.overflow=''}
function detail(id){const p=productById[id];if(!p)return;detailId=id;detailQty=1;$('#product-detail').innerHTML='<div class="detail-grid"><div class="detail-img"><img src="'+AS+p.image+'" alt="'+p.name+'"></div><div class="detail-copy"><span class="eyebrow">'+labels[p.category]+'</span><h2 id="detail-title">'+p.name+'</h2><span class="size">'+p.size+'</span><p>'+p.desc+'</p><strong class="product-price">'+money(p.price)+'</strong><p class="disclaimer">Valor ilustrativo. Consulte o atendimento para confirmar preço e disponibilidade.</p><div class="detail-controls"><div class="quantity"><button aria-label="Diminuir quantidade" data-detail-qty="-1" disabled>'+icon('minus')+'</button><output id="detail-qty">1</output><button aria-label="Aumentar quantidade" data-detail-qty="1">'+icon('plus')+'</button></div><button class="btn primary" id="detail-add">'+icon('bag')+' Adicionar à sacola</button></div><a class="btn outline full detail-whatsapp" href="'+whatsAppUrl('Olá! Gostaria de informações sobre '+p.name+' ('+p.size+'). Podem confirmar o preço e disponibilidade?')+'" target="_blank" rel="noopener noreferrer">'+icon('message')+' Consultar este produto</a>'+(p.url?'<a class="text-btn" href="https://dokmoscosmeticos.com.br/produto/'+p.url+'/" target="_blank" rel="noopener noreferrer">Ver informações no catálogo oficial</a>':'')+'</div></div>';openDialog('product-dialog')}
function checkout(){
 const entries=Object.entries(cart);if(!entries.length)return;
 const order='Olá! Gostaria de consultar os seguintes produtos Dokmos:\n\n'+entries.map(([id,q])=>q+' × '+productById[id].name+' ('+productById[id].size+')').join('\n')+'\n\nPodem confirmar os valores, disponibilidade e opções de entrega?';
 $('#order-summary').textContent=order;
 $('#checkout-subtotal').textContent=money(entries.reduce((sum,[id,q])=>sum+productById[id].price*q,0));
 $('#send-order').href=whatsAppUrl(order);
 $('#copy-order').innerHTML=icon('copy')+' Copiar lista de produtos';
 closeDialog('cart-dialog');openDialog('checkout-dialog');
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.filter){setCategory(b.dataset.filter);return}
 if(b.dataset.slide!==undefined){setSlide(Number(b.dataset.slide));return}
 if(b.dataset.favorite){toggleFav(b.dataset.favorite);return}
 if(b.dataset.detail){detail(b.dataset.detail);return}
 if(b.dataset.add){add(b.dataset.add);return}
 if(b.dataset.close){closeDialog(b.dataset.close);return}
 if(b.dataset.remove){delete cart[b.dataset.remove];persist();updateCart();return}
 if(b.dataset.cartQty){const id=b.dataset.cartQty,n=(cart[id]||0)+Number(b.dataset.delta);if(n<=0)delete cart[id];else cart[id]=Math.min(n,99);persist();updateCart();return}
 if(b.dataset.detailQty){detailQty=Math.max(1,Math.min(99,detailQty+Number(b.dataset.detailQty)));$('#detail-qty').textContent=detailQty;document.querySelector('[data-detail-qty="-1"]').disabled=detailQty===1;document.querySelector('[data-detail-qty="1"]').disabled=detailQty===99;return}
 if(b.id==='detail-add'){add(detailId,detailQty);closeDialog('product-dialog');return}
});
$('#prev-slide').addEventListener('click',()=>setSlide(slideIndex-1));$('#next-slide').addEventListener('click',()=>setSlide(slideIndex+1));$('#hero-shop').addEventListener('click',()=>setCategory(slides[slideIndex].category));
$('#fav-toggle').addEventListener('click',()=>setCategory(category==='Favoritos'?'Todos':'Favoritos'));$('#cart-toggle').addEventListener('click',()=>openDialog('cart-dialog'));$('#checkout').addEventListener('click',checkout);
$('#back-to-cart').addEventListener('click',()=>{closeDialog('checkout-dialog');openDialog('cart-dialog')});
$('#dock-cart').addEventListener('click',()=>openDialog('cart-dialog'));
$('#dock-catalog').addEventListener('click',()=>setCategory('Todos'));
$('#dock-fav').addEventListener('click',()=>setCategory('Favoritos'));
$('#copy-order').addEventListener('click',async()=>{const txt=$('#order-summary').textContent;try{await navigator.clipboard.writeText(txt);$('#copy-order').innerHTML=icon('check')+' Lista copiada!'}catch{const r=document.createRange();r.selectNodeContents($('#order-summary'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);$('#copy-order').textContent='Texto selecionado — copie manualmente'}});
$('#search-form').addEventListener('submit',e=>{e.preventDefault();query=$('#query').value.trim();category='Todos';limit=8;render();catalogScroll()});
$('#query').addEventListener('input',e=>{query=e.target.value.trim();category='Todos';limit=8;render()});
$('#sort').addEventListener('change',()=>{limit=8;render()});$('#show-more').addEventListener('click',()=>{limit+=8;render()});
$('#menu-toggle').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('#menu-toggle').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d.id)}});d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.style.overflow=''})});
// Update the interface and remember the theme on this device.
function applyTheme(dark,save=false){
  document.documentElement.dataset.theme=dark?'dark':'light';
  const button=document.getElementById('theme-toggle');
  button.setAttribute('aria-pressed',String(dark));
  button.title=dark?'Ativar tema claro':'Ativar tema escuro';
  document.getElementById('theme-icon').innerHTML=icon(dark?'sun':'moon');
  document.getElementById('theme-label').textContent=dark?'Tema claro':'Tema escuro';
  document.querySelector('meta[name="theme-color"]').setAttribute('content',dark?'#14231a':'#115c35');
  if(save){try{localStorage.setItem('dokmos-theme-v1',dark?'dark':'light')}catch{}}
}
applyTheme(document.documentElement.dataset.theme==='dark');
document.getElementById('theme-toggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme!=='dark',true));
renderSlide();render();
