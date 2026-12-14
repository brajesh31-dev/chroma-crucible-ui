import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { catalogue } from '../shared/components.mjs';
const src=p=>new URL('../'+p,import.meta.url);
const read=p=>readFile(src(p),'utf8');
const json=async p=>JSON.parse(await read(p));
const reEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

test('canonical repository and site support contract',async()=>{
 await assert.rejects(access(src('src/index.js')));
 await assert.rejects(access(src('src/theme.css')));
 const [guidance,alias,readme,editor,license]=await Promise.all(['llms.txt','llm.txt','README.md','.editorconfig','LICENSE'].map(read));
 assert.equal(alias,guidance);
 assert.match(editor,/root = true/);
 for(const required of ['llms.txt','llm.txt','custom-elements.json','SUPPORT.md','SECURITY.md','docs/architecture.md'])assert(readme.includes(required));
 const [manifest,pkg,registry]=await Promise.all(['custom-elements.json','package.json','registry.json'].map(json));
 assert.equal(pkg.customElements,'custom-elements.json');
 for(const path of ['custom-elements.json','llms.txt','llm.txt']){
  assert.equal(pkg.exports['./'+path],'./'+path);assert(pkg.files.includes(path));
 }
 assert.equal(manifest.schemaVersion,'1.0.0');
 assert.deepEqual(manifest.modules.map(x=>x.path),catalogue.map(x=>x.slug+'/index.js'));
 assert.deepEqual(registry.items.map(x=>x.name),catalogue.map(x=>x.slug));
 for(const [i,component] of catalogue.entries()){
  const {slug,tag,cls}=component;
  assert(guidance.includes(tag));assert(guidance.includes('/r/'+slug+'.json'));assert.equal(await read(slug+'/LICENSE'),license.trimEnd()+'\n');
  const entry=manifest.modules[i];assert.equal(entry.declarations[0].tagName,tag);assert.equal(entry.declarations[0].name,cls);assert(entry.declarations[0].customElement);assert(entry.exports.some(x=>x.kind==='custom-element-definition'&&x.name===tag&&x.declaration.module===entry.path));
  const item=registry.items[i];assert.equal(item.type,'registry:file');assert.equal(item.files.length,3);
  for(const [k,tail] of ['index.js','styles.css','LICENSE'].entries())assert.deepEqual(item.files[k],{path:slug+'/'+tail,type:'registry:file',target:'~/public/chroma-crucible-ui/'+slug+'/'+tail});
 }
});
test('the gallery and all six demos declare markup while modules hold behavior',async()=>{
 const front=await read('index.html');
 assert.match(front,/<script type="module" src="\.\/gallery\.js"><\/script>/);
 assert(!/\son[a-z]+\s*=/i.test(front));
 const demoModule=await read('shared/demo.js');
 assert.match(demoModule,/\bwhenDefined\(/);assert.doesNotMatch(demoModule,/from '\.\.\//);
 for(const {slug,tag} of catalogue){
  const html=await read(slug+'/index.html');
  assert.match(html,new RegExp('<'+reEscape(tag)+'(?:[ >])'));
  assert(html.includes('data-chroma-specimen="'+slug+'"'));
  const scripts=[...html.matchAll(/<script[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>/g)].map(x=>x[1]);
  assert.deepEqual(scripts,['./index.js','../shared/demo.js']);
  assert(!/\son[a-z]+\s*=/i.test(html));assert(!html.includes('<style>'));
 }
});
