import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
  { icon: '✉', label: 'Email Me',  href: 'mailto:rohan@example.com' },
  { icon: '⌥', label: 'GitHub',    href: 'https://github.com' },
  { icon: '◈', label: 'LinkedIn',  href: 'https://linkedin.com' },
  { icon: '↓', label: 'Resume',    href: '#' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const bigRef     = useRef(null)
  const subRef     = useRef(null)
  const linksRef   = useRef(null)
  const labelRef   = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(labelRef.current, {
        scrollTrigger: { trigger: labelRef.current, start: 'top 88%', once: true },
        autoAlpha: 0, x: -25, duration: 0.6, ease: 'power3.out'
      })
      gsap.from(bigRef.current, {
        scrollTrigger: { trigger: bigRef.current, start: 'top 85%', once: true },
        autoAlpha: 0, y: 50, skewY: 3, duration: 0.8, ease: 'power4.out'
      })
      gsap.from(subRef.current, {
        scrollTrigger: { trigger: subRef.current, start: 'top 88%', once: true },
        autoAlpha: 0, y: 20, duration: 0.6, ease: 'power3.out'
      })
      gsap.from(linksRef.current?.querySelectorAll('a') || [], {
        scrollTrigger: { trigger: linksRef.current, start: 'top 88%', once: true },
        autoAlpha: 0, y: 20, scale: 0.95,
        duration: 0.45, ease: 'back.out(1.5)'
      })

      // Magnetic on contact links
      linksRef.current?.querySelectorAll('a').forEach(btn => {
        btn.addEventListener('mousemove', e => {
          const r = btn.getBoundingClientRect()
          gsap.to(btn, { x: ((e.clientX - r.left) / r.width - 0.5) * 10, y: ((e.clientY - r.top) / r.height - 0.5) * 7, duration: 0.3, ease: 'power2.out' })
        })
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef}>
      <div className="contact-inner">
        <div className="section-label" ref={labelRef} style={{ justifyContent: 'center' }}>Deploy</div>

        <div className="contact-big" ref={bigRef}>
          LET'S
          <span>DEPLOY.</span>
        </div>

        <p className="contact-sub" ref={subRef}>
          Open to full-time roles, freelance contracts, and interesting collabs.
          If you've got a challenge worth solving — I'm ready to queue up.
        </p>

        <div className="contact-links" ref={linksRef}>
          {contactLinks.map(({ icon, label, href }) => (
            <a key={label} href={href} className="btn-ghost" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <span>{icon}</span> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
