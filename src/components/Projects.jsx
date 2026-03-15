import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    featured: true,
    num: '// OPERATION 01 · FEATURED',
    title: 'DESIGN SYSTEM',
    desc: 'A fully custom component library built from scratch — reusable, accessible, and blazing fast. 40+ components with consistent theming and Storybook docs.',
    techs: ['React', 'TypeScript', 'Storybook', 'Styled Components'],
    link: '#',
  },
  {
    num: '// OPERATION 02',
    title: 'E-COMMERCE PLATFORM',
    desc: 'Full-featured storefront with product filtering, cart management, and seamless checkout flow. Optimized for Core Web Vitals.',
    techs: ['Next.js', 'Tailwind', 'Stripe'],
    link: '#',
  },
  {
    num: '// OPERATION 03',
    title: 'ANALYTICS DASHBOARD',
    desc: 'Real-time data dashboard with dynamic charts, custom filters, and role-based access. Handling 100k+ data points smoothly.',
    techs: ['React', 'D3.js', 'GraphQL'],
    link: '#',
  },
  {
    num: '// OPERATION 04',
    title: 'MOTION UI KIT',
    desc: 'Animation-first UI kit using GSAP and Framer Motion. Includes 20+ micro-interactions, page transitions, and scroll effects.',
    techs: ['GSAP', 'Framer', 'Vite'],
    link: '#',
  },
    {
    num: '// OPERATION 05',
    title: 'PAYMENT GATEWAY',
    desc: 'A smooth minimal payment gateway provides a fast, secure, and simple payment experience with a clean interface and minimal steps for completing transactions.',
    techs: ['GSAP', 'Framer', 'Vite'],
    link: '#',
  },
]

export default function Projects() {
  const sectionRef  = useRef(null)
  const labelRef    = useRef(null)
  const titleRef    = useRef(null)
  const gridRef     = useRef(null)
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
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
        autoAlpha: 0, y: 40, scale: 0.97,
        stagger: 0.1, duration: 0.6, ease: 'power3.out'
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
    <section id="projects" ref={sectionRef}>
      <div className="section-label" ref={labelRef}>Operations</div>
      <div className="section-title" ref={titleRef}>MISSION LOG</div>

      <div className="projects-grid" ref={gridRef}>
        {projects.map((p, i) => (
          <div
            key={p.title}
            className={`project-card${p.featured ? ' featured' : ''}`}
            ref={el => cardRefs.current[i] = el}
          >
            {p.featured ? (
              <div className="project-inner">
                <div className="project-meta">
                  <div className="project-num">{p.num}</div>
                  <div className="project-title">{p.title}</div>
                  <div className="project-desc">{p.desc}</div>
                  <div className="project-techs">
                    {p.techs.map(t => <span className="project-tech" key={t}>{t}</span>)}
                  </div>
                </div>
                <div className="project-side">
                  <a href={p.link} className="project-link">↗</a>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '2px', color: 'rgba(255,70,85,0.6)', textTransform: 'uppercase', textAlign: 'right' }}>
                    Live · Github
                  </div>
                </div>
              </div>
            ) : (
              <div className="project-inner">
                <div>
                  <div className="project-num">{p.num}</div>
                  <div className="project-title">{p.title}</div>
                  <div className="project-desc">{p.desc}</div>
                </div>
                <div className="project-footer">
                  <div className="project-techs">
                    {p.techs.map(t => <span className="project-tech" key={t}>{t}</span>)}
                  </div>
                  <a href={p.link} className="project-link">↗</a>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
