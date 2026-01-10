import api from './api'
import type { Question } from '@/types/question.types'

export interface QuestionWithChapter extends Question {
  chapter?: {
    id: number
    title: string
    subject_id: number
  }
}

export const adminQuestionService = {
  /**
   * Get all questions for a chapter (admin only)
   */
  async getQuestionsByChapter(subjectId: number, chapterId: number): Promise<QuestionWithChapter[]> {
    const response = await api.get<{ Question: { questions: QuestionWithChapter[] } }>(
      `/admin/subjects/${subjectId}/chapters/${chapterId}/questions`
    )
    // Handle different response structures
    if (response.data.Question?.questions) {
      return response.data.Question.questions
    }
    if (Array.isArray(response.data.Question)) {
      return response.data.Question
    }
    return []
  },

  /**
   * Get question by ID
   */
  async getQuestionById(id: number): Promise<QuestionWithChapter> {
    const response = await api.get<{ question: QuestionWithChapter }>(`/admin/questions/${id}`)
    return response.data.question
  },

  /**
   * Delete question
   */
  async deleteQuestion(subjectId: number, chapterId: number, questionId: number): Promise<void> {
    await api.delete(`/admin/subjects/${subjectId}/chapters/${chapterId}/questions/${questionId}`)
  },

  /**
   * Create question
   */
  async createQuestion(
    subjectId: number,
    chapterId: number,
    data: {
      question_text: string
      question_type: 'mcq' | 'tf'
      level: 'medium' | 'hard'
      options: string[]
      correct_option: string
    }
  ): Promise<QuestionWithChapter> {
    const response = await api.post<{ question: QuestionWithChapter }>(
      `/admin/subjects/${subjectId}/chapters/${chapterId}/questions`,
      data
    )
    return response.data.question
  },

  /**
   * Update question
   */
  async updateQuestion(
    subjectId: number,
    chapterId: number,
    questionId: number,
    data: Partial<{
      question_text: string
      question_type: 'mcq' | 'tf'
      level: 'medium' | 'hard'
      options: string[]
      correct_option: string
    }>
  ): Promise<QuestionWithChapter> {
    const response = await api.put<{ question: QuestionWithChapter }>(
      `/admin/subjects/${subjectId}/chapters/${chapterId}/questions/${questionId}`,
      data
    )
    return response.data.question
  },
}

