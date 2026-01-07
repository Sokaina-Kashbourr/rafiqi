import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface NotFoundAnimationProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const NOT_FOUND_ANIMATION_URL = 'https://lottie.host/7e732a34-563d-40f7-8460-29590de752c9/CLGaRyAawQ.lottie'

// Cache for animation data to avoid re-fetching
let notFoundAnimationCache: object | null = null
let notFoundAnimationPromise: Promise<object> | null = null

export default function NotFoundAnimation({ 
  className = '', 
  size = 'lg' 
}: NotFoundAnimationProps) {
  const [animationData, setAnimationData] = useState<object | null>(notFoundAnimationCache)

  useEffect(() => {
    // If already cached, use it immediately
    if (notFoundAnimationCache) {
      setAnimationData(notFoundAnimationCache)
      return
    }

    // If already fetching, wait for it
    if (notFoundAnimationPromise) {
      notFoundAnimationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    // Fetch animation
    notFoundAnimationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = NOT_FOUND_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            notFoundAnimationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(NOT_FOUND_ANIMATION_URL)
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
          notFoundAnimationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading Lottie animation:', error)
        notFoundAnimationPromise = null // Reset on error to allow retry
        throw error
      }
    })()

    notFoundAnimationPromise.finally(() => {
      notFoundAnimationPromise = null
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

