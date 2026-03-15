import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  {
    icon: '⚡', name: 'Core Stack', level: 95,
    tags: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    icon: '🎨', name: 'Styling', level: 90,
    tags: ['Tailwind', 'CSS/SCSS', 'Framer Motion', 'GSAP'],
  },
  {
    icon: '🔧', name: 'Tooling', level: 85,
    tags: ['Vite', 'Webpack', 'Git', 'Figma'],
  },
  {
    icon: '🌐', name: 'Backend Awareness', level: 75,
    tags: ['Node.js', 'REST APIs', 'GraphQL', 'Firebase'],
  },
  {
    icon: '📦', name: 'State & Data', level: 88,
    tags: ['Redux', 'Zustand', 'React Query', 'SWR'],
  },
  {
    icon: '🚀', name: 'Deployment', level: 80,
    tags: ['Vercel', 'Netlify', 'Docker', 'CI/CD'],
  },
]

export default function Skills() {
  const sectionRef  = useRef(null)
  const labelRef    = useRef(null)
  const titleRef    = useRef(null)
  const containerRef = useRef(null)
  const barRefs     = useRef([])
  const cardRefs    = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(labelRef.current, {
        scrollTrigger: { trigger: labelRef.current, start: 'top 88%', once: true },
        autoAlpha: 0, x: -25, duration: 0.6, ease: 'power3.out'
      })
      gsap.from(titleRef.current, {
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%', once: true },
        autoAlpha: 0, y: 40, skewY: 2, duration: 0.7, ease: 'power4.out'
      })
      gsap.from(cardRefs.current, {
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
        autoAlpha: 0, y: 35, scale: 0.95,
        duration: 0.55, ease: 'power3.out'
      })

      // Skill bars
      barRefs.current.forEach((bar, i) => {
        if (!bar) return
        const finalW = bar.getAttribute('data-width') + '%'
        bar.style.width = '0%'
        gsap.to(bar, {
          width: finalW, duration: 1.1, ease: 'power2.out', delay: i * 0.07,
          scrollTrigger: { trigger: cardRefs.current[i], start: 'top 85%', once: true }
        })
      })

      // 3D tilt
      cardRefs.current.forEach(card => {
        if (!card) return
        card.addEventListener('mousemove', e => {
          const r = card.getBoundingClientRect()
          const xp = ((e.clientX - r.left) / r.width  - 0.5) * 2
          const yp = ((e.clientY - r.top)  / r.height - 0.5) * 2
          gsap.to(card, { rotateY: xp * 6, rotateX: -yp * 4, transformPerspective: 800, duration: 0.35, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef}>
      <div className="section-label" ref={labelRef}>Arsenal</div>
      <div className="section-title" ref={titleRef}>LOADOUT</div>

      <div className="skills-container" ref={containerRef}>
        {skills.map((skill, i) => (
          <div
            className="skill-card"
            key={skill.name}
            ref={el => cardRefs.current[i] = el}
          >
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-tags">
              {skill.tags.map(t => <span className="skill-tag" key={t}>{t}</span>)}
            </div>
            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                ref={el => barRefs.current[i] = el}
                data-width={skill.level}
                style={{ width: 0 }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
