/*!
 * MIT License
 *
 * Copyright (c) 2026 Brajesh Kumar
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
// Generated from tabs/component.js, tabs/styles.css and shared/runtime.js. Do not edit this entry directly.
const Base = globalThis.HTMLElement ?? class {};
function clamp(value,min=0,max=100){ const n=Number(value); return Number.isFinite(n)?Math.max(min,Math.min(max,n)):min; }
function tabIndexFor(key,index,count){if(count<1)return -1; if(key==='ArrowRight')return (index+1)%count;if(key==='ArrowLeft')return(index-1+count)%count;if(key==='Home')return 0;if(key==='End')return count-1;return -1;}
function mount(host,css,html){ const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+css+'</style>'+html;return root; }
function emit(host,type,detail){host.dispatchEvent(new CustomEvent(type,{detail,bubbles:true,composed:true}));}
function label(el,node,fallback){node.setAttribute('aria-label',el.getAttribute('label')||fallback);}
function el(name){return document.createElement(name);}


// Fixture mechanics share the integrator, not any visual state or material.
class FixtureMotion{
 constructor(host,pose,paint){this.host=host;this.paint=paint;this.axes={};this.target={...pose};for(const k in pose)this.axes[k]={position:pose[k],velocity:0};this.frame=0;this.last=0;}
 connect(){this.window=this.host.ownerDocument?.defaultView;this.media=this.window?.matchMedia?.('(prefers-reduced-motion: reduce)');this.abort=new AbortController();this.media?.addEventListener('change',()=>this.snap(),{signal:this.abort.signal});this.snap();}
 disconnect(){this.abort?.abort();this.stop();this.window=null;this.media=null;}
 stop(){if(this.frame)this.window?.cancelAnimationFrame(this.frame);this.frame=0;this.last=0;}
 state(){return Object.fromEntries(Object.entries(this.axes).map(([k,p])=>[k,p.position]));}
 snap(){this.stop();for(const k in this.axes)this.axes[k]={position:this.target[k],velocity:0};this.paint(this.state());}
 go(pose,kick={}){Object.assign(this.target,pose);if(this.media?.matches||!this.window){this.snap();return;}for(const [k,v] of Object.entries(kick))this.axes[k].velocity=v;if(!this.frame)this.frame=this.window.requestAnimationFrame(t=>this.tick(t));}
 tick(t){this.frame=0;const dt=this.last?(t-this.last)/1000:1/60;this.last=t;let alive=false;for(const k in this.axes){const a=stepOptic(this.axes[k],this.target[k],dt);if(Math.abs(a.position-this.target[k])<.001&&Math.abs(a.velocity)<.013)this.axes[k]={position:this.target[k],velocity:0};else{this.axes[k]=a;alive=true;}}this.paint(this.state());if(alive)this.frame=this.window.requestAnimationFrame(t0=>this.tick(t0));else this.last=0;}
}
const geometry=(node,props)=>{for(const [key,value] of Object.entries(props))node.style.setProperty('--'+key,value);};

function stepOptic(state, target, dt) {
 const elapsed=clamp(dt,0,.048);
 if(elapsed===0)return {...state};
 const steps=Math.ceil(elapsed/(1/120)), step=elapsed/steps;
 let {position,velocity}=state;
 for(let i=0;i<steps;i++){velocity+=(245*(target-position)-24*velocity)*step;position+=velocity*step;}
 return {position,velocity};
}
function opticGesture(bounds,x,y){
 const axis=(origin,length,point)=>length>0?clamp((point-origin)/length*2-1,-1,1):0;
 return {x:axis(bounds.left,bounds.width,x),y:axis(bounds.top,bounds.height,y)};
}

const styles = "/* Chroma Crucible UI · Prism Tabs | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n .rail{display:flex;gap:.36rem;flex-wrap:wrap;perspective:15rem;padding:.2rem .05rem .55rem}\n .rail button{font-size:.91rem;font-weight:740;min-block-size:62px;min-inline-size:3.35rem;position:relative;border:1px solid #8d687d;border-bottom:3px solid #281c31;border-radius:.46rem;background:linear-gradient(140deg,#332a3e,#23192d);padding:.18rem .45rem .25rem;box-shadow:0 .22rem .24rem #140e1b,0 0 0 #170e20;transform-origin:center 75%;transform:translateY(.1rem) rotateX(12deg);transition:transform .28s}\n .rail button[aria-selected=true]{border-color:var(--pigment);background:linear-gradient(145deg,#635067,#211828);transform:translateY(calc(.64rem*(1 - var(--seat,1)))) rotateX(calc(-36deg*(1 - var(--seat,1))));box-shadow:0 .14rem .38rem #17101d,0 0 calc(var(--spill,1)*.55rem) color-mix(in srgb,var(--pigment) 45%,transparent)}\n .chip{display:block;width:1.18rem;height:.77rem;border:1px solid #ffe0c3;border-radius:14% 28% 14% 28%;margin:.15rem auto .22rem;background:linear-gradient(137deg,#fff1b8 2%,var(--pigment) 39%,#4b2449 83%);box-shadow:inset .09rem -.09rem .1rem #270f2f95,0 .13rem .12rem #110c16;transform:rotate(-11deg) skewX(-8deg)}\n .panels{position:relative;background:radial-gradient(ellipse at var(--ray,50%) 0,color-mix(in srgb,var(--pigment,#ffbd76) 34%,transparent),transparent 72%),linear-gradient(160deg,#35253c,#271d31);border:1px solid #94747f;border-radius:.63rem;box-shadow:inset 0 .21rem .28rem #190d2085;overflow:hidden}\n .panel{position:relative;padding:.7rem .75rem .81rem;min-block-size:3.8rem;display:grid;align-items:center;overflow-wrap:anywhere;isolation:isolate}\n .panel:focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:-3px}\n .panel:not([hidden])::after{content:\"\";pointer-events:none;position:absolute;inset:0;z-index:-1;background:linear-gradient(113deg,transparent 30%,color-mix(in srgb,var(--pigment) 43%,transparent) 52%,transparent 70%);opacity:var(--spill,0);transform:translateX(calc(var(--ray,50%) - 50%))}\n";
// Canonical Prism Tabs behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,emit,label,el,clamp,tabIndexFor,FixtureMotion,geometry}, styles) {
class CrucibleTabs extends Base{
 static observedAttributes=['labels','active','label'];
 constructor(){super();this.root=mount(this,styles,'<div class="rail" role="tablist"></div><div class="panels"></div>');this.rail=this.root.querySelector('.rail');this.panels=this.root.querySelector('.panels');this.buttons=[];this.items=[];this.pigments=['#ffb488','#b8a1ec','#f18db9','#91c4b3','#ee9e78','#cd96d7'];this.motion=new FixtureMotion(this,{seat:1,spill:0,ray:50},v=>{geometry(this.rail,{seat:v.seat,spill:v.spill});geometry(this.panels,{spill:v.spill,ray:v.ray+'%'});});}
 connectedCallback(){this.motion.connect();this.render();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(key,from){if(key==='active')this.select(from);else this.render();}
 get active(){return Math.trunc(clamp(this.getAttribute('active'),0,Math.max(0,this.buttons.length-1)));}set active(n){this.setAttribute('active',String(Math.trunc(clamp(n,0,Math.max(0,this.buttons.length-1)))));}
 render(){const names=(this.getAttribute('labels')||'Amber,Violet').split(',').map(x=>x.trim()).filter(Boolean);this.buttons=[];this.items=[];this.rail.replaceChildren();this.panels.replaceChildren();label(this,this.rail,'Pigment swatches');names.forEach((name,i)=>{const b=el('button'),p=el('div'),s=el('slot'),swatch=el('i');b.type='button';b.id='tab-'+i;swatch.className='chip';swatch.setAttribute('aria-hidden','true');b.append(swatch,document.createTextNode(name));geometry(b,{pigment:this.pigments[i%this.pigments.length]});b.setAttribute('role','tab');b.setAttribute('aria-controls','panel-'+i);p.id='panel-'+i;p.className='panel';p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.tabIndex=0;s.name='panel-'+i;p.append(s);b.addEventListener('click',()=>this.use(i,false));b.addEventListener('keydown',e=>{const next=tabIndexFor(e.key,i,names.length);if(next<0)return;e.preventDefault();this.use(next,true);});this.rail.append(b);this.panels.append(p);this.buttons.push(b);this.items.push(p);});this.select();}
 select(previous){const active=this.active;this.buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===active));b.tabIndex=i===active?0:-1;this.items[i].hidden=i!==active;});const pct=(active+.5)/Math.max(1,this.buttons.length)*100,old=previous===null||previous===undefined?active:Number(previous);geometry(this.panels,{pigment:this.pigments[active%this.pigments.length]});if(old!==active){this.motion.axes.seat.position=.24;this.motion.axes.spill.position=.88;}this.motion.go({seat:1,spill:0,ray:pct},old===active?{}:{seat:3,spill:-2});}
 use(i,focus){const changed=i!==this.active;this.active=i;if(focus)this.buttons[i].focus();if(changed)emit(this,'crucible-change',{active:i});}
}
return CrucibleTabs;
}

export const CrucibleTabs = create({Base,mount,emit,label,el,clamp,tabIndexFor,FixtureMotion,geometry}, styles);
export default CrucibleTabs;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-tabs'))registry.define('crucible-tabs', CrucibleTabs); }
register();
