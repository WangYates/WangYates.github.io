// A detached path supplies arc-length coordinates for the canvas flight.
const route = document.createElementNS('http://www.w3.org/2000/svg','path')
route.setAttribute('d','M-264 66 C-184 76 -112 -70 -32 -5 C32 48 -44 92 -75 43 C-107 -7 -4 -17 118 -42')
const distance = route.getTotalLength()
const trail = Array.from({length:301},(_,i) => route.getPointAtLength(distance*i/300))
const start = performance.now()
let takeoff = start, raf, prev = 0, visible = true
let horizontal = 0, vertical = 0, aimX = 0, aimY = 0

function ridges(w,h,t,small) {
  const depth = small ? 51 : 106
  for (let k=0;k<3;k++) {
    const peak = [.74,.91,.6][k]
    const phase = t*(.38+k*.075) + k*2
    const columns = []
    for (let x=0;x<w+5;x+=5) {
      const u=x/w+horizontal*.009*(k+1)
      const swell=.065*Math.sin(12*u-phase)+.035*Math.sin(27*u+phase)
      const ridge=.44-k*.14+.14*Math.sin(16*u+3*k+.25)+.07*Math.sin(34*u+2*k)
      const lift=.67*Math.exp(-Math.pow((u-peak)*5,2))
      columns.push([x,h-depth*(ridge+lift+swell),3.35+.65*Math.sin(13*u+k+phase*.45)])
    }
    ctx.fillStyle=['#e5eaff','#d8f5f0','#e6e3ff'][k]
    ctx.strokeStyle=['#8b94e1','#46b8b2','#8275df'][k]
    ctx.lineWidth=.55
    for(let j=0;j<(small?25:52);j++){
      ctx.beginPath()
      for(const [x,y,spacing] of columns) ctx.lineTo(x,y+j*spacing)
      if (!j) {
        ctx.lineTo(w,h)
        ctx.lineTo(0,h)
        ctx.fill()
      }
      ctx.stroke()
    }
  }
}
function paintFlight(now) {
  const w=sky.clientWidth,h=sky.clientHeight
  const small=w<=680
  const t=reduced.matches?0:(now-start)/1000
  horizontal+=(aimX-horizontal)*.09
  vertical+=(aimY-vertical)*.09
  ctx.clearRect(0,0,w,h)
  ridges(w,h,t,small)
  const size=small?Math.min(.62,w/575):Math.min(1,w/1160)
  ctx.save()
  ctx.translate(small?w*.5:w/2+Math.min(w*.45,540)*.54,small?h-106:h*.43)
  ctx.scale(size,size)
  ctx.translate(horizontal*11,vertical*6)
  const stars=[[-150,-57,10],[46,-80,6],[205,14,11],[222,-5,5],[-214,10,5],[-3,63,6]]
  stars.forEach(([x,y,r],i) => {
    const s=Math.sin(t*1.85+i*2)
    spark(ctx,x,y+3*s,r*(1+.3*s),i%2?'#079c96':'#7462e1')
  })
  // Ease out only on the final glide. Keep the turn at constant speed.
  const f=reduced.matches?1:Math.min(1,(now-takeoff)/3100)
  const u=f<.7?f/.85:1-Math.pow(1-f,2)/.51
  const n=Math.min(300,Math.max(0,Math.round(u*300)))
  const a=trail[Math.max(0,n-2)], b=trail[Math.min(300,n+2)]
  const angle=Math.atan2(b.y-a.y,b.x-a.x)
  const glide=Math.max(0,(u-.8)*5)
  const x=trail[n].x+glide*7*Math.sin(t*.85)
  const y=trail[n].y+glide*(6*Math.sin(t*1.55)+vertical*9)
  ctx.lineCap='round'
  ctx.strokeStyle='#7365c9'
  ctx.lineWidth=1.7
  ctx.setLineDash([5,7])
  ctx.lineDashOffset=-t*8
  ctx.beginPath()
  for(let j=0;j<=n;j++)ctx.lineTo(trail[j].x,trail[j].y)
  ctx.lineTo(x,y)
  ctx.stroke()
  ctx.setLineDash([])
  if (u<1) {
    for(let i=1;i<=9;i++){
      const p=trail[n-i*3]
      if(!p) continue
      ctx.globalAlpha=(1-i/10)*Math.min(1,(1-u)*8)
      spark(ctx,p.x,p.y+Math.sin(i*4+t*7)*13,5,i%2?'#028e95':'#7662e5')
    }
    ctx.globalAlpha=1
  }
  ctx.translate(x,y)
  ctx.rotate(angle+.49-.44*glide+.05*Math.sin(t*1.3)+horizontal*.07)
  const zoom=.34+.19*u+.47*glide
  ctx.scale(zoom,zoom)
  drawPlane()
  ctx.restore()
}
function fly(now) {
  if(now-prev>32){paintFlight(now);prev=now}
  raf=requestAnimationFrame(fly)
}
function resizeFlight(){
  cancelAnimationFrame(raf)
  if(!visible || document.hidden || !sky.clientWidth) return
  const d=Math.min(2,devicePixelRatio)
  sky.width=sky.clientWidth*d
  sky.height=sky.clientHeight*d
  ctx.setTransform(d,0,0,d,0,0)
  paintFlight(performance.now())
  if(!reduced.matches) raf=requestAnimationFrame(fly)
}
sky.onpointermove=e=>{
  if(reduced.matches)return
  aimX=e.offsetX/sky.clientWidth*2-1
  aimY=e.offsetY/sky.clientHeight*2-1
}
sky.onpointerleave=()=>{aimX=0;aimY=0}
sky.onclick=()=>{takeoff=performance.now()}
sky.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();sky.click()}
}
new ResizeObserver(resizeFlight).observe(sky)
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  resizeFlight()
}).observe(sky)
document.addEventListener('visibilitychange',resizeFlight)
reduced.addEventListener('change',resizeFlight)
resizeFlight()
