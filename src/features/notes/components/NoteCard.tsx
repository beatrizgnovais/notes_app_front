import { useState } from 'react'
import type { Note } from '../../../shared/types'
import styles from './NoteCard.module.css'

interface Props {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: number) => void
}

export function NoteCard({ note, onEdit, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(note.id)
    } else {
      setConfirmDelete(true)
    }
  }

  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <h2 className={styles.title}>{note.title}</h2>
        <p className={styles.content}>{note.content}</p>
      </div>
      <footer className={styles.footer}>
        <button className={styles.editBtn} onClick={() => onEdit(note)}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Editar
        </button>
        <button
          className={`${styles.deleteBtn} ${confirmDelete ? styles.deleteBtnConfirm : ''}`}
          onClick={handleDeleteClick}
          onBlur={() => setConfirmDelete(false)}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
          </svg>
          {confirmDelete ? 'Confirmar' : 'Deletar'}
        </button>
      </footer>
    </article>
  )
}
