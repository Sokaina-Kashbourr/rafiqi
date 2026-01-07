import api from './api'
import type { Result } from '@/types/quiz.types'

let resultsCache: Result[] | null = null
let resultsPromise: Promise<Result[]> | null = null

export const resultService = {
  /**
   * Clear the results cache (useful when user logs out or switches accounts)
   */
  clearCache(): void {
    resultsCache = null
    resultsPromise = null
  },

  /**
   * Get result by ID
   */
  async getResultById(id: number): Promise<Result> {
    const response = await api.get<Result>(`/student/results/${id}`)
    return response.data
  },

  /**
   * Get all results for the authenticated student
   * Uses in‑memory cache and promise deduplication to avoid duplicate requests
   */
  async getAllResults(forceRefresh = false): Promise<Result[]> {
    if (!forceRefresh && resultsCache) return resultsCache
    if (!forceRefresh && resultsPromise) return resultsPromise

    resultsPromise = api
      .get<Result[]>('/student/results')
      .then((response) => {
        resultsCache = response.data
        resultsPromise = null
        return resultsCache
      })
      .catch((error) => {
        resultsPromise = null
        throw error
      })

    return resultsPromise
  },
}

