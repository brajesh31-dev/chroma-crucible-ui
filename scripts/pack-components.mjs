import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, copyFile, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { catalogue } from '../shared/components.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const destination=resolve(process.argv[2]||join(root,'component-dist'));
const temp=await mkdtemp(join(tmpdir(),'chroma-tarballs-'));
const expected=new Set();
const valid=new Set(['LICENSE','README.md','index.js','package.json','styles.css']);
const npm=process.platform==='win32'?'npm.cmd':'npm';
const version=JSON.parse(await readFile(join(root,'package.json'),'utf8')).version;
try{
 execFileSync(process.execPath,[join(root,'scripts/bundle.mjs'),'--check'],{stdio:'inherit'});
 for(const {slug} of catalogue){
  const name='@brajesh31-dev/chroma-crucible-ui-'+slug;
  const [tar]=JSON.parse(execFileSync(npm,['--ignore-scripts','pack','--json','--pack-destination',temp],{cwd:join(root,slug),encoding:'utf8'}));
  const filename='brajesh31-dev-chroma-crucible-ui-'+slug+'-'+version+'.tgz';
  if(tar.name!==name||tar.version!==version||tar.filename!==filename||tar.files.length!==valid.size||!tar.files.every(({path})=>valid.has(path)))throw new Error('Unexpected archive contract for '+name);
  expected.add(filename);
 }
 await mkdir(destination,{recursive:true});
 const foreign=(await readdir(destination)).filter(p=>!expected.has(p));
 if(foreign.length)throw new Error('Destination must be empty or contain only this version\'s six tarballs: '+foreign.join(', '));
 for(const file of expected)await copyFile(join(temp,file),join(destination,file));
 console.log([...expected].join('\n'));
}finally{await rm(temp,{recursive:true,force:true});}
