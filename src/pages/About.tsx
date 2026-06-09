import { Leaf, Gem, Lightbulb } from 'lucide-react'

const stats = [
  { value: '15+', label: 'Countries' },
  { value: '250K+', label: 'Customers' },
  { value: '50+', label: 'Collections' },
  { value: '12', label: 'Flagship Stores' },
]

const values = [
  {
    num: '01',
    title: 'Sustainability',
    desc: 'We are committed to reducing our environmental footprint through responsible sourcing, ethical manufacturing, and circular design practices that prioritize the planet.',
    icon: Leaf,
  },
  {
    num: '02',
    title: 'Craftsmanship',
    desc: 'Every garment is meticulously crafted by skilled artisans who bring decades of expertise. We believe that true luxury lies in the details and the dedication behind each stitch.',
    icon: Gem,
  },
  {
    num: '03',
    title: 'Innovation',
    desc: 'We embrace cutting-edge techniques and materials, constantly pushing boundaries to create fashion that is both forward-thinking and enduring in its appeal.',
    icon: Lightbulb,
  },
]

export default function About() {
  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/models/4_Bella_Hadid_on_Joining_the_VS_Collective.png)',
          }}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-sora text-[clamp(48px,8vw,96px)] font-bold uppercase tracking-[-0.02em] text-white mb-4">
            MAISON
          </h1>
          <p className="font-inter text-[16px] text-white/70 uppercase tracking-[0.15em]">
            Redefining Modern Luxury
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-[#f4f4f4] py-24 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <p className="font-sora text-[clamp(18px,2.5vw,24px)] font-normal text-[var(--text-primary)] leading-[1.8]">
            Founded in 2019, MAISON emerged from a simple belief: that fashion should be timeless,
            not disposable. Our collections blend architectural precision with emotional resonance,
            creating garments that transcend seasons.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[var(--text-primary)] py-16 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-sora text-[clamp(32px,4vw,48px)] font-bold text-[var(--text-inverse)] mb-1">
                  {stat.value}
                </div>
                <div className="font-inter text-[13px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Director */}
      <section className="bg-[#f4f4f4] py-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Image */}
            <div className="overflow-hidden rounded-lg">
              <img
                src="/models/7_See_Kaia_Gerber_s_Mega_Model_Moment.png"
                alt="Elena Voss - Creative Director"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Right: Bio */}
            <div>
              <h2 className="font-sora text-[clamp(14px,1.5vw,16px)] font-medium uppercase tracking-[0.15em] text-[var(--maison-accent)] mb-4">
                Creative Director
              </h2>
              <h3 className="font-sora text-[clamp(32px,4vw,56px)] font-bold text-[var(--text-primary)] mb-6 tracking-[-0.01em]">
                ELENA VOSS
              </h3>
              <div className="space-y-4 font-inter text-[15px] text-[var(--text-muted)] leading-[1.7]">
                <p>
                  Elena Voss brings over two decades of experience from the world&apos;s most prestigious
                  fashion houses. Her vision for MAISON is rooted in the belief that true elegance
                  comes from simplicity and intention.
                </p>
                <p>
                  Under her creative direction, MAISON has become synonymous with modern luxury that
                  respects both the wearer and the world around us. Each collection tells a story of
                  contrast — strength and softness, tradition and rebellion, structure and flow.
                </p>
                <p>
                  &quot;Fashion is not just about what you wear. It is about how you move through the
                  world. Our garments are designed to give you confidence, comfort, and a sense of
                  timeless beauty that transcends trends.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.num} className="group">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-sora text-[13px] font-semibold text-[var(--maison-accent)] tracking-[0.05em]">
                      {value.num}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[var(--bg-primary)] flex items-center justify-center">
                      <Icon size={16} strokeWidth={1.5} className="text-[var(--text-primary)]" />
                    </div>
                  </div>
                  <h4 className="font-sora text-[22px] font-bold text-[var(--text-primary)] mb-3">
                    {value.title}
                  </h4>
                  <p className="font-inter text-[14px] text-[var(--text-muted)] leading-[1.7]">
                    {value.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
