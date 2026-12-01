import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, MapPin, Phone, Star } from 'lucide-react'
import { REVIEWS } from '../data/menu'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ReviewsAndLocation() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.review-card', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.reviews-grid',
            start: 'top 82%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="onde-estamos"
      ref={sectionRef}
      className="border-t border-[#FAF5EC]/10 bg-[#12100E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">
            Quem já provou
          </span>
          <h2 className="font-display mt-3 text-4xl leading-[0.95] text-[#FAF5EC] sm:text-5xl">
            AVALIAÇÕES REAIS DE QUEM PEDE TODA SEMANA.
          </h2>
        </div>

        <div className="reviews-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="review-card flex flex-col justify-between rounded-3xl border border-[#FAF5EC]/10 bg-[#161412] p-6"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`Nota ${review.rating} de 5`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F5A623] text-[#F5A623]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#FAF5EC]/90">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-6 border-t border-[#FAF5EC]/10 pt-4 text-xs">
                <p className="font-bold text-[#FAF5EC]">{review.author}</p>
                <p className="mt-0.5 text-[#B6ADA0]">
                  {review.neighborhood} • Favorito: {review.favorite}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* High-impact final conversion & location banner */}
        <div className="mt-16 overflow-hidden rounded-[2rem] border-2 border-[#0B0A09] bg-[#FF4500] p-8 text-[#0B0A09] shadow-[0_24px_60px_rgba(255,69,0,0.2)] sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#0B0A09] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#F5A623]">
                Balcão & Delivery Próprio
              </span>
              <h2 className="font-display mt-4 text-4xl leading-[0.95] text-[#0B0A09] sm:text-5xl lg:text-6xl">
                CHAPA ACESA HOJE ATÉ 23H30.
              </h2>
              <p className="mt-3 max-w-[52ch] text-base font-semibold text-[#0B0A09]/90">
                Peça pelo cardápio acima ou retire direto no balcão sem taxa de entrega.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl bg-[#0B0A09] p-6 text-[#FAF5EC] lg:col-span-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Rua da Brasa Artesanal, 202</p>
                  <p className="text-xs text-[#B6ADA0]">Vila Mariana • São Paulo, SP</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Terça a Domingo</p>
                  <p className="text-xs text-[#B6ADA0]">18h00 às 23h30 (Sex e Sáb até 00h30)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">(11) 99999-2020</p>
                  <p className="text-xs text-[#B6ADA0]">Atendimento direto e retirada expressa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
