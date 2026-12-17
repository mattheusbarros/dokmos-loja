'use strict';
const $=id=>document.getElementById(id);
const asset='../dist/assets/';
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
let draft=validateCatalog(catalogData),selected=null,dirty=false;
const fields=['name','category','collection','size','price','image','desc','badge','official','fresh','hidden'];
$('category').replaceChildren(...catalogCategories.map(c=>new Option(c==='Corpo'?'Corpo & banho':c,c)));
function renderList(){
 const term=$('search').value.trim().toLocaleLowerCase('pt-BR');
 const filtered=draft.filter(p=>(p.name+' '+p.collection+' '+p.category).toLocaleLowerCase('pt-BR').includes(term));
 $('count').textContent=draft.length+' produtos · '+draft.filter(p=>!p.hidden).length+' visíveis';
 $('list').replaceChildren(...filtered.map(p=>{
  const b=document.createElement('button');b.type='button';b.className='product-entry';b.setAttribute('aria-current',String(selected===p.id));
  const img=new Image();img.src=asset+p.image;img.alt='';
  img.addEventListener('error',()=>{img.hidden=true});
  const info=document.createElement('span');info.className='info';
  const strong=document.createElement('strong');strong.textContent=p.name;
  const small=document.createElement('small');small.textContent=money(p.price)+(p.hidden?' · Oculto':'');info.append(strong,small);b.append(img,info);
  b.addEventListener('click',()=>selectProduct(p.id));return b;
 }));
}
function preview(){
 $('preview-name').textContent=$('name').value||'Novo produto';
 const filename=$('image').value.trim();
 if(!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*\.(?:png|jpe?g|webp|avif)$/i.test(filename)){
  $('preview').hidden=true;$('preview').removeAttribute('src');$('image-feedback').textContent='Informe o nome de um arquivo de imagem na pasta assets.';return;
 }
 $('preview').hidden=false;$('image-feedback').textContent=filename;$('preview').src=asset+filename;
}
$('preview').addEventListener('error',()=>{$('preview').hidden=true;$('image-feedback').textContent='Imagem não encontrada. Coloque o arquivo em dist/assets.'});
$('preview').addEventListener('load',()=>{$('preview').hidden=false});
function selectProduct(id,force=false){
 if(dirty&&!force&&!window.confirm('Descartar alterações que ainda não foram salvas neste produto?'))return;
 selected=id;
 const p=draft.find(a=>a.id===id);
 $('form-title').textContent=p?'Editar produto':'Novo produto';$('editing-id').textContent=p?p.id:'';
 for(const field of fields){
  const el=$(field);if(el.type==='checkbox')el.checked=p?.[field]===true;
  else el.value=field==='official'?(p?.url||''):field==='category'?(p?.category||catalogCategories[0]):(p?.[field]??'');
 }
 dirty=false;$('status').textContent='';preview();renderList();
}
function newId(name){
 let base=name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,65)||'produto';
 let id=base,i=2;while(draft.some(p=>p.id===id))id=base+'-'+i++;return id;
}
$('edit-form').addEventListener('input',()=>{dirty=true;$('status').textContent='Alterações ainda não salvas.';preview()});
$('edit-form').addEventListener('submit',e=>{
 e.preventDefault();
 const candidate={id:selected||newId($('name').value),name:$('name').value,category:$('category').value,collection:$('collection').value,size:$('size').value,
 price:$('price').valueAsNumber,image:$('image').value,desc:$('desc').value,badge:$('badge').value,url:$('official').value,fresh:$('fresh').checked,hidden:$('hidden').checked};
 const product=validateCatalog([candidate])[0];
 if(!product||candidate.url.trim()&&!product.url){$('status').textContent='Confira os campos. Use um nome de arquivo de imagem válido e, no identificador oficial, apenas letras minúsculas, números e hífens.';return;}
 if(draft.length>=1000&&!selected){$('status').textContent='Limite de 1.000 produtos neste catálogo.';return;}
 const i=draft.findIndex(p=>p.id===product.id);if(i<0)draft.push(product);else draft[i]=product;
 selectProduct(product.id,true);$('status').textContent='Produto salvo no catálogo de trabalho. Baixe o arquivo atualizado para publicar.';
});
$('new').addEventListener('click',()=>selectProduct(null));
$('search').addEventListener('input',renderList);
$('export').addEventListener('click',()=>{
 if(dirty){$('status').textContent='Salve as alterações deste produto antes de baixar.';return;}
 const content="'use strict';\nconst catalogData = "+JSON.stringify(validateCatalog(draft),null,2).replace(/</g,'\\u003c')+";\n";
 const url=URL.createObjectURL(new Blob([content],{type:'text/javascript;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='catalog.js';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 $('status').textContent='Arquivo gerado. Substitua dist/catalog.js e publique a alteração pelo GitHub.';
});
selectProduct(draft[0]?.id||null,true);
