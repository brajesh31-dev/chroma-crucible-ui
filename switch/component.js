// Canonical Blast Shutter behavior. The bundler supplies this directory's stylesheet and shared primitives.
export function create({Base,mount,emit,label,FixtureMotion,geometry}, styles) {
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
