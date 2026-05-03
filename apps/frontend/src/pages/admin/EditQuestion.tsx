import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, HelpCircle, Plus, X } from 'lucide-react'
import { adminQuestionService, type QuestionWithChapter } from '@/services/adminQuestionService'
import { useToast } from '@/context/ToastContext'

export default function EditQuestion() {
  const { subjectId, chapterId, questionId } = useParams<{
    subjectId: string
    chapterId: string
    questionId: string
  }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [question, setQuestion] = useState<QuestionWithChapter | null>(null)
  const [formData, setFormData] = useState({
    question_text: '',
    question_type: 'mcq' as 'mcq' | 'tf',
    level: 'medium' as 'medium' | 'hard',
    options: ['', ''],
    correct_option: '',
  })
  const [errors, setErrors] = useState<{
    question_text?: string
    options?: string
    correct_option?: string
  }>({})
  const lastFetchedIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!questionId) return
    if (lastFetchedIdRef.current === questionId) return
    lastFetchedIdRef.current = questionId

    const fetchQuestion = async () => {
      try {
        setFetching(true)
        const data = await adminQuestionService.getQuestionById(Number(questionId))
        setQuestion(data)
        
        // Parse options if it's a string or other format
        let optionsArray: string[] = []
        if (data.options) {
          if (Array.isArray(data.options)) {
            optionsArray = data.options.filter(opt => opt !== null && opt !== undefined)
          } else if (typeof data.options === 'string') {
            try {
              const parsed = JSON.parse(data.options)
              optionsArray = Array.isArray(parsed) ? parsed.filter(opt => opt !== null && opt !== undefined) : []
            } catch {
              // If parsing fails, try to use as single option
              optionsArray = data.options.trim() ? [data.options] : []
            }
          } else {
            // Log warning for unexpected format
            console.warn('Question options is not an array or string:', data.options, 'for question ID:', data.id)
            optionsArray = []
          }
        }
        
        // Ensure we have at least 2 options for the form
        if (optionsArray.length === 0) {
          optionsArray = formData.question_type === 'tf' ? ['True', 'False'] : ['', '']
        } else if (optionsArray.length < 2 && formData.question_type === 'tf') {
          optionsArray = ['True', 'False']
        }

        setFormData({
          question_text: data.question_text || '',
          question_type: data.question_type || 'mcq',
          level: data.level || 'medium',
          options: optionsArray,
          correct_option: data.correct_option || '',
        })
      } catch (error: unknown) {
        console.error('Error fetching question:', error)
        showToast('Failed to load question. Please try again.', 'error')
        navigate(
          `/admin/questions${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}${searchParams.get('chapterId') ? `&chapterId=${searchParams.get('chapterId')}` : ''}` : ''}`
        )
      } finally {
        setFetching(false)
      }
    }

    fetchQuestion()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId])

  const handleAddOption = () => {
    if (formData.question_type === 'tf') {
      return // T/F questions only have 2 options
    }
    setFormData((prev) => ({
      ...prev,
      options: Array.isArray(prev.options) ? [...prev.options, ''] : ['', ''],
    }))
  }

  const handleRemoveOption = (index: number) => {
    if (!Array.isArray(formData.options)) {
      return
    }
    if (formData.question_type === 'tf' || formData.options.length <= 2) {
      return // T/F questions and minimum 2 options
    }
    setFormData((prev) => {
      const options = Array.isArray(prev.options) ? prev.options : []
      return {
        ...prev,
        options: options.filter((_, i) => i !== index),
        correct_option: prev.correct_option === options[index] ? '' : prev.correct_option,
      }
    })
  }

  const handleOptionChange = (index: number, value: string) => {
    setFormData((prev) => {
      const options = Array.isArray(prev.options) ? prev.options : []
      const newOptions = [...options]
      newOptions[index] = value
      return {
        ...prev,
        options: newOptions,
        correct_option: prev.correct_option === options[index] ? value : prev.correct_option,
      }
    })
  }

  const handleQuestionTypeChange = (type: 'mcq' | 'tf') => {
    if (type === 'tf') {
      setFormData((prev) => ({
        ...prev,
        question_type: 'tf',
        options: ['True', 'False'],
        correct_option: prev.correct_option === 'True' || prev.correct_option === 'False' ? prev.correct_option : '',
      }))
    } else {
      setFormData((prev) => {
        const options = Array.isArray(prev.options) ? prev.options : []
        return {
          ...prev,
          question_type: 'mcq',
          options: options.length >= 2 ? options : ['', ''],
        }
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!subjectId || !chapterId || !questionId) return

    setErrors({})

    // Validation
    const newErrors: {
      question_text?: string
      options?: string
      correct_option?: string
    } = {}
    if (!formData.question_text.trim()) {
      newErrors.question_text = 'Question text is required'
    }
    const options = Array.isArray(formData.options) ? formData.options : []
    const validOptions = options.filter((opt) => opt && opt.trim())
    if (validOptions.length < 2) {
      newErrors.options = 'At least 2 options are required'
    }
    if (!formData.correct_option.trim()) {
      newErrors.correct_option = 'Correct option is required'
    } else if (!validOptions.includes(formData.correct_option)) {
      newErrors.correct_option = 'Correct option must match one of the options'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      await adminQuestionService.updateQuestion(
        Number(subjectId),
        Number(chapterId),
        Number(questionId),
        {
          question_text: formData.question_text.trim(),
          question_type: formData.question_type,
          level: formData.level,
          options: validOptions,
          correct_option: formData.correct_option.trim(),
        }
      )
      showToast('Question updated successfully', 'success')
      navigate(
        `/admin/questions${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}${searchParams.get('chapterId') ? `&chapterId=${searchParams.get('chapterId')}` : ''}` : ''}`
      )
    } catch (error: unknown) {
      console.error('Error updating question:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to update question. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <DashboardLayout userRole="admin">
        <div className="w-full space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!question) {
    return null
  }

  return (
    <DashboardLayout userRole="admin">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-5 w-5" />}
            onClick={() =>
              navigate(
                `/admin/questions${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}${searchParams.get('chapterId') ? `&chapterId=${searchParams.get('chapterId')}` : ''}` : ''}`
              )
            }
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Edit Question
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Question Type */}
            <div>
              <label
                htmlFor="question_type"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Question Type <span className="text-red-500">*</span>
              </label>
              <select
                id="question_type"
                value={formData.question_type}
                onChange={(e) => handleQuestionTypeChange(e.target.value as 'mcq' | 'tf')}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="mcq">Multiple Choice (MCQ)</option>
                <option value="tf">True/False</option>
              </select>
            </div>

            {/* Level */}
            <div>
              <label
                htmlFor="level"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Difficulty Level <span className="text-red-500">*</span>
              </label>
              <select
                id="level"
                value={formData.level}
                onChange={(e) =>
                  setFormData({ ...formData, level: e.target.value as 'medium' | 'hard' })
                }
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Question Text */}
            <div>
              <label
                htmlFor="question_text"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Question Text <span className="text-red-500">*</span>
              </label>
              <textarea
                id="question_text"
                rows={4}
                value={formData.question_text}
                onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none ${
                  errors.question_text
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                placeholder="Enter the question"
              />
              {errors.question_text && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.question_text}
                </p>
              )}
            </div>

            {/* Options */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Options <span className="text-red-500">*</span>
                </label>
                {formData.question_type === 'mcq' && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<Plus className="h-4 w-4" />}
                    onClick={handleAddOption}
                  >
                    Add Option
                  </Button>
                )}
              </div>
              <div className="space-y-3">
                {Array.isArray(formData.options) && formData.options.length > 0 ? (
                  formData.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      disabled={formData.question_type === 'tf'}
                      className={`flex-1 px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed ${
                        formData.correct_option === option
                          ? 'border-yellow-500 dark:border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                          : 'border-gray-300 dark:border-gray-700'
                      }`}
                      placeholder={`Option ${index + 1}`}
                    />
                    <input
                      type="radio"
                      name="correct_option"
                      checked={formData.correct_option === option}
                      onChange={() => setFormData({ ...formData, correct_option: option })}
                      disabled={!option.trim()}
                      className="h-5 w-5 text-yellow-600 focus:ring-yellow-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Correct</span>
                    {formData.question_type === 'mcq' && formData.options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(index)}
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  ))
                ) : (
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <span className="font-semibold">Warning:</span> This question has no options. Please add options below.
                    </p>
                  </div>
                )}
              </div>
              {errors.options && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.options}</p>
              )}
              {errors.correct_option && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.correct_option}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  navigate(
                    `/admin/questions${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}${searchParams.get('chapterId') ? `&chapterId=${searchParams.get('chapterId')}` : ''}` : ''}`
                  )
                }
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="yellow" isLoading={loading}>
                Update Question
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
