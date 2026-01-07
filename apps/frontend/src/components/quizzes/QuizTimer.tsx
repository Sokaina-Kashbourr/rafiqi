import { useEffect, useState } from 'react'
import Countdown from 'react-countdown'
import { Clock, AlertTriangle } from 'lucide-react'

interface QuizTimerProps {
  duration: number // Duration in minutes
  startTime?: string | null // ISO string of when quiz was created
  onTimeUp: () => void
  warningThreshold?: number // Show warning when this many minutes remain
}

export default function QuizTimer({ duration, startTime, onTimeUp, warningThreshold = 5 }: QuizTimerProps) {
  const [isWarning, setIsWarning] = useState(false)
  const [isExpired, setIsExpired] = useState(false)

  // Calculate end time based on startTime (quiz creation) + duration
  // If startTime is provided, use it; otherwise fall back to current time
  const endTime = startTime 
    ? new Date(startTime).getTime() + duration * 60 * 1000
    : Date.now() + duration * 60 * 1000

  const handleTick = ({ total, minutes, seconds, completed }: any) => {
    if (completed) {
      setIsExpired(true)
      onTimeUp()
    } else if (minutes < warningThreshold && !isWarning) {
      setIsWarning(true)
    }
  }

  const renderer = ({ hours, minutes, seconds, completed }: any) => {
    if (completed) {
      return (
        <div className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg">
          <AlertTriangle className="h-5 w-5" />
          <span className="font-mono font-semibold">Time's Up!</span>
        </div>
      )
    }

    const totalMinutes = hours * 60 + minutes
    const showWarning = totalMinutes < warningThreshold || (totalMinutes === 0 && seconds < 30)

    return (
      <div
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          showWarning
            ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700'
        }`}
      >
        <Clock
          className={`h-5 w-5 ${showWarning ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}
        />
        <span className="font-mono font-semibold text-lg">
          {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')}
        </span>
      </div>
    )
  }

  if (isExpired) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg">
        <AlertTriangle className="h-5 w-5" />
        <span className="font-mono font-semibold">Time's Up!</span>
      </div>
    )
  }

  return (
    <Countdown
      date={endTime}
      renderer={renderer}
      onTick={handleTick}
      precision={1}
      intervalDelay={1000}
    />
  )
}

