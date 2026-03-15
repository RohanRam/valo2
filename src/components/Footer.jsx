import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current?.children || [], {
        scrollTrigger: { trigger: ref.current, start: 'top 95%', once: true },
        autoAlpha: 0, y: 15, stagger: 0.1, duration: 0.5, ease: 'power3.out'
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={ref}>
      <div className="foot-logo">R/R</div>
      <div className="foot-copy">© 2025 Rohan Ram · All rights reserved</div>
      <div className="foot-status">
        <div className="status-dot" />
        Available for hire
      </div>
    </footer>
  )
}
