import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/common'
import { BookOpen, GraduationCap, Award, Users, ArrowRight } from 'lucide-react'
import rafiqComponents from '@/assets/images/rafiq-components.svg'

export default function Landing() {
  const navigate = useNavigate()

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Comprehensive Learning Materials',
      description: 'Access thousands of questions and chapters across multiple subjects tailored to your stream.',
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: 'Interactive Quizzes',
      description: 'Practice with customizable quizzes that adapt to your learning pace and track your progress.',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Track Your Progress',
      description: 'Monitor your performance with detailed results and analytics to improve continuously.',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Expert Centers',
      description: 'Connect with verified educational centers offering specialized courses and guidance.',
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F7' }}>
      {/* Navigation Bar - Slim and Clean with Hero Color */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: '#F5A623' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Side - Logo */}
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-white/20">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Rafiq
              </span>
            </div>

            {/* Right Side - Log In and Get Started */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="text-sm font-medium text-white hover:opacity-80 transition-opacity"
              >
                Log in
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 bg-white/20"
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Full-width with Solid Golden-Orange Background */}
      <section 
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#F5A623' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6 md:space-y-8"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
              >
                Learn Better,<br />Achieve More
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed"
              >
                All from the people who know education best. Unlimited access, personalized learning, interactive quizzes, and expert support.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={() => navigate('/register')}
                  className="px-6 py-3 rounded-lg text-white font-semibold transition-all hover:opacity-90 flex items-center gap-2"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                >
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </button>
              </motion.div>
            </motion.div>

            {/* Right Content - Dashboard Screenshots with Continuous Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center"
            >
              <motion.img
                src={rafiqComponents}
                alt="Rafiq Platform Dashboard"
                className="w-full h-full object-contain drop-shadow-2xl"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Rafiq? Section - #F6F7F7 Background */}
      <section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#F6F7F7' }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
              style={{ color: '#1F2937' }}
            >
              Why Choose Rafiq?
            </h2>
            <p 
              className="text-lg sm:text-xl max-w-2xl mx-auto"
              style={{ color: '#6B7280' }}
            >
              Everything you need to excel in your academic journey, all in one place.
            </p>
          </motion.div>

          {/* White Cards with Rounded Corners and Soft Shadow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="rounded-2xl p-6 md:p-8 transition-all hover:shadow-lg"
                style={{ 
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
                }}
              >
                {/* Icon with Orange Accent and Subtle Circular Background */}
                <div 
                  className="mb-4 md:mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full"
                  style={{ backgroundColor: 'rgba(245, 166, 35, 0.1)' }}
                >
                  <div style={{ color: '#F5A623' }}>
                    {feature.icon}
                  </div>
                </div>
                <h3 
                  className="text-lg sm:text-xl font-bold mb-3"
                  style={{ color: '#1F2937' }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: '#6B7280' }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Ready to Start Learning? */}
      <section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#F6F7F7' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 md:space-y-8"
          >
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              style={{ color: '#1F2937' }}
            >
              Ready to Start Learning?
            </h2>
            <p 
              className="text-lg sm:text-xl"
              style={{ color: '#6B7280' }}
            >
              Join thousands of students and centers already using Rafiq to achieve their academic goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-3 rounded-lg text-white font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: '#F5A623' }}
              >
                Sign Up Free
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 rounded-lg font-semibold transition-all hover:opacity-80 border-2"
                style={{ 
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E5E7EB',
                  color: '#1F2937'
                }}
              >
                Log In
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Full-width Dark Background */}
      <footer 
        className="py-12 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#111827' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#F5A623' }}>
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Rafiq
              </span>
            </div>
            <p className="text-sm text-center md:text-right" style={{ color: '#9CA3AF' }}>
              © {new Date().getFullYear()} Rafiq Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
