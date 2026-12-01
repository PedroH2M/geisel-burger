import { useEffect, useRef, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'

interface NavbarProps {
  cartCount: number
  onOpenCart: () => void
}

const NAV_LINKS = [
  { href: '#anatomia', label: 'A Brasa' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#historia', label: 'Nossa História' },
  { href: '#onde-estamos', label: 'Onde Estamos' },
]

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    firstMobileLinkRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0B0A09]/92 backdrop-blur-md border-b border-[#E08E24]/25 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0B0A09]/70 to-transparent'
      }`}
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#FAF5EC] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0B0A09]"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="group flex items-center gap-3 rounded-full pr-2 focus-visible:outline-offset-4"
          aria-label="Geisel Burger — Voltar ao início"
        >
          <span className="relative flex h-12 w-10 items-center justify-center overflow-hidden rounded-[999px] border-2 border-[#E08E24] bg-[#0B0A09] shadow-md transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/geisel-logo.jpg"
              alt="Emblema Geisel Burger Since 2020"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wider text-[#FAF5EC]">
              GEISEL BURGER
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5A623]">
              Since 2020
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#FAF5EC]/90 transition-colors hover:text-[#F5A623]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount > 0
                ? `Abrir sacola com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`
                : 'Abrir sacola de pedidos'
            }
            className="btn-tactile relative inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#E08E24]/45 bg-[#161412]/90 px-3.5 text-sm font-semibold text-[#FAF5EC] hover:border-[#F5A623] hover:bg-[#211d1a]"
          >
            <ShoppingBag className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
            <span className="hidden sm:inline">Sacola</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-extrabold transition-transform ${
                cartCount > 0
                  ? 'bg-[#FF4500] text-[#FAF5EC] scale-100'
                  : 'bg-[#FAF5EC]/15 text-[#FAF5EC]/80 scale-95'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <a
            href="#cardapio"
            className="btn-tactile btn-sheen hidden h-11 items-center justify-center rounded-full bg-[#E08E24] px-5 text-sm font-extrabold text-[#0B0A09] shadow-sm hover:bg-[#F5A623] sm:inline-flex"
          >
            Pedir Agora
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF5EC]/20 bg-[#161412]/80 text-[#FAF5EC] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu-drawer"
          className="border-t border-[#E08E24]/25 bg-[#0B0A09]/98 px-4 pb-6 pt-4 backdrop-blur-lg md:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#FAF5EC] hover:bg-[#161412] hover:text-[#F5A623]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cardapio"
              onClick={() => setMobileOpen(false)}
              className="btn-tactile mt-2 flex min-h-[46px] items-center justify-center rounded-full bg-[#FF4500] px-5 text-base font-extrabold text-[#FAF5EC]"
            >
              Ver Cardápio e Pedir
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
