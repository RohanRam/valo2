import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    el.style.opacity = '0'
    let mouseX = 0, mouseY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.to(el, { left: mouseX, top: mouseY, duration: 0.07, ease: 'none', overwrite: 'auto' })
      if (parseFloat(el.style.opacity) < 1) {
        gsap.to(el, { opacity: 1, duration: 0.25 })
      }
    }

    const onEnter = () => {
      el.classList.add('is-hovering')
      gsap.to(el.querySelector('.ch-ring'), { scale: 1.6, opacity: 0.9, duration: 0.2, ease: 'power2.out' })
    }
    const onLeave = () => {
      el.classList.remove('is-hovering')
      gsap.to(el.querySelector('.ch-ring'), { scale: 1, opacity: 0.45, duration: 0.5, ease: 'elastic.out(1,0.5)' })
    }
    const onDown = () => {
      gsap.to(el.querySelector('.ch-ring'), {
        scale: 0.5, opacity: 1, duration: 0.08, ease: 'power3.in',
        onComplete: () => gsap.to(el.querySelector('.ch-ring'), { scale: 1, opacity: 0.45, duration: 0.5, ease: 'elastic.out(1,0.5)' })
      })
    }

    const addHover = () => {
      document.querySelectorAll('a, button, .project-card, .skill-card, .stat-card').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    // slight delay to let DOM settle
    const t = setTimeout(addHover, 500)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      clearTimeout(t)
    }
  }, [])

  return (
    <div className="cursor-crosshair" id="crosshair" ref={ref}>
      <div className="ch-ring" />
      <div className="ch-line ch-top" />
      <div className="ch-line ch-bottom" />
      <div className="ch-line ch-left" />
      <div className="ch-line ch-right" />
    </div>
  )
}
