import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { Note } from '../../../shared/types'
import { Button } from '../../../shared/ui'
import styles from './NoteFormModal.module.css'

const schema = z.object({
  title: z
    .string()
    .min(1, 'Título obrigatório')
    .max(120, 'Título deve ter no máximo 120 caracteres'),
  content: z.string().min(1, 'Conteúdo obrigatório'),
})

type FormData = z.infer<typeof schema>

interface Props {
  note?: Note | null
  isOpen: boolean
  isLoading: boolean
  onClose: () => void
  onSubmit: (data: FormData) => Promise<void>
}

export function NoteFormModal({ note, isOpen, isLoading, onClose, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (isOpen) {
      reset({ title: note?.title ?? '', content: note?.content ?? '' })
    }
  }, [isOpen, note, reset])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <header className={styles.header}>
          <h2 className={styles.title}>{note ? 'Editar nota' : 'Nova nota'}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Fechar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="note-title" className={styles.label}>Título</label>
            <input
              id="note-title"
              type="text"
              placeholder="Título da nota"
              autoFocus
              className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
              {...register('title')}
            />
            {errors.title && <span className={styles.errorMsg}>{errors.title.message}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="note-content" className={styles.label}>Conteúdo</label>
            <textarea
              id="note-content"
              placeholder="Escreva sua nota aqui..."
              rows={6}
              className={`${styles.textarea} ${errors.content ? styles.inputError : ''}`}
              {...register('content')}
            />
            {errors.content && <span className={styles.errorMsg}>{errors.content.message}</span>}
          </div>

          <div className={styles.actions}>
            <Button variant="ghost" type="button" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" isLoading={isLoading}>
              {note ? 'Salvar alterações' : 'Criar nota'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
