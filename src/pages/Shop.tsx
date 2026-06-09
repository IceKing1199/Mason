import { useState, useMemo } from 'react'
import { Link } from 'react-router'
import { Heart, X, ChevronDown, ShoppingBag, Eye } from 'lucide-react'

export interface Product {
  id: number
  name: string
  price: number
  image: string
  category: 'Clothing' | 'Accessories'
  description: string
  model?: string
  sizes: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Essential Cotton Tee',
    price: 89,
    image: '/product-1.png',
    category: 'Clothing',
    description: 'A wardrobe essential crafted from premium organic cotton. Features a relaxed fit with reinforced seams and a subtly elevated neckline for a refined silhouette.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 2,
    name: 'Oversized Crew Sweatshirt',
    price: 149,
    image: '/product-2.png',
    category: 'Clothing',
    description: 'Luxuriously soft fleece-lined sweatshirt with an oversized silhouette. Dropped shoulders and ribbed trims create an effortlessly modern look.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 3,
    name: 'Wool Turtleneck Sweater',
    price: 249,
    image: '/product-3.png',
    category: 'Clothing',
    description: 'Italian merino wool turtleneck with a sleek, close fit. Naturally temperature-regulating and impossibly soft against the skin.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 4,
    name: 'Cable Knit Pullover',
    price: 199,
    image: '/product-4.png',
    category: 'Clothing',
    description: 'Hand-finished cable knit pullover in luxurious lambswool. Traditional craftsmanship meets modern minimalism in this timeless piece.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 5,
    name: 'Structured Wool Blazer',
    price: 599,
    image: '/models/5_Vittoria_Ceretti_Poses_in_70s_Bourgeois.png',
    category: 'Clothing',
    description: 'Impeccably tailored single-breasted blazer in Italian virgin wool. Sharp lapels and a nipped waist create commanding presence.',
    model: 'Vittoria Ceretti',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 6,
    name: 'Silk Evening Dress',
    price: 899,
    image: '/models/2_Kaia_Gerber_Elegant_Party_Fashion.png',
    category: 'Clothing',
    description: 'Fluid silk crepe evening dress with delicate draping. An elegant statement piece designed for unforgettable occasions.',
    model: 'Kaia Gerber',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 7,
    name: 'Cashmere Overcoat',
    price: 1290,
    image: '/models/6_Kendall_Jenner_Poses_in_Fall_Looks.png',
    category: 'Clothing',
    description: 'Double-faced cashmere overcoat with clean, architectural lines. An investment piece that transcends seasons and trends.',
    model: 'Kendall Jenner',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 8,
    name: 'Leather Biker Jacket',
    price: 749,
    image: '/models/3_Kendall_Jenner_for_Vogue_Japan_November.png',
    category: 'Clothing',
    description: 'Buttery soft lambskin leather jacket with asymmetric zip and silver hardware. Rebellious luxury at its finest.',
    model: 'Kendall Jenner',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 9,
    name: 'Tailored Wool Trousers',
    price: 349,
    image: '/models/8_Bella_Hadid_Vogue_Greece_2020_Cover.png',
    category: 'Clothing',
    description: 'Precision-tailored straight-leg trousers in lightweight tropical wool. Crisp pleats and a streamlined silhouette.',
    model: 'Bella Hadid',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 10,
    name: 'Vintage Denim Set',
    price: 459,
    image: '/models/10_Gigi_Hadid_Vogue_Brazil_2018_Cover.png',
    category: 'Clothing',
    description: 'Japanese selvedge denim jacket and matching jeans with a lived-in wash. Timeless workwear elevated to luxury.',
    model: 'Gigi Hadid',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 11,
    name: 'Nylon Bomber Jacket',
    price: 549,
    image: '/models/3_Alton_Mason.png',
    category: 'Clothing',
    description: 'Lightweight technical nylon bomber with satin lining and ribbed knit trims. Sport-luxury redefined.',
    model: 'Alton Mason',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 12,
    name: 'Lace Evening Gown',
    price: 1590,
    image: '/models/9_Vittoria_Ceretti_Vogue_Japan_2019.png',
    category: 'Clothing',
    description: 'Intricately embroidered lace gown with illusion neckline and dramatic train. The pinnacle of evening elegance.',
    model: 'Vittoria Ceretti',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
]

type SortOption = 'featured' | 'price-low' | 'price-high'
type CategoryFilter = 'All' | 'Clothing' | 'Accessories'

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [sortOpen, setSortOpen] = useState(false)
  const [wishlist, setWishlist] = useState<Set<number>>(new Set())
  const [quickView, setQuickView] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [addedToCart, setAddedToCart] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory)
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [activeCategory, sortBy])

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const openQuickView = (product: Product) => {
    setQuickView(product)
    setSelectedSize(null)
    setAddedToCart(false)
  }

  const closeQuickView = () => {
    setQuickView(null)
    setSelectedSize(null)
    setAddedToCart(false)
  }

  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const sortLabels: Record<SortOption, string> = {
    featured: 'Featured',
    'price-low': 'Price: Low to High',
    'price-high': 'Price: High to Low',
  }

  return (
    <div className="min-h-[100dvh] pt-[120px] pb-20 px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-sora text-5xl font-bold uppercase tracking-tight text-[#111111] mb-3">
            SHOP
          </h1>
          <nav className="flex items-center gap-2 text-sm font-inter text-[#777777]">
            <Link to="/" className="hover:text-[#111111] transition-colors duration-300">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#111111]">Shop</span>
          </nav>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          {/* Category Pills */}
          <div className="flex items-center gap-2">
            {(['All', 'Clothing', 'Accessories'] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  px-5 py-2 rounded-full text-sm font-inter font-medium
                  transition-all duration-300 ease-out
                  ${
                    activeCategory === cat
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#f4f4f4] text-[#777777] hover:bg-[#e1e1e1] hover:text-[#111111]'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-[#e1e1e1] rounded-full text-sm font-inter text-[#111111] hover:border-[#111111] transition-colors duration-300"
            >
              Sort by: {sortLabels[sortBy]}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${sortOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#e1e1e1] rounded-xl shadow-lg z-20 overflow-hidden">
                  {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option)
                        setSortOpen(false)
                      }}
                      className={`w-full text-left px-4 py-3 text-sm font-inter transition-colors duration-200
                        ${sortBy === option ? 'bg-[#111111] text-white' : 'text-[#111111] hover:bg-[#f4f4f4]'}`}
                    >
                      {sortLabels[option]}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Product Count */}
        <p className="text-sm font-inter text-[#777777] mb-6">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group">
              {/* Image Container */}
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#f4f4f4] mb-4 cursor-pointer"
                onClick={() => openQuickView(product)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Overlay actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 ease-out">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      openQuickView(product)
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-full text-sm font-inter font-medium text-[#111111] shadow-md hover:bg-[#111111] hover:text-white transition-colors duration-300"
                  >
                    <Eye size={16} />
                    Quick View
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleWishlist(product.id)
                    }}
                    className="p-2.5 bg-white rounded-full shadow-md hover:bg-[#111111] hover:text-white transition-colors duration-300"
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={16}
                      className={wishlist.has(product.id) ? 'fill-red-500 text-red-500' : ''}
                    />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <Link
                to={`/product/${product.id}`}
                className="block group/link"
              >
                <h3 className="font-inter font-medium text-[15px] text-[#111111] mb-1 group-hover/link:text-[#777777] transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="font-inter text-[14px] text-[#777777]">
                  ${product.price.toLocaleString()}
                </p>
              </Link>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="font-inter text-lg text-[#777777]">
              No products found in this category.
            </p>
            <button
              onClick={() => setActiveCategory('All')}
              className="mt-4 px-6 py-2.5 bg-[#111111] text-white rounded-full text-sm font-inter font-medium hover:bg-[#333] transition-colors duration-300"
            >
              View All Products
            </button>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={closeQuickView}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />

          {/* Modal */}
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-auto animate-[slideUp_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeQuickView}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-[#111111] hover:text-white transition-all duration-300"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image */}
              <div className="aspect-[3/4] md:aspect-auto bg-[#f4f4f4]">
                <img
                  src={quickView.image}
                  alt={quickView.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="p-8 md:p-10 flex flex-col">
                <div className="flex-1">
                  <h2 className="font-sora text-2xl font-bold text-[#111111] mb-2">
                    {quickView.name}
                  </h2>
                  <p className="font-inter text-xl text-[#111111] mb-4">
                    ${quickView.price.toLocaleString()}
                  </p>
                  {quickView.model && (
                    <span className="inline-block px-3 py-1 bg-[#f4f4f4] rounded-full text-xs font-inter text-[#777777] mb-4">
                      Worn by {quickView.model}
                    </span>
                  )}
                  <p className="font-inter text-[14px] text-[#777777] leading-relaxed mb-8">
                    {quickView.description}
                  </p>

                  {/* Size Selector */}
                  <div className="mb-8">
                    <p className="font-inter text-sm font-medium text-[#111111] mb-3">
                      Select Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickView.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`
                            w-12 h-12 rounded-lg text-sm font-inter font-medium border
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
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 mt-auto">
                  <button
                    onClick={handleAddToCart}
                    className={`
                      flex items-center justify-center gap-2 w-full py-4 rounded-full font-inter font-medium text-sm
                      transition-all duration-300
                      ${
                        addedToCart
                          ? 'bg-green-600 text-white'
                          : 'bg-[#111111] text-white hover:bg-[#333]'
                      }
                    `}
                  >
                    {addedToCart ? (
                      <>Added to Cart</>
                    ) : (
                      <>
                        <ShoppingBag size={18} />
                        Add to Cart
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => toggleWishlist(quickView.id)}
                    className={`
                      flex items-center justify-center gap-2 w-full py-4 rounded-full font-inter font-medium text-sm border
                      transition-all duration-300
                      ${
                        wishlist.has(quickView.id)
                          ? 'border-red-400 text-red-500 bg-red-50'
                          : 'border-[#e1e1e1] text-[#111111] hover:border-[#111111]'
                      }
                    `}
                  >
                    <Heart size={18} className={wishlist.has(quickView.id) ? 'fill-red-500' : ''} />
                    {wishlist.has(quickView.id) ? 'In Wishlist' : 'Add to Wishlist'}
                  </button>

                  <Link
                    to={`/product/${quickView.id}`}
                    className="text-center font-inter text-sm text-[#777777] hover:text-[#111111] transition-colors duration-300 mt-2"
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
