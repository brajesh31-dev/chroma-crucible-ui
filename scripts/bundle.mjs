import { readFile, writeFile } from 'node:fs/promises';
import { catalogue } from '../shared/components.mjs';
const fromRoot=p=>new URL('../'+p,import.meta.url);
const read=p=>readFile(fromRoot(p),'utf8');
const runtime=(await read('shared/runtime.js')).replace(/^export /gm,'').trim();
const license=(await read('LICENSE')).trimEnd().split('\n').map(l=>l?' * '+l:' *').join('\n');
const check=process.argv.includes('--check');
let stale=0;
for(const {slug,cls,provided,tag} of catalogue){
 const css=await read(slug+'/styles.css');
 const canonical=(await read(slug+'/component.js')).replace(/^export function create\(/m,'function create(').trim();
 const expected=`/*!
${license}
 */
// Generated from ${slug}/component.js, ${slug}/styles.css and shared/runtime.js. Do not edit this entry directly.
${runtime}

const styles = ${JSON.stringify(css)};
${canonical}

export const ${cls} = create({${provided.join(',')}}, styles);
export default ${cls};
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('${tag}'))registry.define('${tag}', ${cls}); }
register();
`;
 const dest=slug+'/index.js';
 if(await read(dest).catch(()=>null)!==expected){
  stale++;
  if(check)console.error('Stale single-component bundle:',dest);
  else await writeFile(fromRoot(dest),expected);
 }
}
if(check&&stale)process.exitCode=1;
