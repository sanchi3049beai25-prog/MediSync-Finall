import Departments from '../components/Departments.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function DepartmentsPage() {
  useDocumentTitle('Departments — MediSync')

  return (
    <div className="page-top-spacer">
      <Departments />
    </div>
  )
}

export default DepartmentsPage
