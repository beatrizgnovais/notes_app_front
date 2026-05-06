import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import type { User, CreateUserInput, LoginInput } from '../../../shared/types'
import { usersApi } from '../../../shared/api/usersApi'
import { parseApiError } from '../../../shared/api/httpClient'

const SESSION_KEY = 'notes_app_current_user'

interface AuthContextValue {
  currentUser: User | null
  isLoading: boolean
  register: (input: CreateUserInput) => Promise<void>
  login: (input: LoginInput) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function loadUserFromStorage(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(loadUserFromStorage)
  const [isLoading, setIsLoading] = useState(false)

  const persist = (user: User) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    setCurrentUser(user)
  }

  const register = useCallback(async (input: CreateUserInput) => {
    setIsLoading(true)
    try {
      const user = await usersApi.createUser(input)
      persist(user)
    } catch (err) {
      const parsed = parseApiError(err)
      throw parsed
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = useCallback(async (input: LoginInput) => {
    setIsLoading(true)
    try {
      const users = await usersApi.listUsers()
      const found = users.find((u) => u.email === input.email)
      if (!found) {
        throw { message: 'Usuário não encontrado. Verifique o e-mail informado.' }
      }
      // Provisional: password validation is visual-only (no real backend auth)
      persist(found)
    } catch (err) {
      if ((err as { message?: string }).message) throw err
      const parsed = parseApiError(err)
      throw parsed
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setCurrentUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ currentUser, isLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
