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

export class CrucibleDial extends Base{
 static observedAttributes=['value','label','disabled'];
 constructor(){super();this.root=mount(this,`
 label{display:flex;justify-content:space-between;gap:1rem;align-items:baseline}.well{position:relative;height:.65rem;background:linear-gradient(90deg,#975be7,#ed73bf,#ffbd73);border-radius:1rem;margin:.8rem 0 .3rem}.spec{position:absolute;left:clamp(.46rem,var(--amount),calc(100% - .46rem));width:.86rem;height:.86rem;top:-.1rem;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 .85rem #ffd28f;pointer-events:none}input{position:absolute;inset:-.67rem 0;width:100%;height:2rem;margin:0;cursor:ew-resize;appearance:none;background:transparent;border-radius:.5rem}input::-webkit-slider-thumb{appearance:none;width:.86rem;height:.86rem;border-radius:50%}input::-moz-range-thumb{background:transparent;border:0;width:.86rem;height:.86rem}input:disabled{cursor:not-allowed}
 `,'<label for="crucible-dial"><span></span><output aria-hidden="true"></output></label><div class="well"><i class="spec material" aria-hidden="true"></i><input id="crucible-dial" type="range" min="0" max="100"></div>');this.input=this.root.querySelector('input');this.input.addEventListener('input',()=>{this.value=this.input.value;emit(this,'crucible-input',{value:this.value});});this.input.addEventListener('change',()=>emit(this,'crucible-change',{value:this.value}));}
 connectedCallback(){this.update();}attributeChangedCallback(){this.update();}
 get value(){return Math.round(clamp(this.getAttribute('value')));}set value(n){this.setAttribute('value',String(Math.round(clamp(n))));}
 update(){const value=this.value,name=this.getAttribute('label')||'Refraction';this.root.querySelector('label span').textContent=name;this.root.querySelector('output').textContent=value+'%';this.input.value=value;this.input.disabled=this.hasAttribute('disabled');this.root.querySelector('.well').style.setProperty('--amount',value+'%');}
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
