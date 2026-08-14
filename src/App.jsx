// src/App.jsx
// Root component. Wraps everything in the AppProvider so all
// components have access to global state via useApp().

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { SubjectsProvider } from './features/subjects/SubjectsContext'
import Shell from './components/layout/Shell'
import Today from './components/screens/Today/Today'
import Journal from './components/screens/Journal/Journal'
import Planner from './components/screens/Planner/Planner'
import Projects from './components/screens/Projects/Projects'
import Subjects from './components/screens/Subjects/Subjects'
import Attendance from './components/screens/Attendance/Attendance'
import Portfolio from './components/screens/Portfolio/Portfolio'
import NotFound from './components/screens/NotFound/NotFound'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <SubjectsProvider>
          <Routes>
          <Route path="/" element={<Navigate to="/parent/today" replace />} />
          <Route path="/parent" element={<Shell />}>
            <Route index element={<Navigate to="today" replace />} />
            <Route path="today" element={<Today />} />
            <Route path="planner" element={<Planner />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:projectId" element={<Projects />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="subjects/:subjectId" element={<Subjects />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="journal" element={<Journal />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="*" element={<NotFound />} />
          </Routes>
        </SubjectsProvider>
      </AppProvider>
    </BrowserRouter>
  )
}
