import api from './api'
import type { Subject } from '@/types/subject.types'

let subjectsCache: Subject[] | null = null
let subjectsPromise: Promise<Subject[]> | null = null

export const adminSubjectService = {
  /**
   * Clear the subjects cache
   */
  clearCache(): void {
    subjectsCache = null
    subjectsPromise = null
  },

  /**
   * Get all subjects (admin only)
   */
  async getAllSubjects(forceRefresh = false): Promise<Subject[]> {
    if (subjectsCache && !forceRefresh) return subjectsCache
    if (subjectsPromise && !forceRefresh) return subjectsPromise

    subjectsPromise = api
      .get<{ subjects: Subject[] }>('/admin/subjects')
      .then((response) => {
        subjectsCache = response.data.subjects
        subjectsPromise = null
        return subjectsCache
      })
      .catch((error) => {
        subjectsPromise = null
        throw error
      })

    return subjectsPromise
  },

  /**
   * Get subject by ID
   */
  async getSubjectById(id: number): Promise<Subject> {
    const response = await api.get<{ data: Subject }>(`/admin/subjects/${id}`)
    return response.data.data
  },

  /**
   * Delete subject
   */
  async deleteSubject(id: number): Promise<void> {
    await api.delete(`/admin/subjects/${id}`)
    this.clearCache()
  },

  /**
   * Create subject
   */
  async createSubject(data: { name: string; stream: 'science' | 'literature' }): Promise<Subject> {
    const response = await api.post<{ data: Subject }>('/admin/subjects', data)
    this.clearCache()
    return response.data.data
  },

  /**
   * Update subject
   */
  async updateSubject(id: number, data: Partial<{ name: string; stream: 'science' | 'literature' }>): Promise<Subject> {
    const response = await api.put<{ data: Subject }>(`/admin/subjects/${id}`, data)
    this.clearCache()
    return response.data.data
  },
}

