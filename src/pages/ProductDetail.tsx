import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router'
import { Heart, ShoppingBag, Minus, Plus, ChevronLeft, Truck, RotateCcw, Shield } from 'lucide-react'
import { products } from './Shop'

const sizes = ['XS', 'S', 'M', 'L', 'XL']

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)

  const product = products.find((p) => p.id === productId)

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [inWishlist, setInWishlist] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  // Get 4 random related products (excluding current)
  const relatedProducts = useMemo(() => {
    const others = products.filter((p) => p.id !== productId)
    const shuffled = [...others].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 4)
  }, [productId])

  if (!product) {
    return (
      <div className="min-h-[100dvh] pt-[120px] pb-20 px-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-sora text-3xl font-bold text-[#111111] mb-4">Product Not Found</h1>
          <p className="font-inter text-[#777777] mb-6">
            The product you are looking for does not exist.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white rounded-full font-inter font-medium text-sm hover:bg-[#333] transition-colors duration-300"
          >
            <ChevronLeft size={18} />
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const decrementQty = () => setQuantity((q) => Math.max(1, q - 1))
  const incrementQty = () => setQuantity((q) => Math.min(10, q + 1))

  return (
    <div className="min-h-[100dvh] pt-[80px] pb-20">
      {/* Breadcrumb */}
      <div className="px-6 py-4 border-b border-[#e1e1e1]">
        <div className="max-w-[1440px] mx-auto flex items-center gap-2 text-sm font-inter text-[#777777]">
          <Link to="/" className="hover:text-[#111111] transition-colors duration-300">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#111111] transition-colors duration-300">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#111111] truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Product Image */}
          <div className="relative aspect-[3/4] lg:aspect-[4/5] bg-[#f4f4f4] rounded-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col py-2 lg:py-6">
            <h1 className="font-sora text-3xl lg:text-4xl font-bold text-[#111111] mb-2">
              {product.name}
            </h1>
            <p className="font-inter text-2xl text-[#111111] mb-4">
              ${product.price.toLocaleString()}
            </p>

            {/* Model Badge */}
            {product.model && (
              <span className="inline-flex items-center self-start px-4 py-1.5 bg-[#f4f4f4] rounded-full text-sm font-inter text-[#777777] mb-6">
                Worn by {product.model}
              </span>
            )}

            {/* Description */}
            <p className="font-inter text-[15px] text-[#777777] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="font-inter text-sm font-medium text-[#111111]">Select Size</p>
                <button className="font-inter text-sm text-[#777777] hover:text-[#111111] transition-colors duration-300 underline">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`
                      w-14 h-14 rounded-xl text-sm font-inter font-medium border
                      transition-all duration-200
                      ${
                        selectedSize === size
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#e1e1e1] text-[#111111] hover:border-[#111111]'
                      }
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <p className="font-inter text-sm font-medium text-[#111111] mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={decrementQty}
                  className="w-12 h-12 rounded-xl border border-[#e1e1e1] flex items-center justify-center hover:border-[#111111] transition-colors duration-200"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="font-inter text-lg font-medium text-[#111111] w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={incrementQty}
                  className="w-12 h-12 rounded-xl border border-[#e1e1e1] flex items-center justify-center hover:border-[#111111] transition-colors duration-200"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <button
                onClick={handleAddToCart}
                className={`
                  flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-inter font-medium text-sm
                  transition-all duration-300
                  ${
                    addedToCart
                      ? 'bg-green-600 text-white'
                      : 'bg-[#111111] text-white hover:bg-[#333]'
                  }
                `}
              >
                <ShoppingBag size={18} />
                {addedToCart ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={() => setInWishlist(!inWishlist)}
                className={`
                  flex items-center justify-center gap-2 px-8 py-4 rounded-full font-inter font-medium text-sm border
                  transition-all duration-300
                  ${
                    inWishlist
                      ? 'border-red-400 text-red-500 bg-red-50'
                      : 'border-[#e1e1e1] text-[#111111] hover:border-[#111111]'
                  }
                `}
              >
                <Heart size={18} className={inWishlist ? 'fill-red-500' : ''} />
                {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-[#e1e1e1]">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-[#777777]" />
                <span className="font-inter text-xs text-[#777777]">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={20} className="text-[#777777]" />
                <span className="font-inter text-xs text-[#777777]">30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield size={20} className="text-[#777777]" />
                <span className="font-inter text-xs text-[#777777]">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="font-sora text-2xl font-bold text-[#111111] mb-8">
            You May Also Like
          </h2>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="flex-shrink-0 w-[260px] snap-start group"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[#f4f4f4] mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-inter font-medium text-[14px] text-[#111111] mb-1 group-hover:text-[#777777] transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="font-inter text-[13px] text-[#777777]">
                  ${item.price.toLocaleString()}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Hide scrollbar utility */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  )
}
