import test from 'node:test';
import assert from 'node:assert/strict';
import {clamp,tabIndexFor,components,register,stepOptic,opticGesture} from '../src/index.js';
import {readFile} from 'node:fs/promises';
test('numeric input remains bounded and deterministic',()=>{assert.equal(clamp(-1),0);assert.equal(clamp(150),100);assert.equal(clamp('36.5'),36.5);assert.equal(clamp(Infinity),0);assert.equal(clamp('nonsense'),0);});
test('roving tabs wrap and navigate to endpoints',()=>{assert.equal(tabIndexFor('ArrowRight',2,3),0);assert.equal(tabIndexFor('ArrowLeft',0,3),2);assert.equal(tabIndexFor('Home',2,3),0);assert.equal(tabIndexFor('End',0,3),2);assert.equal(tabIndexFor('Enter',0,3),-1);assert.equal(tabIndexFor('Home',0,0),-1);});
test('register exports and idempotently defines six distinct custom elements',()=>{const map=new Map();const registry={get:name=>map.get(name),define:(name,type)=>{assert(!map.has(name));map.set(name,type);}};register(registry);register(registry);assert.equal(map.size,6);assert.equal(new Set(Object.values(components)).size,6);assert.deepEqual([...map.keys()],Object.keys(components));});
test('gallery has a demo for every registered element and no external visual dependencies',async()=>{const html=await readFile(new URL('../index.html',import.meta.url),'utf8');for(const name of Object.keys(components))assert(html.includes('<'+name),name);assert.doesNotMatch(html,/<(?:img|script|link)[^>]+(?:src|href)="https?:/i);});
test('optical spring settles and remains bounded at uneven frame intervals',()=>{
 const initial={position:0,velocity:0};let a=initial,b=initial;let peak=0;
 for(let i=0;i<60;i++) {a=stepOptic(a,1,1/60);peak=Math.max(peak,a.position);}
 for(let i=0;i<120;i++)b=stepOptic(b,1,1/120);
 assert(Math.abs(a.position-1)<.01);assert(Math.abs(a.velocity)<.02);assert(Math.abs(a.position-b.position)<1e-7);assert(peak>1&&peak<1.2);
 assert.deepEqual(stepOptic(initial,1,-1),initial);assert(Number.isFinite(stepOptic(initial,1,9).position));
});
test('optical coordinates map to both axes, preserving center and clamping edges',()=>{
 const bounds={left:20,top:30,width:100,height:80};
 assert.deepEqual(opticGesture(bounds,70,70),{x:0,y:0});
 assert.deepEqual(opticGesture(bounds,20,110),{x:-1,y:1});
 assert.deepEqual(opticGesture(bounds,400,-70),{x:1,y:-1});
});
