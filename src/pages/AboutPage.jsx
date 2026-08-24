import About from '../components/About.jsx'
import Stats from '../components/Stats.jsx'
import { useEffect } from 'react'

function AboutPage() {
  useEffect(() => {
    document.title = 'About — MediSync'
  }, [])

  return (
    <div className="page-top-spacer">
      <About />
      <Stats />
    </div>
  )
}

export default AboutPage
