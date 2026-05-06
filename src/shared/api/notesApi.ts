import { httpClient } from '../api/httpClient'
import type { Note, CreateNoteInput, UpdateNoteInput } from '../types'

export const notesApi = {
  async createNote(input: CreateNoteInput): Promise<Note> {
    const { data } = await httpClient.post<Note>('/notes', input)
    return data
  },

  async listNotes(): Promise<Note[]> {
    const { data } = await httpClient.get<Note[]>('/notes')
    return data
  },

  async getNoteById(id: number): Promise<Note> {
    const { data } = await httpClient.get<Note>(`/notes/${id}`)
    return data
  },

  async updateNote(id: number, input: UpdateNoteInput): Promise<Note> {
    const { data } = await httpClient.put<Note>(`/notes/${id}`, input)
    return data
  },

  async deleteNote(id: number): Promise<void> {
    await httpClient.delete(`/notes/${id}`)
  },
}
