import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Flame, Star } from 'lucide-react'
import { LottieIcon } from './LottieIcon'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface HeroProps {
  onQuickOrder: () => void
}

export function Hero({ onQuickOrder }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const burgerVisualRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.from('.hero-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        }).from(
          '.hero-burger-frame',
          {
            scale: 0.94,
            x: 32,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )

        if (burgerVisualRef.current) {
          gsap.to(burgerVisualRef.current, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          })
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FF4500] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[92vh] lg:flex lg:items-center"
    >
      {/* Subtle dark atmospheric gradient to integrate the studio photo naturally and guarantee text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_52%,rgba(255,69,0,0)_0%,rgba(11,10,9,0.28)_62%,rgba(11,10,9,0.72)_100%)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#0B0A09]/25 bg-[#0B0A09]/85 px-3.5 py-1.5 backdrop-blur-sm">
            <LottieIcon name="flame" className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FAF5EC]">
              Desde 2020 • Smash na Brasa
            </span>
          </div>

          <h1 className="hero-reveal font-display mt-5 text-[3.5rem] leading-[0.92] text-[#0B0A09] sm:text-[4.8rem] lg:text-[5.5rem]">
            CROSTA NA CHAPA.
            <span className="block text-[#FAF5EC] drop-shadow-[0_4px_18px_rgba(11,10,9,0.35)]">
              CHEDDAR NO LIMITE.
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-[54ch] text-base font-medium leading-relaxed text-[#0B0A09] sm:text-lg">
            Blend Angus fresco moído todo dia, prensado na chapa fervente para selar a crosta
            caramelizada, com bacon defumado crocante e brioche tostado na manteiga.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#cardapio"
              className="btn-tactile btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0B0A09] px-7 py-3 text-sm font-extrabold text-[#FAF5EC] shadow-[0_14px_30px_rgba(11,10,9,0.35)] hover:bg-[#161412]"
            >
              Explorar Cardápio
              <ArrowDownRight className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onQuickOrder}
              className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#0B0A09] bg-[#FAF5EC]/95 px-6 py-3 text-sm font-extrabold text-[#0B0A09] hover:bg-[#FAF5EC]"
            >
              Adicionar Mais Pedido
            </button>
          </div>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-5 border-t border-[#0B0A09]/20 pt-5 text-sm font-bold text-[#0B0A09]">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#0B0A09] text-[#0B0A09]" aria-hidden="true" />
              <span>4.9/5 em mais de 4.200 pedidos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#0B0A09]" aria-hidden="true" />
              <span>100% Carne Angus Fresca</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-6">
          <div
            ref={burgerVisualRef}
            className="hero-burger-frame relative mx-auto max-w-[560px] will-change-transform"
          >
            {/* Seamless radial vignette blending the orange studio shot directly into #FF4500 */}
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#0B0A09]/25 bg-[#FF4500] shadow-[0_30px_70px_rgba(11,10,9,0.45)]">
              <img
                src="/images/hero-burger.jpg"
                alt="Mão segurando o Geisel Duplo Bacon com dois smashes Angus, cheddar derretido, bacon crocante e pão brioche sobre fundo laranja vibrante"
                className="h-[390px] w-full object-cover object-center sm:h-[470px] lg:h-[520px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(255,69,0,0.42)_100%)]"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-[#E08E24]/40 bg-[#0B0A09]/90 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                    Destaque da Chapa
                  </p>
                  <p className="font-display text-xl tracking-wide text-[#FAF5EC]">
                    GEISEL DUPLO BACON
                  </p>
                </div>
                <span className="rounded-full bg-[#FF4500] px-3.5 py-1.5 text-sm font-extrabold text-[#FAF5EC]">
                  R$ 39,90
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#anatomia"
        aria-label="Rolar para descobrir a anatomia do burger"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#FAF5EC]/90 transition-opacity hover:opacity-100 lg:flex"
      >
        <LottieIcon name="scroll-indicator" className="h-9 w-7" />
      </a>
    </section>
  )
}
