import { useEffect, useRef } from 'react'

// A night sky behind the whole site: twinkling stars in layers that drift with scroll,
// a few five-pointed stars like those painted on tomb ceilings, and a rare shooting star.

const GOLD = '233, 201, 127'
const WHITE = '234, 227, 210'

export default function StarSky() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, stars = [], ceiling = [], shooting = null, nextShoot = 0, raf = 0, last = 0

    function init() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 4200)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.pow(Math.random(), 3) * 1.25 + 0.35,
        depth: Math.random() * 0.5 + 0.1,
        a: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.4 + 0.4,
        gold: Math.random() < 0.28,
      }))
      ceiling = Array.from({ length: Math.max(4, Math.round((w * h) / 70000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 3 + Math.random() * 3.5,
        depth: 0.06,
        a: 0.14 + Math.random() * 0.14,
        rot: Math.random() * Math.PI,
      }))
    }

    const wrap = (y) => ((y % h) + h) % h

    function drawCeilingStar(s, y) {
      ctx.save()
      ctx.translate(s.x, y)
      ctx.rotate(s.rot)
      ctx.strokeStyle = `rgba(${GOLD}, ${s.a})`
      ctx.lineWidth = 1
      ctx.lineCap = 'round'
      ctx.beginPath()
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 - Math.PI / 2
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(ang) * s.size, Math.sin(ang) * s.size)
      }
      ctx.stroke()
      ctx.restore()
    }

    function draw(time) {
      const sy = window.scrollY
      ctx.clearRect(0, 0, w, h)
      const tt = time * 0.001
      for (const s of stars) {
        const y = wrap(s.y - sy * s.depth * 0.25)
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(tt * s.speed + s.phase)
        ctx.fillStyle = `rgba(${s.gold ? GOLD : WHITE}, ${s.a * tw})`
        ctx.beginPath()
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      for (const s of ceiling) drawCeilingStar(s, wrap(s.y - sy * s.depth))

      if (reduce) return
      if (!shooting && time > nextShoot) {
        const fromLeft = Math.random() < 0.5
        shooting = {
          x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
          y: Math.random() * h * 0.4,
          dx: (fromLeft ? 1 : -1) * (0.55 + Math.random() * 0.25) * w,
          dy: (0.25 + Math.random() * 0.2) * h,
          start: time,
          dur: 900 + Math.random() * 500,
        }
      }
      if (shooting) {
        const p = (time - shooting.start) / shooting.dur
        if (p >= 1) {
          shooting = null
          nextShoot = time + 9000 + Math.random() * 9000
        } else {
          const e = 1 - Math.pow(1 - p, 2)
          const hx = shooting.x + shooting.dx * e
          const hy = shooting.y + shooting.dy * e
          const tail = 0.12
          const tx = hx - shooting.dx * tail
          const ty = hy - shooting.dy * tail
          const fade = Math.sin(p * Math.PI)
          const grad = ctx.createLinearGradient(tx, ty, hx, hy)
          grad.addColorStop(0, `rgba(${GOLD}, 0)`)
          grad.addColorStop(1, `rgba(${GOLD}, ${0.7 * fade})`)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(hx, hy)
          ctx.stroke()
        }
      }
    }

    function loop(time) {
      raf = requestAnimationFrame(loop)
      if (document.hidden || time - last < 33) return // ~30 fps is plenty for a sky
      last = time
      draw(time)
    }

    init()
    nextShoot = performance.now() + 4000
    const onResize = () => { init(); if (reduce) draw(0) }
    window.addEventListener('resize', onResize)
    let onScroll = null
    if (reduce) {
      onScroll = () => draw(0)
      window.addEventListener('scroll', onScroll, { passive: true })
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      if (onScroll) window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={ref} className="star-sky" aria-hidden="true" />
}
