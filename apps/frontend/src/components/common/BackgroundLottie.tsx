import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface BackgroundLottieProps {
  className?: string
}

const BACKGROUND_ANIMATION_URL = 'https://lottie.host/6a882e75-243e-4deb-94ac-33e5d808f490/CNSmtli57d.lottie'

let backgroundAnimationCache: object | null = null
let backgroundAnimationPromise: Promise<object> | null = null

export default function BackgroundLottie({ className = '' }: BackgroundLottieProps) {
  const [animationData, setAnimationData] = useState<object | null>(backgroundAnimationCache)

  useEffect(() => {
    if (backgroundAnimationCache) {
      setAnimationData(backgroundAnimationCache)
      return
    }

    if (backgroundAnimationPromise) {
      backgroundAnimationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    backgroundAnimationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = BACKGROUND_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            backgroundAnimationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(BACKGROUND_ANIMATION_URL)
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
          backgroundAnimationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading background animation:', error)
        backgroundAnimationPromise = null
        throw error
      }
    })()

    backgroundAnimationPromise.finally(() => {
      backgroundAnimationPromise = null
    })
  }, [])

  if (!animationData) {
    return <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 0 }} />
  }

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 0 }}>
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        style={{ width: '100%', height: '100%', opacity: 0.08 }}
      />
    </div>
  )
}

