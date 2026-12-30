const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const lang=$('#lang'),menu=$('#menu'),invite=$('#invite'),photo=$('#photo')
let es=false
function translate(next){
 es=next
 document.documentElement.lang=es?'es':'en'
 document.title=es?'Oxygreen Marbella · Club Social':'Oxygreen Marbella · Social Club'
 lang.querySelector('span').textContent=es?'ES':'EN'
 lang.ariaLabel=es?'English':'Español'
 all('[data-es]').forEach(el=>{
  el.dataset.en??=el.textContent
  el.textContent=es?el.dataset.es:el.dataset.en
 })
 all('.tour').forEach(el=>el.href='tour.html'+(es?'?es':'')+'#club')
 $('.contact').ariaLabel=es?'Llamar':'Call us'
 try{sessionStorage.setItem('lang',document.documentElement.lang)}catch{}
}
lang.onclick=()=>translate(!es)
try{translate(sessionStorage.getItem('lang')==='es')}catch{translate(false)}
function toggle(open){
 $('#links').classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function active(){
 let id='home'
 all('main section').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.45)id=s.id})
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)id='location'
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
}
addEventListener('scroll',active,{passive:true})
addEventListener('resize',active)
active()
all('.grid button').forEach(b=>b.onclick=()=>{
 $('#photo img').src=b.querySelector('img').src
 $('#photo img').alt=b.textContent
 photo.showModal()
})
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&& !d.matches(':hover'))d.close()})
$('.close').onclick=()=>photo.close()
$('#inviteClose').onclick=()=>invite.close()
const copy=$('#inviteCopy span')
all('.register').forEach(b=>b.onclick=()=>{
 $('#inviteQR').src='doob.png'
 copy.textContent=es?'Copiar':'Copy'
 invite.showModal()
 invite.scrollTop=0
})
$('#inviteCopy').onclick=async()=>{
 const code=$('.ticket strong')
 try{await navigator.clipboard.writeText(code.textContent);copy.textContent=es?'Copiado':'Copied'}
 catch{getSelection().selectAllChildren(code);copy.textContent=es?'Mantén pulsado':'Press & hold'}
}
