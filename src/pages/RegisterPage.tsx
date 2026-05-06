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
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

type FormData = z.infer<typeof schema>

export function RegisterPage() {
  const { register: authRegister, isLoading } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      await authRegister(data)
      toast.success('Conta criada com sucesso!')
      navigate('/notes')
    } catch (err) {
      const apiErr = err as ApiError
      if (apiErr.status === 409) {
        setError('email', { message: 'E-mail já cadastrado.' })
      } else if (apiErr.errors) {
        Object.entries(apiErr.errors).forEach(([field, msg]) => {
          setError(field as keyof FormData, { message: msg })
        })
      } else {
        toast.error(apiErr.message ?? 'Erro ao criar conta.')
      }
    }
  }

  return (
    <AuthLayout>
      <div className={styles.header}>
        <div className={styles.logo} aria-hidden="true">N</div>
        <h1 className={styles.title}>Criar conta</h1>
        <p className={styles.subtitle}>Comece a organizar suas notas agora</p>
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
            placeholder="Mínimo 6 caracteres"
            autoComplete="new-password"
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            {...register('password')}
          />
          {errors.password && <span className={styles.errorMsg}>{errors.password.message}</span>}
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          Criar conta
        </Button>
      </form>

      <p className={styles.footer}>
        Já tem uma conta?{' '}
        <Link to="/login">Entrar</Link>
      </p>
    </AuthLayout>
  )
}
