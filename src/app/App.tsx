import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '../features/auth/store/AuthContext'
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute'
import { RegisterPage } from '../pages/RegisterPage'
import { LoginPage } from '../pages/LoginPage'
import { NotesPage } from '../pages/NotesPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/notes"
            element={
              <ProtectedRoute>
                <NotesPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1e1e24',
            color: '#f0f0f4',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '14px',
            fontFamily: "'DM Sans', sans-serif",
          },
          success: {
            iconTheme: { primary: '#34d399', secondary: '#1e1e24' },
          },
          error: {
            iconTheme: { primary: '#f87171', secondary: '#1e1e24' },
          },
        }}
      />
    </AuthProvider>
  )
}
