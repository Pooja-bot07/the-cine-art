import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  {
    title: 'Wedding Stories',
    subtitle: 'Two Hearts. One Timeless Story.',
    description:
      'Discover wedding photography filled with genuine emotions, beautiful traditions, candid moments and the little details that make every celebration unforgettable.',
    image:
      '/images/portfolio/Couple_wedd/A&D/SaveInta.com_652674170_17944410765134890_5780001372552124940_n.jpg',
    alt: 'Wedding couple captured during an emotional wedding celebration',
    path: '/portfolio/weddings',
    number: '01',
  },
  {
    title: 'Pre-Wedding',
    subtitle: 'Before Forever Begins.',
    description:
      'Explore romantic pre-wedding photoshoots that capture the connection, anticipation and personality of every couple.',
    image:
      '/images/portfolio/Pre-wedd/couple10/SaveInta.com_562935270_17926522581134890_8824318050393285402_n.jpg',
    alt: 'Romantic pre-wedding couple photoshoot',
    path: '/portfolio/pre-wedding',
    number: '02',
  },
  {
    title: 'Couple Photography',
    subtitle: 'Love, In Every Frame.',
    description:
      'Natural couple portraits celebrating genuine connection, shared smiles and the little moments that tell a beautiful story.',
    image:
      '/images/portfolio/Couple_photos/N&S/SaveInta.com_612182617_17936506164134890_1521364064229173856_n.jpg',
    alt: 'Couple portrait photography capturing a shared moment',
    path: '/portfolio/couple-photography',
    number: '03',
  },
  {
    title: 'Engagement',
    subtitle: 'A Promise Worth Remembering.',
    description:
      'Celebrate the beginning of a new chapter with engagement photography that preserves the excitement and emotion of the occasion.',
    image:
      '/images/portfolio/Engagement/A&S/SaveInta.com_708674816_17955685626134890_2730466601901204344_n.jpg',
    alt: 'Engagement photography celebrating a couple',
    path: '/portfolio/engagement',
    number: '04',
  },
  {
    title: 'Birthdays & Events',
    subtitle: 'Every Moment Has a Story.',
    description:
      'From birthdays and family gatherings to special celebrations, preserve the atmosphere, people and details that make every event memorable.',
    image:
      '/images/portfolio/event/birthday/SaveInta.com_556708673_17925061176134890_1850490216586879215_n.jpg',
    alt: 'Birthday celebration and event photography',
    path: '/portfolio/events',
    number: '05',
  },
  {
    title: 'Maternity',
    subtitle: 'Where a Beautiful Journey Begins.',
    description:
      'Celebrate motherhood through thoughtful maternity portraits that capture the beauty, anticipation and emotion of a new beginning.',
    image:
      '/images/portfolio/maternity/SaveInta.com_546489137_17922799350134890_2805225859366940591_n.jpg',
    alt: 'Maternity photoshoot celebrating motherhood',
    path: '/portfolio/maternity',
    number: '06',
  },
  {
    title: 'Model Portfolio',
    subtitle: 'Every Face Has a Story.',
    description:
      'Creative model portfolio photography focused on personality, confidence, expression and individual style.',
    image:
      '/images/portfolio/model/New folder/SnapReels.Net_877579143_17978988369134890_2812739786334931385_n.jpg',
    alt: 'Model portfolio portrait photography',
    path: '/portfolio/model',
    number: '07',
  },
  {
    title: 'Wedding Photography',
    subtitle: 'Every Detail. Every Emotion. Forever.',
    description:
      'Explore bridal portraits and wedding details through an artistic collection celebrating elegance, tradition and timeless beauty.',
    image:
      '/images/portfolio/Wedding/bride_5/SaveInta.com_745964056_17961893193134890_8011417562375321822_n.jpg',
    alt: 'Elegant bridal portrait photography',
    path: '/portfolio/brides',
    number: '08',
  },
]

function PortfolioCard({
  category,
}: {
  category: (typeof categories)[number]
}) {
  return (
    <article className="portfolio-card group relative min-h-0 overflow-hidden bg-[#263329]">
      <img
        src={getCloudinaryImageUrl(category.image)}
        alt={category.alt}
        loading="lazy"
        decoding="async"
        className="portfolio-image h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5 transition-opacity duration-500 group-hover:from-black/95" />

      {/* Category Number */}
      <div className="absolute left-3 top-3 border border-white/40 bg-black/20 px-2 py-1.5 backdrop-blur-sm md:left-5 md:top-5 md:px-3 md:py-2 lg:left-7 lg:top-7 lg:px-4">
        <span className="text-[8px] tracking-[0.2em] text-white md:text-[9px] lg:text-[10px]">
          {category.number} / 08
        </span>
      </div>

      {/* Card Content */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-6 lg:p-10">
        <p className="mb-2 text-[8px] tracking-[0.18em] text-[#e0d3b9] md:mb-3 md:text-[8px] md:tracking-[0.22em] lg:mb-4 lg:text-[9px] lg:tracking-[0.3em]">
          THE CINE ART COLLECTION
        </p>

        <h2 className="font-serif text-2xl leading-tight tracking-wide text-white sm:text-3xl md:text-3xl lg:text-5xl">
          {category.title}
        </h2>

        <h3 className="mt-2 font-serif text-xs leading-relaxed text-[#e0d3b9] sm:text-sm md:mt-3 md:text-sm lg:mt-4 lg:text-lg">
          {category.subtitle}
        </h3>

        <p className="mt-2 max-w-sm text-[10px] leading-4 text-white/75 sm:text-[11px] sm:leading-5 md:block lg:mt-2 lg:max-w-md lg:text-xs lg:leading-6">
          {category.description}
        </p>

        <div className="mt-4 md:mt-5 lg:mt-7">
          <Link
            to={category.path}
            aria-label={`Explore ${category.title} photography gallery`}
            className="inline-flex items-center gap-2 border border-white/60 px-4 py-2.5 text-[9px] tracking-[0.15em] text-white transition-all duration-300 hover:border-[#e0d3b9] hover:bg-[#e0d3b9] hover:text-[#182219] md:gap-3 md:px-5 md:py-2.5 md:text-[9px] md:tracking-[0.2em] lg:gap-4 lg:px-6 lg:py-3 lg:text-[10px] lg:tracking-[0.25em]"
          >
            VIEW MORE
            <span aria-hidden="true" className="text-sm">↗</span>
          </Link>
        </div>
      </div>

      {/* Hover Focus Border */}
      <div className="pointer-events-none absolute inset-3 border border-white/0 transition-all duration-700 group-hover:inset-5 group-hover:border-white/30 md:inset-4 md:group-hover:inset-6 lg:inset-5 lg:group-hover:inset-8" />
    </article>
  )
}

function PortfolioPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const rowsRef = useRef<HTMLDivElement>(null)
  const navigationRef = useRef<HTMLDivElement>(null)

  const headingRef = useRef<HTMLHeadingElement>(null)
  const headingLeftRef = useRef<HTMLSpanElement>(null)
  const headingRightRef = useRef<HTMLSpanElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)

  // Portfolio rows animation
  useLayoutEffect(() => {
    const section = sectionRef.current
    const rowsContainer = rowsRef.current

    if (!section || !rowsContainer) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Mobile: one image per row
      mm.add('(max-width: 639px)', () => {
        const rows = gsap.utils.toArray<HTMLElement>(
          '.portfolio-mobile-row'
        )

        if (rows.length < 2) return

        gsap.set(rows.slice(1), { yPercent: 105 })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rowsContainer,
            start: 'top top',
            end: `+=${(rows.length - 1) * 100}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        rows.slice(1).forEach((row, index) => {
          timeline.to(
            row,
            {
              yPercent: 0,
              ease: 'none',
              duration: 1,
            },
            index
          )
        })

        return () => timeline.kill()
      })

      // Tablet and desktop: two images per row
      mm.add('(min-width: 640px)', () => {
        const rows = gsap.utils.toArray<HTMLElement>(
          '.portfolio-desktop-row'
        )

        if (rows.length < 2) return

        gsap.set(rows.slice(1), { yPercent: 105 })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rowsContainer,
            start: 'top top',
            end: `+=${(rows.length - 1) * 100}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        rows.slice(1).forEach((row, index) => {
          timeline.to(
            row,
            {
              yPercent: 0,
              ease: 'none',
              duration: 1,
            },
            index
          )
        })

        return () => timeline.kill()
      })

      return () => mm.revert()
    }, section)

    return () => ctx.revert()
  }, [])

  // Navigation entrance animation
  useLayoutEffect(() => {
    const navigation = navigationRef.current
    if (!navigation) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.page-navigation-link',
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: navigation,
            start: 'top 90%',
            once: true,
          },
        }
      )
    }, navigation)

    return () => ctx.revert()
  }, [])

  // BEYOND THE FRAME heading and paragraph animation
  useLayoutEffect(() => {
    const heading = headingRef.current
    const headingLeft = headingLeftRef.current
    const headingRight = headingRightRef.current
    const paragraph = paragraphRef.current

    if (!heading || !headingLeft || !headingRight || !paragraph) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
          once: true,
        },
      })

      timeline.fromTo(
        headingLeft,
        {
          x: '-110%',
          opacity: 0,
        },
        {
          x: '0%',
          opacity: 1,
          duration: 1.4,
          ease: 'power4.out',
        }
      )

      timeline.fromTo(
        headingRight,
        {
          x: '110%',
          opacity: 0,
        },
        {
          x: '0%',
          opacity: 1,
          duration: 1.4,
          ease: 'power4.out',
        },
        '<'
      )

      timeline.fromTo(
        paragraph,
        {
          y: 35,
          opacity: 0,
          clipPath: 'inset(0 0 100% 0)',
        },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.2,
          ease: 'power3.out',
        },
        '+=0.2'
      )
    }, heading)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#182219] text-[#f5f2ed]"
    >
      {/* Introduction */}
      <div className="overflow-hidden px-5 pb-6 pt-44 text-center md:px-8 md:pb-7 md:pt-44 lg:px-10 lg:pb-8 lg:pt-48">
        <p className="mb-4 text-[10px] tracking-[0.4em] text-[#c4b99f] md:mb-5 md:text-[11px] lg:text-xs">
          THE CINE ART
        </p>

        <h1
          ref={headingRef}
          className="flex flex-wrap justify-center gap-x-2 overflow-hidden font-serif text-2xl tracking-wider sm:text-3xl md:gap-x-3 md:text-4xl lg:text-6xl"
        >
          <span
            ref={headingLeftRef}
            className="inline-block"
          >
            BEYOND
          </span>

          <span
            ref={headingRightRef}
            className="inline-block"
          >
            THE FRAME
          </span>
        </h1>

        <p
          ref={paragraphRef}
          className="mx-auto mt-4 max-w-xl text-xs leading-7 text-[#c9c8bd] md:mt-5 md:max-w-2xl md:text-[13px] md:leading-7 lg:text-sm lg:leading-8"
        >
          Explore the photography portfolio of Ganesh Mamid at
          The Cine Art. From wedding, pre-wedding and engagement
          photography to maternity, events, couple portraits and
          model portfolios, every collection captures genuine
          emotions and meaningful stories. Based in Pune and
          Mumbai, we create photographs and cinematic experiences
          across Maharashtra.
        </p>

        <div className="mx-auto mt-3 h-px w-16 bg-[#c4b99f]" />
      </div>

      {/* Layered Portfolio Rows */}
      <div
        ref={rowsRef}
        className="relative h-[75vh] min-h-[560px] overflow-hidden bg-[#182219] md:h-[78vh] md:min-h-[580px] lg:h-screen lg:min-h-[650px]"
      >
        {/* Mobile Layout: One image per row */}
        <div className="absolute inset-0 sm:hidden">
          {categories.map((category, index) => (
            <div
              key={category.number}
              className={`portfolio-mobile-row absolute inset-0 grid grid-cols-1 bg-[#182219] px-3 pb-5 pt-3 ${
                index === 0 ? 'z-10' : 'z-20'
              }`}
            >
              <PortfolioCard category={category} />
            </div>
          ))}
        </div>

        {/* Tablet and Desktop Layout: Two images per row */}
        <div className="absolute inset-0 hidden sm:block">
          {Array.from({ length: 4 }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className={`portfolio-desktop-row absolute inset-0 grid grid-cols-2 gap-3 bg-[#182219] px-3 pb-5 pt-3 sm:gap-4 sm:px-5 sm:pb-6 sm:pt-4 md:gap-6 md:px-10 md:pb-10 md:pt-6 ${
                rowIndex === 0 ? 'z-10' : 'z-20'
              }`}
            >
              {categories
                .slice(rowIndex * 2, rowIndex * 2 + 2)
                .map((category) => (
                  <PortfolioCard
                    key={category.number}
                    category={category}
                  />
                ))}
            </div>
          ))}
        </div>
      </div>

      {/* Previous and Next Page Navigation */}
      <div
        ref={navigationRef}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-16 md:gap-6 md:px-8 md:py-20 lg:gap-10 lg:px-12 lg:py-24"
      >
        <Link
          to="/about"
          className="page-navigation-link group flex items-center gap-3 border-t border-[#e0d3b9]/30 py-5 text-[#e0d3b9] transition-all duration-500 hover:border-[#e0d3b9] md:gap-4 md:py-6 lg:gap-5 lg:py-7"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0d3b9]/50 transition-all duration-500 group-hover:-translate-x-1 group-hover:bg-[#e0d3b9] group-hover:text-[#182219] md:h-10 md:w-10 lg:h-12 lg:w-12">
            <span className="text-lg transition-transform duration-500 group-hover:-translate-x-1">
              ←
            </span>
          </span>

          <span className="min-w-0">
            <span className="block text-[8px] tracking-[0.2em] text-[#c4b99f] md:text-[9px] md:tracking-[0.25em] lg:text-[10px] lg:tracking-[0.3em]">
              PREVIOUS PAGE
            </span>
            <span className="mt-2 block font-serif text-base tracking-wide transition-colors duration-500 group-hover:text-white md:text-xl lg:text-2xl">
              ABOUT
            </span>
          </span>
        </Link>

        <Link
          to="/films"
          className="page-navigation-link group flex items-center justify-end gap-3 border-t border-[#e0d3b9]/30 py-5 text-right text-[#e0d3b9] transition-all duration-500 hover:border-[#e0d3b9] md:gap-4 md:py-6 lg:gap-5 lg:py-7"
        >
          <span className="min-w-0">
            <span className="block text-[8px] tracking-[0.2em] text-[#c4b99f] md:text-[9px] md:tracking-[0.25em] lg:text-[10px] lg:tracking-[0.3em]">
              UP NEXT
            </span>
            <span className="mt-2 block font-serif text-base tracking-wide transition-colors duration-500 group-hover:text-white md:text-xl lg:text-2xl">
              FILMS
            </span>
          </span>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0d3b9]/50 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[#e0d3b9] group-hover:text-[#182219] md:h-10 md:w-10 lg:h-12 lg:w-12">
            <span className="text-lg transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#F5F2ED]/15 px-6 py-10 md:px-16 md:py-12 lg:px-24">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

    <span className="font-['Cinzel_Decorative'] text-xs tracking-[0.2em] text-[#C4B99F]">
      THE CINE ART
    </span>

    <span className="text-[9px] tracking-[0.2em] text-[#F5F2ED]/40">
      CAPTURING MOMENTS. CREATING MOTION.
    </span>

    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[9px] uppercase tracking-[0.15em] text-[#F5F2ED]/60 md:gap-x-6">
      <Link to="/" className="transition-colors hover:text-[#C4B99F]">
        Home
      </Link>

      <Link to="/about" className="transition-colors hover:text-[#C4B99F]">
        About
      </Link>

      <Link to="/portfolio" className="transition-colors hover:text-[#C4B99F]">
        Portfolio
      </Link>

      <Link to="/films" className="transition-colors hover:text-[#C4B99F]">
        Films
      </Link>

      <Link to="/testimonials" className="transition-colors hover:text-[#C4B99F]">
        Testimonials
      </Link>

      <Link to="/contact" className="transition-colors hover:text-[#C4B99F]">
        Contact
      </Link>
    </div>
  </div>

  <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-center gap-3 border-t border-[#F5F2ED]/10 pt-6 text-center md:flex-row md:justify-between">

    <p className="text-[9px] tracking-[0.15em] text-[#F5F2ED]/30">
      TCA © 2026 — ALL RIGHTS RESERVED
    </p>

   <a
  href="https://pooja-bot07.github.io/pooja-portfolio/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit Pooja's portfolio"
  className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5F2ED]/65 transition-colors duration-300 hover:text-[#C4B99F] md:text-[11px]"
>
  DESIGNED & DEVELOPED BY{' '}
  <span className="font-extrabold text-[#C4B99F]">POOJA</span>
</a>

  </div>
</footer>
    </section>
  )
}

export default PortfolioPage
