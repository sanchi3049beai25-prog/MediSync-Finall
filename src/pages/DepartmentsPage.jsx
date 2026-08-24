import Departments from '../components/Departments.jsx'
import { useEffect } from 'react'

function DepartmentsPage() {
  useEffect(() => {
    document.title = 'Departments — MediSync'
  }, [])

  return (
    <div className="page-top-spacer">
      <Departments />
    </div>
  )
}

export default DepartmentsPage
