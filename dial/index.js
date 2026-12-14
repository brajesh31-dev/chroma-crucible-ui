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
// Generated from dial/component.js, dial/styles.css and shared/runtime.js. Do not edit this entry directly.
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

const styles = "/* Chroma Crucible UI · Refraction Dial | MIT © 2026 Brajesh Kumar */\n\n:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input,summary{font:inherit}\nbutton,summary{color:inherit;cursor:pointer}\nbutton{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}\nbutton:hover{border-color:var(--cc-hot,#ffcf81)}\n:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}\n[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}\n.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n label{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;font-weight:700}output{font:700 1rem/1.4 ui-monospace,monospace;color:var(--cc-hot,#ffcf81)}\n .well{position:relative;height:.65rem;background:linear-gradient(90deg,#975be7,#ed73bf,#ffbd73);border-radius:1rem;margin:1rem .06rem .55rem}.spec{position:absolute;left:clamp(.46rem,var(--amount),calc(100% - .46rem));width:.86rem;height:.86rem;top:-.1rem;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 .85rem #ffd28f;pointer-events:none}input{position:absolute;inset:-1.04rem 0;width:100%;height:2.75rem;margin:0;cursor:ew-resize;appearance:none;-webkit-appearance:none;background:transparent;border-radius:.5rem;touch-action:pan-y}input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:1rem;height:1rem;border-radius:50%}input::-moz-range-thumb{background:transparent;border:0;width:1rem;height:1rem}input:disabled{cursor:not-allowed}\n .optics{position:relative;isolation:isolate;overflow:hidden;margin-bottom:1rem;min-height:9rem;aspect-ratio:2.2;border:1px solid #ddaa95;border-radius:.8rem;background:#322446;box-shadow:inset 0 0 2rem #140d1b,0 .45rem 1.5rem #10081785;touch-action:pan-y;cursor:crosshair;--beam-x:50%;--beam-y:50%;--edge-x:63%;--edge-y:47%;--hue:0deg;--flare:.28}\n .lead,.lens,.glints,.plate{pointer-events:none}.lead,.lens{position:absolute;inset:0;width:100%;height:100%}\n .lead{filter:hue-rotate(var(--hue));}\n .facet{transform-box:fill-box;transform-origin:center center;transform:translate(var(--facet-shift-x,0px),var(--facet-shift-y,0px)) rotate(var(--facet-tilt,0deg));filter:brightness(var(--facet-light,1));stroke-width:var(--facet-seam,5px);}\n .optics::after{content:\"\";position:absolute;inset:0;pointer-events:none;border:.3rem double #f6c8a681;border-radius:inherit;box-shadow:inset 0 0 .8rem #2a142fe6,inset 0 0 .2rem #f0af84;z-index:3}\n \n .lens{mix-blend-mode:screen;opacity:var(--flare);background:radial-gradient(ellipse at var(--beam-x) var(--beam-y),#fff4c7 0%,#ff945b 10%,#e05675aa 20%,transparent 44%),radial-gradient(ellipse at var(--edge-x) var(--edge-y),#69cab5 0%,#a767eeb0 8%,transparent 29%);}\n .lens::after{content:\"\";position:absolute;inset:0;background:linear-gradient(var(--beam-angle,130deg),transparent 40%,#fff8dd9c 47%,#e6a49231 51%,transparent 59%);mask-image:radial-gradient(ellipse at var(--beam-x) var(--beam-y),black 5%,transparent 39%)}\n .glints{position:absolute;inset:0;background:radial-gradient(ellipse at var(--beam-x) var(--beam-y),#ffdcab55,transparent 48%);mix-blend-mode:plus-lighter}\n .optics[data-disabled]{cursor:default}.plate{position:absolute;inset:auto auto .65rem .7rem;color:#ffe4c1;background:#161021dd;border:1px solid #ddaa95aa;border-radius:.2rem;padding:.16rem .38rem;font:700 .69rem/1.4 ui-monospace,monospace;letter-spacing:.12em;}\n";
// Canonical Refraction Dial behavior. The bundler supplies this directory's stylesheet and shared primitives.
function create({Base,mount,emit,clamp,stepOptic,opticGesture,geometry}, styles) {
const facetArt=`
<svg class="lead" viewBox="0 0 600 278" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <linearGradient id="peach" x2=".1" y2=".9"><stop stop-color="#ffdb93"/><stop offset=".5" stop-color="#ca6e5b"/><stop offset="1" stop-color="#66406d"/></linearGradient>
  <linearGradient id="rose" x2=".9" y2=".6"><stop stop-color="#c774a3"/><stop offset=".55" stop-color="#7c3e77"/><stop offset="1" stop-color="#35224f"/></linearGradient>
  <linearGradient id="violet" x2=".2" y2=".9"><stop stop-color="#a68ed9"/><stop offset=".65" stop-color="#654b9a"/><stop offset="1" stop-color="#32214d"/></linearGradient>
  <linearGradient id="cream" x2=".7" y2=".9"><stop stop-color="#fff0b4"/><stop offset=".62" stop-color="#e39273"/><stop offset="1" stop-color="#7a3b75"/></linearGradient>
  <filter id="grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="31" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 </defs>
 <g stroke="#21182d" stroke-width="5" stroke-linejoin="round">
  <path d="M-4-4H604V282H-4Z" fill="#291e3b"/>
  <path class="facet" data-cell="0" d="M-4-4H187L167 79 95 116-4 99Z" fill="url(#rose)"/>
  <path class="facet" data-cell="1" d="M187-4H333L285 85 224 113 167 79Z" fill="url(#peach)"/>
  <path class="facet" data-cell="2" d="M333-4H478L450 67 382 105 285 85Z" fill="url(#violet)"/>
  <path class="facet" data-cell="3" d="M478-4H604V116L540 126 450 67Z" fill="url(#rose)"/>
  <path class="facet" data-cell="4" d="M-4 99 95 116 126 189 59 238-4 195Z" fill="url(#violet)"/>
  <path class="facet" data-cell="5" d="M95 116 167 79 224 113 193 180 126 189Z" fill="url(#cream)"/>
  <path class="facet" data-cell="6" d="M224 113 285 85 382 105 342 169 263 196 193 180Z" fill="url(#rose)"/>
  <path class="facet" data-cell="7" d="M382 105 450 67 540 126 481 177 402 192 342 169Z" fill="url(#cream)"/>
  <path class="facet" data-cell="8" d="M540 126 604 116V216L538 242 481 177Z" fill="url(#peach)"/>
  <path class="facet" data-cell="9" d="M-4 195 59 238 88 282H-4Z" fill="url(#rose)"/>
  <path class="facet" data-cell="10" d="M59 238 126 189 193 180 179 257 161 282H88Z" fill="url(#peach)"/>
  <path class="facet" data-cell="11" d="M193 180 263 196 287 254 269 282H161L179 257Z" fill="url(#violet)"/>
  <path class="facet" data-cell="12" d="M263 196 342 169 402 192 385 249 344 282H269L287 254Z" fill="url(#peach)"/>
  <path class="facet" data-cell="13" d="M402 192 481 177 538 242 566 282H344L385 249Z" fill="url(#rose)"/>
  <path class="facet" data-cell="14" d="M538 242 604 216V282H566Z" fill="url(#violet)"/>
 </g>
 <rect width="600" height="278" filter="url(#grain)" opacity=".2" style="mix-blend-mode:soft-light"/>
</svg>`;

class CrucibleDial extends Base{
 static observedAttributes=['value','label','disabled'];
 constructor(){
  super();
  this.root=mount(this,styles,'<div class="optics" aria-hidden="true">'+facetArt+'<i class="lens"></i><i class="glints"></i><span class="plate">LENS / 03</span></div><label for="crucible-dial"><span></span><output aria-hidden="true"></output></label><div class="well"><i class="spec material" aria-hidden="true"></i><input id="crucible-dial" type="range" min="0" max="100"></div>');
  this.input=this.root.querySelector('input');this.optics=this.root.querySelector('.optics');this.facets=[...this.root.querySelectorAll('.facet')];
  this.axes={x:{position:0,velocity:0},y:{position:0,velocity:0},intensity:{position:.34,velocity:0},chromatic:{position:0,velocity:0}};
  this.target={x:0,y:0,intensity:.34,chromatic:0};this.frame=0;this.lastFrame=0;
  this.input.addEventListener('input',()=>{this.value=this.input.value;emit(this,'crucible-input',{value:this.value});});
  this.input.addEventListener('change',()=>{if(!this.cancelled)emit(this,'crucible-change',{value:this.value});});
  this.input.addEventListener('pointerdown',e=>{
   if(e.button!==0||this.input.disabled||this.contact)return;
   this.cancelled=false;
   this.contact={id:e.pointerId,initial:this.value,surface:false};
   this.track(e);
  });
  this.input.addEventListener('pointermove',e=>{if(this.contact?.id===e.pointerId)this.track(e);});
  this.input.addEventListener('lostpointercapture',e=>{if(this.contact?.id===e.pointerId)this.finish(e,false);});
  this.input.addEventListener('keydown',()=>{this.cancelled=false;});
  this.optics.addEventListener('pointerdown',e=>{
   if(e.button!==0||this.input.disabled||this.contact)return;
   this.cancelled=false;this.contact={id:e.pointerId,initial:this.value,surface:true};
   this.optics.setPointerCapture(e.pointerId);this.input.focus({preventScroll:true});this.track(e);
  });
  this.optics.addEventListener('pointermove',e=>{if(this.contact?.surface&&this.contact.id===e.pointerId)this.track(e);});
  this.optics.addEventListener('lostpointercapture',e=>{if(this.contact?.id===e.pointerId)this.finish(e,true);});
 }
 connectedCallback(){
  const w=this.ownerDocument.defaultView;this.screen=w;this.media=w?.matchMedia?.('(prefers-reduced-motion: reduce)');this.abort=new AbortController();
  const {signal}=this.abort;
  this.media?.addEventListener('change',()=>this.refresh(true),{signal});
  w?.addEventListener('pointerup',e=>this.finish(e,false),{capture:true,signal});
  w?.addEventListener('pointercancel',e=>this.finish(e,true),{capture:true,signal});
  w?.addEventListener('blur',()=>this.finish(null,true),{signal});
  this.update();
 }
 disconnectedCallback(){this.abort?.abort();this.stop();clearTimeout(this.cancelReset);this.cancelled=false;this.contact=null;}
 attributeChangedCallback(){this.update();}
 get value(){return Math.round(clamp(this.getAttribute('value')));}set value(n){this.setAttribute('value',String(Math.round(clamp(n))));}
 track(e){
  const t=e.timeStamp,bounds=(this.contact.surface?this.optics:this.input).getBoundingClientRect(),p=opticGesture(bounds,e.clientX,e.clientY);
  const past=this.contact.past;const elapsed=past?Math.max(7,t-past.t):16;
  const drift=past?(e.clientX-past.x)/elapsed:0, speed=past?Math.hypot(e.clientX-past.x,e.clientY-past.y)/elapsed:0;
  this.contact.past={x:e.clientX,y:e.clientY,t};
  this.contact.optic=p;
  this.contact.drift=clamp(drift,-2.4,2.4);
  this.contact.energy=clamp(speed,0,2.3);
  if(this.contact.surface){const next=Math.round((p.x+1)*50);if(this.value!==next){this.value=next;emit(this,'crucible-input',{value:this.value});}}
  this.refresh();
 }
 finish(e,cancel){
  if(!this.contact||(e&&e.pointerId!==this.contact.id))return;
  const {initial,drift,energy,surface}=this.contact;this.contact=null;
  if(cancel){this.cancelled=true;clearTimeout(this.cancelReset);this.cancelReset=setTimeout(()=>{this.cancelled=false;},0);if(this.value!==initial){this.value=initial;emit(this,'crucible-input',{value:this.value});}}
  else if(!this.media?.matches){this.axes.x.velocity+=clamp(drift||0,-2.4,2.4)*2.1;this.axes.intensity.velocity+=clamp(energy||0,0,2.3)*1.45;}
  this.refresh();
  if(!cancel&&surface&&this.value!==initial)emit(this,'crucible-change',{value:this.value});
 }
 stop(){if(this.frame&&this.screen)this.screen.cancelAnimationFrame(this.frame);this.frame=0;this.lastFrame=0;}
 refresh(snap=false){
  const charge=this.value/100,contact=this.contact?.optic?this.contact:null;
  this.target={
   x:contact?clamp(contact.optic.x+(contact.drift||0)*.095,-1.4,1.4):charge*1.55-.775,
   y:contact?clamp(contact.optic.y,-1,1)*.48:0,
   intensity:contact?clamp(.47+(contact.energy||0)*.26,.47,1.08):.34,
   chromatic:(charge-.5)*128+(contact?.drift||0)*11,
  };
  if(snap||!this.screen||this.media?.matches){
   this.stop();for(const k in this.axes)this.axes[k]={position:this.target[k],velocity:0};this.paint();return;
  }
  if(!this.frame)this.frame=this.screen.requestAnimationFrame(t=>this.tick(t));
 }
 tick(t){
  this.frame=0;
  const dt=this.lastFrame?(t-this.lastFrame)/1000:1/60;this.lastFrame=t;
  let active=false;
  for(const k in this.axes){let a=stepOptic(this.axes[k],this.target[k],dt);if(Math.abs(a.position-this.target[k])<.001&&Math.abs(a.velocity)<.014)a={position:this.target[k],velocity:0};else active=true;this.axes[k]=a;}
  this.paint();
  if(active)this.frame=this.screen.requestAnimationFrame(t=>this.tick(t));else this.lastFrame=0;
 }
 paint(){
  const x=this.axes.x.position,y=this.axes.y.position,flare=this.axes.intensity.position;
  const style=this.optics.style;
  style.setProperty('--beam-x',(50+39*x).toFixed(2)+'%');
  style.setProperty('--beam-y',(47+27*y).toFixed(2)+'%');
  style.setProperty('--edge-x',(53+28*x+7*this.axes.x.velocity).toFixed(2)+'%');
  style.setProperty('--edge-y',(42-24*y).toFixed(2)+'%');
  style.setProperty('--beam-angle',(120+45*x+30*y).toFixed(2)+'deg');
  style.setProperty('--hue',this.axes.chromatic.position.toFixed(2)+'deg');
  style.setProperty('--flare',clamp(flare,0,1).toFixed(3));
  const centers=[[-.86,-.62],[-.38,-.64],[.18,-.68],[.75,-.62],[-.9,.02],[-.49,-.02],[.02,.02],[.51,.06],[.91,.18],[-.88,.77],[-.58,.71],[-.21,.73],[.21,.65],[.67,.71],[.94,.77]];
  const rimSpeed=clamp(this.axes.x.velocity,-2.1,2.1), fx=x*.95, fy=y*1.34;
  for(let n=0;n<this.facets.length;n++){const [cx,cy]=centers[n]||[0,0], dx=fx-cx,dy=fy-cy;
   const beam=Math.exp(-2.8*(dx*dx+dy*dy));
   const force=this.media?.matches?0:beam*clamp((flare-.28)*1.45+Math.abs(rimSpeed)*.19,0,1);
   geometry(this.facets[n],{'facet-shift-x':(force*(dx*4.4+rimSpeed*.85)).toFixed(2)+'px','facet-shift-y':(force*dy*2.7).toFixed(2)+'px','facet-tilt':(force*(dx+dy)*3.8).toFixed(2)+'deg','facet-light':(1+beam*.34).toFixed(3),'facet-seam':(5-force*1.4).toFixed(2)+'px'});
  }
 }
 update(){
  const value=this.value,name=this.getAttribute('label')||'Refraction';this.root.querySelector('label span').textContent=name;this.root.querySelector('output').textContent=value+'%';this.input.value=value;this.input.disabled=this.hasAttribute('disabled');if(this.input.disabled&&this.contact)this.finish(null,true);this.optics.toggleAttribute('data-disabled',this.input.disabled);this.root.querySelector('.well').style.setProperty('--amount',value+'%');this.refresh();
 }
}
return CrucibleDial;
}

export const CrucibleDial = create({Base,mount,emit,clamp,stepOptic,opticGesture,geometry}, styles);
export default CrucibleDial;
export function register(registry=globalThis.customElements) { if(registry&&!registry.get('crucible-dial'))registry.define('crucible-dial', CrucibleDial); }
register();
