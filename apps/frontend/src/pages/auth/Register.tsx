import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/common'
import { authService } from '@/services/auth'
import { useToast } from '@/context/ToastContext'
import { GraduationCap, Building2, ArrowRight, ArrowLeft, User, Mail, Lock, MapPin, Phone, BookOpen } from 'lucide-react'

type Role = 'student' | 'center' | null

interface StudentFormData {
  name: string
  username: string
  email: string
  password: string
  confirmPassword: string
  stream: 'science' | 'literature'
}

interface CenterFormData {
  name: string
  username: string
  password: string
  confirmPassword: string
  location: string
  phone_number: string
  description: string
}

export default function Register() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedRole, setSelectedRole] = useState<Role>(null)
  const [loading, setLoading] = useState(false)

  // Student form state
  const [studentForm, setStudentForm] = useState<StudentFormData>({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    stream: 'science',
  })
  const [studentErrors, setStudentErrors] = useState<Partial<StudentFormData>>({})

  // Center form state
  const [centerForm, setCenterForm] = useState<CenterFormData>({
    name: '',
    username: '',
    password: '',
    confirmPassword: '',
    location: '',
    phone_number: '',
    description: '',
  })
  const [centerErrors, setCenterErrors] = useState<Partial<CenterFormData>>({})

  const handleRoleSelect = (role: 'student' | 'center') => {
    setSelectedRole(role)
    setStep(2)
  }

  const validateStudentForm = (): boolean => {
    const errors: Partial<StudentFormData> = {}

    if (!studentForm.name.trim()) errors.name = 'Name is required'
    if (!studentForm.username.trim()) errors.username = 'Username is required'
    if (!studentForm.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentForm.email)) {
      errors.email = 'Invalid email format'
    }
    if (!studentForm.password) {
      errors.password = 'Password is required'
    } else if (studentForm.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }
    if (studentForm.password !== studentForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setStudentErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateCenterForm = (): boolean => {
    const errors: Partial<CenterFormData> = {}

    if (!centerForm.name.trim()) errors.name = 'Center name is required'
    if (!centerForm.username.trim()) errors.username = 'Username is required'
    if (!centerForm.password) {
      errors.password = 'Password is required'
    } else if (centerForm.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }
    if (centerForm.password !== centerForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
    if (!centerForm.location.trim()) errors.location = 'Location is required'
    if (!centerForm.phone_number.trim()) errors.phone_number = 'Phone number is required'

    setCenterErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStudentForm()) return

    setLoading(true)
    try {
      await authService.studentRegister({
        name: studentForm.name.trim(),
        username: studentForm.username.trim(),
        email: studentForm.email.trim(),
        password: studentForm.password,
        stream: studentForm.stream,
      })
      showToast('Registration successful! You can now log in.', 'success')
      navigate('/login')
    } catch (error: any) {
      console.error('Registration error:', error)
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.'
      showToast(errorMessage, 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleCenterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateCenterForm()) return

    setLoading(true)
    try {
      await authService.centerRegister({
        name: centerForm.name.trim(),
        username: centerForm.username.trim(),
        password: centerForm.password,
        location: centerForm.location.trim(),
        phone_number: centerForm.phone_number.trim(),
        description: centerForm.description.trim() || undefined,
      })
      showToast('Registration successful! Your account is pending approval.', 'success')
      navigate('/login')
    } catch (error: any) {
      console.error('Registration error:', error)
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.'
      showToast(errorMessage, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl p-8 md:p-12"
        >
          {/* Back to Home */}
          <div className="text-center mb-4">
            <button
              onClick={() => navigate('/')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors"
            >
              ← Back to Home
            </button>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block p-4 bg-yellow-500 rounded-2xl mb-4"
            >
              <BookOpen className="h-8 w-8 text-white" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Join Rafiq
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Start your academic journey today
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className={`h-2 flex-1 rounded-full transition-colors ${
              step >= 1 ? 'bg-yellow-500' : 'bg-gray-200 dark:bg-gray-700'
            }`} />
            <div className={`h-2 flex-1 rounded-full transition-colors ${
              step >= 2 ? 'bg-yellow-500' : 'bg-gray-200 dark:bg-gray-700'
            }`} />
          </div>

          {/* Step 1: Role Selection */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Choose Your Role
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Select how you want to use Rafiq
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Student Option */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRoleSelect('student')}
                    className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-yellow-500 dark:hover:border-yellow-600 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 transition-all hover:shadow-xl text-left group"
                  >
                    <div className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                      <GraduationCap className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      I'm a Student
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Access learning materials, take quizzes, and track your progress
                    </p>
                    <div className="flex items-center text-yellow-600 dark:text-yellow-400 font-medium group-hover:gap-2 transition-all gap-1">
                      Continue
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </motion.button>

                  {/* Center Option */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRoleSelect('center')}
                    className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-yellow-500 dark:hover:border-yellow-600 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 transition-all hover:shadow-xl text-left group"
                  >
                    <div className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                      <Building2 className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      I'm a Center
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Offer courses, manage students, and grow your educational center
                    </p>
                    <div className="flex items-center text-yellow-600 dark:text-yellow-400 font-medium group-hover:gap-2 transition-all gap-1">
                      Continue
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </motion.button>
                </div>

                <div className="text-center pt-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <button
                      onClick={() => navigate('/login')}
                      className="text-yellow-600 dark:text-yellow-400 hover:underline font-medium"
                    >
                      Log In
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {/* Step 2: Registration Form */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {selectedRole === 'student' ? (
                  <form onSubmit={handleStudentSubmit} className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Student Registration
                      </h2>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setStep(1)}
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                      </Button>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          value={studentForm.name}
                          onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            studentErrors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Enter your full name"
                        />
                      </div>
                      {studentErrors.name && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{studentErrors.name}</p>
                      )}
                    </div>

                    {/* Username */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Username <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          value={studentForm.username}
                          onChange={(e) => setStudentForm({ ...studentForm, username: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            studentErrors.username ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Choose a username"
                        />
                      </div>
                      {studentErrors.username && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{studentErrors.username}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          value={studentForm.email}
                          onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            studentErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Enter your email"
                        />
                      </div>
                      {studentErrors.email && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{studentErrors.email}</p>
                      )}
                    </div>

                    {/* Stream */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Stream <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={studentForm.stream}
                        onChange={(e) => setStudentForm({ ...studentForm, stream: e.target.value as 'science' | 'literature' })}
                        className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      >
                        <option value="science">Science</option>
                        <option value="literature">Literature</option>
                      </select>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="password"
                          value={studentForm.password}
                          onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            studentErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Create a password (min 6 characters)"
                          autoComplete="new-password"
                        />
                      </div>
                      {studentErrors.password && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{studentErrors.password}</p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="password"
                          value={studentForm.confirmPassword}
                          onChange={(e) => setStudentForm({ ...studentForm, confirmPassword: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            studentErrors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Confirm your password"
                          autoComplete="new-password"
                        />
                      </div>
                      {studentErrors.confirmPassword && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{studentErrors.confirmPassword}</p>
                      )}
                    </div>

                    <Button type="submit" className="w-full" size="lg" isLoading={loading}>
                      Create Account
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleCenterSubmit} className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Center Registration
                      </h2>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setStep(1)}
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                      </Button>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Center Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          value={centerForm.name}
                          onChange={(e) => setCenterForm({ ...centerForm, name: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Enter center name"
                        />
                      </div>
                      {centerErrors.name && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.name}</p>
                      )}
                    </div>

                    {/* Username */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Username <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          value={centerForm.username}
                          onChange={(e) => setCenterForm({ ...centerForm, username: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.username ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Choose a username"
                        />
                      </div>
                      {centerErrors.username && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.username}</p>
                      )}
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Location <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          value={centerForm.location}
                          onChange={(e) => setCenterForm({ ...centerForm, location: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.location ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Enter location"
                        />
                      </div>
                      {centerErrors.location && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.location}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          value={centerForm.phone_number}
                          onChange={(e) => setCenterForm({ ...centerForm, phone_number: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.phone_number ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Enter phone number"
                        />
                      </div>
                      {centerErrors.phone_number && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.phone_number}</p>
                      )}
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={centerForm.description}
                        onChange={(e) => setCenterForm({ ...centerForm, description: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
                        placeholder="Brief description about your center (optional)"
                      />
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="password"
                          value={centerForm.password}
                          onChange={(e) => setCenterForm({ ...centerForm, password: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Create a password (min 6 characters)"
                          autoComplete="new-password"
                        />
                      </div>
                      {centerErrors.password && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.password}</p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="password"
                          value={centerForm.confirmPassword}
                          onChange={(e) => setCenterForm({ ...centerForm, confirmPassword: e.target.value })}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                            centerErrors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
                          }`}
                          placeholder="Confirm your password"
                        />
                      </div>
                      {centerErrors.confirmPassword && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{centerErrors.confirmPassword}</p>
                      )}
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <strong>Note:</strong> Your account will be pending approval. You'll be able to log in once an administrator approves your registration.
                      </p>
                    </div>

                    <Button type="submit" className="w-full" size="lg" isLoading={loading}>
                      Submit Registration
                    </Button>
                  </form>
                )}

                <div className="text-center pt-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <button
                      onClick={() => navigate('/login')}
                      className="text-yellow-600 dark:text-yellow-400 hover:underline font-medium"
                    >
                      Log In
                    </button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}