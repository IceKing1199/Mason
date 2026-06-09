import { useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, Heart } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ============================================
   Section 1: Hero
   ============================================ */
function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoPanelRef = useRef<HTMLDivElement>(null)
  const imagePanelRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const accentBarRef = useRef<HTMLDivElement>(null)
  const newInRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } })

    tl.fromTo(
      videoPanelRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1.0, duration: 1.0 },
      0.2
    )
      .fromTo(
        imagePanelRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1.0, duration: 1.0 },
        0.4
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.6
      )
      .fromTo(
        newInRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5 },
        0.8
      )
      .fromTo(
        accentBarRef.current,
        { y: '100%' },
        { y: '0%', duration: 0.6 },
        1.0
      )
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] overflow-hidden bg-[#050505]"
    >
      {/* Desktop: split panels */}
      <div className="absolute inset-0 hidden md:flex">
        {/* Left Panel - Video (using image as placeholder) */}
        <div
          ref={videoPanelRef}
          className="w-1/2 h-full relative overflow-hidden"
          style={{ opacity: 0 }}
        >
          <img
            src="/models/2_Kendall_Jenner_Talks_Fashion_Regrets.png"
            alt="Fashion editorial"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Panel - Image */}
        <div
          ref={imagePanelRef}
          className="w-1/2 h-full relative overflow-hidden"
          style={{ opacity: 0 }}
        >
          <img
            src="/models/5_Bella_Hadid_Helmut_Lang_Pre_Fall.png"
            alt="New collection"
            className="w-full h-full object-cover"
          />
          {/* NEW IN label */}
          <span
            ref={newInRef}
            className="absolute top-8 right-8 font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#f4f4f4]"
            style={{ opacity: 0 }}
          >
            NEW IN
          </span>
        </div>
      </div>

      {/* Mobile: stacked panels */}
      <div className="absolute inset-0 flex flex-col md:hidden">
        <div className="h-[60vh] relative overflow-hidden">
          <img
            src="/models/2_Kendall_Jenner_Talks_Fashion_Regrets.png"
            alt="Fashion editorial"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="h-[40vh] relative overflow-hidden">
          <img
            src="/models/5_Bella_Hadid_Helmut_Lang_Pre_Fall.png"
            alt="New collection"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 right-4 font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#f4f4f4]">
            NEW IN
          </span>
        </div>
      </div>

      {/* Massive "MAISON" Typography */}
      <h1
        ref={titleRef}
        className="absolute z-10 font-sora font-bold uppercase text-[#f4f4f4] pointer-events-none select-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(80px, 12vw, 220px)',
          letterSpacing: '-0.04em',
          lineHeight: 0.85,
          mixBlendMode: 'difference',
          opacity: 0,
        }}
      >
        MAISON
      </h1>

      {/* Accent Bar - Desktop */}
      <div className="hidden md:block absolute bottom-0 left-0 w-1/2 z-20 overflow-hidden">
        <div
          ref={accentBarRef}
          className="h-[40px] bg-[#d73d37] flex items-center justify-center"
          style={{ transform: 'translateY(100%)' }}
        >
          <span className="font-inter text-[12px] font-medium uppercase tracking-[0.1em] text-white">
            FW25 COLLECTION — SHOP NOW
          </span>
        </div>
      </div>

      {/* Accent Bar - Mobile */}
      <div className="md:hidden absolute bottom-0 left-0 w-full z-20">
        <div className="h-[40px] bg-[#d73d37] flex items-center justify-center">
          <span className="font-inter text-[12px] font-medium uppercase tracking-[0.1em] text-white">
            FW25 COLLECTION — SHOP NOW
          </span>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 2: Explore New Arrivals
   ============================================ */
const products = [
  { id: 1, name: 'Structured T-Shirt', price: '$290', image: '/product-1.png' },
  { id: 2, name: 'Oversized Sweatshirt', price: '$450', image: '/product-2.png' },
  { id: 3, name: 'Merino Turtleneck', price: '$520', image: '/product-3.png' },
  { id: 4, name: 'Cotton Knit Sweater', price: '$480', image: '/product-4.png' },
]

function NewArrivalsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          delay: i * 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f4f4] py-[120px] md:py-[120px] px-6"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div
          ref={headingRef}
          className="flex items-baseline justify-between mb-12"
          style={{ opacity: 0 }}
        >
          <h2 className="font-sora text-[clamp(36px,5vw,72px)] font-bold uppercase tracking-[-0.02em] text-[#111111]">
            EXPLORE NEW ARRIVALS
          </h2>
          <Link
            to="/shop"
            className="hidden sm:flex items-center gap-2 font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#111111] group"
          >
            View All
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div
              key={product.id}
              ref={(el) => { cardsRef.current[i] = el }}
              className="group cursor-pointer"
              style={{ opacity: 0 }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <button
                  aria-label="Add to wishlist"
                  className="absolute top-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Heart size={18} strokeWidth={1.5} className="text-[#111111]" />
                </button>
              </div>
              <div className="pt-4 transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="font-inter text-[15px] font-medium text-[#111111]">
                  {product.name}
                </h3>
                <p className="font-inter text-[14px] text-[#777777] mt-1">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="sm:hidden mt-8 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#111111]"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 3: Campaign Collage
   ============================================ */
function CampaignSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const accentBarRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )

    gsap.fromTo(
      accentBarRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.6,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.3,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )

    imagesRef.current.forEach((img, i) => {
      if (!img) return
      gsap.fromTo(
        img,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          delay: 0.12 * i,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#050505] py-[120px] px-6"
    >
      <div className="max-w-[1440px] mx-auto">
        <h2
          ref={titleRef}
          className="font-sora text-[clamp(60px,10vw,160px)] font-bold uppercase tracking-[-0.03em] text-[#f4f4f4]"
          style={{ opacity: 0 }}
        >
          CAMPAIGN
        </h2>
        <div
          ref={accentBarRef}
          className="w-[80px] h-[2px] bg-[#d73d37] mt-4 mb-12 origin-left"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Collage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Image 1 - large left */}
          <div
            ref={(el) => { imagesRef.current[0] = el }}
            className="md:col-span-2 md:row-span-2 overflow-hidden"
            style={{ opacity: 0 }}
          >
            <img
              src="/models/9_Vittoria_Ceretti_Vogue_Japan_2019.png"
              alt="Campaign shot"
              className="w-full h-full object-cover min-h-[300px] md:min-h-[500px] transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>

          {/* Image 2 - top right */}
          <div
            ref={(el) => { imagesRef.current[1] = el }}
            className="overflow-hidden"
            style={{ opacity: 0 }}
          >
            <img
              src="/models/2_Kendall_Jenner_Talks_Fashion_Regrets.png"
              alt="Campaign shot"
              className="w-full h-full object-cover min-h-[250px] transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>

          {/* Image 3 - middle right */}
          <div
            ref={(el) => { imagesRef.current[2] = el }}
            className="overflow-hidden"
            style={{ opacity: 0 }}
          >
            <img
              src="/models/5_Bella_Hadid_Helmut_Lang_Pre_Fall.png"
              alt="Campaign shot"
              className="w-full h-full object-cover min-h-[250px] transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 4: Our Collections
   ============================================ */
const collections = [
  { id: 1, title: 'Men', year: '2025', image: '/category-men.png' },
  { id: 2, title: 'Women', year: '2025', image: '/category-women.png' },
  { id: 3, title: 'Kids', year: '2025', image: '/category-kids.png' },
  { id: 4, title: 'New Collection', year: '2025', image: '/models/5_Bella_Hadid_Helmut_Lang_Pre_Fall.png' },
]

function CollectionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          delay: 0.15 * i,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f4f4] py-[120px] px-6"
    >
      <div className="max-w-[1440px] mx-auto">
        <h2
          ref={titleRef}
          className="font-sora text-[clamp(60px,10vw,160px)] font-bold uppercase tracking-[-0.03em] text-[#111111] mb-12"
          style={{ opacity: 0 }}
        >
          OUR COLLECTIONS
        </h2>

        {/* Cards Grid - Desktop side by side, Mobile horizontal scroll */}
        <div className="flex gap-6 overflow-x-auto pb-4 md:overflow-visible md:grid md:grid-cols-4 snap-x snap-mandatory scrollbar-hide">
          {collections.map((col, i) => (
            <div
              key={col.id}
              ref={(el) => { cardsRef.current[i] = el }}
              className="group relative flex-shrink-0 w-[85vw] md:w-auto snap-start cursor-pointer overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(transparent 50%, rgba(0,0,0,0.6) 100%)',
                  }}
                />
                <div className="absolute bottom-6 left-6">
                  <p className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#777777] mb-1">
                    {col.year}
                  </p>
                  <h3 className="font-sora text-[clamp(24px,3vw,40px)] font-bold uppercase text-white">
                    {col.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#111111] group relative"
          >
            <span className="relative">
              View All Collections
              <span className="absolute left-0 bottom-[-2px] h-[1px] w-full bg-[#111111] transition-all duration-300 origin-left group-hover:scale-x-100 scale-x-100" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 5: About the Designer
   ============================================ */
function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const quoteRef = useRef<HTMLParagraphElement>(null)
  const linkRef = useRef<HTMLAnchorElement>(null)

  useGSAP(() => {
    gsap.fromTo(
      portraitRef.current,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 1.0,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )

    gsap.fromTo(
      labelRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )

    gsap.fromTo(
      quoteRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.4,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )

    gsap.fromTo(
      linkRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        delay: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#050505] py-[120px] md:py-[160px] px-6"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-12 md:gap-0 items-center">
        {/* Portrait */}
        <div
          ref={portraitRef}
          className="overflow-hidden rounded-[4px]"
          style={{ opacity: 0 }}
        >
          <img
            src="/models/2_Kendall_Jenner_Talks_Fashion_Regrets.png"
            alt="Designer portrait"
            className="w-full aspect-[4/5] md:aspect-auto md:h-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="md:pl-20">
          <span
            ref={labelRef}
            className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#777777] block mb-6"
            style={{ opacity: 0 }}
          >
            ABOUT
          </span>
          <p
            ref={quoteRef}
            className="font-sora text-[clamp(18px,2.5vw,32px)] font-normal leading-[1.3] tracking-[-0.01em] text-[#f4f4f4] mb-8"
            style={{ opacity: 0 }}
          >
            We design for the space between — where tradition meets disruption, where structure dissolves into feeling.
          </p>
          <Link
            ref={linkRef}
            to="/about"
            className="inline-flex items-center gap-2 font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#f4f4f4] group relative"
            style={{ opacity: 0 }}
          >
            <span className="relative">
              Read Our Story
              <span className="absolute left-0 bottom-[-2px] h-[1px] w-0 bg-[#f4f4f4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
            </span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 6: Projects & Collaborations
   ============================================ */
const collabs = [
  { id: 1, title: 'Gentle Monster', subtitle: 'Eyewear Capsule', image: '/category-men.png' },
  { id: 2, title: 'Nike', subtitle: 'Footwear Collaboration', image: '/product-2.png' },
  { id: 3, title: 'Samsung', subtitle: 'Digital Experience', image: '/product-3.png' },
]

function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const watermarkRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      // Pin section on desktop
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.8,
        },
      })

      // Phase 1: Title fades in
      pinTl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      )

      // Phase 2: Cards slide in
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const fromX = i === 0 ? -100 : i === 2 ? 100 : 0
        const fromY = i === 1 ? 100 : 0
        pinTl.fromTo(
          card,
          { x: fromX, y: fromY, opacity: 0 },
          { x: 0, y: 0, opacity: 1, ease: 'none', duration: 0.25 },
          0.33 + i * 0.05
        )
      })

      // Phase 3: Watermark
      pinTl.fromTo(
        watermarkRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 0.06, scale: 1.0, ease: 'none' },
        0.66
      )
    })

    mm.add('(max-width: 767px)', () => {
      // Mobile: static, no pin
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            delay: i * 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
          }
        )
      })
    })

    return () => {
      mm.revert()
    }
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#050505] min-h-[100dvh] flex items-center justify-center relative overflow-hidden py-20 md:py-0"
    >
      {/* Watermark */}
      <div
        ref={watermarkRef}
        className="absolute z-0 pointer-events-none select-none font-sora font-bold text-[30vw] text-[#f4f4f4]"
        style={{ opacity: 0 }}
      >
        2025
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 w-full">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-12" style={{ opacity: 0 }}>
          <h2 className="font-sora text-[clamp(48px,8vw,120px)] font-bold uppercase tracking-[-0.03em] text-[#f4f4f4]">
            PROJECTS
          </h2>
          <p className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#777777] mt-2">
            COLLABORATIONS
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {collabs.map((collab, i) => (
            <div
              key={collab.id}
              ref={(el) => { cardsRef.current[i] = el }}
              className="group w-full max-w-[320px] md:w-[320px] h-[420px] md:h-[420px] bg-[#222222] border border-[#222222] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-[#d73d37]"
              style={{ opacity: 0 }}
            >
              <div className="h-[60%] overflow-hidden">
                <img
                  src={collab.image}
                  alt={collab.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[40%] p-6 flex flex-col justify-center">
                <h3 className="font-sora text-[20px] font-bold uppercase text-[#f4f4f4] mb-1">
                  {collab.title}
                </h3>
                <p className="font-inter text-[13px] text-[#777777]">
                  {collab.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 7: Journal
   ============================================ */
const articles = [
  {
    id: 1,
    category: 'Runway',
    title: 'The FW25 Show: Behind the Smoke and Steel',
    date: 'March 2025',
    image: '/models/9_Vittoria_Ceretti_Vogue_Japan_2019.png',
  },
  {
    id: 2,
    category: 'Craft',
    title: 'Denim Reconstructed: A New Language',
    date: 'February 2025',
    image: '/product-2.png',
  },
  {
    id: 3,
    category: 'Culture',
    title: 'Uniform dressing and the New Minimalism',
    date: 'January 2025',
    image: '/category-women.png',
  },
]

function JournalSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<(HTMLElement | null)[]>([])

  useGSAP(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          delay: 0.12 * i,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f4f4] py-[120px] px-6"
    >
      <div className="max-w-[1440px] mx-auto">
        <h2
          ref={titleRef}
          className="font-sora text-[clamp(60px,10vw,160px)] font-bold uppercase tracking-[-0.03em] text-[#111111] mb-12"
          style={{ opacity: 0 }}
        >
          JOURNAL
        </h2>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <Link
              to="/journal"
              key={article.id}
              ref={(el) => { cardsRef.current[i] = el }}
              className="group cursor-pointer"
              style={{ opacity: 0 }}
            >
              <div className="overflow-hidden aspect-[16/10] mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <span className="font-inter text-[12px] font-medium uppercase tracking-[0.08em] text-[#d73d37] block mb-2">
                {article.category}
              </span>
              <h3 className="font-inter text-[18px] font-medium text-[#111111] leading-[1.4] mb-2 transition-colors duration-300 group-hover:text-[#d73d37]">
                {article.title}
              </h3>
              <p className="font-inter text-[13px] text-[#777777]">
                {article.date}
              </p>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#111111]"
          >
            Read All Stories
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   Section 8: Newsletter / CTA
   ============================================ */
function NewsletterSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(
      contentRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="bg-[#050505] py-[100px] px-6"
    >
      <div
        ref={contentRef}
        className="max-w-[600px] mx-auto text-center"
        style={{ opacity: 0 }}
      >
        <span className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#777777] block mb-4">
          STAY IN THE KNOW
        </span>
        <h2 className="font-sora text-[clamp(36px,5vw,64px)] font-bold uppercase tracking-[-0.02em] text-[#f4f4f4] mb-10">
          Join the list.
        </h2>

        <form
          className="flex flex-col sm:flex-row gap-0"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 h-[56px] bg-transparent border-b border-[#222222] text-[#f4f4f4] font-inter text-[16px] px-0 placeholder:text-[#777777] focus:outline-none focus:border-[#f4f4f4] transition-colors duration-300"
          />
          <button
            type="submit"
            className="h-[56px] px-8 bg-[#f4f4f4] text-[#050505] font-inter text-[14px] font-medium uppercase hover:bg-[#d73d37] hover:text-white transition-all duration-300 mt-4 sm:mt-0 sm:ml-4"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}

/* ============================================
   Home Page Assembly
   ============================================ */
export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <NewArrivalsSection />
      <CampaignSection />
      <CollectionsSection />
      <AboutSection />
      <ProjectsSection />
      <JournalSection />
      <NewsletterSection />
    </div>
  )
}
