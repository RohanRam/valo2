import { useEffect, useRef } from 'react'

export default function Loader({ onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      ref.current?.classList.add('gone')
      setTimeout(onDone, 550)
    }, 2000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className="loader" ref={ref}>
      <div className="loader-logo glitch" data-text="ROHAN RAM">
        ROHAN <span>RAM</span>
      </div>
      <div className="loader-bar">
        <div className="loader-bar-fill" />
      </div>
      <div className="loader-text">Initializing Portfolio...</div>
    </div>
  )
}
