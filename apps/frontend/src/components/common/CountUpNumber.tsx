import { useEffect, useState, useRef } from 'react'

interface CountUpNumberProps {
  end: number
  duration?: number
  suffix?: string
  className?: string
}

export default function CountUpNumber({ 
  end, 
  duration = 2000, 
  suffix = '+',
  className = '' 
}: CountUpNumberProps) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (hasAnimated) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            
            let startTime: number | null = null
            const startValue = 0

            const animate = (currentTime: number) => {
              if (!startTime) startTime = currentTime
              const progress = Math.min((currentTime - startTime) / duration, 1)

              // Easing function for smooth animation
              const easeOutQuart = 1 - Math.pow(1 - progress, 4)
              const currentCount = Math.floor(startValue + (end - startValue) * easeOutQuart)
              
              setCount(currentCount)

              if (progress < 1) {
                requestAnimationFrame(animate)
              } else {
                setCount(end)
              }
            }

            requestAnimationFrame(animate)
            if (ref.current) {
              observer.unobserve(ref.current)
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [end, duration, hasAnimated])

  return (
    <div ref={ref} className={className}>
      {count}{suffix}
    </div>
  )
}

