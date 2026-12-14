import './src/index.js';
const q=id=>document.getElementById(id);
q('lamp').addEventListener('crucible-change',e=>q('lit').classList.toggle('on',e.detail.checked));
q('pour').addEventListener('click',()=>q('charge').value+=17);
q('empty').addEventListener('click',()=>q('charge').value=0);
const refraction=value=>q('reflected').style.setProperty('--hue',value*1.6+'deg');
q('angle').addEventListener('crucible-input',e=>refraction(e.detail.value));
refraction(q('angle').value);
let cast=0;q('cast').addEventListener('click',()=>q('notice').show('Enamel tile '+String(++cast).padStart(2,'0')+' cast.'));