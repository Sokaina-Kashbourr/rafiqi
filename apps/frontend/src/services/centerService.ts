import api from './api'
import type { Center } from '@/types/course.types'

let centersCache: Center[] | null = null
let centersPromise: Promise<Center[]> | null = null

export const centerService = {
  /**
   * Clear the centers cache (useful when user logs out or switches accounts)
   */
  clearCache(): void {
    centersCache = null
    centersPromise = null
  },

  /**
   * Get all centers
   * Caches the base list (no search). Search queries bypass cache.
   */
  async getAllCenters(search?: string, forceRefresh = false): Promise<Center[]> {
    // If searching, always fetch fresh data
    if (search) {
      const params = { search }
      const response = await api.get<Center[]>('/student/centers', { params })
      return response.data
    }

    // For base list, use cache
    if (centersCache && !forceRefresh) return centersCache
    if (centersPromise && !forceRefresh) return centersPromise

    centersPromise = api.get<Center[]>('/student/centers')
      .then((response) => {
        centersCache = response.data
        centersPromise = null
        return centersCache
      })
      .catch((error) => {
        centersPromise = null
        throw error
      })

    return centersPromise
  },

  /**
   * Get center by ID
   */
  async getCenterById(id: number): Promise<Center> {
    const response = await api.get<Center>(`/student/centers/${id}`)
    return response.data
  },
}
