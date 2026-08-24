import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import DepartmentsPage from './pages/DepartmentsPage.jsx'
import DoctorsPage from './pages/DoctorsPage.jsx'
import AppointmentPage from './pages/AppointmentPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFound from './pages/NotFound.jsx'

// ROUTING: <Routes> matches the current URL against each <Route>'s path and
// renders that page. <Layout> is the parent route — it renders the shared
// Navbar/Footer plus an <Outlet /> where the matched child page appears.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="departments" element={<DepartmentsPage />} />
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="appointment" element={<AppointmentPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
