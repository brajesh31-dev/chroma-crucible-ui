import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { catalogue } from '../shared/components.mjs';
const fromRoot=p=>new URL('../'+p,import.meta.url);
test('a standalone component installs itself once and never registers another tag',async()=>{
 const map=new Map();
 const previous=globalThis.customElements;
 globalThis.customElements={get:k=>map.get(k),define:(k,cls)=>{assert(!map.has(k));map.set(k,cls);}};
 try{
  for(const {slug,tag,cls} of catalogue){
   map.clear();const u=fromRoot(slug+'/index.js');
   const component=await import(u.href+'?isolation-probe');
   assert.equal(component.default,component[cls]);component.register();
   assert.deepEqual([...map.keys()],[tag]);
   const source=await readFile(u,'utf8');assert.doesNotMatch(source,/^\s*import\s/m);
   const styles=await readFile(fromRoot(slug+'/styles.css'),'utf8');
   assert(source.includes(JSON.stringify(styles)));
  }
 } finally { if(previous===undefined)delete globalThis.customElements;else globalThis.customElements=previous; }
});
test('all canonical paths and package identities are isolated',async()=>{
 const umbrella=JSON.parse(await readFile(fromRoot('package.json'),'utf8'));
 for(const {slug} of catalogue){
  const p=JSON.parse(await readFile(fromRoot(slug+'/package.json'),'utf8'));
  assert.equal(p.version,umbrella.version);assert.equal(p.name,'@brajesh31-dev/chroma-crucible-ui-'+slug);
  assert.equal(umbrella.exports['./'+slug],'./'+slug+'/index.js');
  assert.equal(p.exports['.'],'./index.js');assert.equal(p.exports['./styles.css'],'./styles.css');
  assert.equal(Object.keys(p.dependencies??{}).length,0);
  const [readme,html]=await Promise.all(['README.md','index.html'].map(x=>readFile(fromRoot(slug+'/'+x),'utf8')));
  assert(readme.includes(p.name));assert(html.includes('src="./index.js"'));assert(html.includes('src="../shared/demo.js"'));assert(!html.includes('src="../index.js"'));
 }
});
