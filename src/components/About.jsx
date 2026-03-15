import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { num: 3, suffix: '+', label: 'Years Active' },
  { num: 30, suffix: '+', label: 'Projects Deployed' },
  { num: 100, suffix: '%', label: 'Commit Rate' },
  { num: null, display: '∞', label: 'Coffee Consumed' },
]

export default function About() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const gridRef = useRef(null)
  const labelRef = useRef(null)
  const titleRef = useRef(null)
  const numRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label
      gsap.from(labelRef.current, {
        scrollTrigger: { trigger: labelRef.current, start: 'top 88%', once: true },
        autoAlpha: 0, x: -25, duration: 0.6, ease: 'power3.out'
      })
      // Title
      gsap.from(titleRef.current, {
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%', once: true },
        autoAlpha: 0, y: 40, skewY: 2, duration: 0.7, ease: 'power4.out'
      })
      // About text paragraphs
      gsap.from(textRef.current?.querySelectorAll('p') || [], {
        scrollTrigger: { trigger: textRef.current, start: 'top 82%', once: true },
        autoAlpha: 0, y: 25,
        duration: 0.6, ease: 'power3.out'
      })
      // Stat cards
      gsap.from(gridRef.current?.querySelectorAll('.stat-card') || [], {
        scrollTrigger: { trigger: gridRef.current, start: 'top 82%', once: true },
        autoAlpha: 0, scale: 0.9, y: 20,
        duration: 0.5, ease: 'back.out(1.4)'
      })
      // Counters
      numRefs.current.forEach((el, i) => {
        if (!el || stats[i].num === null) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stats[i].num,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate() { el.textContent = Math.round(obj.val) + stats[i].suffix }
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef}>
      <div className="section-label" ref={labelRef}>Profile</div>
      <div className="section-title" ref={titleRef}>AGENT BRIEF</div>

      <div className="about-grid">
        <div className="about-text" ref={textRef}>
          <p>
            Hey — I'm <strong>Rohan Ram</strong>. A frontend developer with a sharp eye for
            detail and an obsession with building experiences that feel <strong>alive</strong>.
            I treat every project like a competitive match — precision, strategy, and execution matter.
          </p>
          <p>
            I specialize in crafting <strong>modern web interfaces</strong> using React, Next.js
            {/* and cutting-edge tooling. From pixel-perfect animations to scalable component systems,
            I bring designs to life with surgical accuracy. */}
          </p>
          {/* <p>
            Currently on the hunt for the next big challenge — whether that's building a product
            from 0→1 or leveling up an existing one. <strong>Let's deploy something unforgettable.</strong>
          </p> */}
        </div>

        <div className="stats-grid" ref={gridRef}>
          {stats.map((s, i) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-icon">{s.icon}</div>
              <div
                className="stat-num"
                ref={el => numRefs.current[i] = el}
              >
                {s.display ?? (s.num + s.suffix)}
              </div>
              <div className="stat-desc">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
