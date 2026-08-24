import Doctors from '../components/Doctors.jsx'
import { useEffect } from 'react'

function DoctorsPage() {
  useEffect(() => {
    document.title = 'Our Doctors — MediSync'
  }, [])

  return (
    <div className="page-top-spacer">
      <Doctors />
    </div>
  )
}

export default DoctorsPage
