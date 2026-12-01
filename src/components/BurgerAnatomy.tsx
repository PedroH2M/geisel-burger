import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ANATOMY_LAYERS } from '../data/menu'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function BurgerAnatomy() {
  const sectionRef = useRef<HTMLElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [activeLayer, setActiveLayer] = useState(ANATOMY_LAYERS[2].id)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anatomy-card', {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.anatomy-list',
            start: 'top 80%',
            once: true,
          },
        })

        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.anatomy-list',
                start: 'top 75%',
                end: 'bottom 65%',
                scrub: 0.6,
              },
            }
          )
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const currentLayer =
    ANATOMY_LAYERS.find((layer) => layer.id === activeLayer) ?? ANATOMY_LAYERS[0]

  return (
    <section
      id="anatomia"
      ref={sectionRef}
      className="relative bg-[#0B0A09] bg-grain py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky left visual showcase */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">
              A Engenharia da Brasa
            </span>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] text-[#FAF5EC] sm:text-5xl lg:text-6xl">
              CINCO CAMADAS DE PURO IMPACTO.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#B6ADA0]">
              Cada smash é prensado na chapa a 230°C para travar os sucos internos e caramelizar as
              bordas. Selecione ou role pelas camadas para ver o padrão Geisel.
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#E08E24]/30 bg-[#161412] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/menu-smash-classic.jpg"
                  alt="Corte detalhado de smash burger artesanal com duas carnes, cheddar e brioche"
                  className="h-64 w-full object-cover sm:h-72"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#E08E24]/35 bg-[#0B0A09]/92 px-4 py-3 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                      Camada {currentLayer.step} • {currentLayer.temp}
                    </span>
                  </div>
                  <p className="font-display mt-1 text-2xl text-[#FAF5EC]">
                    {currentLayer.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right sequenced layers with scroll progress bar */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 hidden w-0.5 bg-[#FAF5EC]/10 sm:block"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[#FF4500] to-[#F5A623] will-change-transform"
              />
            </div>

            <div className="anatomy-list space-y-4 sm:pl-14">
              {ANATOMY_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayer
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    onMouseEnter={() => setActiveLayer(layer.id)}
                    aria-pressed={isSelected}
                    className={`anatomy-card group relative w-full rounded-2xl border p-6 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#F5A623] bg-[#161412] shadow-[0_14px_34px_rgba(224,142,36,0.12)]'
                        : 'border-[#FAF5EC]/10 bg-[#161412]/60 hover:border-[#E08E24]/45 hover:bg-[#161412]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[2.65rem] hidden h-4 w-4 rounded-full border-2 transition-colors sm:block ${
                        isSelected
                          ? 'border-[#FAF5EC] bg-[#FF4500]'
                          : 'border-[#E08E24]/50 bg-[#0B0A09]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-3xl tracking-wider text-[#F5A623]">
                        {layer.step}
                      </span>
                      <span className="rounded-full border border-[#E08E24]/30 bg-[#0B0A09] px-3 py-1 text-xs font-bold text-[#FAF5EC]">
                        {layer.temp}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-[#FAF5EC]">{layer.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B6ADA0]">{layer.detail}</p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
