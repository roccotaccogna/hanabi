import { useEffect } from 'react'
import Hero from './components/Hero'
import { About, Menu, Hours, Location, CTA, Footer } from './components/Sections'

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.2 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <nav>
        <div className="brand">HANABI</div>
        <div className="navlinks">
          <a href="#about">Il bar</a>
          <a href="#menu">Cocktail</a>
          <a href="#hours">Orari</a>
          <a href="#book">Prenota</a>
        </div>
      </nav>
      <Hero />
      <About />
      <Menu />
      <Hours />
      <Location />
      <CTA />
      <Footer />
    </>
  )
}
