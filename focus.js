const $=s=>document.querySelector(s)
const more=$('#more')
more.onclick=()=>{
 const open=$('ul').classList.toggle('expanded')
 more.setAttribute('aria-expanded',open)
 more.textContent=open?'Show less ↑':'Show all 7 ↓'
}
const filters=[...document.querySelectorAll('.filters button')]
filters.forEach((btn,n)=>{
 btn.setAttribute('aria-pressed',n===0)
 btn.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',btn===b))
  document.querySelectorAll('article').forEach(p=>{
   p.hidden=n===4?p.dataset.code!=='true':n!==0&&p.dataset.topic!==btn.textContent
  })
 }
})
const canvas=$('canvas'),ctx=canvas.getContext('2d'),control=$('#pause')
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,paused=reduced
let w,h,cx,cy,scale,frame=0,t=0,last=0,mx=-999,my=-999,wave=-1000,wx,wy
const colors=['#2b3bb3','#5145d9','#6558ed','#0a8caa','#00a98e','#8655c7']
const points=[]
let seed=421
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
// Paired upper and lower wings, with denser samples on their veins.
for(const side of [-1,1]){
 for(let j=0;j<100;j++){
  const a=j/99,upper=j<59,b=upper?j/59:(j-59)/40
  const x=upper?58+130*Math.sin(b*2.23):164-143*b
  const y=upper?-135+154*b-42*Math.sin(b*3.5):18+106*Math.sin(b*2.4)
  const edge=1+.018*Math.cos(a*92)
  for(let k=1;k<48;k++){
   let u=k/47
   if(k<46&&j%8!==0&&rand()>.32+.36*u)continue
   const px=x*edge*u+5+12*Math.sin(b*4)*Math.sin(u*Math.PI)
   const py=y*edge*u+(upper?-10:8)+Math.sin(u*Math.PI)*20*(b-.5)
   const ink=(k>44||j%8===0)
   points.push([side*px,py,ink?1.65:rand()*1.05+.55,colors[upper?(u>.84?0:Math.floor((b*2+u*2)%4)):u>.8?3:4],ink?.95:.73])
  }
 }
 for(let i=0;i<46;i++)points.push([side*(3+i*.7),-40-i*.85+Math.sin(i/46*Math.PI)*-6,1,'#313097',.8])
}
for(let j=0;j<80;j++)points.push([(rand()-.5)*8,j*1.5-44,2,'#242e77',.85])
function fit(){
 const d=Math.min(2,devicePixelRatio)
 w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d
 ctx.setTransform(d,0,0,d,0,0)
 cx=w<=680?w*.5:w/2+Math.min(1080,w*.9)*.294
 cy=w<=680?h-66:h*.5
 scale=w<=680?.39:Math.min(1.09,w/1120)
 render()
}
function render(){
 ctx.clearRect(0,0,w,h)
 const r=t-wave
 const angle=-.14+.027*Math.sin(t*.7)
 ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);ctx.rotate(angle)
 const ink=ctx.createLinearGradient(-400,0,400,0)
 ink.addColorStop(0,'transparent')
 ink.addColorStop(.26,'#6251db')
 ink.addColorStop(.72,'#00a58d')
 ink.addColorStop(1,'transparent')
 for(let j=0;j<21;j++){
  ctx.beginPath()
  for(let x=-400;x<=400;x+=6){
   let y=(j-10)*12+32*Math.sin(.009*x+t*.5+j*.14)+35*Math.sin(.02*x-t*.4)
   ctx.lineTo(x,y)
  }
  ctx.globalAlpha=.14;ctx.lineWidth=.9;ctx.strokeStyle=ink;ctx.stroke()
 }
 ctx.restore()
 const cos=Math.cos(angle),sin=Math.sin(angle)
 for(const [x,y,s,color,o] of points){
  const fl=x*(.94+.06*Math.sin(t*1.75+y*.004))
  let px=cx+scale*(fl*cos-y*sin),py=cy+scale*(y*cos+fl*sin+Math.sin(t*1.4+x*.022)*4)
  const dx=px-mx,dy=py-my
  let shift=paused?0:Math.max(0,1-Math.hypot(dx,dy)/85)
  px+=dx*shift*.52;py+=dy*shift*.52
  if(r<1.25){
   const distance=Math.hypot(px-wx,py-wy)
   const amp=24*Math.exp(-Math.pow((distance-r*460)/42,2))*(1-r/1.25)
   px+=(px-wx)*amp/(distance+1);py+=(py-wy)*amp/(distance+1)
  }
  ctx.fillStyle=shift>.3?'#ed4b88':color;ctx.globalAlpha=o
  let size=Math.max(1.1,s*scale*1.75)
  ctx.fillRect(px,py,size,size)
 }
 ctx.globalAlpha=1
}
function tick(now){
 if(now-last>32){t+=Math.min(.05,(now-last)/1000);last=now;render()}
 if(!paused)frame=requestAnimationFrame(tick)
}
function mode(){
 cancelAnimationFrame(frame)
 control.title=paused?'Play animation':'Pause animation'
 control.setAttribute('aria-label',control.title);control.textContent=paused?'▶':'Ⅱ'
 if(!paused)frame=requestAnimationFrame(tick)
}
control.onclick=()=>{paused=!paused;mode()}
canvas.onpointermove=e=>{mx=e.offsetX;my=e.offsetY}
canvas.onpointerleave=()=>{mx=my=-999}
addEventListener('pointerdown',e=>{
 if(e.button!==0||paused||e.target.closest('#pause'))return
 if(e.target===canvas){wave=t;wx=e.offsetX;wy=e.offsetY}
 for(let j=0;j<=12;j++){
  let p=document.createElement('i')
  p.style.left=e.clientX+'px';p.style.top=e.clientY+'px'
  if(j)p.style.background=colors[j%6]
  document.body.append(p)
  const tr='translate(-50%,-50%) rotate('+j*30+'deg) '
  p.animate([{transform:tr+'scale(.6)',opacity:1},{transform:tr+(j?'translateX('+(40+j%3*10)+'px) scale(.3)':'scale(3.8)'),opacity:0}],{duration:610,easing:'ease-out'}).onfinish=()=>p.remove()
 }
})
new ResizeObserver(fit).observe(canvas)
fit();mode()
