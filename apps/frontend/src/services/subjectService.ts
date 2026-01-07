import api from './api'
import type { Subject } from '@/types'

export interface SubjectWithChapters extends Subject {
  chapters?: ChapterResponse[]
  chapters_count?: number
}

let subjectsCache: SubjectWithChapters[] | null = null
let subjectsPromise: Promise<SubjectWithChapters[]> | null = null

interface ChapterResponse {
  id: number
  title: string
  name?: string // We'll map title to name
  description?: string
  subject_id: number
  order: number
  videoUrl?: string
  video_url?: string
}

export const subjectService = {
  /**
   * Clear the subjects cache (useful when user logs out or switches accounts)
   */
  clearCache(): void {
    subjectsCache = null
    subjectsPromise = null
  },

  /**
   * Get all subjects for the authenticated student's stream
   */
  async getAllSubjects(forceRefresh = false): Promise<SubjectWithChapters[]> {
    if (forceRefresh) {
      this.clearCache()
    }

    if (subjectsCache) return subjectsCache
    if (subjectsPromise) return subjectsPromise

    subjectsPromise = api.get<SubjectWithChapters[]>('/student/subjects').then((response) => {
      subjectsCache = response.data
      subjectsPromise = null
      return subjectsCache
    }).catch((error) => {
      subjectsPromise = null
      throw error
    })

    return subjectsPromise
  },

  /**
   * Get a single subject with its chapters
   */
  async getSubjectById(id: number): Promise<SubjectWithChapters> {
    const response = await api.get<any>(`/student/subjects/${id}`)
    
    const data: SubjectWithChapters = {
      ...response.data,
      chapters_count: response.data.chapters?.length || 0,
    }
    
    // Transform chapters: map title to name for frontend compatibility
    if (response.data.chapters && Array.isArray(response.data.chapters)) {
      data.chapters = response.data.chapters.map((chapter: any) => ({
        ...chapter,
        name: chapter.title || chapter.name || '',
      }))
    }
    
    return data
  },

  /**
   * Get subjects with chapter counts for listing
   */
  async getSubjectsWithCounts(): Promise<SubjectWithChapters[]> {
    const subjects = await this.getAllSubjects()
    return subjects.map((subject) => ({
            ...subject,
      chapters_count: subject.chapters_count ?? 0,
    }))
  },
}
