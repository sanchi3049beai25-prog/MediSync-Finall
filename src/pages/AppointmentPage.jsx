import AppointmentForm from '../components/AppointmentForm.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function AppointmentPage() {
  useDocumentTitle('Book an Appointment — MediSync')

  return <AppointmentForm />
}

export default AppointmentPage
