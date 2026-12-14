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
// Generated from gauge/component.js, gauge/styles.css and shared/runtime.js. Do not edit this entry directly.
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

const styles = "/* Chroma Crucible UI · Kiln Gauge | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n .forge{position:relative;isolation:isolate;background:linear-gradient(115deg,#53404e,#2a2331 15% 84%,#150d19);border:1px solid #b08a8a;border-radius:.65rem;box-shadow:inset 0 0 0 3px #251b2a,inset 0 0 0 4px #6d5359,0 .32rem .8rem #100b17a3;color:#fff2da}\n .forge::before,.forge::after{content:\"\";position:absolute;z-index:1;width:.28rem;height:.28rem;top:.34rem;border:1px solid #b49484;border-radius:50%;background:linear-gradient(135deg,#b79788,#543e4d 48%,#d5b299 55%,#352735);pointer-events:none}\n .forge::before{left:.36rem}.forge::after{right:.36rem}\n\n .head{display:flex;justify-content:space-between;gap:1rem;margin-bottom:.45rem}.head span{font-weight:700}output{font:700 .93rem ui-monospace,monospace;color:#ffd29e}\n .vessel{padding:.65rem .55rem .33rem;background:linear-gradient(#4a363f,#221728);border-color:#886b67}\n .well{height:3.25rem;position:relative;isolation:isolate;overflow:hidden;box-shadow:inset 0 0 1rem #0f0a16;border-radius:50% 50% 16% 16%/18% 18% 30% 30%;border:2px solid #9b7769;background:linear-gradient(90deg,#2d1d2e,#130c1a 12% 86%,#41253c)}\n .well svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n .well::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(104deg,transparent 0 12%,#ffe1b523 15%,transparent 17% 83%,#d997b74f 85%,transparent 87%);box-shadow:inset 0 -.22rem .62rem #250d22}\n .vessel::before,.vessel::after{width:.21rem;height:.21rem;top:.24rem}\n .ticks{display:flex;justify-content:space-between;font:600 .71rem/1.3 ui-monospace,monospace;letter-spacing:.04em;color:#e9ccbd;padding:.25rem .27rem .05rem}\n";
// Canonical Kiln Gauge behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,clamp,label,FixtureMotion}, styles) {
class CrucibleGauge extends Base{
 static observedAttributes=['value','label'];
 constructor(){super();this.root=mount(this,styles,'<div class="head"><span></span><output aria-hidden="true"></output></div><div class="vessel forge" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="well" aria-hidden="true"><svg viewBox="0 0 400 80" preserveAspectRatio="none"><defs><linearGradient id="charge" x2=".06" y2="1"><stop stop-color="#ffdc8a"/><stop offset=".32" stop-color="#f49b62"/><stop offset=".7" stop-color="#c44b57"/><stop offset="1" stop-color="#6a3154"/></linearGradient><radialGradient id="heat"><stop stop-color="#ffa771"/><stop offset="1" stop-color="#ffa771" stop-opacity="0"/></radialGradient></defs><ellipse class="heat" cx="200" cy="54" rx="205" ry="58" fill="url(#heat)"/><path class="fill" fill="url(#charge)"/><path class="rim" fill="none" stroke="#ffe6a9" stroke-width="1.3" vector-effect="non-scaling-stroke"/><path d="M0 16H400 M0 32H400 M0 48H400 M0 64H400 M100 0V80 M200 0V80 M300 0V80" stroke="#fcd4ad2e" vector-effect="non-scaling-stroke"/></svg></div><div class="ticks" aria-hidden="true"><span>00</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>');this.bar=this.root.querySelector('.vessel');this.fill=this.root.querySelector('.fill');this.rim=this.root.querySelector('.rim');this.heat=this.root.querySelector('.heat');this.out=this.root.querySelector('output');this.motion=new FixtureMotion(this,{level:0,tilt:0,heat:0},p=>this.paint(p));}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 get value(){return clamp(this.getAttribute('value'));}set value(n){this.setAttribute('value',String(clamp(n)));}
 paint({level,tilt,heat}){const h=80-78*clamp(level,0,1), bend=tilt*Math.min(16,h,80-h), line='M0 '+(h+bend).toFixed(2)+' C104 '+(h-bend*.72).toFixed(2)+' 289 '+(h+bend*.4).toFixed(2)+' 400 '+(h-bend).toFixed(2);this.fill.setAttribute('d',line+' L400 81H0Z');this.rim.setAttribute('d',line);this.rim.style.opacity=level>.008?'1':'0';this.heat.style.opacity=String(clamp(heat,0,1)*.68);}
 update(){const value=this.value,last=this.lastValue??value,delta=(value-last)/100;this.lastValue=value;label(this,this.bar,'Kiln charge');this.root.querySelector('.head span').textContent=this.bar.getAttribute('aria-label');this.out.textContent=value+'%';this.bar.setAttribute('aria-valuenow',String(value));this.motion.go({level:value/100,tilt:0,heat:value/130},delta?{tilt:delta*38,heat:delta*4}:{});}
}
return CrucibleGauge;
}

export const CrucibleGauge = create({Base,mount,clamp,label,FixtureMotion}, styles);
export default CrucibleGauge;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-gauge'))registry.define('crucible-gauge', CrucibleGauge); }
register();
