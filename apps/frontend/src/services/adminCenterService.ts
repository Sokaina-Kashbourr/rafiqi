import api from './api'
import type { Center } from '@/types/auth.types'

let centersCache: Center[] | null = null
let centersPromise: Promise<Center[]> | null = null

export const adminCenterService = {
  /**
   * Clear the centers cache
   */
  clearCache(): void {
    centersCache = null
    centersPromise = null
  },

  /**
   * Get all centers (admin only)
   */
  async getAllCenters(forceRefresh = false): Promise<Center[]> {
    if (centersCache && !forceRefresh) return centersCache
    if (centersPromise && !forceRefresh) return centersPromise

    centersPromise = api
      .get<Center[]>('/admin/centers')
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
    const response = await api.get<Center>(`/admin/centers/${id}`)
    return response.data
  },

  /**
   * Delete center
   */
  async deleteCenter(id: number): Promise<void> {
    await api.delete(`/admin/centers/${id}`)
    this.clearCache()
  },

  /**
   * Approve center
   */
  async approveCenter(id: number): Promise<void> {
    await api.post(`/admin/centers/${id}/approve`)
    this.clearCache()
  },

  /**
   * Block center
   */
  async blockCenter(id: number): Promise<void> {
    await api.post(`/admin/centers/${id}/block`)
    this.clearCache()
  },
}

