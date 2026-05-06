import { Navigate } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export function ProtectedRoute({ children }: Props) {
  const { currentUser } = useAuth()
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}
