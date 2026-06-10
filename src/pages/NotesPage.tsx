import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../features/auth/store/AuthContext'
import { useNotes } from '../features/notes/hooks/useNotes'
import { notesService } from '../features/notes/service/notesService'
import { NoteCard } from '../features/notes/components/NoteCard'
import { NoteFormModal } from '../features/notes/components/NoteFormModal'
import { Button, EmptyState, Spinner } from '../shared/ui'
import type { Note } from '../shared/types'
import styles from './NotesPage.module.css'

export function NotesPage() {
  const { currentUser, logout } = useAuth()
  const { notes, isLoading, error, createNote, updateNote, deleteNote } = useNotes(
    currentUser!.id,
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [saving, setSaving] = useState(false)

  const openCreate = () => {
    setEditingNote(null)
    setModalOpen(true)
  }

  const openEdit = (note: Note) => {
    setEditingNote(note)
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const handleFormSubmit = async (data: { title: string; content: string }) => {
    setSaving(true)
    try {
      if (editingNote) {
        await updateNote(editingNote.id, data)
        toast.success('Nota atualizada!')
      } else {
        await createNote(data)
        toast.success('Nota criada!')
      }
      closeModal()
    } catch {
      toast.error('Erro ao salvar nota.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteNote(id)
      toast.success('Nota removida.')
    } catch {
      toast.error('Erro ao remover nota.')
    }
  }

  const handleDownloadPdf = async (id: number) => {
    try {
      await notesService.downloadPdf(id)
      toast.success('PDF baixado com sucesso!')
    } catch {
      toast.error('Erro ao gerar PDF. Nota não encontrada.')
    }
  }

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>N</span>
          <span className={styles.logoText}>Notes</span>
        </div>

        <div className={styles.headerRight}>
          <div className={styles.userBadge}>
            <div className={styles.avatar}>{currentUser!.email[0].toUpperCase()}</div>
            <span className={styles.email}>{currentUser!.email}</span>
          </div>
          <Link to="/login" className={styles.logoutBtn} onClick={logout}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sair
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.toolbar}>
          <div>
            <h1 className={styles.pageTitle}>Minhas notas</h1>
            {!isLoading && (
              <p className={styles.count}>
                {notes.length === 0
                  ? 'Nenhuma nota ainda'
                  : `${notes.length} ${notes.length === 1 ? 'nota' : 'notas'}`}
              </p>
            )}
          </div>
          <Button onClick={openCreate}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nova nota
          </Button>
        </div>

        {isLoading ? (
          <div className={styles.loadingState}>
            <Spinner size={24} />
          </div>
        ) : error ? (
          <div className={styles.errorState}>
            <p>{error}</p>
          </div>
        ) : notes.length === 0 ? (
          <EmptyState
            title="Nenhuma nota ainda"
            description="Crie sua primeira nota para começar."
          />
        ) : (
          <div className={styles.grid}>
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openEdit}
                onDelete={handleDelete}
                onDownload={handleDownloadPdf}
              />
            ))}
          </div>
        )}
      </main>

      <NoteFormModal
        note={editingNote}
        isOpen={modalOpen}
        isLoading={saving}
        onClose={closeModal}
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
