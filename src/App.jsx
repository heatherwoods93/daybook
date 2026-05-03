// src/App.jsx
// Root component. Wraps everything in the AppProvider so all
// components have access to global state via useApp().

import { AppProvider } from './context/AppContext'
import Shell from './components/layout/Shell'
import './App.css'

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
