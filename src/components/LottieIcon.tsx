import { useEffect, useRef } from 'react'
import lottie, { type AnimationItem } from 'lottie-web'
import flameData from '../assets/lottie/flame.json'
import scrollIndicatorData from '../assets/lottie/scroll-indicator.json'
import checkBurstData from '../assets/lottie/check-burst.json'

export type LottieIconName = 'flame' | 'scroll-indicator' | 'check-burst'

const ANIMATION_MAP: Record<LottieIconName, object> = {
  flame: flameData,
  'scroll-indicator': scrollIndicatorData,
  'check-burst': checkBurstData,
}

interface LottieIconProps {
  name: LottieIconName
  loop?: boolean
  autoplay?: boolean
  playKey?: number
  className?: string
}

/**
 * Lightweight vector Lottie wrapper with strict unmount cleanup,
 * viewport pause optimization, and prefers-reduced-motion fallback.
 */
export function LottieIcon({
  name,
  loop = true,
  autoplay = true,
  playKey = 0,
  className = 'w-6 h-6',
}: LottieIconProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<AnimationItem | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const anim = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: reducedMotion ? false : loop,
      autoplay: reducedMotion ? false : autoplay,
      animationData: ANIMATION_MAP[name],
      rendererSettings: {
        progressiveLoad: true,
      },
    })

    animRef.current = anim

    if (reducedMotion) {
      const restingFrame = name === 'check-burst' ? Math.max(0, anim.totalFrames - 1) : 0
      anim.goToAndStop(restingFrame, true)
    }

    let observer: IntersectionObserver | null = null
    if (!reducedMotion && loop && autoplay) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            anim.play()
          } else {
            anim.pause()
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(container)
    }

    return () => {
      observer?.disconnect()
      anim.destroy()
      animRef.current = null
    }
  }, [name, loop, autoplay])

  useEffect(() => {
    const anim = animRef.current
    if (!anim || playKey === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      anim.goToAndStop(Math.max(0, anim.totalFrames - 1), true)
    } else {
      anim.goToAndPlay(0, true)
    }
  }, [playKey])

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
    />
  )
}
