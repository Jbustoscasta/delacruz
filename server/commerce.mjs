export const cents=n=>Math.round(Number(n)*100);
export function quote(catalog,items){
 if(!Array.isArray(items)||!items.length||items.length>50)throw Error('Cesta inválida');
 const products=new Map(catalog.products.filter(p=>p.active!==false).map(p=>[p.id,p]));
 const counts=new Map(),prices=[],lines=[];
 for(const x of items){const p=products.get(x.id);if(!p||!p.sizes.includes(x.size)||!Number.isInteger(x.qty)||x.qty<1||x.qty>99||!(/^[A-Z]$/.test(x.letter||'')))throw Error('Revisa las prendas, tallas e iniciales');const key=p.id+'|'+x.size;const count=(counts.get(key)||0)+x.qty;counts.set(key,count);if(count>(p.stock?.[x.size]??Infinity))throw Error('Talla no disponible: '+p.name+' '+x.size);const unit=cents(p.price);for(let i=0;i<x.qty;i++)prices.push(unit);lines.push({id:p.id,name:p.name,size:x.size,letter:x.letter,qty:x.qty,unit});}
 if(prices.length>100)throw Error('Máximo 100 prendas por pedido');
 prices.sort((a,b)=>b-a);const gross=prices.reduce((a,b)=>a+b,0);let discount=0;if(catalog.settings.pairEnabled)for(let i=0;i+1<prices.length;i+=2)discount+=Math.max(0,prices[i]+prices[i+1]-cents(catalog.settings.pairPrice));const subtotal=gross-discount,shipping=subtotal>=cents(catalog.settings.freeShippingAbove)?0:cents(catalog.settings.shippingDemo);return {lines,gross,discount,subtotal,shipping,total:subtotal+shipping,currency:'eur'};
}
export function customer(x){const out={};for(const [k,max] of Object.entries({name:120,email:254,address:250,zip:5,city:100,country:50})){const v=String(x?.[k]??'').trim();if(!v||v.length>max)throw Error('Revisa los datos de envío');out[k]=v;}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)||!/^\d{5}$/.test(out.zip)||out.country!=='España')throw Error('Solo envíos a España; revisa correo y código postal');return out;}
export const transitions={paid:['preparing','cancelled'],preparing:['shipped','cancelled'],shipped:['delivered'],delivered:[],cancelled:[]};
