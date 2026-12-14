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
// Generated from fold/component.js, fold/styles.css and shared/runtime.js. Do not edit this entry directly.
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

const styles = "/* Chroma Crucible UI · Facet Fold | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n .forge{position:relative;isolation:isolate;background:linear-gradient(115deg,#53404e,#2a2331 15% 84%,#150d19);border:1px solid #b08a8a;border-radius:.65rem;box-shadow:inset 0 0 0 3px #251b2a,inset 0 0 0 4px #6d5359,0 .32rem .8rem #100b17a3;color:#fff2da}\n .forge::before,.forge::after{content:\"\";position:absolute;z-index:1;width:.28rem;height:.28rem;top:.34rem;border:1px solid #b49484;border-radius:50%;background:linear-gradient(135deg,#b79788,#543e4d 48%,#d5b299 55%,#352735);pointer-events:none}\n .forge::before{left:.36rem}.forge::after{right:.36rem}\n\n details.forge{overflow:hidden}\n summary{padding:.7rem .85rem .62rem;min-block-size:44px;display:grid;grid-template-columns:minmax(4.6rem,.42fr) minmax(0,1fr);gap:.64rem;align-items:center;list-style:none}\n summary::-webkit-details-marker{display:none}summary:focus-visible{outline-offset:-4px}\n .port{position:relative;display:block;min-width:0;height:2.25rem;perspective:130px;isolation:isolate;background:radial-gradient(ellipse,#f9b684,#ab5371 31%,#38203c 67%);border:2px solid #a78884;border-radius:4px;outline:1px solid #2d2131;box-shadow:0 0 .54rem #150d18;overflow:hidden}\n .port i{position:absolute;inset:0 50% 0 0;border:1px solid #7c5b70;background:linear-gradient(135deg,#291d37,#784660,#d48a82 47%,#6d3c5d 49%,#2c203a);box-shadow:inset 0 0 0 2px #d78d9a3b;transform-origin:left center;transform:rotateY(calc(var(--opening,0)*-73deg));}\n .port i:nth-child(2){inset:0 0 0 50%;transform-origin:right center;transform:rotateY(calc(var(--opening,0)*73deg));background:linear-gradient(225deg,#312644,#644367,#d99486 47%,#7c4c61 49%,#292039)}\n .port::after{content:\"\";position:absolute;inset:0;background:linear-gradient(105deg,#1a0c2c8c 20%,transparent 51%,#160f208e 82%);transform:scaleX(calc(1 - var(--opening,0)*.54));pointer-events:none}\n .caption{font-weight:690;overflow-wrap:anywhere}.content{padding:.43rem .85rem .9rem;color:var(--cc-muted,#dbc6df);border-top:1px solid #875c6d;background:linear-gradient(153deg,#fb8aa214,#24192d 47%);box-shadow:inset 0 calc(var(--opening,0)*.8rem) calc(var(--opening,0)*.9rem) -.8rem #ffdc9f;transform-origin:top;}\n details[open] .content{transform:perspective(220px) rotateX(calc((1 - var(--opening,0))*-16deg));opacity:calc(.53 + var(--opening,0)*.47)}\n";
// Canonical Facet Fold behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,emit,FixtureMotion,geometry}, styles) {
class CrucibleFold extends Base{
 static observedAttributes=['open'];
 constructor(){super();this.root=mount(this,styles,'<details class="forge"><summary><span class="port" aria-hidden="true"><i></i><i></i></span><span class="caption"><slot name="summary">Pigment notes</slot></span></summary><div class="content"><slot></slot></div></details>');this.details=this.root.querySelector('details');this.motion=new FixtureMotion(this,{opening:0},v=>geometry(this.details,v));this.details.addEventListener('toggle',()=>{if(this.hasAttribute('open')===this.details.open)return;this.toggleAttribute('open',this.details.open);emit(this,'crucible-change',{open:this.details.open});});}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 update(){const open=this.hasAttribute('open');this.details.open=open;this.motion.go({opening:Number(open)});}
}
return CrucibleFold;
}

export const CrucibleFold = create({Base,mount,emit,FixtureMotion,geometry}, styles);
export default CrucibleFold;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-fold'))registry.define('crucible-fold', CrucibleFold); }
register();
