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
// Generated from notice/component.js, notice/styles.css and shared/runtime.js. Do not edit this entry directly.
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

const styles = "/* Chroma Crucible UI · Cast Notice | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n .forge{position:relative;isolation:isolate;background:linear-gradient(115deg,#53404e,#2a2331 15% 84%,#150d19);border:1px solid #b08a8a;border-radius:.65rem;box-shadow:inset 0 0 0 3px #251b2a,inset 0 0 0 4px #6d5359,0 .32rem .8rem #100b17a3;color:#fff2da}\n .forge::before,.forge::after{content:\"\";position:absolute;z-index:1;width:.28rem;height:.28rem;top:.34rem;border:1px solid #b49484;border-radius:50%;background:linear-gradient(135deg,#b79788,#543e4d 48%,#d5b299 55%,#352735);pointer-events:none}\n .forge::before{left:.36rem}.forge::after{right:.36rem}\n\n :host{position:relative}\n .tile,.ghost{background:linear-gradient(142deg,#cf9b7a 0%,#8a5661 11%,#624757 36%,#422a48 73%,#704456 96%);border:1px solid #e2b59a;border-inline-start:.52rem solid #eebc88;border-radius:.13rem .55rem .42rem .46rem;box-shadow:inset -.12rem -.22rem .36rem #2c1a3c,inset .08rem .11rem .24rem #ffe0b49f,0 .35rem .32rem #180f216a}\n .tile{padding:.55rem .65rem .55rem .5rem;display:flex;align-items:center;justify-content:space-between;gap:.55rem;transform-origin:center bottom;transform:perspective(10rem) translateY(calc(var(--stamp)*-.38rem)) rotateX(calc(var(--stamp)*-16deg));opacity:calc(1 - var(--stamp)*.3);color:#fff5e6}\n .tile i{width:1.7rem;height:1.7rem;flex:none;display:grid;place-items:center;border:1px solid #f5ca9a;border-radius:50%;color:#ffe2ad;background:radial-gradient(#dfa47875,#6e415465);box-shadow:0 0 calc(var(--chill)*.9rem) #ffad71,inset 0 .1rem .24rem #2b1b30;font-style:normal}\n .message{overflow-wrap:anywhere;flex:1}\n button{min-width:44px;min-height:44px}\n .ghost{visibility:hidden;position:absolute;inset:0 0 auto;min-height:3.85rem;pointer-events:none;z-index:1;isolation:isolate}\n .ghost.cooling{visibility:visible;transform:perspective(10rem) translateY(calc(var(--ghost,0)*.65rem)) rotateX(calc(var(--ghost,0)*32deg)) scale(calc(1 - var(--ghost,0)*.16));opacity:calc(.8 - var(--ghost,0)*.8);}\n .crack{position:absolute;left:5%;top:1%;height:97%;width:90%;opacity:calc(.12 + var(--ghost,0)*.88)}\n";
// Canonical Cast Notice behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,emit,clamp,FixtureMotion,geometry}, styles) {
class CrucibleNotice extends Base{
 constructor(){super();this.root=mount(this,styles,'<div hidden class="tile"><i aria-hidden="true">∙</i><span class="message"></span><button type="button" aria-label="Dismiss notification">×</button></div><div aria-hidden="true" class="ghost"><svg class="crack" viewBox="0 0 230 48" preserveAspectRatio="none"><path d="M0 16 31 18 65 24 79 15 112 28 130 26 146 16 177 18 191 10 230 13 M65 24 52 32 43 48 M112 28 117 42 128 48 M146 16 146 8 153 0" fill="none" stroke="#ffe0b6" stroke-width=".65" vector-effect="non-scaling-stroke"/></svg></div><span class="sr" role="status" aria-atomic="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>');this.tile=this.root.querySelector('.tile');this.ghost=this.root.querySelector('.ghost');this.message=this.root.querySelector('.message');this.announcement=this.root.querySelector('.sr');this.motion=new FixtureMotion(this,{stamp:0,chill:0,ghost:1},v=>{geometry(this.tile,{stamp:clamp(v.stamp,-.1,1),chill:clamp(v.chill,0,1)});geometry(this.ghost,{ghost:clamp(v.ghost,0,1)});if(v.ghost>=.995)this.ghost.classList.remove('cooling');});this.root.querySelector('button').addEventListener('click',()=>this.dismiss());}
 connectedCallback(){this.motion.connect();}
 show(message){clearTimeout(this.schedule);this.origin=this.getRootNode().activeElement;this.ghost.classList.remove('cooling');this.message.textContent=String(message??'');this.announcement.textContent='';this.tile.hidden=false;this.motion.axes.stamp.position=.95;this.motion.axes.chill.position=1;this.motion.go({stamp:0,chill:.12,ghost:1},{stamp:-5,chill:-.6});this.schedule=setTimeout(()=>{this.announcement.textContent=this.message.textContent;},35);}
 dismiss(){if(this.tile.hidden)return;clearTimeout(this.schedule);const hadFocus=this.root.activeElement!==null;this.tile.hidden=true;this.announcement.textContent='';this.ghost.classList.add('cooling');this.motion.axes.ghost.position=0;this.motion.go({ghost:1},{ghost:2});if(hadFocus&&this.origin?.isConnected)this.origin.focus();emit(this,'crucible-dismiss',{});}
 disconnectedCallback(){clearTimeout(this.schedule);this.motion.disconnect();}
}
return CrucibleNotice;
}

export const CrucibleNotice = create({Base,mount,emit,clamp,FixtureMotion,geometry}, styles);
export default CrucibleNotice;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-notice'))registry.define('crucible-notice', CrucibleNotice); }
register();
