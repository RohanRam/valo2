import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const links = [
  { href: '#about',    label: 'Profile' },
  { href: '#skills',   label: 'Arsenal' },
  { href: '#projects', label: 'Operations' },
  { href: '#contact',  label: 'Deploy' },
]

function smoothScrollTo(targetY, duration = 1.3) {
  const startY = window.scrollY
  const diff = targetY - startY
  let start = null
  const ease = (t) => t < 0.5 ? 4*t*t*t : (t-1)*(2*t-2)*(2*t-2)+1
  const step = (ts) => {
    if (!start) start = ts
    const p = Math.min((ts - start) / (duration * 1000), 1)
    window.scrollTo(0, startY + diff * ease(p))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default function Navbar() {
  const navRef = useRef(null)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY.current && y > 120) {
        gsap.to(navRef.current, { y: -90, duration: 0.35, ease: 'power2.inOut', overwrite: 'auto' })
      } else {
        gsap.to(navRef.current, { y: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' })
      }
      // Active link highlight
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach(s => { if (y >= s.offsetTop - 200) current = s.id })
      document.querySelectorAll('.nav-links a').forEach(a => {
        const active = a.getAttribute('href') === '#' + current
        a.classList.toggle('active', active)
      })
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e, href) => {
    e.preventDefault()
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (!el) return
    smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 70)
  }

  return (
    <nav ref={navRef}>
      <div className="nav-logo">R<span>/</span>R</div>
      <ul className="nav-links">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={(e) => handleClick(e, href)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
