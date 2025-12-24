import api from './api'
import type { Question } from '@/types'

export const questionService = {
  /**
   * Get questions for a chapter
   * Note: Currently questions come with the chapter response
   * This service is prepared for future direct question endpoints
   */
  async getQuestionsByChapterId(chapterId: number): Promise<Question[]> {
    // Import chapterService to get chapter with questions
    const { chapterService } = await import('./chapterService')
    const chapter = await chapterService.getChapterById(chapterId)
    return chapter.questions || []
  },
}
