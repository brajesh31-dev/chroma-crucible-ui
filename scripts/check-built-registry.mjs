import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { catalogue } from '../shared/components.mjs';
const url=p=>new URL('../'+p,import.meta.url);
const read=p=>readFile(url(p),'utf8');
const parse=async p=>JSON.parse(await read(p));
const registry=await parse('registry.json');
assert.deepEqual((await readdir(url('dist/r/'))).sort(),catalogue.map(x=>x.slug+'.json').sort());
for(const {slug,tag} of catalogue){
 const item=registry.items.find(x=>x.name===slug);
 const actual=await parse('dist/r/'+slug+'.json');
 const files=[];
 for(const expected of item.files)files.push({...expected,content:await read(expected.path)});
 assert.deepEqual(actual,{...item,$schema:'https://ui.shadcn.com/schema/registry-item.json',files});
 const standalone=actual.files.find(x=>x.path===slug+'/index.js').content;
 assert(standalone.includes("registry.define('"+tag+"'"));
 assert.equal((standalone.match(/registry\.define\(/g)||[]).length,1);
 for(const file of ['index.js','styles.css','index.html','README.md','LICENSE'])assert.equal(await read('dist/'+slug+'/'+file),await read(slug+'/'+file));
}
for(const p of ['llms.txt','llm.txt','custom-elements.json','registry.json','shared/components.mjs','shared/demo.js','shared/demo.css'])assert.equal(await read('dist/'+p),await read(p));
const version=await parse('dist/version.json');
const meta=await parse('package.json');
assert.equal(version.name,meta.name);assert.equal(version.version,meta.version);
if(process.env.GITHUB_ACTIONS==='true')assert.equal(version.commit,process.env.GITHUB_SHA);
console.log('Verified six exact standalone demos and shadcn registry items, installed support paths, and Pages build version metadata.');
