import api from './api'
import type { Quiz, CreateQuizRequest, GenerateQuizResponse, SubmitQuizRequest, QuizWithQuestions } from '@/types/quiz.types'

export const quizService = {
  /**
   * Generate/Create a new quiz
   */
  async createQuiz(data: CreateQuizRequest): Promise<GenerateQuizResponse> {
    const response = await api.post<GenerateQuizResponse>('/student/quizzes', {
      chapters: data.chapters,
      numOfQuestions: data.numOfQuestions,
      level: data.level,
    })
    return response.data
  },

  /**
   * Submit quiz answers
   */
  async submitQuiz(quizId: number, answers: SubmitQuizRequest): Promise<any> {
    const response = await api.post(`/student/quizzes/${quizId}/submit`, {
      answers: answers.answers,
    })
    return response.data
  },

  /**
   * Get quiz by ID (if needed in future)
   */
  async getQuizById(id: number): Promise<QuizWithQuestions> {
    const response = await api.get<QuizWithQuestions>(`/student/quizzes/${id}`)
    return response.data
  },

  /**
   * Delete/Quit a quiz (remove it without saving)
   */
  async deleteQuiz(id: number): Promise<void> {
    await api.delete(`/student/quizzes/${id}`)
  },
}
