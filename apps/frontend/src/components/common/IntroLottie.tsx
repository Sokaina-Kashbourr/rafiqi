import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface IntroLottieProps {
  className?: string
}

const INTRO_ANIMATION_URL = 'https://lottie.host/2f4ed993-6005-430f-9736-48ec5d72731d/npaDU5VCTe.lottie'

let introAnimationCache: object | null = null
let introAnimationPromise: Promise<object> | null = null

export default function IntroLottie({ className = '' }: IntroLottieProps) {
  const [animationData, setAnimationData] = useState<object | null>(introAnimationCache)

  useEffect(() => {
    if (introAnimationCache) {
      setAnimationData(introAnimationCache)
      return
    }

    if (introAnimationPromise) {
      introAnimationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    introAnimationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = INTRO_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            introAnimationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(INTRO_ANIMATION_URL)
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
          introAnimationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading intro animation:', error)
        introAnimationPromise = null
        throw error
      }
    })()

    introAnimationPromise.finally(() => {
      introAnimationPromise = null
    })
  }, [])

  if (!animationData) {
    return <div className={`${className}`} />
  }

  return (
    <div className={`w-full h-full flex items-center justify-center ${className}`}>
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}

