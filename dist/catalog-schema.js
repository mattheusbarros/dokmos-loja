'use strict';
// Accept only known catalog fields; restrict identifiers and local image filenames.
const catalogCategories=['Cabelos','Facial','Corpo','Perfumaria','Infantil'];
function validateCatalog(data){
  if(!Array.isArray(data))return [];
  const seen=new Set();
  const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
  return data.slice(0,1000).flatMap(r=>{
    if(!r||typeof r!=='object')return [];
    const id=clean(r.id,80),name=clean(r.name,120),category=clean(r.category,30),size=clean(r.size,100),
      image=clean(r.image,160),price=r.price;
    if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)||seen.has(id)||!name||!size||!catalogCategories.includes(category)
      ||typeof price!=='number'||!Number.isFinite(price)||price<0||price>999999
      ||!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*\.(?:png|jpe?g|webp|avif)$/i.test(image))return [];
    seen.add(id);
    const url=clean(r.url,180);
    return [{id,name,category,size,price:Math.round(price*100)/100,image,collection:clean(r.collection,70),
      desc:clean(r.desc,900),badge:clean(r.badge,30),url:/^[a-z0-9-]+$/.test(url)?url:'',
      fresh:r.fresh===true,hidden:r.hidden===true}];
  });
}
