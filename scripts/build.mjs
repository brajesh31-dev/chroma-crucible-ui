import { mkdir, readFile, copyFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { catalogue } from '../shared/components.mjs';

const root=p=>new URL('../'+p,import.meta.url);
const read=p=>readFile(root(p),'utf8');
const cp=(from,to)=>copyFile(root(from),root(to));
const pkg=JSON.parse(await read('package.json'));
execFileSync(process.execPath,[fileURLToPath(root('scripts/bundle.mjs')),'--check'],{stdio:'inherit'});
await mkdir(root('dist/shared/'),{recursive:true});
await mkdir(root('dist/r/'),{recursive:true});
for(const p of ['index.html','index.js','theme.css','browser-smoke.html','gallery.js','gallery.css','LICENSE','registry.json','llms.txt','llm.txt','custom-elements.json','shared/runtime.js','shared/components.mjs','shared/demo.js','shared/demo.css'])await cp(p,'dist/'+p);
await cp('LICENSE','dist/NOTICE.txt');
const registry=JSON.parse(await read('registry.json'));
if(registry.items.length!==catalogue.length)throw new Error('Unexpected registry item count');
for(const {slug} of catalogue){
 await mkdir(root('dist/'+slug+'/'),{recursive:true});
 for(const p of ['index.html','index.js','styles.css','README.md','LICENSE'])await cp(slug+'/'+p,'dist/'+slug+'/'+p);
 const item=registry.items.find(i=>i.name===slug);
 if(!item||item.type!=='registry:file'||item.files.length!==3)throw new Error('Missing registry entry '+slug);
 const files=[];
 for(const [i,name] of ['index.js','styles.css','LICENSE'].entries()){
  const file=item.files[i];
  if(file.path!==slug+'/'+name||file.target!=='~/public/chroma-crucible-ui/'+slug+'/'+name||file.type!=='registry:file')throw new Error('Unexpected file mapping '+name);
  files.push({...file,content:await read(file.path)});
 }
 await writeFile(root('dist/r/'+slug+'.json'),JSON.stringify({...item,$schema:'https://ui.shadcn.com/schema/registry-item.json',files},null,2)+'\n');
}
let commit=process.env.GITHUB_SHA??'';
if(!commit)try{commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}catch{}
if(process.env.GITHUB_ACTIONS==='true'&&!/^[0-9a-f]{40}$/.test(commit))throw new Error('Missing exact CI revision.');
await writeFile(root('dist/version.json'),JSON.stringify({name:pkg.name,version:pkg.version,commit:/^[0-9a-f]{40}$/.test(commit)?commit:null},null,2)+'\n');
