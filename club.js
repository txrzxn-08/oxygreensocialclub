const whatsapp=null
const madrid=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
function clock(){
 const now=madrid.format(new Date())
 all('time').forEach(t=>t.textContent=now)
 const open=now>='12:00' && now<'24:00'
 all('.status').forEach(s=>{s.textContent=open?(es?'Abierto':'Open'):(es?'Cerrado':'Closed');s.classList.toggle('open',open)})
}
clock();setInterval(clock,10000)
lang.addEventListener('click',clock)
if(whatsapp){
 $('#chat').href='https://wa.me/'+whatsapp
 $('#chat').ariaLabel='WhatsApp'
 $('#chat').innerHTML='<svg viewBox="0 0 24 24"><path d="M5 18A10 10 0 1 1 9 21L2 22Z"/><use href="#phone" x="6" y="6" width="12" height="12"/></svg>'
}
// Map loads as the location section approaches the viewport.
const mapWatch=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 mapWatch.disconnect()
 const css=document.createElement('link'),lib=document.createElement('script')
 css.rel='stylesheet';css.href='leaflet.css';lib.src='leaflet.js'
 lib.onload=()=>{
  const centre=[36.4959455,-4.9618351]
  const map=L.map('map',{scrollWheelZoom:false,dragging:!matchMedia('(pointer:coarse)').matches}).setView(centre,16)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
  L.marker(centre,{title:'Oxygreen',icon:L.divIcon({className:'marker',html:'<img src="leaf.svg" alt="Oxygreen">',iconSize:[50,50]})}).addTo(map).bindPopup('<b>Oxygreen</b><br>Calle el Califa, 5, Local 6')
  new ResizeObserver(()=>map.invalidateSize()).observe($('#map'))
 }
 document.head.append(css,lib)
},{rootMargin:'350px'})
mapWatch.observe($('#map'))

const reduce=matchMedia('(prefers-reduced-motion: reduce)'),motion=$('#motion')
let paused=reduce.matches
const bg=$('.atmos'),canvas=$('.atmos canvas'),ctx=canvas.getContext('2d')
const dust=Array.from({length:58},()=>[Math.random(),Math.random(),Math.random()*1.5+.25])
const mist=document.createElement('canvas')
mist.width=mist.height=180
const mc=mist.getContext('2d')
for(let i=0;i<100;i++){
 const x=35+110*Math.random(),y=65+50*Math.random()+16*Math.sin(x*.06)
 const g=mc.createRadialGradient(x,y,0,x,y,32)
 g.addColorStop(0,'rgba(172,162,255,.085)');g.addColorStop(1,'rgba(94,103,255,0)')
 mc.fillStyle=g;mc.fillRect(x-32,y-32,64,64)
}
let tick=0,last=0,frame,visible=true
function paint(now){
 if(now-last>40){
  last=now;tick+=.042
  const w=canvas.width,h=canvas.height
  ctx.clearRect(0,0,w,h)
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<4;i++){
   ctx.save();ctx.translate(w*(i%2?.87:.13)+w*.07*Math.sin(tick*.25+i),h*(.34+.31*(i>>1)+.09*Math.cos(tick*.17+i)))
   ctx.rotate(.55*Math.sin(tick*.19+i));ctx.globalAlpha=.145;ctx.drawImage(mist,-w*.45,-h*.35,w*.9,h*.7);ctx.restore()
  }
  ctx.fillStyle='#cccaff';ctx.shadowColor='#9b7aff';ctx.shadowBlur=6
  for(const [x,y,r] of dust){
   ctx.globalAlpha=.32+.3*Math.sin(tick*r+70*y)
   ctx.beginPath();ctx.arc(w*x+13*Math.sin(tick*.33+y*40),h*((1+y-(tick*.016*r)%1)%1),r,0,Math.PI*2);ctx.fill()
  }
  ctx.shadowBlur=0
 }
 frame=requestAnimationFrame(paint)
}
function run(){
 document.body.classList.toggle('at-top',visible)
 cancelAnimationFrame(frame)
 document.body.classList.toggle('pause',paused)
 motion.textContent=paused?'▷':'Ⅱ'
 motion.ariaLabel=paused?(es?'Reproducir':'Play animation'):(es?'Pausar':'Pause animation')
 if(visible&&!paused&&!document.hidden&&!$('#walk').open)frame=requestAnimationFrame(paint)
}
function resizeSky(){canvas.width=Math.min(1200,bg.clientWidth);canvas.height=Math.min(900,bg.clientHeight)}
resizeSky();addEventListener('resize',resizeSky)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe($('#home'))
motion.onclick=()=>{paused=!paused;run()}
reduce.onchange=()=>{paused=reduce.matches;run()}
document.addEventListener('visibilitychange',run)
lang.addEventListener('click',run)
run()
const reveal=new IntersectionObserver(items=>items.forEach(e=>{
 if(!e.isIntersecting)return
 reveal.unobserve(e.target)
 if(!paused)e.target.animate([{opacity:0,translate:'0 32px'},{opacity:1,translate:'0 0'}],{duration:760,easing:'cubic-bezier(.2,.8,.2,1)'})
}),{threshold:.08})
all('main>.wrap').forEach(s=>reveal.observe(s))
addEventListener('scroll',()=>{
 if(visible&&!paused)bg.style.translate='0 '+Math.min(scrollY*.16,140)+'px'
},{passive:true})
const pass=$('.pass')
pass.onpointermove=e=>{
 if(paused)return
 const r=pass.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 pass.style.transform='perspective(850px) rotateX('+(0.5-y)*24+'deg) rotateY('+(x-.5)*30+'deg)'
 pass.style.setProperty('--shine',x*100+'%')
}
pass.onpointerleave=pass.onpointercancel=pass.onpointerup=()=>{pass.style.transform='';pass.style.removeProperty('--shine')}

let slide=0,startX
const tiles=[...all('.grid button')]
function show(n){
 slide=(n+tiles.length)%tiles.length
 const tile=tiles[slide],img=$('#photo img')
 img.src=tile.querySelector('img').src;img.alt=tile.textContent
 $('.controls span').textContent=(slide+1)+' / '+tiles.length+'    '+img.alt
 if(!paused)img.animate([{opacity:.25,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:500,easing:'ease-out'})
}
tiles.forEach((b,i)=>b.onclick=()=>{photo.showModal();show(i)})
$('#next').onclick=()=>show(slide+1)
$('#prev').onclick=()=>show(slide-1)
photo.onkeydown=e=>{if(e.key==='ArrowRight')show(slide+1);if(e.key==='ArrowLeft')show(slide-1)}
photo.ontouchstart=e=>startX=e.touches[0].clientX
photo.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>44)show(slide-Math.sign(dx))}

const walk=$('#walk')
function exitTour(){
 walk.close()
 walk.querySelector('iframe')?.remove()
 walk.classList.remove('ready','entered')
 run()
}
function leaveTour(){if(history.state?.walking)history.back();else exitTour()}
$('.escape').onclick=leaveTour
walk.oncancel=e=>{e.preventDefault();leaveTour()}
function enterTour(){
 if(walk.open)return
 const room=document.createElement('iframe')
 room.title='Oxygreen 3D'
 room.allow='fullscreen'
 room.src=$('.tour').getAttribute('href')
 room.onload=()=>{setTimeout(()=>{
 if(room.isConnected){walk.classList.add('ready');room.focus()}
 },paused?0:600)}
 walk.prepend(room);walk.showModal();run()
}
all('.tour').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault();history.pushState({walking:true},'','#club');enterTour()
})
addEventListener('message',e=>{
 if(e.source!==walk.querySelector('iframe')?.contentWindow)return
 if(e.data==='exitClub')leaveTour()
 if(e.data==='inClub')walk.classList.add('entered')
})
addEventListener('popstate',()=>{if(history.state?.walking)enterTour();else if(walk.open)exitTour()})
