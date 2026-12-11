
import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'
import {
  WhatsAppIcon,
  InstagramIcon,
  GmailIcon,
} from '../ui/BrandIcons'

gsap.registerPlugin(ScrollTrigger)

const contactImages = [
  {
    src: '/images/portfolio/Couple_wedd/A&D/SaveInta.com_652799800_17944410756134890_1756352856635877132_n.jpg',
    alt: 'Wedding couple portrait',
  },
  {
    src: '/images/portfolio/Engagement/A&S/SaveInta.com_708881770_17955685650134890_5726440086620618787_n.jpg',
    alt: 'Engagement couple portrait',
  },
  { src: '/images/portfolio/img3.jpg', alt: 'Engagement celebration' },
  { src: '/images/portfolio/img4.jpg', alt: 'Cinematic wedding moment' },
  {
    src: '/images/portfolio/Wedding/bride_6/SaveInta.com_657726630_17945492613134890_3133875894707972541_n.jpg',
    alt: 'Bride photography',
  },
  { src: '/images/portfolio/img6.jpg', alt: 'Wedding details' },
  { src: '/images/portfolio/img7.jpg', alt: 'Candid wedding moment' },
  { src: '/images/portfolio/img8.jpg', alt: 'Wedding couple' },
  {
    src: '/images/portfolio/Pre-wedd/couple6/SaveInta.com_681299726_17950360989134890_5819202272205360609_n.jpg',
    alt: 'Wedding couple portrait',
  },
  {
    src: '/images/portfolio/Couple_photos/N&S/SaveInta.com_613653619_17936506080134890_4646350633505880456_n.jpg',
    alt: 'Couple portrait',
  },
]

const INSTAGRAM_URL = 'https://www.instagram.com/thecine_art_/'

const ContactPage = () => {
  const pageRef = useRef<HTMLDivElement>(null)
  const imageSectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // HERO INTRO
      gsap.from('.contact-hero-content > *', {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      })

      // CONTACT DETAILS
      gsap.from('.contact-detail', {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.2,
        ease: 'power3.out',
      })

      // FORM FIELDS
      gsap.from('.contact-form-field', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.3,
        ease: 'power3.out',
      })

      // INSTAGRAM GALLERY ANIMATIONS
      const imageSection = imageSectionRef.current

      if (imageSection) {
        const heading = imageSection.querySelector('.instagram-heading')
        const images = imageSection.querySelectorAll(
          '.instagram-gallery-image'
        )
        const follow = imageSection.querySelector('.instagram-follow')

        if (heading) {
          gsap.from(heading.children, {
            y: 35,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          })
        }

        gsap.from(images, {
          y: 40,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageSection,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        })

        if (follow) {
          gsap.from(follow.children, {
            y: 25,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: follow,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })
        }
      }
    }, pageRef)

    return () => {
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
    const eventType = formData.get('eventType')
    const eventDate = formData.get('eventDate') || 'Not decided yet'
    const location = formData.get('location') || 'Not specified'
    const message = encodeURIComponent(
      `Hello The Cine Art,

I would like to enquire about your photography services.

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${eventType}
Event date: ${eventDate}
Location: ${location}
Thank you.`
    )

    window.open(
      `https://wa.me/919022727438?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <main
      ref={pageRef}
      className="w-full overflow-x-clip bg-[#182219] text-[#F5F2ED]"
    >
      {/* ==========================================
          SECTION 01 — STICKY CINEMATIC HERO
          ========================================== */}

      <section
        aria-labelledby="contact-page-heading"
        className="sticky top-0 z-0 flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden"
      >
        <img
          src={getCloudinaryImageUrl(
            '/images/portfolio/Pre-wedd/couple8/SaveInta.com_625773351_17938577871134890_1751544175449092412_n.jpg'
          )}
          alt="Cinematic photography by The Cine Art"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          decoding="async"
        />

        <div className="absolute inset-0 bg-[#101610]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101610]/50 via-[#101610]/35 to-[#182219]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35" />

        <div className="contact-hero-content relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-9 bg-[#C4B99F]" />

            <p className="text-[9px] tracking-[0.4em] text-[#C4B99F] md:text-[10px]">
              THE CINE ART
            </p>

            <span className="h-px w-9 bg-[#C4B99F]" />
          </div>

          <h1
            id="contact-page-heading"
            className="font-serif text-5xl font-normal leading-[1.05] tracking-[0.02em] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            CONTACT US
          </h1>

          <p className="mt-7 max-w-2xl text-[9px] leading-7 tracking-[0.25em] text-[#F5F2ED]/85 sm:text-[10px] md:text-xs">
            PHOTOGRAPHY &amp; CINEMATOGRAPHY
            <span className="mx-2 text-[#C4B99F]">·</span>
            PUNE
            <span className="mx-2 text-[#C4B99F]">·</span>
            MUMBAI
            <span className="mx-2 text-[#C4B99F]">·</span>
            MAHARASHTRA
          </p>

          <p className="mt-5 max-w-lg font-serif text-base italic leading-relaxed text-[#F5F2ED]/70 md:text-lg">
            Every beautiful story begins with a conversation.
          </p>

          <div className="absolute top-[calc(100%+65px)] flex flex-col items-center gap-3 md:top-[calc(100%+75px)]">
            <span className="text-[8px] tracking-[0.35em] text-[#F5F2ED]/60">
              SCROLL TO CONNECT
            </span>

            <span className="h-10 w-px origin-top animate-pulse bg-[#C4B99F]/80" />
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between md:bottom-10 md:left-12 md:right-12 lg:left-20 lg:right-20">
          <p className="text-[8px] tracking-[0.25em] text-[#F5F2ED]/55 md:text-[9px]">
            CAPTURING STORIES THAT LAST
          </p>

          <p className="text-[8px] tracking-[0.25em] text-[#C4B99F] md:text-[9px]">
            EST. THE CINE ART
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 02 — CONTACT DETAILS + ENQUIRY
          Scrolls over the sticky hero.
          ========================================== */}

      <section
        aria-label="Contact details and enquiry form"
        className="relative z-20 w-full border-t border-[#C4B99F]/20 bg-[#182219] shadow-[0_-25px_70px_rgba(0,0,0,0.25)]"
      >
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:px-10 md:pb-28 md:pt-20 lg:px-24 lg:pb-32 lg:pt-24">

          {/* SECTION INTRO */}

          <div className="mb-16 flex flex-col gap-5 border-b border-[#F5F2ED]/15 pb-10 md:mb-20 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-9 bg-[#C4B99F]" />

                <p className="text-[9px] tracking-[0.4em] text-[#C4B99F]">
                  LET'S BEGIN
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#F5F2ED]/55 md:text-right">
              Have a celebration, a special occasion or a story
              you'd love us to capture? We'd love to hear from you.
            </p>
          </div>

          {/* CONTACT + ENQUIRY */}

          <div className="grid grid-cols-1 gap-16 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:gap-24">

            {/* LEFT — CONTACT DETAILS */}

            <div className="flex flex-col">
              <p className="contact-detail mb-8 text-[9px] tracking-[0.4em] text-[#C4B99F]">
                01 / THE CONVERSATION
              </p>

              <h3 className="contact-detail max-w-md font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
                Every story begins with
                <span className="italic text-[#C4B99F]"> hello.</span>
              </h3>

              <p className="contact-detail mt-6 max-w-sm text-sm leading-8 text-[#F5F2ED]/55">
                Whether you're planning a wedding, a celebration,
                or a special portrait session, we'd love to hear
                what you have in mind.
              </p>

              <div className="mt-12" aria-label="Contact details">

                {/* PHONE */}

                <a
                  href="tel:+919022727438"
                  aria-label="Call The Cine Art at +91 90227 27438"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-6 transition-colors duration-300 hover:text-[#C4B99F]"
                >
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.3em] text-[#C4B99F]">
                      PHONE
                    </p>

                    <p className="text-sm tracking-wide md:text-base">
                      +91 90227 27438
                    </p>
                  </div>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>
                </a>

                {/* WHATSAPP */}

                <a
                  href="https://wa.me/919022727438"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message The Cine Art on WhatsApp"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-6 transition-colors duration-300 hover:text-[#C4B99F]"
                >
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.3em] text-[#C4B99F]">
                      WHATSAPP
                    </p>

                    <p className="text-sm tracking-wide md:text-base">
                      Let's talk about your story
                    </p>
                  </div>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>
                </a>

                {/* INSTAGRAM */}

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit The Cine Art Instagram profile"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-6 transition-colors duration-300 hover:text-[#C4B99F]"
                >
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.3em] text-[#C4B99F]">
                      INSTAGRAM
                    </p>

                    <p className="text-sm tracking-wide md:text-base">
                      @thecine_art_
                    </p>
                  </div>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>
                </a>

                {/* EMAIL */}

                <a
                  href="mailto:gana2000mamid@gmail.com"
                  aria-label="Email The Cine Art"
                  className="contact-detail group flex items-center justify-between border-t border-[#F5F2ED]/20 py-6 transition-colors duration-300 hover:text-[#C4B99F]"
                >
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.3em] text-[#C4B99F]">
                      EMAIL
                    </p>

                    <p className="break-all text-sm tracking-wide md:text-base">
                      gana2000mamid@gmail.com
                    </p>
                  </div>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>
                </a>

                {/* LOCATION */}

                <div className="contact-detail flex items-center justify-between border-y border-[#F5F2ED]/20 py-6">
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.3em] text-[#C4B99F]">
                      BASED IN
                    </p>

                    <p className="text-sm tracking-wide md:text-base">
                      Pune, Maharashtra, India
                    </p>
                  </div>

                  <span className="text-xl text-[#C4B99F]">✳</span>
                </div>
              </div>

              <p className="contact-detail mt-8 text-[9px] leading-6 tracking-[0.15em] text-[#F5F2ED]/40">
                AVAILABLE FOR WEDDINGS, PORTRAITS,
                CELEBRATIONS &amp; CINEMATIC STORIES.
              </p>
            </div>

            {/* RIGHT — ENQUIRY FORM */}

            <div className="relative md:border-l md:border-[#F5F2ED]/15 md:pl-10 lg:pl-16">
              <div className="contact-form-field mb-10">
                <p className="mb-5 text-[9px] tracking-[0.4em] text-[#C4B99F]">
                  02 / YOUR STORY
                </p>

                <h3
                  id="contact-form-heading"
                  className="font-serif text-4xl leading-tight md:text-5xl"
                >
                  Tell us a little
                  <br />
                  <span className="italic text-[#C4B99F]">
                    about it.
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#F5F2ED]/50">
                  Share a few details below. We'll connect with
                  you personally to take things forward.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                aria-labelledby="contact-form-heading"
                className="space-y-8 md:space-y-9"
              >

                {/* NAME + EMAIL */}

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div className="contact-form-field">
                    <label
                      htmlFor="contact-name"
                      className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                    >
                      YOUR NAME *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      className="w-full border-b border-[#F5F2ED]/25 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-all duration-300 placeholder:text-[#F5F2ED]/30 focus:border-[#C4B99F] focus:pb-5"
                    />
                  </div>

                  <div className="contact-form-field">
                    <label
                      htmlFor="contact-email"
                      className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                    >
                      EMAIL ADDRESS *
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Your email address"
                      autoComplete="email"
                      required
                      className="w-full border-b border-[#F5F2ED]/25 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-all duration-300 placeholder:text-[#F5F2ED]/30 focus:border-[#C4B99F] focus:pb-5"
                    />
                  </div>
                </div>

                {/* PHONE */}

                <div className="contact-form-field">
                  <label
                    htmlFor="contact-phone"
                    className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                  >
                    PHONE NUMBER *
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Your contact number"
                    autoComplete="tel"
                    required
                    className="w-full border-b border-[#F5F2ED]/25 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-all duration-300 placeholder:text-[#F5F2ED]/30 focus:border-[#C4B99F] focus:pb-5"
                  />
                </div>

                {/* EVENT TYPE */}

                <div className="contact-form-field">
                  <label
                    htmlFor="contact-event-type"
                    className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                  >
                    WHAT ARE YOU PLANNING? *
                  </label>

                  <select
                    id="contact-event-type"
                    name="eventType"
                    required
                    defaultValue=""
                    className="w-full cursor-pointer border-b border-[#F5F2ED]/25 bg-[#182219] pb-4 text-sm text-[#F5F2ED] outline-none transition-colors focus:border-[#C4B99F]"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="Wedding photography">
                      Wedding photography
                    </option>
                    <option value="Wedding cinematography">
                      Wedding cinematography
                    </option>
                    <option value="Pre-wedding shoot">
                      Pre-wedding shoot
                    </option>
                    <option value="Couple photography">
                      Couple photography
                    </option>
                    <option value="Engagement">Engagement</option>
                    <option value="Maternity">Maternity</option>
                    <option value="Birthday or celebration">
                      Birthday or celebration
                    </option>
                    <option value="Portrait or model portfolio">
                      Portrait / Model portfolio
                    </option>
                    <option value="Other event">Other event</option>
                  </select>
                </div>

                {/* DATE + LOCATION */}

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div className="contact-form-field">
                    <label
                      htmlFor="contact-event-date"
                      className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                    >
                      EVENT DATE
                      <span className="ml-2 text-[#F5F2ED]/35">
                        (OPTIONAL)
                      </span>
                    </label>

                    <input
                      id="contact-event-date"
                      type="date"
                      name="eventDate"
                      className="w-full border-b border-[#F5F2ED]/25 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors focus:border-[#C4B99F]"
                    />
                  </div>

                  <div className="contact-form-field">
                    <label
                      htmlFor="contact-location"
                      className="mb-3 block text-[9px] tracking-[0.25em] text-[#C4B99F]"
                    >
                      EVENT LOCATION
                    </label>

                    <input
                      id="contact-location"
                      type="text"
                      name="location"
                      placeholder="City / Venue"
                      className="w-full border-b border-[#F5F2ED]/25 bg-transparent pb-4 text-sm text-[#F5F2ED] outline-none transition-colors placeholder:text-[#F5F2ED]/30 focus:border-[#C4B99F]"
                    />
                  </div>
                </div>


                {/* SUBMIT */}

                <div className="contact-form-field pt-3">
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between bg-[#C4B99F] px-7 py-5 text-[10px] font-medium tracking-[0.3em] text-[#182219] transition-all duration-500 hover:bg-[#F5F2ED] sm:w-auto sm:min-w-[260px]"
                  >
                    <span>SEND YOUR ENQUIRY</span>

                    <span
                      aria-hidden="true"
                      className="text-xl transition-transform duration-300 group-hover:translate-x-2"
                    >
                      ↗
                    </span>
                  </button>

                  <p className="mt-5 text-[9px] leading-6 tracking-[0.1em] text-[#F5F2ED]/35">
                    YOUR DETAILS WILL OPEN IN WHATSAPP SO WE CAN
                    CONNECT WITH YOU DIRECTLY.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 03 — INSTAGRAM PHOTO GALLERY
          ========================================== */}

      <section
        ref={imageSectionRef}
        aria-labelledby="instagram-gallery-heading"
        className="relative z-20 overflow-hidden border-t border-[#C4B99F]/20 bg-[#202D23] px-5 pt-24 pb-8 sm:px-8 md:px-12 md:pt-32 md:pb-10 lg:px-16"
      >
        <div className="mx-auto max-w-[1500px]">

          {/* INSTAGRAM HEADING */}

          <div className="instagram-heading mb-12 text-center md:mb-16">
            <p className="mb-5 text-[9px] tracking-[0.4em] text-[#C4B99F] md:text-[10px]">
              THE CINE ART · VISUAL JOURNAL
            </p>

            <h2
              id="instagram-gallery-heading"
              className="font-serif text-3xl font-light tracking-[0.18em] text-[#C4B99F] sm:text-4xl md:text-6xl"
            >
              TCA INSTAGRAM
            </h2>

            <div className="mx-auto mt-7 h-px w-16 bg-[#C4B99F]/60" />
          </div>

          {/* INSTAGRAM IMAGE GRID */}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
            {contactImages.map((image, index) => (
              <a
                key={image.src}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${image.alt} on Instagram`}
                className="instagram-gallery-image group relative block aspect-[3/4] overflow-hidden bg-[#182219]"
              >
                <img
                  src={getCloudinaryImageUrl(image.src)}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* HOVER OVERLAY */}

                <div className="absolute inset-0 flex items-center justify-center bg-[#101610]/0 transition-all duration-500 group-hover:bg-[#101610]/45">
                  <span className="flex h-11 w-11 translate-y-3 items-center justify-center rounded-full border border-white/70 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <InstagramIcon size={21} />
                  </span>
                </div>

                {/* IMAGE NUMBER */}

                <span className="absolute bottom-3 left-3 text-[8px] tracking-[0.2em] text-white/80">
                  TCA / {String(index + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </div>

        </div>

        {/* FOLLOW US — CENTERED ACROSS THE FULL SCREEN */}

        <div className="instagram-follow relative left-1/2 mt-14 flex w-screen -translate-x-1/2 flex-col items-center justify-center px-4 text-center sm:mt-16 md:mt-20">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-col items-center"
          >
            <h3 className="whitespace-nowrap font-serif text-[clamp(14px,2.5vw,34px)] font-normal tracking-[0.16em] text-[#F5F2ED] transition-colors duration-300 group-hover:text-[#C4B99F]">
              FOLLOW US ON INSTAGRAM
            </h3>

            <p className="mt-4 font-serif text-sm italic tracking-wide text-[#C4B99F] transition-opacity duration-300 group-hover:opacity-70 sm:mt-5 sm:text-lg">
              @thecine_art_
            </p>
          </a>
        </div>
      </section>

      {/* ==========================================
          SECTION 04 — BOTTOM NAVIGATION + FOOTER
          ========================================== */}

      <section className="relative z-20 w-full bg-[#182219]">
        <nav
          aria-label="Previous and home page navigation"
className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 pt-6 pb-2 md:gap-7 md:px-10 md:pt-8 md:pb-3 lg:gap-10 lg:px-12 lg:pt-10 lg:pb-4"          >
          <Link
            to="/testimonials"
            aria-label="Go to testimonials page"
            className="group flex items-center gap-3 md:gap-4 lg:gap-5">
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

        <footer className="border-t border-[#C4B99F]/20 bg-[#182219] px-5 py-7 md:px-12 md:py-9">
          <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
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
                href={INSTAGRAM_URL}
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
    </main>
  )
}

export default ContactPage
