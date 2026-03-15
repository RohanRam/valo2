import { useState, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import Cursor   from './components/Cursor'
import Loader   from './components/Loader'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Skills   from './components/Skills'
import Projects from './components/Projects'
import Contact  from './components/Contact'
import Divider  from './components/Divider'
import Footer   from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Removed custom smooth scroll for better performance
  }, [])

  return (
    <>
      <Cursor />
      <Loader onDone={() => setLoaded(true)} />
      <Navbar />
      <Hero animate={loaded} />
      <Divider />
      <About />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <Contact />
      <Footer />
    </>
  )
}
