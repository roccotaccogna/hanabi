import { useEffect, useRef } from 'react'

export default function Rain() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const host = cv.parentElement
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let W = 0, H = 0, drops = [], raf = 0

    const newDrop = () => ({
      x: Math.random() * W, y: Math.random() * H,
      l: 8 + Math.random() * 16, v: 6 + Math.random() * 8,
    })
    const size = () => {
      W = cv.width = host.clientWidth
      H = cv.height = host.clientHeight
      drops = Array.from({ length: Math.min(260, W / 4) }, newDrop)
    }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(227,214,224,0.18)'; ctx.lineWidth = 1
      ctx.beginPath()
      for (const d of drops) {
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 1.2, d.y + d.l)
        d.y += d.v; d.x -= 1.2
        if (d.y > H) { d.y = -d.l; d.x = Math.random() * W }
      }
      ctx.stroke()
    }

    size()
    if (reduce) {
      ctx.fillStyle = 'rgba(227,214,224,0.05)'; ctx.fillRect(0, 0, W, H)
    } else {
      loop()
    }
    const onResize = () => size()
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className="rain" aria-hidden="true" />
}
