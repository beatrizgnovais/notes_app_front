import { notesApi } from '../../../shared/api/notesApi'
import type { Note, CreateNoteInput, UpdateNoteInput } from '../../../shared/types'

export const notesService = {
  async getNotesForUser(userId: number): Promise<Note[]> {
    const all = await notesApi.listNotes()
    return all.filter((n) => n.userId === userId)
  },

  async createNote(input: CreateNoteInput): Promise<Note> {
    return notesApi.createNote(input)
  },

  async updateNote(id: number, input: UpdateNoteInput): Promise<Note> {
    return notesApi.updateNote(id, input)
  },

  async deleteNote(id: number): Promise<void> {
    return notesApi.deleteNote(id)
  },

  async downloadPdf(id: number): Promise<void> {
    return notesApi.downloadNotePdf(id)
  },

  filterByUser(notes: Note[], userId: number): Note[] {
    return notes.filter((n) => n.userId === userId)
  },
}
