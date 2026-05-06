import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { useAuth } from '../features/auth/store/AuthContext'
import { AuthLayout } from './AuthLayout'
import { Button } from '../shared/ui'
import type { ApiError } from '../shared/types'
import styles from './AuthPage.module.css'

const schema = z.object({
  email: z.string().min(1, 'E-mail obrigatório').email('E-mail inválido'),
  password: z.string().min(1, 'Senha obrigatória'),
})

type FormData = z.infer<typeof schema>

export function LoginPage() {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      await login(data)
      toast.success('Bem-vindo de volta!')
      navigate('/notes')
    } catch (err) {
      const apiErr = err as ApiError
      toast.error(apiErr.message ?? 'Erro ao entrar.')
    }
  }

  return (
    <AuthLayout>
      <div className={styles.header}>
        <div className={styles.logo} aria-hidden="true">N</div>
        <h1 className={styles.title}>Entrar</h1>
        <p className={styles.subtitle}>Acesse suas notas</p>
      </div>

      <div className={styles.provisionalBadge}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        Modo provisório — a senha não é verificada no servidor
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            {...register('email')}
          />
          {errors.email && <span className={styles.errorMsg}>{errors.email.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Sua senha"
            autoComplete="current-password"
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            {...register('password')}
          />
          {errors.password && <span className={styles.errorMsg}>{errors.password.message}</span>}
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          Entrar
        </Button>
      </form>

      <p className={styles.footer}>
        Não tem conta?{' '}
        <Link to="/register">Criar conta</Link>
      </p>
    </AuthLayout>
  )
}
