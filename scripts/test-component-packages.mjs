import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { catalogue } from '../shared/components.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const tmp=await mkdtemp(join(tmpdir(),'chroma-package-test-'));
const out=join(tmp,'archives');
const npm=process.platform==='win32'?'npm.cmd':'npm';
try{
 execFileSync(process.execPath,[join(root,'scripts/pack-components.mjs'),out],{stdio:'inherit'});
 const archives=await readdir(out);
 for(const spec of catalogue){
  const {slug}=spec;
  const dir=join(tmp,slug);
  const name='@brajesh31-dev/chroma-crucible-ui-'+slug;
  const archive=archives.find(x=>x.startsWith('brajesh31-dev-chroma-crucible-ui-'+slug+'-'));
  if(!archive)throw new Error('Missing isolated asset for '+name);
  await mkdir(dir);
  await writeFile(join(dir,'package.json'),'{"private":true,"type":"module"}\n');
  const installed=execFileSync(npm,['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-package-lock',join(out,archive)],{cwd:dir,encoding:'utf8'});
  const installedScope=await readdir(join(dir,'node_modules','@brajesh31-dev'));
  if(installedScope.length!==1||installedScope[0]!==name.split('/')[1])throw new Error('Unexpected sibling or bundled package in '+dir);
  const meta=JSON.parse(await readFile(join(dir,'node_modules','@brajesh31-dev',installedScope[0],'package.json'),'utf8'));
  if(meta.name!==name||Object.keys(meta.dependencies||{}).length)throw new Error('Package identity/dependency mismatch '+name);
  const smoke=`
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const data=${JSON.stringify(spec)},name=${JSON.stringify(name)};
const registered = new Map();
globalThis.customElements={ get:k=>registered.get(k), define:(k,c)=>{assert(!registered.has(k));registered.set(k,c);} };
const module=await import(name);
assert.equal(module.default,module[data.cls]); module.register();
assert.deepEqual([...registered.keys()],[data.tag]);
const stylesheet=await readFile(new URL(import.meta.resolve(name+'/styles.css')),'utf8');
assert.match(stylesheet,/:host/);
console.log('Installed and independently imported '+name);
`;
  await writeFile(join(dir,'verify.mjs'),smoke);
  execFileSync(process.execPath,['verify.mjs'],{cwd:dir,stdio:'inherit'});
 }
}finally{await rm(tmp,{recursive:true,force:true});}
