import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Divider() {
  const ref = useRef(null)
  useEffect(() => {
    gsap.from(ref.current, {
      scrollTrigger: { trigger: ref.current, start: 'top 95%', once: true },
      scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'power3.inOut'
    })
  }, [])
  return <div className="val-divider" ref={ref} />
}
