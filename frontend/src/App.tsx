import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import { AppLayout } from './components/AppLayout'
import { AuthPage } from './pages/AuthPage'
import { DashboardPage } from './pages/DashboardPage'
import { PromptDetailPage } from './pages/PromptDetailPage'
import { PromptFormPage } from './pages/PromptFormPage'
import { PromptListPage } from './pages/PromptListPage'
import { TagsPage } from './pages/TagsPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" replace />
}

function GuestRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth()
  return token ? <Navigate to="/dashboard" replace /> : children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestRoute><AuthPage mode="login" /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><AuthPage mode="register" /></GuestRoute>} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="prompts" element={<PromptListPage />} />
        <Route path="prompts/new" element={<PromptFormPage />} />
        <Route path="prompts/:id" element={<PromptDetailPage />} />
        <Route path="prompts/:id/edit" element={<PromptFormPage />} />
        <Route path="favorites" element={<PromptListPage favoriteOnly />} />
        <Route path="tags" element={<TagsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
