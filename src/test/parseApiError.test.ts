import { describe, it, expect } from 'vitest'
import { AxiosError } from 'axios'
import { parseApiError } from '../shared/api/httpClient'

function makeAxiosError(status: number, data: unknown): AxiosError {
  const error = new AxiosError('Error')
  error.response = {
    status,
    data,
    statusText: String(status),
    headers: {},
    config: {} as never,
  }
  return error
}

describe('parseApiError', () => {
  it('retorna mensagem e errors para status 400', () => {
    const err = makeAxiosError(400, {
      message: 'Dados inválidos',
      errors: { email: 'E-mail inválido' },
    })
    const result = parseApiError(err)
    expect(result.status).toBe(400)
    expect(result.errors?.email).toBe('E-mail inválido')
  })

  it('retorna mensagem padrão para status 404', () => {
    const err = makeAxiosError(404, {})
    const result = parseApiError(err)
    expect(result.status).toBe(404)
    expect(result.message).toBe('Recurso não encontrado.')
  })

  it('retorna mensagem padrão para status 409', () => {
    const err = makeAxiosError(409, {})
    const result = parseApiError(err)
    expect(result.status).toBe(409)
    expect(result.message).toBe('E-mail já cadastrado.')
  })

  it('retorna mensagem de conexão quando não há response', () => {
    const err = new AxiosError('Network Error')
    const result = parseApiError(err)
    expect(result.status).toBe(0)
    expect(result.message).toContain('servidor')
  })

  it('lida com erros desconhecidos', () => {
    const result = parseApiError(new Error('algo inesperado'))
    expect(result.message).toBeTruthy()
  })
})
