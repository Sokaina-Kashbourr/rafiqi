import api from './api'
import type { Result } from '@/types/quiz.types'

export const resultService = {
  /**
   * Get result by ID
   */
  async getResultById(id: number): Promise<Result> {
    const response = await api.get<Result>(`/student/results/${id}`)
    return response.data
  },

  /**
   * Get all results for the authenticated student
   */
  async getAllResults(): Promise<Result[]> {
    const response = await api.get<Result[]>('/student/results')
    return response.data
  },
}
