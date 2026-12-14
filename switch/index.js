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
// Generated from switch/component.js, switch/styles.css and shared/runtime.js. Do not edit this entry directly.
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

const styles = "/* Chroma Crucible UI · Blast Shutter | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n .forge{position:relative;isolation:isolate;background:linear-gradient(115deg,#53404e,#2a2331 15% 84%,#150d19);border:1px solid #b08a8a;border-radius:.65rem;box-shadow:inset 0 0 0 3px #251b2a,inset 0 0 0 4px #6d5359,0 .32rem .8rem #100b17a3;color:#fff2da}\n .forge::before,.forge::after{content:\"\";position:absolute;z-index:1;width:.28rem;height:.28rem;top:.34rem;border:1px solid #b49484;border-radius:50%;background:linear-gradient(135deg,#b79788,#543e4d 48%,#d5b299 55%,#352735);pointer-events:none}\n .forge::before{left:.36rem}.forge::after{right:.36rem}\n\n button.forge{width:100%;min-block-size:92px;text-align:left;padding:.62rem .72rem .72rem;display:grid;gap:.38rem;font-weight:740;overflow:hidden}\n button:disabled{opacity:.58;cursor:not-allowed}\n .label{line-height:1.35;padding-inline:.25rem}\n .throat{display:block;position:relative;border:1px solid #a87865;border-radius:3px;width:100%;height:2.45rem;background:#180f1f;overflow:hidden;perspective:12rem;box-shadow:0 0 calc(var(--heat)*9px) #fb6742,inset 0 0 .45rem #120d16}\n .fire{position:absolute;inset:-10%;background:radial-gradient(ellipse at 50% 75%,#fff8cd 0,#fcb46e 18%,#e4543e 39%,#9f2850 58%,#261223 78%);opacity:var(--heat);transform:scale(calc(.7 + var(--heat)*.3));filter:saturate(calc(.8 + var(--heat)*.55))}\n .leaf{position:absolute;top:0;width:51%;height:100%;border:1px solid #ad827e;background:linear-gradient(125deg,#4b303f,#854757 25%,#572b48 51%,#2e2138 52%,#51394f 70%,#281c2c);box-shadow:0 0 .6rem #1c0d20,inset 0 0 0 3px #2c20343d,inset 0 0 0 4px #c28b8766;transform-style:preserve-3d}\n .leaf.left{left:0;clip-path:polygon(0 0,100% 0,97% 43%,90% 50%,97% 57%,100% 100%,0 100%);transform-origin:left center;transform:translateX(calc(var(--shutter)*-46%)) rotateY(calc(var(--shutter)*-67deg))}\n .leaf.right{right:0;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,3% 57%,10% 50%,3% 43%);transform-origin:right center;transform:translateX(calc(var(--shutter)*46%)) rotateY(calc(var(--shutter)*67deg))}\n .label{display:flex;gap:.3rem;justify-content:space-between}.label i{font:700 .73rem ui-monospace,monospace;font-style:normal;color:#ffc588}\n";
// Canonical Blast Shutter behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,emit,label,FixtureMotion,geometry}, styles) {
class CrucibleSwitch extends Base{
 static observedAttributes=['checked','disabled','label'];
 constructor(){super();this.root=mount(this,styles,'<button class="forge" type="button" role="switch"><span class="throat" aria-hidden="true"><i class="fire"></i><i class="leaf left"></i><i class="leaf right"></i></span><span class="label"><slot>Enamel lamp</slot><i aria-hidden="true">SEALED</i></span></button>');this.button=this.root.querySelector('button');this.motion=new FixtureMotion(this,{shutter:0,heat:0},p=>geometry(this.button,p));this.button.addEventListener('click',()=>{this.checked=!this.checked;emit(this,'crucible-change',{checked:this.checked});});}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 get checked(){return this.hasAttribute('checked');}set checked(on){this.toggleAttribute('checked',Boolean(on));}
 update(){const was=this.button.getAttribute('aria-checked')===String(this.checked);this.button.setAttribute('aria-checked',String(this.checked));this.button.disabled=this.hasAttribute('disabled');this.root.querySelector('.label i').textContent=this.checked?'VENTING':'SEALED';if(this.hasAttribute('label'))label(this,this.button,'Enamel lamp');else this.button.removeAttribute('aria-label');this.motion.go({shutter:Number(this.checked),heat:this.checked ? .96 : .06},was?{}:{heat:this.checked?2.6:-1.45});}
}
return CrucibleSwitch;
}

export const CrucibleSwitch = create({Base,mount,emit,label,FixtureMotion,geometry}, styles);
export default CrucibleSwitch;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-switch'))registry.define('crucible-switch', CrucibleSwitch); }
register();
