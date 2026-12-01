import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Clock, Flame } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.story-bento', {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        })

        document.querySelectorAll<HTMLElement>('.stat-counter').forEach((el) => {
          const target = Number(el.dataset.target ?? '0')
          const suffix = el.dataset.suffix ?? ''
          const prefix = el.dataset.prefix ?? ''
          const obj = { val: 0 }

          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`
            },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="border-t border-[#FAF5EC]/10 bg-[#0B0A09] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Brand Crest Card */}
          <div className="story-bento flex flex-col items-center justify-center rounded-3xl border border-[#E08E24]/35 bg-[#161412] p-8 text-center lg:col-span-5">
            <div className="relative flex h-64 w-52 items-center justify-center overflow-hidden rounded-[999px] border-4 border-[#E08E24] bg-[#0B0A09] shadow-[0_0_60px_rgba(224,142,36,0.22)]">
              <img
                src="/images/geisel-logo.jpg"
                alt="Brasão oficial Geisel Burger Since 2020"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">
              Identidade Original
            </p>
            <h2 className="font-display mt-2 text-4xl text-[#FAF5EC]">
              NASCIDOS NA CHAPA EM 2020.
            </h2>
          </div>

          {/* Story Narrative & Metrics */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="story-bento rounded-3xl border border-[#FAF5EC]/10 bg-[#161412] p-7 sm:col-span-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">
                <Flame className="h-4 w-4 text-[#FF4500]" aria-hidden="true" />
                Nossa História
              </span>
              <h3 className="font-display mt-3 text-3xl text-[#FAF5EC] sm:text-4xl">
                SEM ATALHOS, SEM CARNE CONGELADA, SÓ BRASA E PRECISÃO.
              </h3>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#B6ADA0]">
                A Geisel Burger começou em 2020 com uma chapa de ferro fundido, um blend autoral de
                cortes Angus e a obsessão por entregar o smash mais crocante da cidade. Quatro anos
                depois, a regra continua a mesma: pão assado na manhã do pedido, bacon defumado na
                casa e entrega rápida para chegar quente à sua mesa.
              </p>
            </div>

            <div className="story-bento rounded-3xl border border-[#FAF5EC]/10 bg-[#161412] p-6">
              <Award className="h-6 w-6 text-[#F5A623]" aria-hidden="true" />
              <p
                className="stat-counter font-display mt-4 text-5xl text-[#FAF5EC]"
                data-target="85"
                data-prefix="+"
                data-suffix="K"
              >
                +85K
              </p>
              <p className="mt-1 text-sm font-medium text-[#B6ADA0]">
                Burgers prensados e servidos desde 2020
              </p>
            </div>

            <div className="story-bento rounded-3xl border border-[#FAF5EC]/10 bg-[#161412] p-6">
              <Clock className="h-6 w-6 text-[#FF4500]" aria-hidden="true" />
              <p
                className="stat-counter font-display mt-4 text-5xl text-[#FAF5EC]"
                data-target="28"
                data-suffix=" min"
              >
                28 min
              </p>
              <p className="mt-1 text-sm font-medium text-[#B6ADA0]">
                Tempo médio de preparo e entrega térmica
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
