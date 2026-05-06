export interface User {
  id: number
  email: string
}

export interface CreateUserInput {
  email: string
  password: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface Note {
  id: number
  title: string
  content: string
  userId: number
}

export interface CreateNoteInput {
  title: string
  content: string
  userId: number
}

export interface UpdateNoteInput {
  title: string
  content: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string>
  status?: number
}
