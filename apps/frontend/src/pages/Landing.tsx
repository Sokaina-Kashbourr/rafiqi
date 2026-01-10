import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button, HeroLottie, StatLottie, IntroLottie, BackgroundLottie, CTALottie } from '@/components/common'
import CountUpNumber from '@/components/common/CountUpNumber'
import { BookOpen, GraduationCap, Award, Users, ArrowRight, CheckCircle } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Comprehensive Learning Materials',
      description: 'Access thousands of questions and chapters across multiple subjects tailored to your stream.',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/30',
      borderColor: 'border-rafiq-blue-400 dark:border-rafiq-blue-500',
      iconColor: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: 'Interactive Quizzes',
      description: 'Practice with customizable quizzes that adapt to your learning pace and track your progress.',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/30',
      borderColor: 'border-rafiq-green-400 dark:border-rafiq-green-500',
      iconColor: 'text-rafiq-green-600 dark:text-rafiq-green-400',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Track Your Progress',
      description: 'Monitor your performance with detailed results and analytics to improve continuously.',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/30',
      borderColor: 'border-yellow-400 dark:border-yellow-500',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Expert Centers',
      description: 'Connect with verified educational centers offering specialized courses and guidance.',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/30',
      borderColor: 'border-rafiq-orange-400 dark:border-rafiq-orange-500',
      iconColor: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
    },
  ]

  const goals = [
    {
      text: 'Excel in your academic journey with personalized learning paths',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/30',
      borderColor: 'border-rafiq-blue-400 dark:border-rafiq-blue-500',
      iconColor: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
    },
    {
      text: 'Access quality educational resources anytime, anywhere',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/30',
      borderColor: 'border-rafiq-green-400 dark:border-rafiq-green-500',
      iconColor: 'text-rafiq-green-600 dark:text-rafiq-green-400',
    },
    {
      text: 'Connect with expert educators and learning centers',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/30',
      borderColor: 'border-rafiq-orange-400 dark:border-rafiq-orange-500',
      iconColor: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
    },
    {
      text: 'Track your progress and achieve your academic goals',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/30',
      borderColor: 'border-yellow-400 dark:border-yellow-500',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
    },
  ]

  const stats = [
    { number: 1000, label: 'Students', color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400' },
    { number: 50, label: 'Centers', color: 'text-rafiq-green-600 dark:text-rafiq-green-400' },
    { number: 5000, label: 'Questions', color: 'text-rafiq-red-600 dark:text-rafiq-red-400' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
      {/* Background Lottie Animation */}
      <BackgroundLottie />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="p-2 bg-yellow-500 rounded-lg shadow-lg"
              >
                <BookOpen className="h-6 w-6 text-white" />
              </motion.div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                Rafiq
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <Button variant="ghost" onClick={() => navigate('/login')}>
                Log In
              </Button>
              <Button onClick={() => navigate('/register')} className="bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white focus:ring-yellow-500">
                Sign Up
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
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
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              >
                <span className="text-gray-900 dark:text-white">
                  Learn Better,
                </span>
                <br />
                <span className="text-yellow-600 dark:text-yellow-400">
                  Achieve More
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                Your comprehensive platform for academic excellence. Access personalized learning materials, interactive quizzes, and expert guidance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="group bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600 shadow-lg hover:shadow-xl transition-all text-white focus:ring-yellow-500"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/login')}
                  className="border-2 border-gray-300 dark:border-gray-600 hover:border-yellow-500 dark:hover:border-yellow-500"
                >
                  Log In
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Lottie (No Container Background) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full h-[400px] sm:h-[500px]"
            >
              <HeroLottie className="w-full h-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - Before Features */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative z-10 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center group overflow-hidden"
              >
                {/* Background Lottie for each stat (subtle) */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-15 transition-opacity -z-10">
                  <StatLottie className="w-full h-full" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold ${stat.color} mb-2`}>
                    <CountUpNumber end={stat.number} duration={2000} suffix="+" />
                  </div>
                  <div className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Choose Rafiq?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to excel in your academic journey, all in one place.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className={`${feature.bgColor} rounded-2xl p-6 md:p-8 border-2 ${feature.borderColor} transition-all hover:shadow-xl group relative overflow-hidden`}
              >
                <div className={`mb-4 md:mb-6 ${feature.iconColor} group-hover:scale-110 transition-transform inline-block`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
                <span className="text-gray-900 dark:text-white">
                  Your Goals,
                </span>
                <br />
                <span className="text-yellow-600 dark:text-yellow-400">
                  Our Mission
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-6 md:mb-8 leading-relaxed">
                We're committed to helping you achieve academic excellence through innovative learning solutions.
              </p>

              <div className="space-y-3 md:space-y-4">
                {goals.map((goal, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`flex items-start gap-3 md:gap-4 ${goal.bgColor} rounded-xl p-4 md:p-6 border-2 ${goal.borderColor} shadow-sm hover:shadow-md transition-all group`}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className={`h-5 w-5 sm:h-6 sm:w-6 ${goal.iconColor} group-hover:scale-110 transition-transform`} />
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300">{goal.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Intro Lottie on the side (No Container Background, No Background Effect) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-[400px] sm:h-[500px]"
            >
              <IntroLottie className="w-full h-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text Content */}
            <div className="space-y-6 md:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Ready to Start Learning?
              </h2>
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Join thousands of students and centers already using Rafiq to achieve their academic goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white shadow-lg hover:shadow-xl transition-all focus:ring-yellow-500 focus:ring-offset-2"
                >
                  Sign Up Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/login')}
                  className="border-2 border-gray-300 dark:border-gray-600 hover:border-yellow-500 dark:hover:border-yellow-500"
                >
                  Log In
                </Button>
              </div>
            </div>

            {/* CTA Lottie */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-[400px] sm:h-[500px]"
            >
              <CTALottie className="w-full h-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-gray-400 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="p-2 bg-yellow-500 rounded-lg shadow-lg"
              >
                <BookOpen className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold text-white">
                Rafiq
              </span>
            </div>
            <p className="text-sm text-center md:text-right">
              © {new Date().getFullYear()} Rafiq Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
