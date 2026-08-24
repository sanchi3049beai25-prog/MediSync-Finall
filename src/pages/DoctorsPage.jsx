import Doctors from '../components/Doctors.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function DoctorsPage() {
  useDocumentTitle('Our Doctors — MediSync')

  return (
    <div className="page-top-spacer">
      <Doctors />
    </div>
  )
}

export default DoctorsPage
