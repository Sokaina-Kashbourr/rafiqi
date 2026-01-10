import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface StatLottieProps {
  className?: string
}

const STAT_ANIMATION_URL = 'https://lottie.host/7ed3b403-1243-42a1-a6f6-d4a70d0c858e/FaeMPOS5W6.lottie'

let statAnimationCache: object | null = null
let statAnimationPromise: Promise<object> | null = null

export default function StatLottie({ className = '' }: StatLottieProps) {
  const [animationData, setAnimationData] = useState<object | null>(statAnimationCache)

  useEffect(() => {
    if (statAnimationCache) {
      setAnimationData(statAnimationCache)
      return
    }

    if (statAnimationPromise) {
      statAnimationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    statAnimationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = STAT_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            statAnimationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(STAT_ANIMATION_URL)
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
          statAnimationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading stat animation:', error)
        statAnimationPromise = null
        throw error
      }
    })()

    statAnimationPromise.finally(() => {
      statAnimationPromise = null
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

