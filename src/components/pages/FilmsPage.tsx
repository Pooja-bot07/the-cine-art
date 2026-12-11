
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  WhatsAppIcon,
  InstagramIcon,
  GmailIcon,
} from '../ui/BrandIcons'

gsap.registerPlugin(ScrollTrigger)

type Film = {
  title: string
  category: string
  video: string
  number: string
}

const films: Film[] = [
  // WEDDING STORIES
  {
    title: 'Wedding Story 01',
    category: 'Wedding Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867162/wedd1.mp4',
    number: '01',
  },
  {
    title: 'Wedding Story 02',
    category: 'Wedding Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867030/wedd3.mp4',
    number: '02',
  },
  {
    title: 'Wedding Story 03',
    category: 'Wedding Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866950/wedd5.mp4',
    number: '03',
  },
  {
    title: 'Wedding Story 04',
    category: 'Wedding Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793865895/wedd6.mp4',
    number: '04',
  },
  {
    title: 'Wedding Story 05',
    category: 'Wedding Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867190/wedd9.mp4',
    number: '05',
  },

  // LOVE STORIES
  {
    title: 'Before Forever 01',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866092/pre-wedd2.mp4',
    number: '06',
  },
  {
    title: 'Before Forever 02',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866635/pre-wedd3.mp4',
    number: '07',
  },
  {
    title: 'Before Forever 03',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866691/pre-wedd4.mp4',
    number: '08',
  },
  {
    title: 'Before Forever 04',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867416/pre-wedd5.mp4',
    number: '09',
  },
  {
    title: 'Before Forever 05',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866253/pre-wedd6.mp4',
    number: '10',
  },
  {
    title: 'Before Forever 06',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866225/pre-wedd7.mp4',
    number: '11',
  },
  {
    title: 'Before Forever 07',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866241/pre-wedd8.mp4',
    number: '12',
  },
  {
    title: 'Engagement Story 01',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866600/engagement1.mp4',
    number: '13',
  },
  {
    title: 'Engagement Story 02',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866768/engagement2.mp4',
    number: '14',
  },
  {
    title: 'Engagement Story 03',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867477/engagement3.mp4',
    number: '15',
  },
  {
    title: 'Engagement Story 04',
    category: 'Love Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867475/engagement4.mp4',
    number: '16',
  },

  // CELEBRATION STORIES
  {
    title: 'Baby Shower Story',
    category: 'Celebration Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867519/babyshower1.mp4',
    number: '17',
  },
  {
    title: 'Maternity Story',
    category: 'Celebration Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867361/maternity1.mp4',
    number: '18',
  },
  {
    title: 'Sangeet Night 01',
    category: 'Celebration Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793866276/sangeet1.mp4',
    number: '19',
  },
  {
    title: 'Sangeet Night 02',
    category: 'Celebration Stories',
    video: 'https://res.cloudinary.com/qdj3rhlb/video/upload/v1793867383/sangeet2.mp4',
    number: '20',
  },
]

const categories = [
  'All Films',
  'Wedding Stories',
  'Love Stories',
  'Celebration Stories',
]

const heroFilms = [
  films[0],
  films[5],
  films[12],
  films[16],
  films[18],
]

function FilmsPage() {
  const [activeCategory, setActiveCategory] = useState('All Films')
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null)

  const galleryRef = useRef<HTMLDivElement>(null)
  const heroStageRef = useRef<HTMLDivElement>(null)

  const mobileHeroStackRef = useRef<HTMLDivElement>(null)
  const desktopHeroStackRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)

  const visibleFilms =
    activeCategory === 'All Films'
      ? films
      : films.filter((film) => film.category === activeCategory)

  // HERO ANIMATIONS — PRESERVED
  useLayoutEffect(() => {
    const stage = heroStageRef.current
    const mobileStack = mobileHeroStackRef.current
    const desktopStack = desktopHeroStackRef.current
    const text = heroTextRef.current

    if (!stage || !mobileStack || !desktopStack || !text) return

    const mm = gsap.matchMedia()

    // MOBILE HERO
    mm.add('(max-width: 767px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        mobileStack.querySelectorAll('.hero-film-card')
      )

      const mobilePositions = [
        { x: -54, y: 55, rotation: -12 },
        { x: -27, y: 31, rotation: -6 },
        { x: 0, y: 15, rotation: 0 },
        { x: 27, y: 31, rotation: 6 },
        { x: 54, y: 55, rotation: 12 },
      ]

      cards.forEach((card, index) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: 180,
          y: 30 + index * 7,
          rotation: 0,
          scale: 0.82,
          autoAlpha: 0,
          transformOrigin: 'center center',
          zIndex: index + 1,
        })
      })

      const timeline = gsap.timeline({ delay: 0.25 })

      cards.forEach((card, index) => {
        const final = mobilePositions[index]

        timeline.to(
          card,
          {
            x: final.x,
            y: final.y,
            rotation: final.rotation,
            scale: 1,
            autoAlpha: 1,
            duration: 1,
            ease: 'power3.out',
          },
          index === 0 ? 0 : '-=0.72'
        )
      })

      timeline.call(() => {
        cards.forEach((card, index) => {
          gsap.to(card, {
            y: `+=${index % 2 === 0 ? -4 : 4}`,
            duration: 2.5 + index * 0.15,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.1,
          })
        })
      })

      return () => {
        timeline.kill()
        gsap.killTweensOf(cards)
      }
    })

    // TABLET HERO
    mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        desktopStack.querySelectorAll('.hero-film-card')
      )

      const tabletPositions = [
        { x: -145, y: 38, rotation: -12 },
        { x: -73, y: -20, rotation: -6 },
        { x: 0, y: -45, rotation: 0 },
        { x: 73, y: -20, rotation: 6 },
        { x: 145, y: 38, rotation: 12 },
      ]

      gsap.set(text, {
        autoAlpha: 0,
        y: 25,
      })

      cards.forEach((card, index) => {
        gsap.set(card, {
          x: 0,
          y: 110 + index * 12,
          rotation: 0,
          scale: 0.82,
          autoAlpha: 0,
          transformOrigin: 'center center',
          zIndex: index + 1,
        })
      })

      const timeline = gsap.timeline({
        delay: 0.3,
        onComplete: () => {
          cards.forEach((card, index) => {
            gsap.to(card, {
              y: `+=${index % 2 === 0 ? -5 : 5}`,
              duration: 2.8 + index * 0.15,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: index * 0.12,
            })
          })
        },
      })

      timeline.to(text, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
      })

      timeline.from(
        text.querySelectorAll('.hero-text-line'),
        {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        },
        '<0.1'
      )

      cards.forEach((card, index) => {
        const final = tabletPositions[index]

        timeline.to(
          card,
          {
            x: final.x,
            y: final.y,
            rotation: final.rotation,
            scale: 1,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          index === 0 ? '+=0.15' : '-=0.62'
        )
      })

      return () => {
        timeline.kill()
        gsap.killTweensOf(cards)
      }
    })

    // DESKTOP HERO
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        desktopStack.querySelectorAll('.hero-film-card')
      )

      const desktopPositions = [
        { x: -275, y: 65, rotation: -13 },
        { x: -170, y: -45, rotation: -7 },
        { x: -60, y: -95, rotation: 0 },
        { x: 50, y: -45, rotation: 7 },
        { x: 155, y: 65, rotation: 13 },
      ]

      gsap.set(text, {
        autoAlpha: 0,
      })

      cards.forEach((card, index) => {
        gsap.set(card, {
          x: -1050,
          y: 0,
          rotation: -18,
          scale: 0.58,
          autoAlpha: 0,
          transformOrigin: 'center center',
          zIndex: index + 1,
        })
      })

      const timeline = gsap.timeline({
        delay: 0.5,
        onComplete: () => {
          cards.forEach((card, index) => {
            gsap.to(card, {
              y: `+=${index % 2 === 0 ? -7 : 7}`,
              duration: 2.6 + index * 0.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: index * 0.12,
            })
          })
        },
      })

      cards.forEach((card, index) => {
        const final = desktopPositions[index]

        timeline.to(
          card,
          {
            keyframes: [
              {
                x: -850,
                y: 80,
                rotation: -17,
                scale: 0.65,
                autoAlpha: 0.5,
                duration: 0.45,
              },
              {
                x: -650,
                y: -90,
                rotation: -12,
                scale: 0.75,
                autoAlpha: 1,
                duration: 0.5,
              },
              {
                x: -420,
                y: -220,
                rotation: -7,
                scale: 0.86,
                duration: 0.55,
              },
              {
                x: -160,
                y: -245,
                rotation: 0,
                scale: 0.95,
                duration: 0.55,
              },
              {
                x: 110,
                y: -155,
                rotation: 8,
                scale: 1,
                duration: 0.55,
              },
              {
                x: final.x,
                y: final.y,
                rotation: final.rotation,
                scale: 1,
                autoAlpha: 1,
                duration: 0.65,
              },
            ],
            ease: 'power1.inOut',
          },
          index === 0 ? 0 : '-=1.95'
        )
      })

      timeline.to(
        text,
        {
          autoAlpha: 1,
          duration: 0.15,
        },
        '+=0.2'
      )

      timeline.from(
        text.querySelectorAll('.hero-text-line'),
        {
          y: 45,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        },
        '<'
      )

      timeline.from(
        text.querySelector('.hero-main-heading'),
        {
          letterSpacing: '0.02em',
          scale: 0.96,
          duration: 1.1,
          ease: 'power3.out',
        },
        '<0.1'
      )

      return () => {
        timeline.kill()
        gsap.killTweensOf(cards)
      }
    })

    return () => mm.revert()
  }, [])

  // CINEMATIC GALLERY SCROLL ANIMATIONS
  useLayoutEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(
        gallery.querySelectorAll('.film-card')
      )

      cards.forEach((card, index) => {
        const direction = index % 2 === 0 ? -1 : 1

        gsap.fromTo(
          card,
          {
            y: 100,
            scale: 0.78,
            rotation: direction * 3,
            opacity: 0,
            clipPath: 'inset(12% 8% 0% 8%)',
          },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, gallery)

    return () => ctx.revert()
  }, [activeCategory])

  // LOCK BACKGROUND SCROLL WHEN VIDEO PLAYER IS OPEN
  useEffect(() => {
    if (!selectedFilm) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedFilm(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedFilm])

  return (
    <section
      className="min-h-screen overflow-hidden bg-[#182219] text-[#f5f2ed]"
      aria-label="Cinematic films by The Cine Art"
    >
      {/* HERO SECTION — DESIGN PRESERVED */}
      <section
        ref={heroStageRef}
        aria-label="Stories in motion"
        className="relative flex min-h-[calc(100svh-72px)] items-center justify-center overflow-hidden px-0 pb-0 pt-0 md:min-h-[900px] md:px-8 md:pb-10 md:pt-8 lg:min-h-[680px] lg:px-16"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#c4b99f]/[0.05] blur-[130px] md:block" />

        {/* MOBILE HERO */}
        <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden md:hidden">
          <div
            ref={mobileHeroStackRef}
            className="relative flex h-full w-full items-center justify-center overflow-visible"
          >
            {heroFilms.map((film, index) => (
              <button
                key={film.video}
                type="button"
                onClick={() => setSelectedFilm(film)}
                aria-label={`Watch ${film.title} — ${film.category}`}
                className="hero-film-card absolute left-1/2 top-1/2 w-[58%] max-w-[280px] cursor-pointer overflow-hidden rounded-sm border border-[#c4b99f]/50 bg-[#263329] text-left shadow-2xl shadow-black/50"
                style={{ zIndex: index + 1 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <video
                    src={film.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="h-full w-full object-cover"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/15" />

                  <div className="pointer-events-none absolute left-4 top-4">
                    <span className="text-[8px] tracking-[0.25em] text-white/85">
                      FILM / {film.number}
                    </span>
                  </div>

                  <div className="pointer-events-none absolute bottom-5 left-5 right-5">
                    <p className="mb-2 text-[8px] tracking-[0.3em] text-[#c4b99f]">
                      {film.category.toUpperCase()}
                    </p>

                    <h2 className="font-serif text-xl leading-tight text-white">
                      {film.title}
                    </h2>

                    <p className="mt-3 text-[8px] tracking-[0.2em] text-white/70">
                      THE CINE ART
                    </p>
                  </div>

                  <div className="pointer-events-none absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-black/30 text-xs text-white backdrop-blur-sm">
                    ↗
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* TABLET + DESKTOP HERO */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1600px] grid-cols-1 items-center gap-0 md:grid lg:grid-cols-[0.78fr_1.22fr] lg:gap-0">

          {/* HERO TEXT */}
          <div
            ref={heroTextRef}
            className="relative z-20 order-1 w-full text-center lg:order-1 lg:mt-0 lg:text-left"
          >
            <p className="hero-text-line mb-3 text-[10px] tracking-[0.5em] text-[#c4b99f] md:text-xs">
              THE CINE ART <span className="text-white/40">/</span> PRESENTS
            </p>

            <h1 className="hero-text-line hero-main-heading font-serif text-5xl leading-[1.08] tracking-wide sm:text-6xl md:text-6xl lg:text-[82px]">
              STORIES IN
              <span className="mt-2 block text-[#c4b99f]">
                MOTION.
              </span>
            </h1>

            <p className="hero-text-line mx-auto mt-3 max-w-md text-sm leading-7 text-white/65 md:mt-4 md:max-w-lg lg:mx-0 lg:mt-7 lg:leading-8">
              We capture moments and turn them into timeless stories.
              Every frame carries an emotion, every film holds a memory.
            </p>

            <div className="hero-text-line">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('films-gallery')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }
                className="group mt-4 inline-flex items-center gap-5 border-b border-[#c4b99f]/60 pb-3 text-[10px] tracking-[0.25em] text-[#c4b99f] transition-all duration-300 hover:border-white hover:text-white md:mt-5 lg:mt-8"
              >
                EXPLORE FILMS
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* VIDEO CARDS */}
          <div className="relative order-2 mx-auto mt-0 w-full max-w-[680px] md:mt-[-5px] lg:mb-0 lg:ml-[-100px] lg:mt-0 lg:max-w-[950px] lg:-translate-y-28">

            <div
              ref={desktopHeroStackRef}
              className="relative mx-auto flex aspect-[5/4] w-full items-center justify-center overflow-visible"
            >
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4b99f]/10 blur-[110px]" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[410px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#c4b99f]/[0.10]" />

              {heroFilms.map((film, index) => (
                <button
                  key={film.video}
                  type="button"
                  onClick={() => setSelectedFilm(film)}
                  aria-label={`Watch ${film.title} — ${film.category}`}
                  className="hero-film-card absolute left-1/2 top-1/2 w-[58%] max-w-[340px] cursor-pointer overflow-hidden rounded-sm border border-[#c4b99f]/50 bg-[#263329] text-left shadow-2xl shadow-black/50 transition-shadow duration-500 hover:shadow-[#c4b99f]/30 md:w-[46%] md:max-w-[270px] lg:w-[54%] lg:max-w-[340px]"
                  style={{ zIndex: index + 1 }}
                  onMouseEnter={(event) => {
                    gsap.to(event.currentTarget, {
                      zIndex: 100,
                      scale: 1.07,
                      duration: 0.4,
                      ease: 'power2.out',
                      overwrite: 'auto',
                    })
                  }}
                  onMouseLeave={(event) => {
                    gsap.to(event.currentTarget, {
                      zIndex: index + 1,
                      scale: 1,
                      duration: 0.4,
                      ease: 'power2.out',
                      overwrite: 'auto',
                    })
                  }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <video
                      src={film.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      tabIndex={-1}
                      className="h-full w-full object-cover"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/15" />

                    <div className="pointer-events-none absolute left-4 top-4">
                      <span className="text-[8px] tracking-[0.25em] text-white/85">
                        FILM / {film.number}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute bottom-5 left-5 right-5">
                      <p className="mb-2 text-[8px] tracking-[0.3em] text-[#c4b99f]">
                        {film.category.toUpperCase()}
                      </p>

                      <h2 className="font-serif text-xl leading-tight text-white md:text-xl lg:text-2xl">
                        {film.title}
                      </h2>

                      <p className="mt-3 text-[8px] tracking-[0.2em] text-white/70">
                        THE CINE ART
                      </p>
                    </div>

                    <div className="pointer-events-none absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-black/30 text-xs text-white backdrop-blur-sm">
                      ↗
                    </div>
                  </div>
                </button>
              ))}

              <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap">
                <p className="text-[8px] tracking-[0.35em] text-[#c4b99f]/80">
                  A COLLECTION OF STORIES
                </p>
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between px-2">
              <span className="text-[9px] tracking-[0.3em] text-white/45">
                THE CINE ART COLLECTION
              </span>

              <span className="font-serif text-sm text-[#c4b99f]">
                01 <span className="text-white/30">/ 20</span>
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-6 right-6 hidden justify-between text-[8px] tracking-[0.3em] text-white/35 md:flex md:left-12 md:right-12">
          <span>VISUAL STORYTELLING</span>
          <span>EST. THE CINE ART</span>
        </div>
      </section>

      {/* GALLERY INTRODUCTION */}
      <div
        className="px-5 pb-7 pt-0 text-center md:px-10 md:pb-9 md:pt-2"
        aria-label="Film collection introduction"
      >
        <p className="mb-3 text-[9px] tracking-[0.4em] text-[#c4b99f]">
          MOMENTS IN MOTION
        </p>

        <h2 className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl">
          Stories Beyond Stillness
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-7 text-white/60 md:text-sm md:leading-8">
          From heartfelt celebrations to unforgettable connections,
          each film is a collection of moments that deserve to live forever.
        </p>
      </div>

      {/* CATEGORY FILTERS */}
      <nav
        className="sticky top-0 z-30 border-y border-white/10 bg-[#182219]/95 px-4 py-5 backdrop-blur-lg"
        aria-label="Filter films by category"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`border px-4 py-2 text-[9px] tracking-[0.12em] transition-all duration-300 md:px-4 md:py-2 md:text-[9px] lg:px-5 lg:text-[10px] ${
                activeCategory === category
                  ? 'border-[#c4b99f] bg-[#c4b99f] text-[#182219]'
                  : 'border-white/20 text-white/65 hover:border-[#c4b99f] hover:text-[#c4b99f]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      {/* CINEMATIC FILM GALLERY */}
      <div
        id="films-gallery"
        ref={galleryRef}
        className="mx-auto grid max-w-[1500px] grid-cols-1 gap-5 px-5 py-12 sm:grid-cols-2 md:gap-6 md:px-8 md:py-14 lg:grid-cols-3 lg:gap-9 lg:px-16 lg:py-12"
        aria-label={`${activeCategory} video gallery`}
      >
        {visibleFilms.map((film, index) => (
          <article
            key={film.video}
            role="button"
            tabIndex={0}
            aria-label={`Play ${film.title}, ${film.category}`}
            className={`film-card group relative cursor-pointer overflow-hidden bg-[#263329] ${
              index % 5 === 1
                ? 'lg:translate-y-12'
                : index % 5 === 3
                  ? 'lg:-translate-y-4'
                  : ''
            }`}
            onClick={() => setSelectedFilm(film)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setSelectedFilm(film)
              }
            }}
            onMouseEnter={(event) => {
              if (window.matchMedia('(hover: hover)').matches) {
                const video = event.currentTarget.querySelector('video')

                if (video) {
                  video.play().catch(() => {})
                }
              }
            }}
            onMouseLeave={(event) => {
              const video = event.currentTarget.querySelector('video')
              if (video) {
                video.pause()
                video.currentTime = 0
              } }}
          >
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">

              <video
                src={film.video}
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/10 transition-all duration-700 group-hover:from-black/95" />

              <span className="absolute left-5 top-5 text-[9px] tracking-[0.25em] text-white/80">
                FILM / {film.number}
              </span>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-black/20 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-125 group-hover:border-[#c4b99f] group-hover:bg-[#c4b99f] group-hover:text-[#182219] md:h-16 md:w-16">
                  <span className="ml-1 text-xl">▶</span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 lg:p-8">
                <p className="mb-3 text-[8px] tracking-[0.3em] text-[#c4b99f]">
                  {film.category.toUpperCase()}
                </p>

                <h3 className="font-serif text-2xl text-white transition-transform duration-500 group-hover:-translate-y-1 md:text-2xl lg:text-3xl">
                  {film.title}
                </h3>

                <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-4">
                  <span className="text-[9px] tracking-[0.2em] text-white/75">
                    WATCH FILM
                  </span>

                  <span className="text-lg text-[#c4b99f] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* MORE FILMS ON INSTAGRAM */}
      <section
        className="relative overflow-hidden border-y border-white/10 bg-[#202b22] px-6 py-20 text-center md:py-28"
        aria-label="More films on Instagram"
      >
        <p className="mb-5 text-[9px] tracking-[0.4em] text-[#c4b99f]">
          THE STORY CONTINUES
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight md:text-5xl lg:text-6xl">
          There Is More to
          <span className="mt-2 block text-[#c4b99f] italic">
            Every Story.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-xs leading-7 text-white/60 md:text-sm md:leading-8">
          Explore more wedding films, behind-the-scenes moments
          and beautiful celebrations on our Instagram journey.
        </p>

<a
  href="https://www.instagram.com/thecine_art_/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit The Cine Art on Instagram"
  className="group mt-10 inline-flex flex-col items-center justify-center gap-5 transition-all duration-500 hover:-translate-y-2"
>
  <span className="text-sm font-medium tracking-[0.18em] text-[#F5F2ED] transition-colors duration-300 group-hover:text-[#C4B99F]">
    @thecine_art_
  </span>

  <span className="inline-flex items-center justify-center rounded-[22px] shadow-[0_12px_35px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_18px_45px_rgba(193,90,130,0.25)]">
    <InstagramIcon size={88} />
  </span>
</a> <p className="mt-6 text-[8px] tracking-[0.3em] text-white/30">
          FOLLOW THE JOURNEY · THE CINE ART
        </p>
      </section>

      {/* FULL-SCREEN VIDEO PLAYER */}
      {selectedFilm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`Video player: ${selectedFilm.title}`}
          onClick={() => setSelectedFilm(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedFilm(null)}
            aria-label="Close video player"
            className="absolute right-5 top-5 z-[110] flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-2xl text-white transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-black md:right-10 md:top-10"
          >
            ×
          </button>

          <div
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <video
              key={selectedFilm.video}
              src={selectedFilm.video}
              controls
              autoPlay
              playsInline
              muted={false}
              aria-label={`${selectedFilm.title} — ${selectedFilm.category}`}
              className="max-h-[80vh] w-full bg-black object-contain"
            />

            <div className="mt-5 text-center">
              <p className="text-[9px] tracking-[0.3em] text-[#c4b99f]">
                {selectedFilm.category.toUpperCase()}
              </p>

              <h3 className="mt-2 font-serif text-xl text-white md:text-2xl">
                {selectedFilm.title}
              </h3>

              <p className="mt-3 text-[9px] tracking-[0.2em] text-white/45">
                USE THE VIDEO CONTROLS TO ADJUST SOUND
              </p>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <section
        className="relative z-30 w-full bg-[#182219]"
        aria-label="Page navigation and footer"
      >
        {/* Previous / Next Page */}
<div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 pt-12 pb-3 md:gap-8 md:px-10 md:pt-16 md:pb-4 lg:gap-10 lg:px-12 lg:pt-20 lg:pb-5">
          {/* Previous: Portfolio */}
          <Link
            to="/portfolio"
            aria-label="Go back to portfolio"
            className="group border-t border-[#F5F2ED]/20 py-5 text-[#C4B99F] transition-colors duration-500 hover:border-[#C4B99F]"
          >
            <span className="text-[8px] tracking-[0.2em] text-[#C4B99F]/70 md:text-[10px] md:tracking-[0.3em]">
              PREVIOUS PAGE
            </span>

            <span className="mt-3 flex items-center gap-3 font-serif text-lg transition-all duration-500 group-hover:gap-5 group-hover:text-white md:text-2xl">
              <span>←</span>
              PORTFOLIO
            </span>
          </Link>

          {/* Next: Testimonials */}
          <Link to="/testimonials"
            aria-label="Continue to testimonials"
            className="group border-t border-[#F5F2ED]/20 py-5 text-right text-[#C4B99F] transition-colors duration-500 hover:border-[#C4B99F]"
          >
            <span className="text-[8px] tracking-[0.2em] text-[#C4B99F]/70 md:text-[10px] md:tracking-[0.3em]">
              UP NEXT
            </span>

            <span className="mt-3 flex items-center justify-end gap-3 font-serif text-lg transition-all duration-500 group-hover:gap-5 group-hover:text-white md:text-2xl">
              TESTIMONIALS
              <span>→</span>
            </span>
          </Link>
        </div>
        {/* COMPACT PREMIUM FOOTER */}
        <footer className="border-t border-[#C4B99F]/20 bg-[#182219] px-5 py-7 md:px-12 md:py-9">
          <div className="mx-auto flex max-w-7xl flex-col items-center text-center">

            {/* BRAND */}
            <h2 className="font-['Cinzel_Decorative'] text-lg tracking-[0.22em] text-[#C4B99F] md:text-xl">
              THE CINE ART
            </h2>

            <div className="mt-5 flex items-center justify-center gap-7 md:gap-8">

              <a
                href="https://wa.me/919022727438"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <WhatsAppIcon size={28} />
              </a>

              <a
                href="https://www.instagram.com/thecine_art_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <InstagramIcon size={28} />
              </a>

              <a
                href="mailto:gana2000mamid@gmail.com"
                aria-label="Email"
                className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <GmailIcon size={30} />
              </a>
            </div>

            {/* PRIVACY POLICY */}
            <a
              href={`${import.meta.env.BASE_URL}privacy-policy`}
              className="mt-5 text-[9px] tracking-[0.18em] text-[#C4B99F]/70 transition-colors duration-300 hover:text-[#F5F2ED] md:text-[10px]"
            >
              PRIVACY POLICY
            </a>

            {/* COPYRIGHT */}
            <p className="mt-4 text-[8px] tracking-[0.16em] text-[#F5F2ED]/40 md:text-[9px]">
              TCA © 2026 — ALL RIGHTS RESERVED
            </p>
            {/* DEVELOPER CREDIT */}
            <a
              href="https://pooja-bot07.github.io/pooja-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-[9px] font-semibold tracking-[0.13em] text-[#C4B99F]/75 transition-colors duration-300 hover:text-[#F5F2ED] md:text-[10px]"
            >
              DESIGNED &amp; DEVELOPED BY POOJA
            </a>

          </div>
        </footer>
      </section>
    </section>
  )
}

export default FilmsPage
