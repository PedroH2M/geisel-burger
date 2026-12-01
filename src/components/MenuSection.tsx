import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus } from 'lucide-react'
import {
  MENU_ITEMS,
  formatCurrencyBRL,
  type MenuCategory,
  type MenuItem,
} from '../data/menu'
import { LottieIcon } from './LottieIcon'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'smashes', label: 'Smashes' },
  { id: 'artesanal', label: 'Na Brasa' },
  { id: 'sides', label: 'Fritas & Shakes' },
]

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all')
  const [addedBurst, setAddedBurst] = useState<Record<string, number>>({})

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.menu-card', {
          y: 22,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 84%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [selectedCategory], revertOnUpdate: true }
  )

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item)
    setAddedBurst((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }))
  }

  return (
    <section
      id="cardapio"
      ref={sectionRef}
      className="border-t border-[#FAF5EC]/10 bg-[#12100E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">
              Cardápio Oficial
            </span>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] text-[#FAF5EC] sm:text-5xl lg:text-6xl">
              ESCOLHA SEU PRÓXIMO VÍCIO.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar cardápio por categoria"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={active}
                  className={`btn-tactile min-h-[44px] rounded-full px-5 py-2 text-sm font-bold ${
                    active
                      ? 'bg-[#FF4500] text-[#FAF5EC] shadow-[0_8px_20px_rgba(255,69,0,0.3)]'
                      : 'border border-[#FAF5EC]/15 bg-[#161412] text-[#B6ADA0] hover:border-[#E08E24]/60 hover:text-[#FAF5EC]'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="menu-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const burstCount = addedBurst[item.id] ?? 0
            return (
              <article
                key={item.id}
                className="menu-card group flex flex-col overflow-hidden rounded-3xl border border-[#FAF5EC]/10 bg-[#161412] transition-colors duration-200 hover:border-[#E08E24]/55"
              >
                <div className="relative h-60 overflow-hidden bg-[#0B0A09]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161412] via-transparent to-black/20"
                  />
                  {item.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0B0A09]/88 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#F5A623] backdrop-blur-sm">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute top-3.5 right-3.5 rounded-full border border-[#FAF5EC]/15 bg-[#0B0A09]/80 px-3 py-1 text-xs font-semibold text-[#FAF5EC] backdrop-blur-sm">
                    {item.weight}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl tracking-wide text-[#FAF5EC]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-lg font-extrabold text-[#F5A623]">
                        {formatCurrencyBRL(item.price)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B6ADA0]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#FAF5EC]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="btn-tactile btn-sheen inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E08E24] px-5 py-2.5 text-sm font-extrabold text-[#0B0A09] hover:bg-[#F5A623]"
                    >
                      {burstCount > 0 ? (
                        <LottieIcon
                          name="check-burst"
                          loop={false}
                          autoplay={false}
                          playKey={burstCount}
                          className="h-5 w-5"
                        />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {burstCount > 0 ? 'Adicionar mais um' : 'Adicionar à sacola'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
