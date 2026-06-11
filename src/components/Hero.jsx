import { useEffect, useMemo, useRef } from 'react'
import Rain from './Rain'

function Skyline({ count, className }) {
  const heights = useMemo(
    () => Array.from({ length: count }, () => 30 + Math.random() * 70),
    [count]
  )
  return (
    <div className={'layer skyline ' + className} data-depth={className === 'back' ? 0.25 : 0.5}>
      {heights.map((h, i) => (
        <div className="bld" key={i} style={{ height: h + '%' }} />
      ))}
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    if (reduce) return
    const layers = [...heroRef.current.querySelectorAll('.layer')]
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        layers.forEach((l) => { l.style.transform = `translateY(${y * Number(l.dataset.depth)}px)` })
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="hero" ref={heroRef}>
      <div className="layer sky" data-depth="0.1" />
      <Skyline count={26} className="back" />
      <Skyline count={16} className="mid" />
      <div className="layer haze" data-depth="0.15" />
      <Rain />
      <div className="scanline" />
      <div className="vig" />
      <div className="content">
        <span className="eyebrow">Cocktail bar · solo dopo mezzanotte</span>
        <h1>HANABI</h1>
        <div className="tag">Apre quando la città si spegne</div>
      </div>
      <div className="scrollcue">scorri ↓</div>
    </header>
  )
}
