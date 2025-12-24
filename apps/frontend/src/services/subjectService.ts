import api from './api'
import type { Subject } from '@/types'

export interface SubjectWithChapters extends Subject {
  chapters?: ChapterResponse[]
  chapters_count?: number
}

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
   * Get all subjects for the authenticated student's stream
   */
  async getAllSubjects(): Promise<Subject[]> {
    const response = await api.get<Subject[]>('/student/subjects')
    return response.data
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
    
    // For each subject, get chapter count
    const subjectsWithCounts = await Promise.all(
      subjects.map(async (subject) => {
        try {
          const subjectWithChapters = await this.getSubjectById(subject.id)
          return {
            ...subject,
            chapters_count: subjectWithChapters.chapters_count || 0,
          }
        } catch (error) {
          console.error(`Error fetching chapters for subject ${subject.id}:`, error)
          return {
            ...subject,
            chapters_count: 0,
          }
        }
      })
    )
    
    return subjectsWithCounts
  },
}
