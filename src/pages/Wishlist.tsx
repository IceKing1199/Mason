import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router'
import { X, ShoppingBag } from 'lucide-react'

interface WishlistItem {
  id: string
  name: string
  price: number
  image: string
}

export default function Wishlist() {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem('maison_wishlist')
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch {
      setItems([])
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('maison_wishlist', JSON.stringify(items))
    }
  }, [items, mounted])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const moveToCart = useCallback((item: WishlistItem) => {
    // Add to cart
    try {
      const storedCart = localStorage.getItem('maison_cart')
      const cart: Array<WishlistItem & { quantity: number; size: string }> = storedCart
        ? JSON.parse(storedCart)
        : []
      const existing = cart.find((c) => c.id === item.id)
      if (existing) {
        existing.quantity += 1
      } else {
        cart.push({ ...item, quantity: 1, size: 'M' })
      }
      localStorage.setItem('maison_cart', JSON.stringify(cart))
    } catch {
      // silently fail
    }
    // Remove from wishlist
    setItems((prev) => prev.filter((i) => i.id !== item.id))
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] pt-[80px] bg-[var(--bg-primary)]">
        <div className="max-w-[1440px] mx-auto px-6 py-20">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-56 mb-8" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded" />
              ))}
            </div>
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
          YOUR WISHLIST
        </h1>

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-inter text-[18px] text-[var(--text-muted)] mb-6">
              Your wishlist is empty
            </p>
            <Link
              to="/shop"
              className="inline-block font-inter text-[14px] font-medium uppercase tracking-[0.05em] bg-[var(--text-primary)] text-[var(--text-inverse)] px-8 py-3 rounded-sm hover:bg-[#333] transition-colors duration-300"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-md"
              >
                {/* Remove Button */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 text-[var(--text-muted)] hover:text-[var(--maison-accent)] transition-colors duration-200 shadow-sm"
                  aria-label="Remove from wishlist"
                >
                  <X size={14} strokeWidth={1.5} />
                </button>

                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden bg-[var(--bg-primary)]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-sora text-[14px] font-semibold text-[var(--text-primary)] mb-1 truncate">
                    {item.name}
                  </h3>
                  <p className="font-sora text-[14px] text-[var(--text-muted)] mb-3">
                    ${item.price.toLocaleString()}
                  </p>
                  <button
                    onClick={() => moveToCart(item)}
                    className="w-full flex items-center justify-center gap-2 font-inter text-[12px] font-medium uppercase tracking-[0.05em] bg-[var(--text-primary)] text-[var(--text-inverse)] py-2.5 rounded-sm hover:bg-[#333] transition-colors duration-300"
                  >
                    <ShoppingBag size={14} strokeWidth={1.5} />
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
