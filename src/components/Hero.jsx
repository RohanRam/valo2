import { useEffect, useRef } from 'react'
import gsap from 'gsap'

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

export default function Hero({ animate }) {
  const refs = {
    tag:    useRef(null),
    line1:  useRef(null),
    line2:  useRef(null),
    role:   useRef(null),
    desc:   useRef(null),
    cta:    useRef(null),
    agent:  useRef(null),
    floats: useRef(null),
    scroll: useRef(null),
    nav:    useRef(null),
  }

  useEffect(() => {
    if (!animate) return

    const els = [refs.tag, refs.line1, refs.line2, refs.role, refs.desc, refs.cta, refs.scroll]
      .map(r => r.current).filter(Boolean)
    gsap.set(els, { autoAlpha: 0, y: 30 })
    gsap.set(refs.agent.current, { autoAlpha: 0, x: 50 })
    if (refs.floats.current) {
      gsap.set(refs.floats.current.children, { autoAlpha: 0, y: 15 })
    }

    const tl = gsap.timeline({ delay: 0.1 })
    tl.to(refs.tag.current,   { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' })
      .to(refs.line1.current, { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power4.out' }, '-=0.25')
      .to(refs.line2.current, { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power4.out' }, '-=0.45')
      .to(refs.role.current,  { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(refs.desc.current,  { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(refs.cta.current,   { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(refs.agent.current, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=1.1')
      .to(refs.floats.current?.children || [], { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.4')
      .to(refs.scroll.current, { autoAlpha: 1, y: 0, duration: 0.4 }, '-=0.2')

    // Magnetic buttons
    document.querySelectorAll('.btn-primary, .btn-ghost').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect()
        gsap.to(btn, { x: ((e.clientX - r.left) / r.width - 0.5) * 10, y: ((e.clientY - r.top) / r.height - 0.5) * 7, duration: 0.3, ease: 'power2.out' })
      })
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' })
      })
    })
  }, [animate])

  const goTo = (id) => (e) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 70)
  }

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="grid-3d"><div className="grid-plane" /></div>
      <div className="corner-tl" />
      <div className="corner-br" />

      <div className="hero-content">
        <div className="hero-tag" ref={refs.tag}>Frontend Developer · Radiant Rank</div>

        <h1 className="hero-name glitch" data-text="ROHAN RAM">
          <span className="line1" ref={refs.line1}>ROHAN</span>
          <span className="line2" ref={refs.line2}>RAM</span>
        </h1>

        <div className="hero-role" ref={refs.role}>// Building Tactical UI Experiences</div>

        <p className="hero-desc" ref={refs.desc}>
          A frontend developer who crafts <strong>precise, high-performance interfaces</strong>.
          Every line of code is a calculated move — clean architecture, flawless execution.
        </p>

        <div className="hero-cta" ref={refs.cta}>
          <a href="#projects" className="btn-primary" onClick={goTo('projects')}>
            <span>View Projects</span><span>→</span>
          </a>
          <a href="#contact" className="btn-ghost" onClick={goTo('contact')}>
            <span>Get In Touch</span>
          </a>
        </div>
      </div>

      {/* 3D Agent Card */}
      <div className="agent-3d" ref={refs.agent}>
        <div className="agent-card">
          <div className="agent-panel" />
          <div className="agent-inner">
            <div className="agent-figure">
              <div className="fig-head" />
              <div className="fig-body" />
              <div className="fig-lines">
                <div className="fig-line" />
                <div className="fig-line" />
                <div className="fig-line" />
              </div>
              <div className="fig-legs">
                <div className="fig-leg" />
                <div className="fig-leg" />
              </div>
            </div>
          </div>
          <div className="agent-corner tl" />
          <div className="agent-corner br" />

          <div ref={refs.floats}>
            <div className="stat-float" style={{ top: '50px', right: '-10px' }}>
              <div className="stat-label">ACS</div>
              <div className="stat-val">287</div>
            </div>
            <div className="stat-float" style={{ top: '50%', left: '-40px', transform: 'translateY(-50%)' }}>
              <div className="stat-label">Projects</div>
              <div className="stat-val">30+</div>
            </div>
            <div className="stat-float" style={{ bottom: '70px', right: '0px' }}>
              <div className="stat-label">KD Ratio</div>
              <div className="stat-val">2.4</div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-ind" ref={refs.scroll}>
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
