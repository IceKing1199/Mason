import { useState } from 'react'
import { Link } from 'react-router'

const categories = ['All', 'Fashion', 'Editorial', 'Campaigns'] as const

interface Article {
  id: number
  title: string
  category: string
  image: string
  excerpt: string
  date: string
  readTime: string
  featured?: boolean
}

const articles: Article[] = [
  {
    id: 1,
    title: 'The Art of Minimal Dressing',
    category: 'Fashion',
    image: '/models/4_Interview_Magazine_March_2018_Kaia.png',
    excerpt: 'How less becomes more in the world of haute couture.',
    date: 'Dec 15, 2025',
    readTime: '5 min',
    featured: true,
  },
  {
    id: 2,
    title: 'Behind the Seams: FW25',
    category: 'Editorial',
    image: '/models/4_Bella_Hadid_on_Joining_the_VS_Collective.png',
    excerpt: 'An exclusive look at our Fall/Winter 2025 collection.',
    date: 'Nov 28, 2025',
    readTime: '8 min',
  },
  {
    id: 3,
    title: 'Fashion as Cultural Expression',
    category: 'Campaigns',
    image: '/models/3_For_Anok_Yai_Modeling_Is_Just_the.png',
    excerpt: 'Exploring the intersection of identity and style.',
    date: 'Nov 10, 2025',
    readTime: '6 min',
  },
  {
    id: 4,
    title: 'Redefining Beauty Standards',
    category: 'Fashion',
    image: '/models/6_Adut_Akech_Face_of_Victoria_s_Secret.png',
    excerpt: 'A conversation with the faces changing fashion.',
    date: 'Oct 22, 2025',
    readTime: '7 min',
  },
  {
    id: 5,
    title: 'The New Face of Fashion',
    category: 'Editorial',
    image: '/models/5_Vittoria_Ceretti_Poses_in_70s_Bourgeois.png',
    excerpt: 'Meet the models dominating the runway this season.',
    date: 'Oct 5, 2025',
    readTime: '4 min',
  },
  {
    id: 6,
    title: 'Street Style Revolution',
    category: 'Campaigns',
    image: '/models/2_Alton_Mason_Is_On_His_Way_To_Bona.png',
    excerpt: 'From the runway to the streets — style without boundaries.',
    date: 'Sep 18, 2025',
    readTime: '5 min',
  },
]

export default function Journal() {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const filteredArticles =
    activeFilter === 'All'
      ? articles
      : articles.filter((a) => a.category === activeFilter)

  const featuredArticle = filteredArticles.find((a) => a.featured)
  const regularArticles = filteredArticles.filter((a) => !a.featured)

  return (
    <div className="min-h-[100dvh] pt-[80px] bg-[var(--bg-primary)]">
      {/* Header */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-[1440px] mx-auto text-center">
          <h1 className="font-sora text-[clamp(40px,6vw,72px)] font-bold uppercase tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            JOURNAL
          </h1>
          <p className="font-inter text-[16px] text-[var(--text-muted)] uppercase tracking-[0.1em]">
            Stories from MAISON
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pb-12 px-6">
        <div className="max-w-[1440px] mx-auto flex justify-center gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={
                'font-inter text-[13px] font-medium uppercase tracking-[0.05em] px-5 py-2 rounded-full transition-all duration-300 ' +
                (activeFilter === cat
                  ? 'bg-[var(--text-primary)] text-[var(--text-inverse)]'
                  : 'bg-transparent text-[var(--text-muted)] border border-[var(--border-light)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]')
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-[1440px] mx-auto">
          {/* Featured article + regular articles layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Featured article (spans full width on mobile, 1 col on desktop - takes first slot) */}
            {featuredArticle && (
              <div className="lg:col-span-2 mb-2">
                <Link
                  to={`/journal/${featuredArticle.id}`}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-lg mb-4">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      style={{ aspectRatio: '16/9', maxHeight: '480px' }}
                    />
                  </div>
                  <div className="bg-[var(--bg-accent,#f4f4f4)]">
                    <span className="inline-block bg-[#d73d37] text-white font-inter text-[11px] font-semibold uppercase tracking-[0.05em] px-2.5 py-1 rounded-sm mb-3">
                      {featuredArticle.category}
                    </span>
                    <h3 className="font-sora text-[clamp(22px,3vw,32px)] font-bold text-[var(--text-primary)] mb-2 transition-all duration-300 group-hover:underline underline-offset-4">
                      {featuredArticle.title}
                    </h3>
                    <p className="font-inter text-[14px] text-[var(--text-muted)] leading-[1.6] mb-3 max-w-[640px]">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center gap-3 font-inter text-[13px] text-[var(--text-muted)]">
                      <span>{featuredArticle.date}</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
                      <span>{featuredArticle.readTime} read</span>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Regular articles */}
            {regularArticles.map((article) => (
              <Link
                key={article.id}
                to={`/journal/${article.id}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-lg mb-4">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    style={{ aspectRatio: '16/10' }}
                  />
                </div>
                <div>
                  <span className="inline-block bg-[#d73d37] text-white font-inter text-[11px] font-semibold uppercase tracking-[0.05em] px-2.5 py-1 rounded-sm mb-3">
                    {article.category}
                  </span>
                  <h3 className="font-sora text-[clamp(18px,2vw,22px)] font-bold text-[var(--text-primary)] mb-2 transition-all duration-300 group-hover:underline underline-offset-4">
                    {article.title}
                  </h3>
                  <p className="font-inter text-[14px] text-gray-500 leading-[1.6] mb-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 font-inter text-[13px] text-gray-400">
                    <span>{article.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-400" />
                    <span>{article.readTime} read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty state */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <p className="font-inter text-[16px] text-[var(--text-muted)]">
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
