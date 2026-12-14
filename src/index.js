const Base = globalThis.HTMLElement ?? class {};
const motion = `
:host{display:block;color:var(--cc-ink,#f9ecfa);font:inherit;min-inline-size:0}
*,*::before,*::after{box-sizing:border-box}
button,input,summary{font:inherit}
button,summary{color:inherit;cursor:pointer}
button{border:1px solid var(--cc-edge,#9d739d);border-radius:.55rem;background:var(--cc-surface,#22172d);padding:.6rem .8rem}
button:hover{border-color:var(--cc-hot,#ffcf81)}
:is(button,input,summary):focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:4px}
[hidden]{display:none!important}.muted{color:var(--cc-muted,#dbc6df)}
.material{background:repeating-conic-gradient(from 10deg at 15% 10%,#ffab78 0 15deg,#f56ab0 15deg 35deg,#975be7 35deg 50deg,#ffe9a5 50deg 65deg);box-shadow:inset 0 0 0 1px #ffffff66}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
export function clamp(value,min=0,max=100){ const n=Number(value); return Number.isFinite(n)?Math.max(min,Math.min(max,n)):min; }
export function tabIndexFor(key,index,count){if(count<1)return -1; if(key==='ArrowRight')return (index+1)%count;if(key==='ArrowLeft')return(index-1+count)%count;if(key==='Home')return 0;if(key==='End')return count-1;return -1;}
function mount(host,css,html){ const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+motion+css+'</style>'+html;return root; }
function emit(host,type,detail){host.dispatchEvent(new CustomEvent(type,{detail,bubbles:true,composed:true}));}
function label(el,node,fallback){node.setAttribute('aria-label',el.getAttribute('label')||fallback);}
function el(name){return document.createElement(name);}

export class CrucibleSwitch extends Base{
 static observedAttributes=['checked','disabled','label'];
 constructor(){super();this.root=mount(this,`
 button{display:flex;align-items:center;gap:.7rem;min-block-size:44px}.latch{width:2.75rem;height:1.45rem;border-radius:2rem;background:#42304b;display:grid;align-items:center;padding:.17rem;transition:background .3s}.bead{width:1.05rem;height:1.05rem;border-radius:50%;transition:transform .38s cubic-bezier(.22,1.6,.38,1)}[aria-checked=true] .latch{background:#78436e}[aria-checked=true] .bead{transform:translateX(1.3rem)}button:disabled{opacity:.55;cursor:not-allowed}
 `,'<button type="button" role="switch"><span class="latch" aria-hidden="true"><i class="bead material"></i></span><slot>Enamel lamp</slot></button>');this.button=this.root.querySelector('button');this.button.addEventListener('click',()=>{this.checked=!this.checked;emit(this,'crucible-change',{checked:this.checked});});}
 connectedCallback(){this.update();} attributeChangedCallback(){this.update();}
 get checked(){return this.hasAttribute('checked');}set checked(on){this.toggleAttribute('checked',Boolean(on));}
 update(){this.button.setAttribute('aria-checked',String(this.checked));this.button.disabled=this.hasAttribute('disabled');if(this.hasAttribute('label'))label(this,this.button,'Enamel lamp');else this.button.removeAttribute('aria-label');}
}

export class CrucibleGauge extends Base{
 static observedAttributes=['value','label'];
 constructor(){super();this.root=mount(this,`
 .head{display:flex;justify-content:space-between;gap:1rem;margin-bottom:.55rem}output{font-variant-numeric:tabular-nums}.track{height:1rem;border-radius:1rem;background:#40304a;overflow:hidden;border:1px solid var(--cc-edge,#9d739d)}.fill{height:100%;width:var(--amount,0%);border-radius:1rem;transition:width .55s cubic-bezier(.2,.9,.3,1);background-size:14rem 100%}.fill:not([data-empty]){animation:flow 3.5s linear 3}@keyframes flow{to{background-position:14rem 0}}
 `,'<div class="head"><span></span><output aria-hidden="true"></output></div><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="fill material"></div></div>');this.bar=this.root.querySelector('.track');this.fill=this.root.querySelector('.fill');this.out=this.root.querySelector('output');}
 connectedCallback(){this.update();}attributeChangedCallback(){this.update();}
 get value(){return clamp(this.getAttribute('value'));}set value(n){this.setAttribute('value',String(clamp(n)));}
 update(){const value=this.value;label(this,this.bar,'Kiln charge');this.root.querySelector('.head span').textContent=this.bar.getAttribute('aria-label');this.out.textContent=value+'%';this.bar.setAttribute('aria-valuenow',String(value));this.fill.style.setProperty('--amount',value+'%');this.fill.toggleAttribute('data-empty',!value);}
}

export function stepOptic(state, target, dt) {
 const elapsed=clamp(dt,0,.048);
 if(elapsed===0)return {...state};
 const steps=Math.ceil(elapsed/(1/120)), step=elapsed/steps;
 let {position,velocity}=state;
 for(let i=0;i<steps;i++){velocity+=(245*(target-position)-24*velocity)*step;position+=velocity*step;}
 return {position,velocity};
}
export function opticGesture(bounds,x,y){
 const axis=(origin,length,point)=>length>0?clamp((point-origin)/length*2-1,-1,1):0;
 return {x:axis(bounds.left,bounds.width,x),y:axis(bounds.top,bounds.height,y)};
}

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
  <path d="M-4-4H187L167 79 95 116-4 99Z" fill="url(#rose)"/>
  <path d="M187-4H333L285 85 224 113 167 79Z" fill="url(#peach)"/>
  <path d="M333-4H478L450 67 382 105 285 85Z" fill="url(#violet)"/>
  <path d="M478-4H604V116L540 126 450 67Z" fill="url(#rose)"/>
  <path d="M-4 99 95 116 126 189 59 238-4 195Z" fill="url(#violet)"/>
  <path d="M95 116 167 79 224 113 193 180 126 189Z" fill="url(#cream)"/>
  <path d="M224 113 285 85 382 105 342 169 263 196 193 180Z" fill="url(#rose)"/>
  <path d="M382 105 450 67 540 126 481 177 402 192 342 169Z" fill="url(#cream)"/>
  <path d="M540 126 604 116V216L538 242 481 177Z" fill="url(#peach)"/>
  <path d="M-4 195 59 238 88 282H-4Z" fill="url(#rose)"/>
  <path d="M59 238 126 189 193 180 179 257 161 282H88Z" fill="url(#peach)"/>
  <path d="M193 180 263 196 287 254 269 282H161L179 257Z" fill="url(#violet)"/>
  <path d="M263 196 342 169 402 192 385 249 344 282H269L287 254Z" fill="url(#peach)"/>
  <path d="M402 192 481 177 538 242 566 282H344L385 249Z" fill="url(#rose)"/>
  <path d="M538 242 604 216V282H566Z" fill="url(#violet)"/>
 </g>
 <rect width="600" height="278" filter="url(#grain)" opacity=".2" style="mix-blend-mode:soft-light"/>
</svg>`;
const layerCss=`
 label{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;font-weight:700}output{font:700 1rem/1.4 ui-monospace,monospace;color:var(--cc-hot,#ffcf81)}
 .well{position:relative;height:.65rem;background:linear-gradient(90deg,#975be7,#ed73bf,#ffbd73);border-radius:1rem;margin:1rem .06rem .55rem}.spec{position:absolute;left:clamp(.46rem,var(--amount),calc(100% - .46rem));width:.86rem;height:.86rem;top:-.1rem;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 .85rem #ffd28f;pointer-events:none}input{position:absolute;inset:-1.04rem 0;width:100%;height:2.75rem;margin:0;cursor:ew-resize;appearance:none;-webkit-appearance:none;background:transparent;border-radius:.5rem;touch-action:pan-y}input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:1rem;height:1rem;border-radius:50%}input::-moz-range-thumb{background:transparent;border:0;width:1rem;height:1rem}input:disabled{cursor:not-allowed}
 .optics{position:relative;isolation:isolate;overflow:hidden;margin-bottom:1rem;min-height:9rem;aspect-ratio:2.2;border:1px solid #ddaa95;border-radius:.8rem;background:#322446;box-shadow:inset 0 0 2rem #140d1b,0 .45rem 1.5rem #10081785;touch-action:pan-y;cursor:crosshair;--beam-x:50%;--beam-y:50%;--edge-x:63%;--edge-y:47%;--hue:0deg;--flare:.28}
 .lead,.lens,.glints,.plate{pointer-events:none}.lead,.lens{position:absolute;inset:0;width:100%;height:100%}
 .lead{filter:hue-rotate(var(--hue));}
 .lens{mix-blend-mode:screen;opacity:var(--flare);background:radial-gradient(ellipse at var(--beam-x) var(--beam-y),#fff4c7 0%,#ff945b 10%,#e05675aa 20%,transparent 44%),radial-gradient(ellipse at var(--edge-x) var(--edge-y),#69cab5 0%,#a767eeb0 8%,transparent 29%);}
 .lens::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--beam-angle,130deg),transparent 40%,#fff8dd9c 47%,#e6a49231 51%,transparent 59%);mask-image:radial-gradient(ellipse at var(--beam-x) var(--beam-y),black 5%,transparent 39%)}
 .glints{position:absolute;inset:0;background:radial-gradient(ellipse at var(--beam-x) var(--beam-y),#ffdcab55,transparent 48%);mix-blend-mode:plus-lighter}
 .optics[data-disabled]{cursor:default}.plate{position:absolute;inset:auto auto .65rem .7rem;color:#ffe4c1;background:#161021dd;border:1px solid #ddaa95aa;border-radius:.2rem;padding:.16rem .38rem;font:700 .69rem/1.4 ui-monospace,monospace;letter-spacing:.12em;}
 `;
export class CrucibleDial extends Base{
 static observedAttributes=['value','label','disabled'];
 constructor(){
  super();
  this.root=mount(this,layerCss,'<div class="optics" aria-hidden="true">'+facetArt+'<i class="lens"></i><i class="glints"></i><span class="plate">LENS / 03</span></div><label for="crucible-dial"><span></span><output aria-hidden="true"></output></label><div class="well"><i class="spec material" aria-hidden="true"></i><input id="crucible-dial" type="range" min="0" max="100"></div>');
  this.input=this.root.querySelector('input');this.optics=this.root.querySelector('.optics');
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
 }
 update(){
  const value=this.value,name=this.getAttribute('label')||'Refraction';this.root.querySelector('label span').textContent=name;this.root.querySelector('output').textContent=value+'%';this.input.value=value;this.input.disabled=this.hasAttribute('disabled');if(this.input.disabled&&this.contact)this.finish(null,true);this.optics.toggleAttribute('data-disabled',this.input.disabled);this.root.querySelector('.well').style.setProperty('--amount',value+'%');this.refresh();
 }
}

export class CrucibleFold extends Base{
 static observedAttributes=['open'];
 constructor(){super();this.root=mount(this,`
 details{border:1px solid var(--cc-edge,#9d739d);border-radius:.65rem;overflow:hidden;background:#281b34}summary{padding:.7rem .85rem;min-block-size:44px}summary::marker{color:var(--cc-accent,#ff92c8)}summary:focus-visible{outline-offset:-4px}.content{padding:.15rem .85rem .8rem;color:var(--cc-muted,#dbc6df);transform-origin:top}details[open] .content{animation:fold .36s ease-out both}@keyframes fold{from{transform:perspective(240px) rotateX(-24deg);opacity:.1}to{transform:none;opacity:1}}
 `,'<details><summary><slot name="summary">Pigment notes</slot></summary><div class="content"><slot></slot></div></details>');this.details=this.root.querySelector('details');this.details.addEventListener('toggle',()=>{if(this.hasAttribute('open')===this.details.open)return;this.toggleAttribute('open',this.details.open);emit(this,'crucible-change',{open:this.details.open});});}
 connectedCallback(){this.details.open=this.hasAttribute('open');}attributeChangedCallback(){this.details.open=this.hasAttribute('open');}
}

export class CrucibleTabs extends Base{
 static observedAttributes=['labels','active','label'];
 constructor(){super();this.root=mount(this,`
 .rail{display:flex;flex-wrap:wrap;gap:.35rem}.rail button{min-block-size:44px;position:relative}[aria-selected=true]{color:#291b33;background:var(--cc-hot,#ffcf81);border-color:var(--cc-hot,#ffcf81)}.panel{position:relative;margin-top:.65rem;padding:.85rem 1rem;border:1px solid var(--cc-edge,#9d739d);border-radius:.65rem;background:#302141;overflow:hidden}.panel:not([hidden])::after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 40%,#ffbf982e 49%,transparent 58%);pointer-events:none;animation:shine .55s ease-out both}@keyframes shine{from{transform:translateX(-80%)}to{transform:translateX(80%)}}
 `,'<div class="rail" role="tablist"></div><div class="panels"></div>');this.rail=this.root.querySelector('.rail');this.panels=this.root.querySelector('.panels');this.buttons=[];this.items=[];}
 connectedCallback(){this.render();}attributeChangedCallback(key){if(key==='active')this.select();else this.render();}
 get active(){return Math.trunc(clamp(this.getAttribute('active'),0,Math.max(0,this.buttons.length-1)));}set active(n){this.setAttribute('active',String(Math.trunc(clamp(n,0,Math.max(0,this.buttons.length-1)))));}
 render(){const names=(this.getAttribute('labels')||'Amber,Violet').split(',').map(x=>x.trim()).filter(Boolean);this.buttons=[];this.items=[];this.rail.replaceChildren();this.panels.replaceChildren();label(this,this.rail,'Pigment swatches');names.forEach((name,i)=>{const b=el('button'),p=el('div'),s=el('slot');b.type='button';b.id='tab-'+i;b.textContent=name;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel-'+i);p.id='panel-'+i;p.className='panel';p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.tabIndex=0;s.name='panel-'+i;p.append(s);b.addEventListener('click',()=>this.use(i,false));b.addEventListener('keydown',e=>{const next=tabIndexFor(e.key,i,names.length);if(next<0)return;e.preventDefault();this.use(next,true);});this.rail.append(b);this.panels.append(p);this.buttons.push(b);this.items.push(p);});this.select();}
 select(){const active=this.active;this.buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===active));b.tabIndex=i===active?0:-1;this.items[i].hidden=i!==active;});}
 use(i,focus){const changed=i!==this.active;this.active=i;if(focus)this.buttons[i].focus();if(changed)emit(this,'crucible-change',{active:i});}
}

export class CrucibleNotice extends Base{
 constructor(){super();this.root=mount(this,`
 .tile{border:1px solid var(--cc-edge,#9d739d);border-inline-start:.6rem solid var(--cc-accent,#ff92c8);border-radius:.65rem;background:#37223b;padding:.55rem .65rem .55rem .85rem;display:flex;align-items:center;justify-content:space-between;gap:.7rem;animation:cast .45s cubic-bezier(.2,.9,.35,1.25) both}.message{overflow-wrap:anywhere}button{min-width:44px;min-height:44px}@keyframes cast{from{opacity:0;transform:translateY(.7rem) scale(.96);filter:saturate(.6)}to{opacity:1;transform:none;filter:none}}
 `,'<div role="status" aria-atomic="true" hidden class="tile"><span class="message"></span><button type="button" aria-label="Dismiss notification">×</button></div><span class="sr" role="status" aria-atomic="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>');this.tile=this.root.querySelector('.tile');this.tile.removeAttribute('role');this.message=this.root.querySelector('.message');this.announcement=this.root.querySelector('.sr');this.root.querySelector('button').addEventListener('click',()=>this.dismiss());}
 show(message){clearTimeout(this.schedule);this.origin=this.getRootNode().activeElement;this.tile.hidden=true;void this.tile.offsetWidth;this.message.textContent=String(message??'');this.announcement.textContent='';this.tile.hidden=false;this.schedule=setTimeout(()=>{this.announcement.textContent=this.message.textContent;},35);}
 dismiss(){if(this.tile.hidden)return;clearTimeout(this.schedule);const hadFocus=this.root.activeElement!==null;this.tile.hidden=true;this.announcement.textContent='';if(hadFocus&&this.origin?.isConnected)this.origin.focus();emit(this,'crucible-dismiss',{});}
 disconnectedCallback(){clearTimeout(this.schedule);}
}

export const components={'crucible-switch':CrucibleSwitch,'crucible-gauge':CrucibleGauge,'crucible-dial':CrucibleDial,'crucible-fold':CrucibleFold,'crucible-tabs':CrucibleTabs,'crucible-notice':CrucibleNotice};
export function register(registry=globalThis.customElements){if(!registry)return;for(const [name,definition] of Object.entries(components)){if(!registry.get(name))registry.define(name,definition);}}
register();
