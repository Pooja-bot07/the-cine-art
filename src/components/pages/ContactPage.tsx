import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

gsap.registerPlugin(ScrollTrigger)

const contactImages = [
  {
    src: '/images/portfolio/img.jpg',
    alt: 'Wedding couple portrait',
    position: 'left-top',
    group: 1,
  },
  {
    src: '/images/portfolio/img2.jpg',
    alt: 'Bride portrait',
    position: 'right-top',
    group: 1,
  },
  {
    src: '/images/portfolio/img3.jpg',
    alt: 'Wedding celebration',
    position: 'left-bottom',
    group: 1,
  },
  {
    src: '/images/portfolio/img4.jpg',
    alt: 'Cinematic wedding moment',
    position: 'right-bottom',
    group: 1,
  },
  {
    src: '/images/portfolio/img5.jpg',
    alt: 'Couple wedding photography',
    position: 'left-top',
    group: 2,
  },
  {
    src: '/images/portfolio/img6.jpg',
    alt: 'Wedding details',
    position: 'right-top',
    group: 2,
  },
  {
    src: '/images/portfolio/img7.jpg',
    alt: 'Candid wedding moment',
    position: 'left-bottom',
    group: 2,
  },
  {
    src: '/images/portfolio/img8.jpg',
    alt: 'Wedding couple',
    position: 'right-bottom',
    group: 2,
  },
]

const ContactPage = () => {
  const pageRef = useRef<HTMLDivElement>(null)
  const imageSectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    const ctx = gsap.context(() => {
      // CONTACT SECTION ANIMATIONS

      gsap.from('.contact-heading', {
        y: 70,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
      })

      gsap.from('.contact-detail', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.3,
        ease: 'power3.out',
      })

      gsap.from('.contact-form-field', {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.4,
        ease: 'power3.out',
      })

      // IMAGE SECTION ANIMATION

      const imageSection = imageSectionRef.current

      if (imageSection) {
        // TABLET + DESKTOP IMAGE ANIMATION

        mm.add('(min-width: 768px)', () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            imageSection.querySelectorAll('.memory-image')
          )

          const firstGroup = cards.filter(
            (card) => card.dataset.group === '1'
          )

          const secondGroup = cards.filter(
            (card) => card.dataset.group === '2'
          )

          gsap.set(cards, {
            opacity: 0,
            scale: 0.2,
            y: 60,
          })

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: imageSection,
              start: 'top top',
              end: '+=2200',
              scrub: 1.2,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          // FIRST FOUR IMAGES APPEAR

          timeline.to(
            firstGroup,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1,
              stagger: 0.12,
              ease: 'power2.out',
            },
            0.15
          )

          // FIRST GROUP DISAPPEARS

          timeline.to(
            firstGroup,
            {
              opacity: 0,
              scale: 0.65,
              y: -35,
              duration: 0.6,
              stagger: 0.05,
              ease: 'power2.in',
            },
            1.1
          )

          // SECOND FOUR IMAGES APPEAR

          timeline.to(
            secondGroup,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1,
              stagger: 0.12,
              ease: 'power2.out',
            },
            1.25
          )

          // SECOND GROUP DISAPPEARS

          timeline.to(
            secondGroup,
            {
              opacity: 0,
              scale: 0.8,
              duration: 0.5,
            },
            2.3
          )

          return () => {
            timeline.scrollTrigger?.kill()
            timeline.kill()
          }
        })

        // MOBILE IMAGE ANIMATION — PRESERVED

        mm.add('(max-width: 767px)', () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            imageSection.querySelectorAll('.memory-image')
          )

          gsap.set(cards, {
            opacity: 0,
            scale: 0.6,
            y: 35,
          })

          const mobileTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: imageSection,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 1,
            },
          })

          mobileTimeline.to(cards, {
            opacity: 1,
            scale: 1,
            y: 0,
            stagger: 0.12,
            ease: 'power2.out',
          })

          return () => {
            mobileTimeline.scrollTrigger?.kill()
            mobileTimeline.kill()
          }
        })
      }
    }, pageRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = formData.get('name')
    const email = formData.get('email')
    const phone = formData.get('phone')
    const details = formData.get('details')

    const subject = encodeURIComponent(
      `Photography Enquiry from ${name}`
    )

    const body = encodeURIComponent(
      `Hello The Cine Art,

I would like to enquire about your photography services.

Name: ${name}
Email: ${email}
Phone: ${phone}

Event Details:
${details}

Thank you.`
    )

    window.location.href = `mailto:poojamalusare22@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <main
      ref={pageRef}
      className="w-full overflow-hidden bg-[#182219] text-[#F5F2ED]"
    >
      {/* SECTION 01 — LET'S CONNECT */}

      <section
        aria-labelledby="contact-page-heading"
        className="relative min-h-screen px-6 pb-20 pt-32 md:px-10 md:pb-20 md:pt-32 lg:px-24 lg:pb-28 lg:pt-40"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 md:mb-12 lg:mb-16">
            <p className="contact-heading mb-5 text-[10px] tracking-[0.4em] text-[#C4B99F] md:text-xs">
              06 — LET'S CONNECT
            </p>

            <h1
              id="contact-page-heading"
              className="contact-heading max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-8xl"
            >
              WE'D LOVE TO
              <br />
              HEAR YOUR
              <span className="italic text-[#C4B99F]"> STORY.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-12 border-t border-[#F5F2ED]/20 pt-10 md:grid-cols-2 md:gap-10 md:pt-12 lg:gap-20 lg:pt-16">
            {/* LEFT — CONTACT INFORMATION */}

            <div className="flex flex-col">
              <p className="mb-8 text-[10px] tracking-[0.35em] text-[#C4B99F] md:mb-7 md:text-xs lg:mb-10">
                GET IN TOUCH
              </p>

              <p className="mb-9 max-w-md font-serif text-xl leading-relaxed text-[#F5F2ED]/75 md:mb-8 md:text-xl lg:mb-12 lg:text-2xl">
                Every beautiful story begins with a conversation.
                Tell us what you have in mind, and let's create
                something unforgettable together.
              </p>

              <div className="space-y-0" aria-label="Contact details">
                {/* PHONE */}

                <a
                  href="tel:+919022727438"
                  aria-label="Call The Cine Art at +91 90227 27438"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-5 transition-colors hover:text-[#C4B99F] md:py-5 lg:py-6"
                >
                  <div>
                    <p className="mb-2 text-[9px] tracking-[0.25em] text-[#C4B99F]">
                      PHONE
                    </p>
                    <p className="text-sm tracking-wide md:text-sm lg:text-base">
                      +91 90227 27438
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                  >
                    ↗
                  </span>
                </a>

                {/* EMAIL */}

                <a
                  href="mailto:poojamalusare22@gmail.com"
                  aria-label="Email The Cine Art"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-5 transition-colors hover:text-[#C4B99F] md:py-5 lg:py-6"
                >
                  <div>
                    <p className="mb-2 text-[9px] tracking-[0.25em] text-[#C4B99F]">
                      EMAIL
                    </p>
                    <p className="break-all text-sm tracking-wide md:text-sm lg:text-base">
                      poojamalusare22@gmail.com
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                  >
                    ↗
                  </span>
                </a>

                {/* INSTAGRAM */}

                <a
                  href="https://www.instagram.com/thecine_art_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit The Cine Art Instagram profile"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-5 transition-colors hover:text-[#C4B99F] md:py-5 lg:py-6"
                >
                  <div>
                    <p className="mb-2 text-[9px] tracking-[0.25em] text-[#C4B99F]">
                      INSTAGRAM
                    </p>
                    <p className="text-sm tracking-wide md:text-sm lg:text-base">
                      @thecine_art_
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                  >
                    ↗
                  </span>
                </a>

                {/* LOCATION */}

                <div className="contact-detail flex items-center justify-between border-y border-[#F5F2ED]/20 py-5 md:py-5 lg:py-6">
                  <div>
                    <p className="mb-2 text-[9px] tracking-[0.25em] text-[#C4B99F]">
                      LOCATION
                    </p>
                    <p className="text-sm tracking-wide md:text-sm lg:text-base">
                      Pune, India — Available Worldwide
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-xl text-[#C4B99F]"
                  >
                    ✳
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT — ENQUIRY FORM */}

            <div>
              <p className="mb-5 text-[10px] tracking-[0.35em] text-[#C4B99F] md:text-xs">
                YOUR STORY STARTS HERE
              </p>

              <h2
                id="contact-form-heading"
                className="mb-8 font-serif text-4xl md:mb-8 md:text-4xl lg:mb-10 lg:text-5xl"
              >
                SEND AN
                <span className="italic text-[#C4B99F]"> ENQUIRY.</span>
              </h2>

              <form
                onSubmit={handleSubmit}
                aria-labelledby="contact-form-heading"
                className="space-y-7 md:space-y-7 lg:space-y-9"
              >
                <div className="contact-form-field">
                  <label
                    htmlFor="contact-name"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#C4B99F]"
                  >
                    YOUR NAME
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className="w-full border-b border-[#F5F2ED]/30 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors placeholder:text-[#F5F2ED]/35 focus:border-[#C4B99F]"
                  />
                </div>

                <div className="contact-form-field">
                  <label
                    htmlFor="contact-email"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#C4B99F]"
                  >
                    EMAIL ADDRESS
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className="w-full border-b border-[#F5F2ED]/30 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors placeholder:text-[#F5F2ED]/35 focus:border-[#C4B99F]"
                  />
                </div>

                <div className="contact-form-field">
                  <label
                    htmlFor="contact-phone"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#C4B99F]"
                  >
                    PHONE NUMBER
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    required
                    className="w-full border-b border-[#F5F2ED]/30 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors placeholder:text-[#F5F2ED]/35 focus:border-[#C4B99F]"
                  />
                </div>

                <div className="contact-form-field">
                  <label
                    htmlFor="contact-details"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#C4B99F]"
                  >
                    EVENT DETAILS
                  </label>

                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    placeholder="Tell us about your event, date and location..."
                    required
                    className="w-full resize-none border-b border-[#F5F2ED]/30 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors placeholder:text-[#F5F2ED]/35 focus:border-[#C4B99F]"
                  />
                </div>

                <div className="contact-form-field pt-3 md:pt-3 lg:pt-4">
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between border border-[#C4B99F]/60 px-6 py-5 text-[10px] tracking-[0.3em] transition-all duration-500 hover:bg-[#C4B99F] hover:text-[#182219] md:w-full lg:w-auto lg:min-w-[250px]"
                  >
                    SEND ENQUIRY

                    <span
                      aria-hidden="true"
                      className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                    >
                      ↗
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — CAPTURE YOUR MOMENTS */}

      <section
        ref={imageSectionRef}
        aria-labelledby="contact-moments-heading"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-t border-[#F5F2ED]/10 bg-[#182219] px-5 py-24 md:h-screen md:min-h-0 md:py-0"
      >
        {/* CENTRAL TYPOGRAPHY */}

        <div className="pointer-events-none relative z-10 text-center md:z-0 lg:z-10">
          <p className="mb-6 text-[9px] tracking-[0.45em] text-[#C4B99F] md:mb-5 md:text-[10px] lg:mb-6 lg:text-xs">
            THE ART OF PRESERVING MEMORIES
          </p>

          <h2
            id="contact-moments-heading"
            className="font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-8xl"
          >
            CAPTURE
            <br />
            YOUR
            <br />
            <span className="italic text-[#C4B99F]">MOMENTS.</span>
          </h2>

          <p className="mt-8 text-[9px] tracking-[0.3em] text-[#F5F2ED]/55 md:mt-6 md:text-[10px] lg:mt-8 lg:text-xs">
            EVERY FRAME HOLDS A STORY
          </p>
        </div>

        {/* FLOATING PHOTOGRAPHS — TABLET + DESKTOP */}

        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          aria-label="Wedding and couple photography portfolio"
        >
          {contactImages.map((img, index) => (
            <div
              key={img.src}
              data-group={img.group}
              className={`memory-image absolute overflow-hidden shadow-2xl ${
                index % 2 === 0
                  ? 'z-20 lg:z-[5]'
                  : 'z-30 lg:z-[6]'
              } ${
                img.position === 'left-top'
                  ? 'left-[5%] top-[16%] lg:left-[8%] lg:top-[13%]'
                  : img.position === 'left-bottom'
                    ? 'bottom-[13%] left-[8%] lg:bottom-[12%] lg:left-[13%]'
                    : img.position === 'right-top'
                      ? 'right-[5%] top-[16%] lg:right-[8%] lg:top-[13%]'
                      : 'bottom-[13%] right-[8%] lg:bottom-[12%] lg:right-[13%]'
              }`}
              style={{
                width:
                  index % 2 === 0
                    ? 'clamp(125px, 17vw, 190px)'
                    : 'clamp(145px, 19vw, 220px)',
                height:
                  index % 2 === 0
                    ? 'clamp(165px, 22vw, 250px)'
                    : 'clamp(185px, 24vw, 280px)',
              }}
            >
              <img
  src={getCloudinaryImageUrl(img.src)}
  alt={img.alt}
  loading="lazy"
  decoding="async"
  className="h-full w-full object-cover"
/>
            </div>
          ))}
        </div>

        {/* MOBILE PHOTOGRAPHS */}

        <div className="mt-16 grid w-full max-w-lg grid-cols-2 gap-4 md:hidden">
          {contactImages.map((img) => (
            <div
              key={img.src}
              className="memory-image aspect-[3/4] overflow-hidden"
              data-group={img.group}
            >
              <img
                src={getCloudinaryImageUrl(img.src)}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM NAVIGATION */}

      <section className="relative z-30 w-full bg-[#182219]">
        <nav
          aria-label="Previous and home page navigation"
          className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-12 md:gap-7 md:px-10 md:py-16 lg:gap-10 lg:px-12 lg:py-20"
        >
          <Link
            to="/testimonials"
            aria-label="Go to testimonials page"
            className="group flex items-center gap-3 md:gap-4 lg:gap-5"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C4B99F]/50 text-lg text-[#C4B99F] transition-all duration-300 group-hover:bg-[#C4B99F] group-hover:text-[#182219]"
            >
              ←
            </span>

            <div>
              <p className="mb-2 text-[8px] tracking-[0.2em] text-[#C4B99F]/70 md:text-[9px] lg:text-[10px]">
                PREVIOUS PAGE
              </p>
              <p className="font-serif text-sm tracking-wider md:text-lg lg:text-xl">
                TESTIMONIALS
              </p>
            </div>
          </Link>

          <Link
            to="/"
            aria-label="Go back to home page"
            className="group flex items-center justify-end gap-3 text-right md:gap-4 lg:gap-5"
          >
            <div>
              <p className="mb-2 text-[8px] tracking-[0.2em] text-[#C4B99F]/70 md:text-[9px] lg:text-[10px]">
                BACK TO
              </p>
              <p className="font-serif text-sm tracking-wider md:text-lg lg:text-xl">
                HOME
              </p>
            </div>

            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C4B99F]/50 text-lg text-[#C4B99F] transition-all duration-300 group-hover:bg-[#C4B99F] group-hover:text-[#182219]"
            >
              ↗
            </span>
          </Link>
        </nav>

        {/* FOOTER */}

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
    </main>
  )
}

export default ContactPage
