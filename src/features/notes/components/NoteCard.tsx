import { useState } from 'react'
import type { Note } from '../../../shared/types'
import styles from './NoteCard.module.css'

interface Props {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: number) => void
  onDownload: (id: number) => Promise<void>
}

export function NoteCard({ note, onEdit, onDelete, onDownload }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(note.id)
    } else {
      setConfirmDelete(true)
    }
  }

  const handleDownloadClick = async () => {
    setIsDownloading(true)
    try {
      await onDownload(note.id)
    } finally {
      setIsDownloading(false)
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
          className={styles.downloadBtn}
          onClick={handleDownloadClick}
          disabled={isDownloading}
          title="Baixar PDF"
        >
          {isDownloading ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={styles.spinning}>
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <polyline points="9 15 12 18 15 15" />
            </svg>
          )}
          PDF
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
