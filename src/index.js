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
const fixture=`
 .forge{position:relative;isolation:isolate;background:linear-gradient(115deg,#53404e,#2a2331 15% 84%,#150d19);border:1px solid #b08a8a;border-radius:.65rem;box-shadow:inset 0 0 0 3px #251b2a,inset 0 0 0 4px #6d5359,0 .32rem .8rem #100b17a3;color:#fff2da}
 .forge::before,.forge::after{content:"";position:absolute;z-index:1;width:.28rem;height:.28rem;top:.34rem;border:1px solid #b49484;border-radius:50%;background:linear-gradient(135deg,#b79788,#543e4d 48%,#d5b299 55%,#352735);pointer-events:none}
 .forge::before{left:.36rem}.forge::after{right:.36rem}
`;
const geometry=(node,props)=>{for(const [key,value] of Object.entries(props))node.style.setProperty('--'+key,value);};

export class CrucibleSwitch extends Base{
 static observedAttributes=['checked','disabled','label'];
 constructor(){super();this.root=mount(this,fixture+`
 button.forge{width:100%;min-block-size:92px;text-align:left;padding:.62rem .72rem .72rem;display:grid;gap:.38rem;font-weight:740;overflow:hidden}
 button:disabled{opacity:.58;cursor:not-allowed}
 .label{line-height:1.35;padding-inline:.25rem}
 .throat{display:block;position:relative;border:1px solid #a87865;border-radius:3px;width:100%;height:2.45rem;background:#180f1f;overflow:hidden;perspective:12rem;box-shadow:0 0 calc(var(--heat)*9px) #fb6742,inset 0 0 .45rem #120d16}
 .fire{position:absolute;inset:-10%;background:radial-gradient(ellipse at 50% 75%,#fff8cd 0,#fcb46e 18%,#e4543e 39%,#9f2850 58%,#261223 78%);opacity:var(--heat);transform:scale(calc(.7 + var(--heat)*.3));filter:saturate(calc(.8 + var(--heat)*.55))}
 .leaf{position:absolute;top:0;width:51%;height:100%;border:1px solid #ad827e;background:linear-gradient(125deg,#4b303f,#854757 25%,#572b48 51%,#2e2138 52%,#51394f 70%,#281c2c);box-shadow:0 0 .6rem #1c0d20,inset 0 0 0 3px #2c20343d,inset 0 0 0 4px #c28b8766;transform-style:preserve-3d}
 .leaf.left{left:0;clip-path:polygon(0 0,100% 0,97% 43%,90% 50%,97% 57%,100% 100%,0 100%);transform-origin:left center;transform:translateX(calc(var(--shutter)*-46%)) rotateY(calc(var(--shutter)*-67deg))}
 .leaf.right{right:0;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,3% 57%,10% 50%,3% 43%);transform-origin:right center;transform:translateX(calc(var(--shutter)*46%)) rotateY(calc(var(--shutter)*67deg))}
 .label{display:flex;gap:.3rem;justify-content:space-between}.label i{font:700 .73rem ui-monospace,monospace;font-style:normal;color:#ffc588}
 `,'<button class="forge" type="button" role="switch"><span class="throat" aria-hidden="true"><i class="fire"></i><i class="leaf left"></i><i class="leaf right"></i></span><span class="label"><slot>Enamel lamp</slot><i aria-hidden="true">SEALED</i></span></button>');this.button=this.root.querySelector('button');this.motion=new FixtureMotion(this,{shutter:0,heat:0},p=>geometry(this.button,p));this.button.addEventListener('click',()=>{this.checked=!this.checked;emit(this,'crucible-change',{checked:this.checked});});}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 get checked(){return this.hasAttribute('checked');}set checked(on){this.toggleAttribute('checked',Boolean(on));}
 update(){const was=this.button.getAttribute('aria-checked')===String(this.checked);this.button.setAttribute('aria-checked',String(this.checked));this.button.disabled=this.hasAttribute('disabled');this.root.querySelector('.label i').textContent=this.checked?'VENTING':'SEALED';if(this.hasAttribute('label'))label(this,this.button,'Enamel lamp');else this.button.removeAttribute('aria-label');this.motion.go({shutter:Number(this.checked),heat:this.checked ? .96 : .06},was?{}:{heat:this.checked?2.6:-1.45});}
}

export class CrucibleGauge extends Base{
 static observedAttributes=['value','label'];
 constructor(){super();this.root=mount(this,fixture+`
 .head{display:flex;justify-content:space-between;gap:1rem;margin-bottom:.45rem}.head span{font-weight:700}output{font:700 .93rem ui-monospace,monospace;color:#ffd29e}
 .vessel{padding:.65rem .55rem .33rem;background:linear-gradient(#4a363f,#221728);border-color:#886b67}
 .well{height:3.25rem;position:relative;isolation:isolate;overflow:hidden;box-shadow:inset 0 0 1rem #0f0a16;border-radius:50% 50% 16% 16%/18% 18% 30% 30%;border:2px solid #9b7769;background:linear-gradient(90deg,#2d1d2e,#130c1a 12% 86%,#41253c)}
 .well svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 .well::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(104deg,transparent 0 12%,#ffe1b523 15%,transparent 17% 83%,#d997b74f 85%,transparent 87%);box-shadow:inset 0 -.22rem .62rem #250d22}
 .vessel::before,.vessel::after{width:.21rem;height:.21rem;top:.24rem}
 .ticks{display:flex;justify-content:space-between;font:600 .71rem/1.3 ui-monospace,monospace;letter-spacing:.04em;color:#e9ccbd;padding:.25rem .27rem .05rem}
 `,'<div class="head"><span></span><output aria-hidden="true"></output></div><div class="vessel forge" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="well" aria-hidden="true"><svg viewBox="0 0 400 80" preserveAspectRatio="none"><defs><linearGradient id="charge" x2=".06" y2="1"><stop stop-color="#ffdc8a"/><stop offset=".32" stop-color="#f49b62"/><stop offset=".7" stop-color="#c44b57"/><stop offset="1" stop-color="#6a3154"/></linearGradient><radialGradient id="heat"><stop stop-color="#ffa771"/><stop offset="1" stop-color="#ffa771" stop-opacity="0"/></radialGradient></defs><ellipse class="heat" cx="200" cy="54" rx="205" ry="58" fill="url(#heat)"/><path class="fill" fill="url(#charge)"/><path class="rim" fill="none" stroke="#ffe6a9" stroke-width="1.3" vector-effect="non-scaling-stroke"/><path d="M0 16H400 M0 32H400 M0 48H400 M0 64H400 M100 0V80 M200 0V80 M300 0V80" stroke="#fcd4ad2e" vector-effect="non-scaling-stroke"/></svg></div><div class="ticks" aria-hidden="true"><span>00</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>');this.bar=this.root.querySelector('.vessel');this.fill=this.root.querySelector('.fill');this.rim=this.root.querySelector('.rim');this.heat=this.root.querySelector('.heat');this.out=this.root.querySelector('output');this.motion=new FixtureMotion(this,{level:0,tilt:0,heat:0},p=>this.paint(p));}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 get value(){return clamp(this.getAttribute('value'));}set value(n){this.setAttribute('value',String(clamp(n)));}
 paint({level,tilt,heat}){const h=80-78*clamp(level,0,1), bend=tilt*Math.min(16,h,80-h), line='M0 '+(h+bend).toFixed(2)+' C104 '+(h-bend*.72).toFixed(2)+' 289 '+(h+bend*.4).toFixed(2)+' 400 '+(h-bend).toFixed(2);this.fill.setAttribute('d',line+' L400 81H0Z');this.rim.setAttribute('d',line);this.rim.style.opacity=level>.008?'1':'0';this.heat.style.opacity=String(clamp(heat,0,1)*.68);}
 update(){const value=this.value,last=this.lastValue??value,delta=(value-last)/100;this.lastValue=value;label(this,this.bar,'Kiln charge');this.root.querySelector('.head span').textContent=this.bar.getAttribute('aria-label');this.out.textContent=value+'%';this.bar.setAttribute('aria-valuenow',String(value));this.motion.go({level:value/100,tilt:0,heat:value/130},delta?{tilt:delta*38,heat:delta*4}:{});}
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
const layerCss=`
 label{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;font-weight:700}output{font:700 1rem/1.4 ui-monospace,monospace;color:var(--cc-hot,#ffcf81)}
 .well{position:relative;height:.65rem;background:linear-gradient(90deg,#975be7,#ed73bf,#ffbd73);border-radius:1rem;margin:1rem .06rem .55rem}.spec{position:absolute;left:clamp(.46rem,var(--amount),calc(100% - .46rem));width:.86rem;height:.86rem;top:-.1rem;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 .85rem #ffd28f;pointer-events:none}input{position:absolute;inset:-1.04rem 0;width:100%;height:2.75rem;margin:0;cursor:ew-resize;appearance:none;-webkit-appearance:none;background:transparent;border-radius:.5rem;touch-action:pan-y}input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:1rem;height:1rem;border-radius:50%}input::-moz-range-thumb{background:transparent;border:0;width:1rem;height:1rem}input:disabled{cursor:not-allowed}
 .optics{position:relative;isolation:isolate;overflow:hidden;margin-bottom:1rem;min-height:9rem;aspect-ratio:2.2;border:1px solid #ddaa95;border-radius:.8rem;background:#322446;box-shadow:inset 0 0 2rem #140d1b,0 .45rem 1.5rem #10081785;touch-action:pan-y;cursor:crosshair;--beam-x:50%;--beam-y:50%;--edge-x:63%;--edge-y:47%;--hue:0deg;--flare:.28}
 .lead,.lens,.glints,.plate{pointer-events:none}.lead,.lens{position:absolute;inset:0;width:100%;height:100%}
 .lead{filter:hue-rotate(var(--hue));}
 .facet{transform-box:fill-box;transform-origin:center center;transform:translate(var(--facet-shift-x,0px),var(--facet-shift-y,0px)) rotate(var(--facet-tilt,0deg));filter:brightness(var(--facet-light,1));stroke-width:var(--facet-seam,5px);}
 .optics::after{content:"";position:absolute;inset:0;pointer-events:none;border:.3rem double #f6c8a681;border-radius:inherit;box-shadow:inset 0 0 .8rem #2a142fe6,inset 0 0 .2rem #f0af84;z-index:3}
 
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


export class CrucibleFold extends Base{
 static observedAttributes=['open'];
 constructor(){super();this.root=mount(this,fixture+`
 details.forge{overflow:hidden}
 summary{padding:.7rem .85rem .62rem;min-block-size:44px;display:grid;grid-template-columns:minmax(4.6rem,.42fr) minmax(0,1fr);gap:.64rem;align-items:center;list-style:none}
 summary::-webkit-details-marker{display:none}summary:focus-visible{outline-offset:-4px}
 .port{position:relative;display:block;min-width:0;height:2.25rem;perspective:130px;isolation:isolate;background:radial-gradient(ellipse,#f9b684,#ab5371 31%,#38203c 67%);border:2px solid #a78884;border-radius:4px;outline:1px solid #2d2131;box-shadow:0 0 .54rem #150d18;overflow:hidden}
 .port i{position:absolute;inset:0 50% 0 0;border:1px solid #7c5b70;background:linear-gradient(135deg,#291d37,#784660,#d48a82 47%,#6d3c5d 49%,#2c203a);box-shadow:inset 0 0 0 2px #d78d9a3b;transform-origin:left center;transform:rotateY(calc(var(--opening,0)*-73deg));}
 .port i:nth-child(2){inset:0 0 0 50%;transform-origin:right center;transform:rotateY(calc(var(--opening,0)*73deg));background:linear-gradient(225deg,#312644,#644367,#d99486 47%,#7c4c61 49%,#292039)}
 .port::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,#1a0c2c8c 20%,transparent 51%,#160f208e 82%);transform:scaleX(calc(1 - var(--opening,0)*.54));pointer-events:none}
 .caption{font-weight:690;overflow-wrap:anywhere}.content{padding:.43rem .85rem .9rem;color:var(--cc-muted,#dbc6df);border-top:1px solid #875c6d;background:linear-gradient(153deg,#fb8aa214,#24192d 47%);box-shadow:inset 0 calc(var(--opening,0)*.8rem) calc(var(--opening,0)*.9rem) -.8rem #ffdc9f;transform-origin:top;}
 details[open] .content{transform:perspective(220px) rotateX(calc((1 - var(--opening,0))*-16deg));opacity:calc(.53 + var(--opening,0)*.47)}
 `,'<details class="forge"><summary><span class="port" aria-hidden="true"><i></i><i></i></span><span class="caption"><slot name="summary">Pigment notes</slot></span></summary><div class="content"><slot></slot></div></details>');this.details=this.root.querySelector('details');this.motion=new FixtureMotion(this,{opening:0},v=>geometry(this.details,v));this.details.addEventListener('toggle',()=>{if(this.hasAttribute('open')===this.details.open)return;this.toggleAttribute('open',this.details.open);emit(this,'crucible-change',{open:this.details.open});});}
 connectedCallback(){this.motion.connect();this.update();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(){this.update();}
 update(){const open=this.hasAttribute('open');this.details.open=open;this.motion.go({opening:Number(open)});}
}

export class CrucibleTabs extends Base{
 static observedAttributes=['labels','active','label'];
 constructor(){super();this.root=mount(this,`
 .rail{display:flex;gap:.36rem;flex-wrap:wrap;perspective:15rem;padding:.2rem .05rem .55rem}
 .rail button{font-size:.91rem;font-weight:740;min-block-size:62px;min-inline-size:3.35rem;position:relative;border:1px solid #8d687d;border-bottom:3px solid #281c31;border-radius:.46rem;background:linear-gradient(140deg,#332a3e,#23192d);padding:.18rem .45rem .25rem;box-shadow:0 .22rem .24rem #140e1b,0 0 0 #170e20;transform-origin:center 75%;transform:translateY(.1rem) rotateX(12deg);transition:transform .28s}
 .rail button[aria-selected=true]{border-color:var(--pigment);background:linear-gradient(145deg,#635067,#211828);transform:translateY(calc(.64rem*(1 - var(--seat,1)))) rotateX(calc(-36deg*(1 - var(--seat,1))));box-shadow:0 .14rem .38rem #17101d,0 0 calc(var(--spill,1)*.55rem) color-mix(in srgb,var(--pigment) 45%,transparent)}
 .chip{display:block;width:1.18rem;height:.77rem;border:1px solid #ffe0c3;border-radius:14% 28% 14% 28%;margin:.15rem auto .22rem;background:linear-gradient(137deg,#fff1b8 2%,var(--pigment) 39%,#4b2449 83%);box-shadow:inset .09rem -.09rem .1rem #270f2f95,0 .13rem .12rem #110c16;transform:rotate(-11deg) skewX(-8deg)}
 .panels{position:relative;background:radial-gradient(ellipse at var(--ray,50%) 0,color-mix(in srgb,var(--pigment,#ffbd76) 34%,transparent),transparent 72%),linear-gradient(160deg,#35253c,#271d31);border:1px solid #94747f;border-radius:.63rem;box-shadow:inset 0 .21rem .28rem #190d2085;overflow:hidden}
 .panel{position:relative;padding:.7rem .75rem .81rem;min-block-size:3.8rem;display:grid;align-items:center;overflow-wrap:anywhere;isolation:isolate}
 .panel:focus-visible{outline:2px solid var(--cc-hot,#ffcf81);outline-offset:-3px}
 .panel:not([hidden])::after{content:"";pointer-events:none;position:absolute;inset:0;z-index:-1;background:linear-gradient(113deg,transparent 30%,color-mix(in srgb,var(--pigment) 43%,transparent) 52%,transparent 70%);opacity:var(--spill,0);transform:translateX(calc(var(--ray,50%) - 50%))}
 `,'<div class="rail" role="tablist"></div><div class="panels"></div>');this.rail=this.root.querySelector('.rail');this.panels=this.root.querySelector('.panels');this.buttons=[];this.items=[];this.pigments=['#ffb488','#b8a1ec','#f18db9','#91c4b3','#ee9e78','#cd96d7'];this.motion=new FixtureMotion(this,{seat:1,spill:0,ray:50},v=>{geometry(this.rail,{seat:v.seat,spill:v.spill});geometry(this.panels,{spill:v.spill,ray:v.ray+'%'});});}
 connectedCallback(){this.motion.connect();this.render();}
 disconnectedCallback(){this.motion.disconnect();}
 attributeChangedCallback(key,from){if(key==='active')this.select(from);else this.render();}
 get active(){return Math.trunc(clamp(this.getAttribute('active'),0,Math.max(0,this.buttons.length-1)));}set active(n){this.setAttribute('active',String(Math.trunc(clamp(n,0,Math.max(0,this.buttons.length-1)))));}
 render(){const names=(this.getAttribute('labels')||'Amber,Violet').split(',').map(x=>x.trim()).filter(Boolean);this.buttons=[];this.items=[];this.rail.replaceChildren();this.panels.replaceChildren();label(this,this.rail,'Pigment swatches');names.forEach((name,i)=>{const b=el('button'),p=el('div'),s=el('slot'),swatch=el('i');b.type='button';b.id='tab-'+i;swatch.className='chip';swatch.setAttribute('aria-hidden','true');b.append(swatch,document.createTextNode(name));geometry(b,{pigment:this.pigments[i%this.pigments.length]});b.setAttribute('role','tab');b.setAttribute('aria-controls','panel-'+i);p.id='panel-'+i;p.className='panel';p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.tabIndex=0;s.name='panel-'+i;p.append(s);b.addEventListener('click',()=>this.use(i,false));b.addEventListener('keydown',e=>{const next=tabIndexFor(e.key,i,names.length);if(next<0)return;e.preventDefault();this.use(next,true);});this.rail.append(b);this.panels.append(p);this.buttons.push(b);this.items.push(p);});this.select();}
 select(previous){const active=this.active;this.buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===active));b.tabIndex=i===active?0:-1;this.items[i].hidden=i!==active;});const pct=(active+.5)/Math.max(1,this.buttons.length)*100,old=previous===null||previous===undefined?active:Number(previous);geometry(this.panels,{pigment:this.pigments[active%this.pigments.length]});if(old!==active){this.motion.axes.seat.position=.24;this.motion.axes.spill.position=.88;}this.motion.go({seat:1,spill:0,ray:pct},old===active?{}:{seat:3,spill:-2});}
 use(i,focus){const changed=i!==this.active;this.active=i;if(focus)this.buttons[i].focus();if(changed)emit(this,'crucible-change',{active:i});}
}

export class CrucibleNotice extends Base{
 constructor(){super();this.root=mount(this,fixture+`
 :host{position:relative}
 .tile,.ghost{background:linear-gradient(142deg,#cf9b7a 0%,#8a5661 11%,#624757 36%,#422a48 73%,#704456 96%);border:1px solid #e2b59a;border-inline-start:.52rem solid #eebc88;border-radius:.13rem .55rem .42rem .46rem;box-shadow:inset -.12rem -.22rem .36rem #2c1a3c,inset .08rem .11rem .24rem #ffe0b49f,0 .35rem .32rem #180f216a}
 .tile{padding:.55rem .65rem .55rem .5rem;display:flex;align-items:center;justify-content:space-between;gap:.55rem;transform-origin:center bottom;transform:perspective(10rem) translateY(calc(var(--stamp)*-.38rem)) rotateX(calc(var(--stamp)*-16deg));opacity:calc(1 - var(--stamp)*.3);color:#fff5e6}
 .tile i{width:1.7rem;height:1.7rem;flex:none;display:grid;place-items:center;border:1px solid #f5ca9a;border-radius:50%;color:#ffe2ad;background:radial-gradient(#dfa47875,#6e415465);box-shadow:0 0 calc(var(--chill)*.9rem) #ffad71,inset 0 .1rem .24rem #2b1b30;font-style:normal}
 .message{overflow-wrap:anywhere;flex:1}
 button{min-width:44px;min-height:44px}
 .ghost{visibility:hidden;position:absolute;inset:0 0 auto;min-height:3.85rem;pointer-events:none;z-index:1;isolation:isolate}
 .ghost.cooling{visibility:visible;transform:perspective(10rem) translateY(calc(var(--ghost,0)*.65rem)) rotateX(calc(var(--ghost,0)*32deg)) scale(calc(1 - var(--ghost,0)*.16));opacity:calc(.8 - var(--ghost,0)*.8);}
 .crack{position:absolute;left:5%;top:1%;height:97%;width:90%;opacity:calc(.12 + var(--ghost,0)*.88)}
 `,'<div hidden class="tile"><i aria-hidden="true">∙</i><span class="message"></span><button type="button" aria-label="Dismiss notification">×</button></div><div aria-hidden="true" class="ghost"><svg class="crack" viewBox="0 0 230 48" preserveAspectRatio="none"><path d="M0 16 31 18 65 24 79 15 112 28 130 26 146 16 177 18 191 10 230 13 M65 24 52 32 43 48 M112 28 117 42 128 48 M146 16 146 8 153 0" fill="none" stroke="#ffe0b6" stroke-width=".65" vector-effect="non-scaling-stroke"/></svg></div><span class="sr" role="status" aria-atomic="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>');this.tile=this.root.querySelector('.tile');this.ghost=this.root.querySelector('.ghost');this.message=this.root.querySelector('.message');this.announcement=this.root.querySelector('.sr');this.motion=new FixtureMotion(this,{stamp:0,chill:0,ghost:1},v=>{geometry(this.tile,{stamp:clamp(v.stamp,-.1,1),chill:clamp(v.chill,0,1)});geometry(this.ghost,{ghost:clamp(v.ghost,0,1)});if(v.ghost>=.995)this.ghost.classList.remove('cooling');});this.root.querySelector('button').addEventListener('click',()=>this.dismiss());}
 connectedCallback(){this.motion.connect();}
 show(message){clearTimeout(this.schedule);this.origin=this.getRootNode().activeElement;this.ghost.classList.remove('cooling');this.message.textContent=String(message??'');this.announcement.textContent='';this.tile.hidden=false;this.motion.axes.stamp.position=.95;this.motion.axes.chill.position=1;this.motion.go({stamp:0,chill:.12,ghost:1},{stamp:-5,chill:-.6});this.schedule=setTimeout(()=>{this.announcement.textContent=this.message.textContent;},35);}
 dismiss(){if(this.tile.hidden)return;clearTimeout(this.schedule);const hadFocus=this.root.activeElement!==null;this.tile.hidden=true;this.announcement.textContent='';this.ghost.classList.add('cooling');this.motion.axes.ghost.position=0;this.motion.go({ghost:1},{ghost:2});if(hadFocus&&this.origin?.isConnected)this.origin.focus();emit(this,'crucible-dismiss',{});}
 disconnectedCallback(){clearTimeout(this.schedule);this.motion.disconnect();}
}
export const components={'crucible-switch':CrucibleSwitch,'crucible-gauge':CrucibleGauge,'crucible-dial':CrucibleDial,'crucible-fold':CrucibleFold,'crucible-tabs':CrucibleTabs,'crucible-notice':CrucibleNotice};
export function register(registry=globalThis.customElements){if(!registry)return;for(const [name,definition] of Object.entries(components)){if(!registry.get(name))registry.define(name,definition);}}
register();
