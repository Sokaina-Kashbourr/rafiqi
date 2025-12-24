import api from './api'
import type { Chapter, Subject } from '@/types'

export interface ChapterResponse {
  id: number
  title: string
  name?: string // We'll map title to name
  description?: string
  subject_id: number
  subject?: Subject
  order: number
  videoUrl?: string
  video_url?: string
  questions?: any[]
}

export interface ChapterWithSubject extends Chapter {
  subject?: Subject
  questions?: any[]
}

export const chapterService = {
  /**
   * Get a single chapter by ID with subject and questions
   */
  async getChapterById(id: number): Promise<ChapterWithSubject> {
    const response = await api.get<any>(`/student/chapters/${id}`)
    
    // Transform: map title to name for frontend compatibility
    const chapter: ChapterWithSubject = {
      id: response.data.id,
      name: response.data.title || response.data.name || '',
      description: response.data.description || '',
      subject_id: response.data.subject_id || response.data.subject?.id,
      subject: response.data.subject,
      questions: response.data.questions || [],
    }
    
    return chapter
  },

  /**
   * Get all chapters for all subjects (helper method)
   * This gets all subjects with their chapters and flattens them
   */
  async getAllChapters(): Promise<ChapterWithSubject[]> {
    // Import subjectService to avoid circular dependency
    const { subjectService } = await import('./subjectService')
    
    const subjects = await subjectService.getAllSubjects()
    const allChapters: ChapterWithSubject[] = []
    
    // Get chapters for each subject
    for (const subject of subjects) {
      try {
        const subjectWithChapters = await subjectService.getSubjectById(subject.id)
        if (subjectWithChapters.chapters && Array.isArray(subjectWithChapters.chapters)) {
          const chapters = subjectWithChapters.chapters.map((ch: any) => ({
            id: ch.id,
            name: ch.title || ch.name || '',
            description: ch.description || '',
            subject_id: subject.id,
            subject: subject,
          }))
          allChapters.push(...chapters)
        }
      } catch (error) {
        console.error(`Error fetching chapters for subject ${subject.id}:`, error)
      }
    }
    
    return allChapters
  },
}
