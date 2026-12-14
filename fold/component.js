// Canonical Facet Fold behavior. The bundler supplies this directory's stylesheet and shared primitives.
export function create({Base,mount,emit,FixtureMotion,geometry}, styles) {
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
