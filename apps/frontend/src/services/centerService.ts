import api from './api'
import type { Center } from '@/types/course.types'

export const centerService = {
  /**
   * Get all centers
   */
  async getAllCenters(search?: string): Promise<Center[]> {
    const params = search ? { search } : {}
    const response = await api.get<Center[]>('/student/centers', { params })
    return response.data
  },

  /**
   * Get center by ID
   */
  async getCenterById(id: number): Promise<Center> {
    const response = await api.get<Center>(`/student/centers/${id}`)
    return response.data
  },
}
