import { catalogue } from './components.mjs';
const slug=document.body.dataset.chromaSpecimen;
const item=catalogue.find(entry=>entry.slug===slug);
if(!item)throw new Error('Unknown Chroma component specimen.');
await customElements.whenDefined(item.tag);
const el=document.querySelector(item.tag);
if(!el)throw new Error('Missing Chroma component specimen.');
const action=name=>document.querySelector('[data-act="'+name+'"]');
if(slug==='gauge'){
 action('pour')?.addEventListener('click',()=>el.value+=17);
 action('empty')?.addEventListener('click',()=>el.value=0);
}
if(slug==='notice'){
 let number=0;
 action('cast')?.addEventListener('click',()=>el.show('Cast tile '+(++number)+' is ready.'));
}
const found=catalogue.filter(entry=>customElements.get(entry.tag));
document.documentElement.dataset.componentRegistration=found.length===1&&found[0].tag===item.tag?'isolated':'unexpected';
