import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/common'
import NotFoundAnimation from '@/components/common/NotFoundAnimation'
import UnauthorizedAnimation from '@/components/common/UnauthorizedAnimation'
import { routes } from '@/constants/routes'
import { Home, ArrowLeft } from 'lucide-react'

interface NotFoundProps {
  title?: string
  message?: string
  showBackButton?: boolean
  backTo?: string
  backLabel?: string
  useUnauthorizedAnimation?: boolean
}

export default function NotFound({
  title = 'Page Not Found',
  message = "The page you're looking for doesn't exist or has been moved. Let's get you back on track!",
  showBackButton = true,
  backTo,
  backLabel = 'Go Back',
  useUnauthorizedAnimation = false,
}: NotFoundProps = {}) {
  const navigate = useNavigate()
  const location = useLocation()

  // Check if there's state passed from navigation (for custom messages)
  const state = location.state as { title?: string; message?: string; useUnauthorizedAnimation?: boolean } | null
  const finalTitle = state?.title || title
  const finalMessage = state?.message || message
  const finalUseUnauthorized = state?.useUnauthorizedAnimation ?? useUnauthorizedAnimation

  const handleBack = () => {
    if (backTo) {
      navigate(backTo)
    } else {
      navigate(-1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-6">
      <div className="text-center max-w-2xl mx-auto">
        {finalUseUnauthorized ? (
          <UnauthorizedAnimation size="xl" className="mx-auto mb-8" />
        ) : (
          <NotFoundAnimation size="xl" className="mx-auto mb-8" />
        )}
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          {finalTitle}
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          {finalMessage}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {showBackButton && (
            <Button
              onClick={handleBack}
              variant="outline"
              leftIcon={<ArrowLeft className="h-5 w-5" />}
            >
              {backLabel}
            </Button>
          )}
          <Button
            onClick={() => navigate(routes.student.dashboard)}
            leftIcon={<Home className="h-5 w-5" />}
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
