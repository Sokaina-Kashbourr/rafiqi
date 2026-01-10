import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import JSZip from 'jszip'

interface CTALottieProps {
  className?: string
}

const CTA_ANIMATION_URL = 'https://lottie.host/45537a03-a449-4a71-ac15-f29915718ead/Lks6ZtQr2L.lottie'

let ctaAnimationCache: object | null = null
let ctaAnimationPromise: Promise<object> | null = null

export default function CTALottie({ className = '' }: CTALottieProps) {
  const [animationData, setAnimationData] = useState<object | null>(ctaAnimationCache)

  useEffect(() => {
    if (ctaAnimationCache) {
      setAnimationData(ctaAnimationCache)
      return
    }

    if (ctaAnimationPromise) {
      ctaAnimationPromise.then((data) => {
        setAnimationData(data)
      }).catch(() => {
        // Handle error silently
      })
      return
    }

    ctaAnimationPromise = (async () => {
      try {
        // Try to fetch as JSON first
        try {
          const jsonUrl = CTA_ANIMATION_URL.replace('.lottie', '.json')
          const jsonResponse = await fetch(jsonUrl)
          if (jsonResponse.ok) {
            const data = await jsonResponse.json()
            ctaAnimationCache = data
            setAnimationData(data)
            return data
          }
        } catch (jsonError) {
          // JSON fetch failed, try .lottie extraction
        }

        // If JSON fetch fails, fetch the .lottie file (ZIP) and extract
        const response = await fetch(CTA_ANIMATION_URL)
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
          ctaAnimationCache = data
          setAnimationData(data)
          return data
        } else {
          console.error('No animation JSON found in .lottie file')
          throw new Error('No animation found in file')
        }
      } catch (error) {
        console.error('Error loading CTA animation:', error)
        ctaAnimationPromise = null
        throw error
      }
    })()

    ctaAnimationPromise.finally(() => {
      ctaAnimationPromise = null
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

