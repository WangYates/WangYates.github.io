const sky = document.querySelector('#sky')
const ctx = sky.getContext('2d')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const burstColors = ['#2b3bb3','#5145d9','#6558ed','#0a8caa','#00a98e','#8655c7']
addEventListener('pointerdown', e => {
  if (e.button !== 0 || reduced.matches) return
  for (let j = 0; j <= 12; j++) {
    const piece = document.createElement('i')
    piece.className = j ? 'burst' : 'burst ring'
    piece.setAttribute('aria-hidden','true')
    piece.style.left = e.clientX + 'px'
    piece.style.top = e.clientY + 'px'
    if (j) piece.style.background = burstColors[j % 6]
    document.body.append(piece)
    const origin = 'translate(-50%,-50%) rotate(' + j*30 + 'deg) '
    piece.animate([
      {transform: origin + 'scale(.6)', opacity:1},
      {transform: origin + (j ? 'translateX(' + (40+j%3*10) + 'px) scale(.3)' : 'scale(3.8)'), opacity:0}
    ], {duration:610, easing:'ease-out'}).onfinish = () => piece.remove()
  }
})

function drawApple(canvas) {
  const c = canvas.getContext('2d')
  c.scale(4,4)
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.translate(60,46)
  c.rotate(.14)
  shape(c,'M-2 -23 Q-5 -33 2 -39',null,'#745037',2.8)
  shape(c,'M-1 -32 Q11 -45 23 -37 Q14 -25 -1 -32','#8a9a64','#6b7c54')
  shape(c,'M-21 -22 Q-15 -30 -2 -25 Q14 -33 21 -23 Q13 -21 14 -14 Q7 -11 10 -4 Q3 2 10 9 Q8 15 19 20 Q23 33 3 30 Q-15 36 -19 23 Q-11 20 -12 14 Q-4 10 -10 3 Q-4 -3 -11 -8 Q-9 -17 -21 -22','#fff1ce','#be8458',1.4)
  shape(c,'M-21 -22 Q-15 -30 -2 -25 Q14 -33 21 -23 Q5 -21 -1 -20 Q-9 -23 -21 -22 M-19 23 Q-6 27 0 23 Q8 26 19 20 Q23 33 3 30 Q-15 36 -19 23','#c75549')
  shape(c,'M1 -3 Q-6 4 0 5 Q4 5 1 -3 M21 28 Q28 24 27 29 Q25 32 21 28','#784839')
}
let drift = 0, target = 0, frame = 0, last = 0
function shape(c, d, fill, stroke, width = 1) {
  const p = new Path2D(d)
  if (fill) { c.fillStyle = fill; c.fill(p) }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
}
function spark(c, x, y, r, color) {
  c.save()
  c.translate(x, y)
  c.scale(r, r)
  shape(c, 'M0 -1 Q.08 -.08 .8 0 Q.08 .08 0 1 Q-.08 .08 -.8 0 Q-.08 -.08 0 -1', color)
  c.restore()
}
function draw(now) {
  const w = sky.clientWidth, h = sky.clientHeight
  if (!w || !h) return
  const mobile = w <= 680, t = reduced.matches ? 0 : now / 1000
  drift += (target - drift) * .09
  ctx.clearRect(0,0,w,h)
  // Fine contours on overlapping ridges, in the style of an engraved landscape.
  const depth = mobile ? 52 : 110
  for (let k=0; k<3; k++) {
    const peak = [.74,.91,.6][k]
    const y = u => h - depth * (.45 - k*.14 + .14*Math.sin(16*u+k*3+.25) +
      .07*Math.sin(34*u+k*2) + .68*Math.exp(-Math.pow((u-peak)*5,2)))
    for (let j=0; j<54; j++) {
      ctx.beginPath()
      ctx.moveTo(0,h)
      for (let x=0; x<=w+4; x+=4) {
        const u=x/w
        ctx.lineTo(x,y(u)+j*3.3*(1+.25*Math.sin(u*13+k)))
      }
      if (!j) {
        ctx.lineTo(w,h)
        ctx.fillStyle=['#e3e7ff','#d4f1ee','#e4dfff'][k]
        ctx.fill()
      }
      ctx.strokeStyle=['#8b94e1','#46b8b2','#8275df'][k]
      ctx.lineWidth=.55
      ctx.stroke()
    }
  }
  ctx.save()
  const size = mobile ? Math.min(.64,w/565) : Math.min(1,w/1140)
  ctx.translate(mobile ? w*.5 : w/2+Math.min(w*.45,540)*.54, mobile ? h-103 : h*.41)
  ctx.scale(size,size)
  ctx.translate(drift*9,0)
  ctx.setLineDash([5,7])
  ctx.lineCap='round'
  ctx.lineDashOffset=-t*8
  shape(ctx,'M-276 86 C-182 95 -130 -39 -41 10 C22 45 -36 94 -64 52 C-91 11 -12 -18 93 -26',null,'#7166c9',1.65)
  ctx.setLineDash([])
  spark(ctx, -138, -46, 9,'#7662e5')
  spark(ctx, 37, -85, 6,'#069b9e')
  spark(ctx, 205, 6, 12,'#00a098')
  spark(ctx, 223, -10, 5,'#7364d9')
  ctx.translate(121,-42+5*Math.sin(t*1.4)+drift*8)
  ctx.rotate(-.14+.035*Math.sin(t*1.25)+drift*.07)
  drawPlane()
  ctx.restore()
}
function drawPlane() {
  shape(ctx,'M-78 -23 L85 -47 L-38 6 Z','#a49afb','#493bc2',1.6)
  shape(ctx,'M-38 6 L85 -47 L-31 43 Z','#5243cd','#493bc2',1.6)
  shape(ctx,'M-31 43 L-16 14 L85 -47 Z','#332595','#332595')
  shape(ctx,'M-24 8 L85 -47 L30 50 Z','#7462ed','#493bc2',1.6)
  shape(ctx,'M-24 8 L85 -47 L-1 15 Z','#9283ff')
  shape(ctx,'M-78 -23 L85 -47 L-38 6 M-24 8 L85 -47',null,'#fafaff',1.6)
}
function loop(now) {
  if (now-last>32) { draw(now);last=now }
  frame=requestAnimationFrame(loop)
}
function fitSky() {
  if (sky.hasAttribute('data-flight')) return
  cancelAnimationFrame(frame)
  const d=Math.min(2,devicePixelRatio)
  sky.width=sky.clientWidth*d
  sky.height=sky.clientHeight*d
  ctx.setTransform(d,0,0,d,0,0)
  draw(performance.now())
  if (sky.width && !reduced.matches && !document.hidden) frame=requestAnimationFrame(loop)
}
sky.onpointermove = e => { if (!reduced.matches) target=e.offsetX/sky.clientWidth*2-1 }
sky.onpointerleave = () => {target=0}
new ResizeObserver(fitSky).observe(sky)
document.addEventListener('visibilitychange',fitSky)
reduced.addEventListener('change',fitSky)

function addRain(scene) {
  const layer = document.createElement('div')
  layer.className = 'rainfall'
  layer.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < 125; i++) {
    const drop = document.createElement('span')
    drop.style.left = Math.random() * 105 + '%'
    drop.style.animationDuration = 0.55 + Math.random() * 0.5 + 's'
    drop.style.animationDelay = -Math.random() * 2 + 's'
    drop.style.opacity = .2 + Math.random() * .6
    layer.append(drop)
  }
  const toggle = document.createElement('button')
  toggle.className = 'weather'
  layer.hidden = reduced.matches
  scene.append(layer, toggle)
  function label() {
    toggle.textContent = scene.lang === 'en'
      ? (layer.hidden ? 'Start rain' : 'Stop rain')
      : (layer.hidden ? '落雨' : '停雨')
  }
  toggle.onclick = () => {
    layer.hidden = !layer.hidden
    label()
  }
  return label
}
