/**
 * API Response Types
 */

export interface ApiResponse<T = unknown> {
  message?: string
  errors?: Record<string, string[]>
  data?: T
}

