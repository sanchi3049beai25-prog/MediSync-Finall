import About from '../components/About.jsx'
import Stats from '../components/Stats.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function AboutPage() {
  useDocumentTitle('About — MediSync')

  return (
    <div className="page-top-spacer">
      <About />
      <Stats />
    </div>
  )
}

export default AboutPage
