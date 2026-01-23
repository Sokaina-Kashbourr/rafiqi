import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Award, Users, ArrowRight, CheckCircle2, Zap, BarChart3 } from 'lucide-react'
import rafiqComponents from '@/assets/images/rafiq-components.svg'

export default function Landing() {
  const navigate = useNavigate()

  const hoverScale = { scale: 1.02 }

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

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
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="text-left"
              >
                <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white px-3 md:px-4 py-2 rounded-full shadow-sm border border-rafiq-yellow-100">
                  <span className="flex h-2 w-2 rounded-full bg-rafiq-green-500 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">The #1 High School Platform</span>
                </motion.div>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white text-left"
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
              {/* Floating UI Elements around Mascot */}
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-5 md:top-10 right-5 md:right-10 bg-white p-3 md:p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 max-w-[130px] md:max-w-[150px] rotate-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-rafiq-green-100 flex items-center justify-center text-rafiq-green-600">
                    <CheckCircle2 size={14} strokeWidth={3} />
                  </div>
                  <span className="font-bold text-xs md:text-sm text-gray-800">Quiz Aced!</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rafiq-green-500 w-[90%]"></div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [20, -10, 20] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-16 md:bottom-20 left-0 bg-white p-3 md:p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 -rotate-6"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-rafiq-blue-100 flex items-center justify-center text-rafiq-blue-600">
                    <BookOpen size={18} strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold">Chapters</p>
                    <p className="text-base md:text-lg font-black text-gray-900">2,500+</p>
                  </div>
                </div>
              </motion.div>

              <motion.img
                src={rafiqComponents}
                alt="Rafiq Platform Dashboard"
                className="w-full h-full object-contain drop-shadow-2xl"
                animate={{
                  y: [-10, 10, -10],
                }}
                transition={{
                  duration: 4.5,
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Card 1: Quizzes (Large) */}
          <motion.div
            whileHover={hoverScale}
            className="md:col-span-2 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 lg:p-12 relative overflow-hidden shadow-xl flex flex-col justify-between group cursor-pointer min-h-[320px] md:min-h-[380px]"
            style={{ backgroundColor: '#F5A623' }}
          >
            <div className="relative z-10 max-w-md">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 backdrop-blur-sm">
                <Zap className="text-white h-5 w-5 md:h-6 md:w-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 md:mb-4">Interactive Quizzes</h3>
              <p className="text-white/90 text-base md:text-lg font-medium leading-relaxed">
                Test your knowledge with gamified quizzes that adapt to your level. Track your progress and master subjects faster than ever.
              </p>
            </div>

            

            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
          </motion.div>

          {/* Card 2: Stats (Tall) */}
          <motion.div
            whileHover={hoverScale}
            className="md:row-span-2 bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 border-4 border-gray-100 relative overflow-hidden shadow-lg flex flex-col items-center text-center min-h-[400px] md:min-h-0"
          >
            <div className="w-full flex justify-between items-center mb-6 md:mb-8">
              <span className="font-extrabold text-gray-400 text-sm">YOUR STATS</span>
              <BarChart3 className="text-rafiq-green-500" />
            </div>

            <div className="relative w-36 h-36 md:w-48 md:h-48 mb-6 md:mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="42%" stroke="#f3f4f6" strokeWidth="16" fill="transparent" />
                <circle cx="50%" cy="50%" r="42%" stroke="#00A63E" strokeWidth="16" fill="transparent" strokeDasharray="552" strokeDashoffset="100" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-black text-gray-900">88%</span>
                <span className="text-sm font-bold text-gray-500">Average</span>
              </div>
            </div>

            <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">Track Growth</h3>
            <p className="text-gray-500 font-medium mb-6 md:mb-8 text-sm md:text-base">
              Detailed analytics show exactly where you need to improve.
            </p>


          </motion.div>

          {/* Card 3: Expert Centers (Small) */}
          <motion.div
            whileHover={hoverScale}
            className="rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm border border-gray-200 min-h-[200px]"
            style={{ backgroundColor: '#F6F7F7' }}
          >
            <div>
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center mb-3 md:mb-4" style={{ backgroundColor: 'rgba(245, 166, 35, 0.2)' }}>
                <Users size={18} style={{ color: '#F5A623' }} />
              </div>
              <h3 className="text-lg md:text-xl font-extrabold text-gray-900 mb-2">Expert Centers</h3>
              <p className="text-gray-600 text-sm font-medium">Connect with verified tutors and centers.</p>
            </div>
          </motion.div>

          {/* Card 4: Library (Small) */}
          <motion.div
            whileHover={hoverScale}
            className="bg-gray-900 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[200px]"
          >
            <div className="z-10 relative">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-gray-700 rounded-xl flex items-center justify-center mb-3 md:mb-4 text-white">
                <BookOpen size={18} />
              </div>
              <h3 className="text-lg md:text-xl font-extrabold text-white mb-2">Mega Library</h3>
              <p className="text-gray-400 text-sm font-medium">Thousands of chapters and notes.</p>
            </div>
          </motion.div>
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
