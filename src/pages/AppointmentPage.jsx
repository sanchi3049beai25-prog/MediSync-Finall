import AppointmentForm from '../components/AppointmentForm.jsx'
import { useEffect } from 'react'

function AppointmentPage() {
  useEffect(() => {
    document.title = 'Book an Appointment — MediSync'
  }, [])

  return <AppointmentForm />
}

export default AppointmentPage
