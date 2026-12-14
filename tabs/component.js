// Canonical Prism Tabs behavior. The bundler supplies this directory's stylesheet and shared primitives.
export function create({Base,mount,emit,label,el,clamp,tabIndexFor,FixtureMotion,geometry}, styles) {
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
