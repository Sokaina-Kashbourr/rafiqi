import api from './api'
import type { Chapter } from '@/types/subject.types'

export interface ChapterWithSubject extends Chapter {
  subject?: {
    id: number
    name: string
  }
  order: number
  title: string
  description?: string
  video_url?: string
  questions_count?: number
}

export const adminChapterService = {
  /**
   * Get all chapters for a subject (admin only)
   */
  async getChaptersBySubject(subjectId: number): Promise<ChapterWithSubject[]> {
    const response = await api.get<{ data: { chapters: ChapterWithSubject[] } }>(
      `/admin/subjects/${subjectId}/chapters`
    )
    return response.data.data.chapters || []
  },

  /**
   * Get chapter by ID
   */
  async getChapterById(subjectId: number, chapterId: number): Promise<ChapterWithSubject> {
    const response = await api.get<{ data: ChapterWithSubject }>(
      `/admin/subjects/${subjectId}/chapters/${chapterId}`
    )
    return response.data.data
  },

  /**
   * Delete chapter
   */
  async deleteChapter(subjectId: number, chapterId: number): Promise<void> {
    await api.delete(`/admin/subjects/${subjectId}/chapters/${chapterId}`)
  },

  /**
   * Create chapter
   */
  async createChapter(
    subjectId: number,
    data: { order: number; title: string; description?: string; video_url?: string }
  ): Promise<ChapterWithSubject> {
    const response = await api.post<{ data: ChapterWithSubject }>(
      `/admin/subjects/${subjectId}/chapters`,
      data
    )
    return response.data.data
  },

  /**
   * Update chapter
   */
  async updateChapter(
    subjectId: number,
    chapterId: number,
    data: Partial<{ order: number; title: string; description?: string; video_url?: string }>
  ): Promise<ChapterWithSubject> {
    const response = await api.put<{ data: ChapterWithSubject }>(
      `/admin/subjects/${subjectId}/chapters/${chapterId}`,
      data
    )
    return response.data.data
  },
}

