import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LandingPage } from './pages/LandingPage'
import { Dashboard } from './pages/Dashboard'
import { ProjectEditor } from './pages/ProjectEditor'
import { useAuthStore } from './stores/authStore'

function App() {
  const { user } = useAuthStore()

  return (
    <div className="min-h-screen bg-bg">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/dashboard"
          element={
            <AppShell variant="dashboard">
              <Dashboard />
            </AppShell>
          }
        />
        <Route
          path="/project/:id"
          element={
            <AppShell variant="dashboard">
              <ProjectEditor />
            </AppShell>
          }
        />
      </Routes>
    </div>
  )
}

export default App