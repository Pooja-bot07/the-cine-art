import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

interface HeroProps {
  introComplete: boolean
}

const slides = [
  {
    image:
      '/images/portfolio/Couple_wedd/A&D/SaveInta.com_652799800_17944410756134890_1756352856635877132_n.jpg',
    title: 'Forever Begins',
    category: 'Wedding Photography',
    alt: 'Wedding couple photography by The Cine Art',
  },
  {
    image: '/images/portfolio/Pre-wedd/S&Y/img10.jpg',
    title: 'Before the Forever',
    category: 'Pre-Wedding',
    alt: 'Pre-wedding couple photoshoot',
  },
  {
    image:
      '/images/portfolio/maternity/SaveInta.com_546489137_17922799350134890_2805225859366940591_n.jpg',
    title: 'A New Beginning',
    category: 'Maternity',
    alt: 'Maternity photography celebrating motherhood',
  },
  {
    image:
      '/images/portfolio/Couple_photos/N&S/SaveInta.com_617386902_17936506134134890_826822152085433670_n.jpg',
    title: 'Two Souls, One Story',
    category: 'Couple',
    alt: 'Couple portrait photography',
  },
  {
    image:
      '/images/portfolio/Pre-wedd/couple8/SaveInta.com_625550059_17938577823134890_1300540568417984257_n.jpg',
    title: 'Moments Unscripted',
    category: 'Candid',
    alt: 'Candid moments from a couple photoshoot',
  },
  {
    image:
      '/images/portfolio/event/M&H/SaveInta.com_612205249_17935828116134890_6892035177927514448_n.jpg',
    title: 'Every Moment Matters',
    category: 'Events',
    alt: 'Event and celebration photography',
  },
  {
    image:
      '/images/portfolio/Wedding/bride_6/SaveInta.com_657726630_17945492613134890_3133875894707972541_n.jpg',
    title: 'Grace That Deserves to Be Remembered.',
    category: 'Bride Portraits',
    alt: 'Bridal portrait photography',
  },
  {
    image:
      '/images/portfolio/model/New folder/SnapReels.Net_877713058_17978988489134890_5872679935812461346_n.jpg',
    title: 'Elegance Has a Different Language.',
    category: 'Model Photography',
    alt: 'Creative model portfolio photography',
  },
]

function Hero({ introComplete }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const firstGroupRef = useRef<HTMLDivElement>(null)
  const typingTextRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useLayoutEffect(() => {
    if (!introComplete || hasAnimated.current) return

    const section = sectionRef.current
    const gallery = galleryRef.current
    const track = trackRef.current
    const firstGroup = firstGroupRef.current
    const typingElement = typingTextRef.current

    if (!section || !gallery || !track || !firstGroup) return

    hasAnimated.current = true

    const ctx = gsap.context(() => {
      const firstCards = gsap.utils.toArray<HTMLElement>(
        '.hero-first-card',
      )

      const duplicateGroup = track.querySelector(
        '.hero-duplicate-group',
      ) as HTMLElement | null

      const allCards = gsap.utils.toArray<HTMLElement>(
        '.hero-image-card',
      )

      if (!firstCards.length || !duplicateGroup) return

      const typingPhrase = 'Professional Photography & Cinematography'

      gsap.set(track, {
        x: 0,
        clearProps: 'animation',
      })

      const galleryRect = gallery.getBoundingClientRect()
      const galleryCenter = galleryRect.left + galleryRect.width / 2

      const originalPositions = firstCards.map((card) => {
        const cardRect = card.getBoundingClientRect()
        return cardRect.left + cardRect.width / 2
      })

      firstCards.forEach((card, index) => {
        const centerX = galleryCenter - originalPositions[index]

        gsap.set(card, {
          x: centerX,
          y: index * 3,
          scale: 0.15,
          opacity: 0,
          rotation: 0,
          zIndex: index + 1,
          transformOrigin: 'center center',
        })
      })

      gsap.set(duplicateGroup, { opacity: 0 })
      gsap.set(gallery, { visibility: 'visible' })

      if (typingElement) {
        typingElement.textContent = ''
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(duplicateGroup, { opacity: 1 })

          const distance = firstGroup.scrollWidth

          const marquee = gsap.to(track, {
            x: -distance,
            duration: 28,
            ease: 'none',
            repeat: -1,
            modifiers: {
              x: gsap.utils.unitize(
                (value) => parseFloat(value) % distance,
              ),
            },
          })

          allCards.forEach((card, index) => {
            gsap.to(card, {
              y: index % 2 === 0 ? -22 : 22,
              duration: 2.4 + (index % 3) * 0.4,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: (index % 8) * 0.12,
            })
          })

          gsap.to(marquee, {
            timeScale: 0.7,
            duration: 5,
            ease: 'power2.inOut',
          })
        },
      })

      if (typingElement) {
        const typingProgress = { value: 0 }

        timeline.to(
          typingProgress,
          {
            value: typingPhrase.length,
            duration: 2.2,
            ease: 'none',
            onUpdate: () => {
              typingElement.textContent = typingPhrase.slice(
                0,
                Math.floor(typingProgress.value),
              )
            },
          },
          0,
        )
      }

      timeline.to(
        firstCards,
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          y: 0,
          duration: 0.65,
          stagger: 0.32,
          ease: 'back.out(1.8)',
        },
        0,
      )

      timeline.to(firstCards, {
        x: 0,
        duration: 1.4,
        stagger: 0.06,
        ease: 'power3.inOut',
      })
    }, section)

    return () => {
      ctx.revert()
      hasAnimated.current = false
    }
  }, [introComplete])

  return (
    <section
      ref={sectionRef}
      id="home"
className="flex h-screen flex-col justify-start overflow-hidden bg-[#182219] px-5 pb-6 pt-44 text-[#F5F2ED] md:px-8 md:pt-44 lg:px-12 lg:pt-48"      aria-label="The Cine Art photography portfolio"
    >
      
      {/* HOMEPAGE INTRODUCTION */}
{/* HOMEPAGE INTRODUCTION */}
<div className="mx-auto mb-8 w-full shrink-0 text-center md:mb-9 lg:mb-10">
  <h1 className="font-['Cinzel_Decorative'] text-lg leading-snug md:text-xl lg:text-2xl">
    <span className="sr-only">
      Professional Photography & Cinematography
    </span>
    <span aria-hidden="true">
      “<span
        ref={typingTextRef}
        className="border-r border-[#e0d3b9] pr-1"
      />”
    </span>
  </h1>

  <p className="mx-auto mt-4 max-w-2xl text-[10px] leading-6 tracking-wider text-white/55 md:text-xs">
    The Cine Art by Ganesh Mamid — Wedding, Pre-Wedding,
    Portrait & Cinematic Photography in Pune, Mumbai
    and across Maharashtra.
  </p>
</div>

      {/* ANIMATED PHOTOGRAPHY GALLERY */}
      <div
        ref={galleryRef}
        className="gallery-mask relative w-full shrink-0 overflow-hidden"
        style={{ visibility: 'hidden' }}
      >
        <div
          ref={trackRef}
          className="gallery-track flex w-max"
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              ref={group === 0 ? firstGroupRef : null}
              className={`gallery-group flex shrink-0 gap-4 pr-4 md:gap-5 md:pr-5 lg:gap-6 lg:pr-6 ${
                group === 1 ? 'hero-duplicate-group' : ''
              }`}
              aria-hidden={group === 1}
            >
              {slides.map((slide, index) => (
                <div
                  key={`${group}-${index}`}
                  className={`hero-image-card group relative h-[min(55vh,480px)] w-[260px] shrink-0 overflow-hidden rounded-sm md:h-[min(48vh,440px)] md:w-[280px] lg:h-[min(58vh,520px)] lg:w-[340px] ${
                    group === 0 ? 'hero-first-card' : ''
                  }`}
                >
                  <img
                    src={getCloudinaryImageUrl(slide.image)}
                    alt={group === 0 ? slide.alt : ''}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <div className="absolute bottom-6 left-5 text-left md:bottom-6 md:left-5 lg:bottom-8 lg:left-7">
                    <p className="mb-2 font-['Raleway'] text-[10px] uppercase tracking-[0.25em] text-white/80 md:text-[10px] lg:text-xs">
                      {slide.category}
                    </p>

                    <h2 className="font-['Cinzel_Decorative'] text-lg text-white md:text-lg lg:text-xl">
                      {slide.title}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero