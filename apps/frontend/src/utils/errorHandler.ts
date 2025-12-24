import { AxiosError } from 'axios'
import type { ApiResponse } from '@/types'

export const handleApiError = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const { status, data } = error.response || {}

    if (data && typeof data === 'object' && 'message' in data) {
      return (data as ApiResponse<unknown>).message || 'An error occurred'
    }

    switch (status) {
      case 401:
        return 'Unauthorized. Please login again.'
      case 403:
        return 'You do not have permission to perform this action.'
      case 404:
        return 'Resource not found.'
      case 422:
        return 'Validation error. Please check your input.'
      case 500:
        return 'Server error. Please try again later.'
      default:
        return error.message || 'An error occurred.'
    }
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'An unexpected error occurred.'
}

export const extractValidationErrors = (
  error: unknown
): Record<string, string[]> => {
  if (error instanceof AxiosError) {
    const { data } = error.response || {}
    if (data && typeof data === 'object' && 'errors' in data) {
      return (data as ApiResponse<unknown>).errors || {}
    }
  }
  return {}
}

