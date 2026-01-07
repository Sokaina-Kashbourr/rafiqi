import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'
import type { Result, ResultDetail as ResultDetailType } from '@/types/quiz.types'
import { CheckCircle2, XCircle, Award, Clock } from 'lucide-react'

const CELEBRATION_ANIMATION_URL = 'https://lottie.host/de475150-376b-4082-84aa-5e220e749367/uawpWGfPgj.lottie'

interface QuizResultsProps {
  result: Result
  details?: ResultDetailType[]
}

export default function QuizResults({ result, details = [] }: QuizResultsProps) {
  // Use provided details or extract from result
  const resultDetails = details.length > 0 ? details : (result.details || (result as any).resultDetails || [])
  
  // Calculate totals - prefer result fields, fallback to calculating from details
  const totalQuestions = result.total_questions || resultDetails.length || 0
  const correctAnswers = result.correct_answers !== undefined 
    ? result.correct_answers 
    : (result.score !== undefined 
      ? result.score 
      : (resultDetails.length > 0 ? resultDetails.filter((d: any) => d?.is_correct).length : 0))
  
  const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0
  const hasPassed = percentage >= 60

  // Celebration animation state
  const [celebrationAnimation, setCelebrationAnimation] = useState<object | null>(null)

  useEffect(() => {
    if (!hasPassed) return

    const fetchAnimation = async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = CELEBRATION_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            setCelebrationAnimation(data)
            return
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(CELEBRATION_ANIMATION_URL)
        if (!response.ok) {
          throw new Error(`Failed to fetch Lottie file: ${response.statusText}`)
        }

        const blob = await response.blob()
        const zip = await JSZip.loadAsync(blob)

        const animationFiles = Object.keys(zip.files).filter(name =>
          name.startsWith('animations/') && name.endsWith('.json')
        )

        if (animationFiles.length > 0) {
          const animationFile = zip.files[animationFiles[0]]
          const animationJson = await animationFile.async('string')
          const data = JSON.parse(animationJson)
          setCelebrationAnimation(data)
        } else {
          console.error('No animation JSON found in .lottie file')
        }
      } catch (error) {
        console.error('Error loading celebration animation:', error)
      }
    }

    fetchAnimation()
  }, [hasPassed])

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600 dark:text-green-400'
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getScoreBgColor = () => {
    if (percentage >= 80) return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
    if (percentage >= 60) return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
    return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Score Summary */}
      <div className={`rounded-xl border-2 p-8 ${getScoreBgColor()} relative overflow-hidden`}>
        {/* Celebration Animation Background */}
        {hasPassed && celebrationAnimation && (
          <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
            <Lottie
              animationData={celebrationAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        )}

        <div className="text-center relative z-10">
          <div className="flex items-center justify-center mb-4">
            <Award className={`h-12 w-12 ${getScoreColor()}`} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Quiz Results</h2>
          <div className={`text-6xl font-bold mb-4 ${getScoreColor()}`}>
            {percentage}%
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-400">
            {correctAnswers} out of {totalQuestions} questions correct
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Correct</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{correctAnswers}</div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Incorrect</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {totalQuestions - correctAnswers}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalQuestions}</div>
        </div>
      </div>

      {/* Result Message */}
      <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Performance</h3>
        <p className="text-gray-600 dark:text-gray-400">
          {percentage >= 80
            ? 'Excellent work! You have a strong understanding of the material.'
            : percentage >= 60
              ? 'Good job! You understand most of the concepts, but there is room for improvement.'
              : 'Keep practicing! Review the incorrect answers and try again.'}
        </p>
      </div>
    </div>
  )
}
