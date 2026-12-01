import { useCallback, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { BurgerAnatomy } from './components/BurgerAnatomy'
import { MenuSection } from './components/MenuSection'
import { StorySection } from './components/StorySection'
import { ReviewsAndLocation } from './components/ReviewsAndLocation'
import { Footer } from './components/Footer'
import { CartDrawer, type CartEntry } from './components/CartDrawer'
import { MENU_ITEMS, type MenuItem } from './data/menu'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export function App() {
  useSmoothScroll()

  const [cartOpen, setCartOpen] = useState(false)
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([])
  const [liveStatus, setLiveStatus] = useState('')

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCartEntries((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id)
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        )
      }
      return [...prev, { item, quantity: 1 }]
    })
    setLiveStatus(`${item.name} adicionado à sacola.`)
  }, [])

  const handleUpdateQty = useCallback((itemId: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    )
  }, [])

  const handleQuickOrder = useCallback(() => {
    handleAddToCart(MENU_ITEMS[0])
    setCartOpen(true)
  }, [handleAddToCart])

  const totalCount = cartEntries.reduce((sum, entry) => sum + entry.quantity, 0)

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#FAF5EC]">
      {/* Persistent polite live region for screen-reader cart announcements */}
      <div role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main id="conteudo-principal" tabIndex={-1}>
        <Hero onQuickOrder={handleQuickOrder} />
        <Marquee />
        <BurgerAnatomy />
        <MenuSection onAddToCart={handleAddToCart} />
        <StorySection />
        <ReviewsAndLocation />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        entries={cartEntries}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCartEntries([])}
      />
    </div>
  )
}

export default App
