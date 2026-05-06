import { httpClient } from '../api/httpClient'
import type { User, CreateUserInput } from '../types'

export const usersApi = {
  async createUser(input: CreateUserInput): Promise<User> {
    const { data } = await httpClient.post<User>('/users', input)
    return data
  },

  async listUsers(): Promise<User[]> {
    const { data } = await httpClient.get<User[]>('/users')
    return data
  },

  async getUserById(id: number): Promise<User> {
    const { data } = await httpClient.get<User>(`/users/${id}`)
    return data
  },

  async updateUser(id: number, input: Partial<CreateUserInput>): Promise<User> {
    const { data } = await httpClient.put<User>(`/users/${id}`, input)
    return data
  },

  async deleteUser(id: number): Promise<void> {
    await httpClient.delete(`/users/${id}`)
  },
}
