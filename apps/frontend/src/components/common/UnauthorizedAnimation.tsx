import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface UnauthorizedAnimationProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const UNAUTHORIZED_ANIMATION_URL = 'https://lottie.host/17e7127f-a314-4da4-bea8-ffae0c555b3b/uUPLNBG9v7.lottie'

// Cache for animation data to avoid re-fetching
let animationCache: object | null = null
let animationPromise: Promise<object> | null = null

export default function UnauthorizedAnimation({ 
  className = '', 
  size = 'lg' 
}: UnauthorizedAnimationProps) {
  const [animationData, setAnimationData] = useState<object | null>(animationCache)

  useEffect(() => {
    // If already cached, use it immediately
    if (animationCache) {
      setAnimationData(animationCache)
      return
    }

    // If already fetching, wait for it
    if (animationPromise) {
      animationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    // Fetch animation
    animationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = UNAUTHORIZED_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            animationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(UNAUTHORIZED_ANIMATION_URL)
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
          animationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading Lottie animation:', error)
        animationPromise = null // Reset on error to allow retry
        throw error
      }
    })()

    animationPromise.finally(() => {
      animationPromise = null
    })
  }, [])

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64',
    xl: 'w-96 h-96',
  }

  // Show animation immediately if available, otherwise show nothing (no loading spinner)
  if (!animationData) {
    return <div className={`${sizeClasses[size]} ${className}`} />
  }

  return (
    <div className={`flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}

