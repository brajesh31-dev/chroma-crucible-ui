// Canonical Kiln Gauge behavior. The bundler supplies this directory's stylesheet and shared primitives.
export function create({Base,mount,clamp,label,FixtureMotion}, styles) {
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
