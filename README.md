# MediSync — Smart Hospital Management (with routing)

React + Vite app for MediSync, using `react-router-dom` for real client-side routing
instead of scroll-anchors.

## Routes

| Path            | Page                                              |
|------------------|---------------------------------------------------|
| `/`              | Home — hero, quick actions, stats, previews of about/departments/doctors, testimonials, patient app |
| `/departments`   | Full departments/specialities grid                |
| `/doctors`       | Full doctors grid                                 |
| `/appointment`   | Appointment booking form                          |
| `/about`         | Full "Why MediSync" section + stats                |
| any other path   | 404 page                                          |

## Run it

```bash
npm install
npm run dev
```

## Structure

```
src/
  main.jsx              -> wraps <App /> in <BrowserRouter>
  App.jsx                -> <Routes> definitions
  components/
    Layout.jsx            -> shared Navbar + Footer wrapper (<Outlet />), scrolls to top on route change
    Navbar.jsx             -> uses <NavLink> / <Link>, highlights the active route
    Hero.jsx, QuickActions.jsx, Stats.jsx, About.jsx, Departments.jsx,
    Doctors.jsx, AppointmentForm.jsx, Testimonials.jsx, PatientApp.jsx, Footer.jsx
  pages/
    Home.jsx              -> assembles preview sections
    DepartmentsPage.jsx, DoctorsPage.jsx, AppointmentPage.jsx, AboutPage.jsx
    NotFound.jsx           -> 404 page
```

`About` and `Departments` and `Doctors` accept a `preview` prop — on the Home page
they render a shortened version with a "View all" link; on their own page they
render everything.

## React concepts used (intentionally kept to this list)

- **JSX** — every component's markup
- **Functional components** — no class components anywhere
- **Props** — e.g. `<About preview />` vs `<About />`
- **State** — `useState` in `Navbar.jsx` (menu open/close) and `AppointmentForm.jsx` (form fields)
- **useEffect** — sets `document.title` per page, and focuses the name field in the appointment form
- **Routing** — `react-router-dom`: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `Outlet`
- **DOM manipulation** — `document.title = ...` and `document.getElementById('patient-name').focus()`, both called directly from inside `useEffect`

No `useRef`, no custom hooks, no `useContext`/`useReducer`, and no state-management
libraries are used — everything is deliberately built with just the topics above.


## Notes

- Images load from Unsplash at runtime — no binary assets bundled.
- The appointment form only updates local React state (`AppointmentForm.jsx`) —
  wire `handleSubmit` to a real API when ready.
- To deploy this with routing working correctly on a static host, make sure your
  host redirects all paths to `index.html` (e.g. Vercel/Netlify SPA rewrite rules),
  otherwise refreshing `/doctors` directly will 404 at the server level.
