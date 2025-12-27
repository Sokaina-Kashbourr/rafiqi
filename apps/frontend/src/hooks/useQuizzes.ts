import { useState } from 'react'
import { quizService } from '@/services/quizService'
import type { CreateQuizRequest, GenerateQuizResponse, SubmitQuizRequest } from '@/types/quiz.types'
import { useToast } from './useToast'

export const useQuizzes = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  const createQuiz = async (data: CreateQuizRequest): Promise<GenerateQuizResponse | null> => {
    try {
      setLoading(true)
      setError(null)
      const response = await quizService.createQuiz(data)
      showToast('Quiz created successfully!', 'success')
      return response
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to create quiz. Please try again.'
      setError(errorMessage)
      showToast(errorMessage, 'error')
      return null
    } finally {
      setLoading(false)
    }
  }

  const submitQuiz = async (quizId: number, answers: SubmitQuizRequest): Promise<any> => {
    try {
      setLoading(true)
      setError(null)
      const response = await quizService.submitQuiz(quizId, answers)
      showToast('Quiz submitted successfully!', 'success')
      return response
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to submit quiz. Please try again.'
      setError(errorMessage)
      showToast(errorMessage, 'error')
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    createQuiz,
    submitQuiz,
    loading,
    error,
  }
}
