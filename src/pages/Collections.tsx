import { Link } from 'react-router'

const collections = [
  {
    id: 1,
    name: 'Fall/Winter 2025',
    subtitle: 'Embrace the Elements',
    image: '/models/2_Kendall_Jenner_Talks_Fashion_Regrets.png',
    badge: 'New',
  },
  {
    id: 2,
    name: 'Denim Edit',
    subtitle: 'Raw & Refined',
    image: '/models/5_Bella_Hadid_Helmut_Lang_Pre_Fall.png',
    badge: null,
  },
  {
    id: 3,
    name: 'Spring/Summer 2025',
    subtitle: 'Light & Shadow',
    image: '/models/9_Vittoria_Ceretti_Vogue_Japan_2019.png',
    badge: null,
  },
  {
    id: 4,
    name: 'Evening Collection',
    subtitle: 'Timeless Elegance',
    image: '/models/2_Kaia_Gerber_Elegant_Party_Fashion.png',
    badge: 'Exclusive',
  },
]

export default function Collections() {
  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/models/8_Born_A_Refugee_Anok_Yai_Is_Breaking.png)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-sora text-[clamp(40px,6vw,64px)] font-bold uppercase tracking-[-0.02em] text-white mb-4">
            COLLECTIONS
          </h1>
          <p className="font-inter text-[16px] text-white/70 uppercase tracking-[0.1em]">
            Seasonal Lookbooks
          </p>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="bg-[var(--bg-primary)] py-20 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                to={`/collections/${collection.id}`}
                className="group relative block overflow-hidden rounded-lg cursor-pointer"
                style={{ aspectRatio: '4/5' }}
              >
                {/* Background Image */}
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Badge */}
                {collection.badge && (
                  <div className="absolute top-4 left-4 bg-[#d73d37] text-white font-inter text-[11px] font-semibold uppercase tracking-[0.05em] px-3 py-1 rounded-sm">
                    {collection.badge}
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-sora text-[clamp(20px,2.5vw,28px)] font-bold text-white mb-1">
                    {collection.name}
                  </h3>
                  <p className="font-inter text-[14px] text-white/70">
                    {collection.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
