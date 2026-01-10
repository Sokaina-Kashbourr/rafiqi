import api from './api'
import type { Chapter, Subject, Question } from '@/types'

export interface ChapterResponse {
  id: number
  title: string
  name?: string
  description?: string
  subject_id: number
  subject?: Subject
  order: number
  videoUrl?: string
  video_url?: string
  questions?: Question[]
}

export interface ChapterWithSubject extends Chapter {
  description?: string
  subject?: Subject
  questions?: Question[]
}

let chaptersCache: ChapterWithSubject[] | null = null
let chaptersPromise: Promise<ChapterWithSubject[]> | null = null

export const chapterService = {
  /**
   * Clear the chapters cache (useful when user logs out or switches accounts)
   */
  clearCache(): void {
    chaptersCache = null
    chaptersPromise = null
  },

  /**
   * Get a single chapter by ID with subject and questions
   */
  async getChapterById(id: number): Promise<ChapterWithSubject> {
    const response = await api.get<ChapterResponse>(`/student/chapters/${id}`)
    
    // Transform: map title to name for frontend compatibility
    const chapter: ChapterWithSubject = {
      id: response.data.id,
      name: response.data.title || response.data.name || '',
      description: response.data.description,
      subject_id: response.data.subject_id || response.data.subject?.id || 0,
      subject: response.data.subject,
      questions: response.data.questions || [],
    }
    
    return chapter
  },

  /**
   * Get all chapters for all subjects (helper method)
   */
  async getAllChapters(forceRefresh = false): Promise<ChapterWithSubject[]> {
    if (forceRefresh) {
      this.clearCache()
    }

    if (chaptersCache) return chaptersCache
    if (chaptersPromise) return chaptersPromise

    chaptersPromise = api.get<ChapterResponse[]>('/student/chapters')
      .then((response) => {
        chaptersCache = response.data.map((ch) => ({
            id: ch.id,
            name: ch.title || ch.name || '',
            description: ch.description || '',
          subject_id: ch.subject_id,
          subject: ch.subject,
          questions: ch.questions || [],
        }))
        chaptersPromise = null
        return chaptersCache
      })
      .catch((error) => {
        chaptersPromise = null
        throw error
      })

    return chaptersPromise
  },
}
