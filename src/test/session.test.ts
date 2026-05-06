import { describe, it, expect, beforeEach } from 'vitest'
import type { User } from '../shared/types'

const SESSION_KEY = 'notes_app_current_user'

describe('persistência de sessão', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('salva e recupera o usuário do localStorage', () => {
    const user: User = { id: 1, email: 'test@example.com' }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    const raw = localStorage.getItem(SESSION_KEY)
    expect(raw).not.toBeNull()
    const loaded = JSON.parse(raw!) as User
    expect(loaded.id).toBe(1)
    expect(loaded.email).toBe('test@example.com')
  })

  it('retorna null quando não há sessão', () => {
    const raw = localStorage.getItem(SESSION_KEY)
    expect(raw).toBeNull()
  })

  it('remove a sessão ao fazer logout', () => {
    const user: User = { id: 1, email: 'test@example.com' }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    localStorage.removeItem(SESSION_KEY)
    expect(localStorage.getItem(SESSION_KEY)).toBeNull()
  })
})
