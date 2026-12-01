import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatCurrencyBRL, type MenuItem } from '../data/menu'

export interface CartEntry {
  item: MenuItem
  quantity: number
}

interface CartDrawerProps {
  open: boolean
  entries: CartEntry[]
  onClose: () => void
  onUpdateQty: (itemId: string, delta: number) => void
  onClear: () => void
}

export function CartDrawer({
  open,
  entries,
  onClose,
  onUpdateQty,
  onClear,
}: CartDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [orderSent, setOrderSent] = useState(false)

  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)

  useEffect(() => {
    if (!open) return

    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOrderSent(false)
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleClose = () => {
    setOrderSent(false)
    onClose()
  }

  const handleCheckout = () => {
    setOrderSent(true)
    onClear()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-[#0B0A09]/75 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E08E24]/30 bg-[#161412] text-[#FAF5EC] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#FAF5EC]/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5A623]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-display text-2xl tracking-wide">
              Sua Sacola
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Fechar sacola"
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF5EC]/15 text-[#FAF5EC] hover:border-[#F5A623]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderSent ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-[#F5A623]" aria-hidden="true" />
              <h3 className="font-display mt-4 text-3xl text-[#FAF5EC]">
                Pedido enviado para a chapa
              </h3>
              <p className="mt-2 max-w-[32ch] text-sm text-[#B6ADA0]">
                Seu pedido entrou na fila da cozinha Geisel Burger. Tempo estimado: 25 a 30 minutos.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="btn-tactile mt-6 min-h-[44px] rounded-full bg-[#FF4500] px-6 py-2.5 text-sm font-extrabold text-[#FAF5EC]"
              >
                Voltar para a página
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#B6ADA0]" aria-hidden="true" />
              <p className="mt-4 text-base font-bold text-[#FAF5EC]">Sua sacola está vazia</p>
              <p className="mt-1 max-w-[28ch] text-sm text-[#B6ADA0]">
                Escolha um smash na brasa ou acompanhamento do cardápio para montar seu pedido.
              </p>
              <a
                href="#cardapio"
                onClick={handleClose}
                className="btn-tactile mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#E08E24] px-6 py-2.5 text-sm font-extrabold text-[#0B0A09]"
              >
                Ir para o cardápio
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {entries.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#FAF5EC]/10 bg-[#0B0A09] p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#FAF5EC]">{item.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#F5A623]">
                      {formatCurrencyBRL(item.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Remover uma unidade de ${item.name}`}
                      className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF5EC]/15 text-[#FAF5EC] hover:border-[#F5A623]"
                    >
                      {quantity === 1 ? (
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Adicionar mais uma unidade de ${item.name}`}
                      className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF5EC]/15 text-[#FAF5EC] hover:border-[#F5A623]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 && !orderSent && (
          <div className="border-t border-[#FAF5EC]/10 bg-[#0B0A09] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B6ADA0]">Subtotal</span>
              <span className="text-xl font-extrabold text-[#FAF5EC]">
                {formatCurrencyBRL(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="btn-tactile btn-sheen mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#FF4500] px-6 py-3 text-sm font-extrabold text-[#FAF5EC] hover:bg-[#E03A00]"
            >
              Finalizar Pedido Agora
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
