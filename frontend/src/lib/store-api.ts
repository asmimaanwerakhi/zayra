import axios from 'axios'
import { apiBaseUrl } from './admin-api'

export const storeApi = axios.create({ baseURL: apiBaseUrl })

export interface StoreProduct {
  _id: string
  name: string
  price: number
  salePrice: number | null
  saleStartsAt: string | null
  saleEndsAt: string | null
  tags: ('new-arrival' | 'sale')[]
  imageUrl: string
}

export function getStoreApiError(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data.message ?? 'Could not load products. Please try again.'
  }

  return 'Could not load products. Please try again.'
}
