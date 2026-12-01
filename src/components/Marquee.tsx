import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Pause, Play } from 'lucide-react'

gsap.registerPlugin(useGSAP)

const ITEMS = [
  'GEISEL BURGER',
  'SINCE 2020',
  'SMASH NA BRASA',
  'CHEDDAR INGLÊS',
  'BACON DEFUMADO',
  'BRIOCHE ARTESANAL',
]

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const [paused, setPaused] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        tweenRef.current = gsap.to('.marquee-group', {
          xPercent: -100,
          repeat: -1,
          duration: 24,
          ease: 'none',
        })
      })

      return () => {
        tweenRef.current?.kill()
        mm.revert()
      }
    },
    { scope: trackRef }
  )

  const togglePause = () => {
    const next = !paused
    setPaused(next)
    if (tweenRef.current) {
      if (next) tweenRef.current.pause()
      else tweenRef.current.resume()
    }
  }

  return (
    <section
      aria-label="Destaques da casa Geisel Burger"
      className="relative border-y-2 border-[#0B0A09] bg-[#E08E24] text-[#0B0A09]"
    >
      <div
        ref={trackRef}
        onMouseEnter={() => tweenRef.current?.timeScale(0.35)}
        onMouseLeave={() => tweenRef.current?.timeScale(1)}
        className="flex items-center overflow-hidden py-3"
      >
        <div className="marquee-group flex shrink-0 items-center gap-8 pr-8 will-change-transform">
          {ITEMS.map((text) => (
            <span key={text} className="flex items-center gap-8">
              <span className="font-display text-2xl tracking-wider sm:text-3xl">{text}</span>
              <span className="h-2 w-2 rounded-full bg-[#0B0A09]" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="marquee-group flex shrink-0 items-center gap-8 pr-8 will-change-transform">
          {ITEMS.map((text) => (
            <span key={`dup-${text}`} className="flex items-center gap-8">
              <span className="font-display text-2xl tracking-wider sm:text-3xl">{text}</span>
              <span className="h-2 w-2 rounded-full bg-[#0B0A09]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* WCAG 2.2.2 pause control for continuous moving content */}
      <button
        type="button"
        onClick={togglePause}
        aria-label={paused ? 'Retomar faixa em movimento' : 'Pausar faixa em movimento'}
        className="btn-tactile absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#0B0A09] text-[#FAF5EC] shadow-md hover:bg-[#161412]"
      >
        {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
    </section>
  )
}
