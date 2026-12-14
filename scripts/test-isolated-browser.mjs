import { spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { catalogue } from '../shared/components.mjs';
const browser=process.env.CHROME||['google-chrome','chromium','chromium-browser'].find(name=>!spawnSync(name,['--version'],{stdio:'ignore'}).error);
if(!browser)throw new Error('Set CHROME to a Chromium binary.');
const profile=await mkdtemp(join(tmpdir(),'chroma-isolated-browser-'));
try{
 for(const {slug,tag} of catalogue){
  const demo=new URL('../'+slug+'/index.html',import.meta.url).href;
  const result=spawnSync(browser,['--headless','--no-sandbox','--disable-gpu','--allow-file-access-from-files','--window-size=420,860','--virtual-time-budget=1500','--user-data-dir='+profile,'--dump-dom',demo],{encoding:'utf8',timeout:24000});
  if(result.status||result.error||!result.stdout?.includes('data-component-registration="isolated"'))throw new Error('Failed Chromium isolation check for '+tag+(result.error?': '+result.error.message:''));
  console.log('Real browser: only '+tag+' registered in /'+slug+'/');
 }
}finally{await rm(profile,{recursive:true,force:true});}
