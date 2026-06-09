import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router'
import { Minus, Plus, X } from 'lucide-react'

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  size: string
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem('maison_cart')
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch {
      setItems([])
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('maison_cart', JSON.stringify(items))
    }
  }, [items, mounted])

  const updateQuantity = useCallback((id: string, size: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id && item.size === size) {
          const newQty = Math.max(1, item.quantity + delta)
          return { ...item, quantity: newQty }
        }
        return item
      })
    )
  }, [])

  const removeItem = useCallback((id: string, size: string) => {
    setItems((prev) => prev.filter((item) => !(item.id === id && item.size === size)))
  }, [])

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 500 ? 0 : 25
  const total = subtotal + shipping

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] pt-[80px] bg-[var(--bg-primary)]">
        <div className="max-w-[1440px] mx-auto px-6 py-20">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-48 mb-8" />
            <div className="h-32 bg-gray-200 rounded mb-4" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] pt-[80px] bg-[var(--bg-primary)]">
      <div className="max-w-[1440px] mx-auto px-6 py-16 lg:py-20">
        {/* Header */}
        <h1 className="font-sora text-[clamp(32px,5vw,56px)] font-bold uppercase tracking-[-0.02em] text-[var(--text-primary)] mb-12">
          YOUR CART
        </h1>

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-inter text-[18px] text-[var(--text-muted)] mb-6">
              Your cart is empty
            </p>
            <Link
              to="/shop"
              className="inline-block font-inter text-[14px] font-medium uppercase tracking-[0.05em] bg-[var(--text-primary)] text-[var(--text-inverse)] px-8 py-3 rounded-sm hover:bg-[#333] transition-colors duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* Cart Content */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 sm:gap-6 bg-white rounded-lg p-4 sm:p-6 transition-shadow duration-300 hover:shadow-md"
                >
                  {/* Image */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 overflow-hidden rounded-md bg-[var(--bg-primary)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-sora text-[15px] sm:text-[16px] font-semibold text-[var(--text-primary)] mb-1 truncate">
                          {item.name}
                        </h3>
                        <span className="inline-block font-inter text-[11px] uppercase tracking-[0.05em] text-[var(--text-muted)] border border-[var(--border-light)] px-2 py-0.5 rounded-sm mb-3">
                          Size {item.size}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-[var(--text-muted)] hover:text-[var(--maison-accent)] transition-colors duration-200 p-1"
                        aria-label="Remove item"
                      >
                        <X size={18} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[var(--border-light)] rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} strokeWidth={1.5} />
                        </button>
                        <span className="font-inter text-[14px] text-[var(--text-primary)] w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} strokeWidth={1.5} />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="font-sora text-[15px] sm:text-[16px] font-semibold text-[var(--text-primary)]">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 sm:p-8 sticky top-24">
                <h2 className="font-sora text-[18px] font-bold text-[var(--text-primary)] mb-6 uppercase tracking-[0.05em]">
                  Summary
                </h2>

                <div className="space-y-4 font-inter text-[14px] mb-6">
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Subtotal</span>
                    <span className="text-[var(--text-primary)]">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Shipping</span>
                    <span className="text-[var(--text-primary)]">
                      {shipping === 0 ? 'Free' : `$${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[12px] text-[var(--text-muted)] italic">
                      Free shipping on orders over $500
                    </p>
                  )}
                  <div className="border-t border-[var(--border-light)] pt-4 flex justify-between">
                    <span className="font-medium text-[var(--text-primary)]">Total</span>
                    <span className="font-sora text-[18px] font-bold text-[var(--text-primary)]">
                      ${total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button className="w-full font-inter text-[14px] font-medium uppercase tracking-[0.05em] bg-[var(--text-primary)] text-[var(--text-inverse)] py-4 rounded-sm hover:bg-[#333] transition-colors duration-300">
                  Checkout
                </button>

                <Link
                  to="/shop"
                  className="block text-center mt-4 font-inter text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300 underline underline-offset-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
