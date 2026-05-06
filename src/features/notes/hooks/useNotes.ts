import { useState, useEffect, useCallback } from 'react'
import { notesService } from '../service/notesService'
import { parseApiError } from '../../../shared/api/httpClient'
import type { Note, CreateNoteInput, UpdateNoteInput } from '../../../shared/types'

export function useNotes(userId: number) {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadNotes = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await notesService.getNotesForUser(userId)
      setNotes(data)
    } catch (err) {
      setError(parseApiError(err).message)
    } finally {
      setIsLoading(false)
    }
  }, [userId])

  useEffect(() => {
    loadNotes()
  }, [loadNotes])

  const createNote = useCallback(
    async (input: Omit<CreateNoteInput, 'userId'>) => {
      const note = await notesService.createNote({ ...input, userId })
      setNotes((prev) => [note, ...prev])
      return note
    },
    [userId],
  )

  const updateNote = useCallback(async (id: number, input: UpdateNoteInput) => {
    const updated = await notesService.updateNote(id, input)
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)))
    return updated
  }, [])

  const deleteNote = useCallback(async (id: number) => {
    await notesService.deleteNote(id)
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }, [])

  return { notes, isLoading, error, loadNotes, createNote, updateNote, deleteNote }
}
