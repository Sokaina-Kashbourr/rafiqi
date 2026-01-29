import api from './api'
import type { Subject } from '@/types/subject.types'

let subjectsCache: Subject[] | null = null
let subjectsPromise: Promise<Subject[]> | null = null

export const centerSubjectService = {
  /**
   * Clear the subjects cache
   */
  clearCache(): void {
    subjectsCache = null
    subjectsPromise = null
  },

  /**
   * Get all subjects (for center to select when creating courses)
   */
  async getAllSubjects(forceRefresh = false): Promise<Subject[]> {
    if (subjectsCache && !forceRefresh) return subjectsCache
    if (subjectsPromise && !forceRefresh) return subjectsPromise

    subjectsPromise = api
      .get<{ subjects: Subject[] }>('/center/subjects')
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
}

