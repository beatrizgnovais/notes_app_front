import { describe, it, expect } from 'vitest'
import { notesService } from '../features/notes/service/notesService'
import type { Note } from '../shared/types'

const mockNotes: Note[] = [
  { id: 1, title: 'Nota 1', content: 'Conteúdo 1', userId: 1 },
  { id: 2, title: 'Nota 2', content: 'Conteúdo 2', userId: 2 },
  { id: 3, title: 'Nota 3', content: 'Conteúdo 3', userId: 1 },
  { id: 4, title: 'Nota 4', content: 'Conteúdo 4', userId: 3 },
]

describe('notesService.filterByUser', () => {
  it('retorna somente notas do usuário informado', () => {
    const result = notesService.filterByUser(mockNotes, 1)
    expect(result).toHaveLength(2)
    expect(result.every((n) => n.userId === 1)).toBe(true)
  })

  it('retorna array vazio se não houver notas do usuário', () => {
    const result = notesService.filterByUser(mockNotes, 99)
    expect(result).toHaveLength(0)
  })

  it('não muta o array original', () => {
    const original = [...mockNotes]
    notesService.filterByUser(mockNotes, 1)
    expect(mockNotes).toEqual(original)
  })
})
