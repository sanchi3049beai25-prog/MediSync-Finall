import Hero from '../components/Hero.jsx'
import QuickActions from '../components/QuickActions.jsx'
import Stats from '../components/Stats.jsx'
import About from '../components/About.jsx'
import Departments from '../components/Departments.jsx'
import Doctors from '../components/Doctors.jsx'
import Testimonials from '../components/Testimonials.jsx'
import PatientApp from '../components/PatientApp.jsx'
import { useEffect } from 'react'

function Home() {
  // useEffect + DOM manipulation: sets the browser tab title directly via
  // the native document.title property whenever this page is shown.
  useEffect(() => {
    document.title = 'MediSync — Smart Hospital Management'
  }, [])

  return (
    <>
      <Hero />
      <QuickActions />
      <Stats />
      <About preview />
      <Departments preview />
      <Doctors preview />
      <Testimonials />
      <PatientApp />
    </>
  )
}

export default Home
