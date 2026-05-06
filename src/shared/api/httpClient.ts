import axios, { AxiosError } from 'axios'
import type { ApiError } from '../types'

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000,
})

export function parseApiError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    const status = error.response?.status
    const data = error.response?.data

    if (status === 400) {
      return {
        message: data?.message ?? 'Dados inválidos. Verifique os campos.',
        errors: data?.errors,
        status,
      }
    }

    if (status === 404) {
      return {
        message: data?.message ?? 'Recurso não encontrado.',
        status,
      }
    }

    if (status === 409) {
      return {
        message: data?.message ?? 'E-mail já cadastrado.',
        status,
      }
    }

    if (!error.response) {
      return {
        message: 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.',
        status: 0,
      }
    }

    return {
      message: data?.message ?? 'Ocorreu um erro inesperado.',
      status,
    }
  }

  return { message: 'Ocorreu um erro desconhecido.' }
}
