import axios from 'axios'

export const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

export interface AdminProfile {
  email: string
  displayName: string | null
  avatarUrl: string | null
}

export interface AdminProduct {
  _id: string
  name: string
  description: string
  category: string
  price: number
  stock: number
  imageUrl: string
  createdAt: string
}

export function getAdminApiError(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data.message ?? fallback
  }

  return fallback
}
