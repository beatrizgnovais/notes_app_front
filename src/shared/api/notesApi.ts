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

  async downloadNotePdf(id: number): Promise<void> {
    const response = await httpClient.get(`/notes/${id}/pdf`, {
      responseType: 'blob',
    })
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.download = `nota-${id}.pdf`
    link.click()
    window.URL.revokeObjectURL(url)
  },
}
