import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'
import {
  WhatsAppIcon,
  InstagramIcon,
  GmailIcon,
} from '../ui/BrandIcons'
gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    number: '01',
    name: 'Pranav & Pratiksha',
    quote:
      'Every beautiful moment of our baby shower was captured with so much love and creativity. The photographs and cinematic reel made the celebration even more special. We will cherish these memories forever!',
    initials: 'PP',
    image: '/images/portfolio/maternity/img1.jpg',
  },
  {
    number: '02',
    name: 'Kajal & Kush',
    quote:
      'Our wedding film turned out absolutely beautiful! Every emotion, smile and special moment was captured perfectly. Watching it brings back all the happiness of our big day.',
    initials: 'KK',
  },
  {
    number: '03',
    name: 'Pranav & Nikita',
    quote:
      'Our pre-wedding shoot was such a beautiful experience! Every moment was captured so naturally, and the cinematic film brought our story to life. We absolutely loved the photographs and the final film!',
    initials: 'PN',
    image: '/images/portfolio/img.jpg',
  },
  {
    number: '04',
    name: 'Abhishek & Bhavna',
    quote:
      'From our traditional and western pre-wedding shoots to the cinematic reel, everything was beautifully captured. The team made us feel comfortable, and every moment turned into a wonderful memory. We absolutely loved the experience!',
    initials: 'AB',
    image:
      '/images/portfolio/Pre-wedd/couple6/SaveInta.com_671279633_17950360848134890_4479345265823251747_n.jpg',
  },
  {
    number: '05',
    name: 'Akash & Shrutika',
    quote:
      'Our wedding and pre-wedding memories were captured so beautifully. Every photograph reflects the emotions and happiness of our special days. We loved the teams creativity and the final results. Truly a memorable experience!',
    initials: 'AS',
    image: '/images/portfolio/Couple_wedd/A&S/img2.jpg',
  },
  {
    number: '06',
    name: 'Sanket & Prachi',
      quote:
      'Every moment, from our engagement and pre-wedding shoot to our wedding day, was captured beautifully. The cinematic film brought all our emotions back to life. We are truly happy with the memories created!',
    initials: 'SP',
    image:
      '/images/portfolio/Engagement/couple/SnapReels.Net_604129957_17933829048134890_6580150955015419653_n.jpg',
  },
  {
    number: '07',
    name: 'Rushikesh & Divya',
    quote:
      'Our wedding memories were captured so beautifully! Every photograph reflects the love, joy and emotions of our special day. We loved the teams creativity and attention to every little detail.',
    initials: 'RD',
    image:
      '/images/portfolio/Couple_wedd/A&D/SaveInta.com_652799800_17944410756134890_1756352856635877132_n.jpg',
  },
  {
    number: '08',
    name: 'Shrutika',
    quote:
      'The photographs beautifully captured every special moment of my wedding. The team was creative, supportive and attentive to every detail. I absolutely loved the final memories!',
    initials: 'S',
    image:
      '/images/portfolio/Wedding/bride_4/SaveInta.com_694131063_17952404889134890_3298276632103285865_n.jpg',
  },
  {
    number: '09',
    name: 'Sanket & Damini',
    quote:
      'Every moment of our wedding was captured so beautifully. The photographs bring back the emotions and joy of our special day. We are delighted with the experience and the results!',
    initials: 'SD',
    image:
      '/images/portfolio/Couple_wedd/R&D/SaveInta.com_657412572_17945492553134890_3633674288657949861_n.jpg',
  },
  {
    number: '10',
    name: 'Rohit & Shrutika',
    quote:
      'We had a wonderful experience! Every special moment was captured with care, and the photographs turned out stunning. These memories will always hold a special place in our hearts.',
    initials: 'RS',
    image:
      '/images/portfolio/Couple_wedd/R&S/SaveInta.com_640440807_17942709891134890_3009001156064542885_n.jpg',
  },
]

const faqs = [
  {
    question: 'What kind of photography and films do you create?',
    answer:
'At The Cine Art, we specialize in wedding photography, pre-wedding shoots, engagement ceremonies, cinematic wedding films, maternity photography, and special events. We believe in capturing genuine emotions and turning beautiful moments into timeless memories.',},
{
    question: 'Can we discuss a customised photography or film requirement?',
    answer:
      'Absolutely! We love creating experiences tailored to your vision. You can share your ideas, preferences, requirements, and budget with us. We will work together to create a customized photography and filmmaking package that perfectly suits your needs.',
  },
  {
    question: 'Do you travel for destination weddings and events?',
    answer:
      'Yes! We travel across India and beyond to capture your special celebrations. Whether it’s an intimate wedding or a grand destination celebration, The Cine Art is always ready to travel and tell your story.',
  },
  {
    question: 'How long does it take to receive the final photographs and films?',
    answer:
      'Our delivery timeline depends on the type of event and the selected package. We take the time to carefully select, edit, and craft every photograph and film to maintain our quality standards. The estimated delivery timeline will be shared with you during booking.',
  },
  {
    question: 'How can we check availability and book a date?',
    answer:
      'Booking with The Cine Art is simple! Just contact us through our website, Instagram, WhatsApp, or phone. Share your event date, location, and photography requirements. Once availability is confirmed, you can secure your date by making an advance payment.',
  },
  {
    question: 'Do you provide unedited or RAW photographs?',
    answer:
      'We focus on delivering professionally selected and edited photographs that reflect our creative style and quality. RAW and unedited files are generally not included in our standard photography packages.',
  },
]

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C4B99F] md:text-xs">
      {children}
    </span>
  )
}

function TestimonialAvatar({
  item,
}: {
  item: (typeof testimonials)[number]
}) {
  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E8E4DC] font-serif text-lg text-[#182219]">
      {item.initials}

      {item.image && (
        <img
          src={getCloudinaryImageUrl(item.image)}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      )}
    </div>
  )
}
function ReviewCard({
  item,
}: {
  item: (typeof testimonials)[number]
}) {
  return (
    <div className="flex min-h-[300px] flex-col rounded-[16px] bg-white p-5 text-black shadow-[0_20px_55px_rgba(0,0,0,0.3)] md:min-h-[340px] md:rounded-[18px] md:p-6 lg:min-h-[360px]">

      <div className="flex shrink-0 items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9B8D72]">
          Client Words
        </span>

        <span
          aria-hidden="true"
          className="font-serif text-5xl leading-[0.7] text-[#B9AD98]"
        >
          “
        </span>
      </div>

      <div className="mt-5 flex-1">
        <p className="font-serif text-[15px] leading-[1.75] text-[#4D4D4D] md:text-[15px] lg:text-base lg:leading-[1.8]">
          {item.quote}
        </p>
      </div>

      <div className="mt-5 shrink-0 border-t border-[#DEDBD4] pt-4">
        <div className="flex items-center gap-3">
          <TestimonialAvatar item={item} />

          <div className="min-w-0 flex-1">
            <h4 className="font-serif text-base font-semibold text-[#182219] md:text-lg">
              {item.name}
            </h4>
          </div>

          <span className="shrink-0 text-[9px] tracking-[0.12em] text-[#9B8D72]">
            {item.number} / {String(testimonials.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsPage() {
  const testimonialSectionRef = useRef<HTMLElement>(null)
  const testimonialHeadingRef = useRef<HTMLDivElement>(null)
  const testimonialCardsRef = useRef<HTMLDivElement>(null)
  const mobileStageRef = useRef<HTMLDivElement>(null)
  const mobileIntroRef = useRef<HTMLDivElement>(null)
  const mobileParagraphRef = useRef<HTMLParagraphElement>(null)
  const mobileCardsRef = useRef<HTMLDivElement>(null)

  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // FAQ STRUCTURED DATA FOR SEARCH ENGINES
  useEffect(() => {
    const script = document.createElement('script')

    script.type = 'application/ld+json'
    script.dataset.pageSchema = 'testimonials-faq'

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })

    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  // DESKTOP AND MOBILE SCROLL ANIMATIONS
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const section = testimonialSectionRef.current
    const heading = testimonialHeadingRef.current
    const cardsContainer = testimonialCardsRef.current

    if (!section || !heading || !cardsContainer) return

    const desktopTrack = cardsContainer.querySelector<HTMLElement>(
      '.testimonial-cards-track',
    )

    if (!desktopTrack) return

    const mm = gsap.matchMedia()

    // DESKTOP: HORIZONTAL TESTIMONIAL ANIMATION
    mm.add('(min-width: 768px)', () => {
      const getTravelDistance = () => {
        const totalWidth = desktopTrack.scrollWidth
        const viewportWidth = cardsContainer.clientWidth

        return totalWidth + viewportWidth
      }

      gsap.set(desktopTrack, {
        x: () => cardsContainer.clientWidth,
      })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getTravelDistance()}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      timeline.to(
        heading,
        {
          opacity: 0,
          scale: 0.94,
          y: -35,
          duration: 0.12,
          ease: 'power2.out',
        },
        0,
      )

      timeline.to(
        desktopTrack,
        {
          x: () => -desktopTrack.scrollWidth,
          duration: 1,
          ease: 'none',
        },
        0,
      )

      return () => {
        timeline.scrollTrigger?.kill()
        timeline.kill()

        gsap.set([heading, desktopTrack], {
          clearProps: 'all',
        })
      }
    })

    // MOBILE: INTRO BLURS AND CARDS REVEAL ON SCROLL
    mm.add('(max-width: 767px)', () => {
      const stage = mobileStageRef.current
      const intro = mobileIntroRef.current
      const paragraph = mobileParagraphRef.current
      const cards = mobileCardsRef.current

      if (!stage || !intro || !paragraph || !cards) return

      gsap.set(cards, {
        autoAlpha: 0,
        y: 35,
        filter: 'blur(8px)',
      })

      const mobileTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=620',
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      mobileTimeline
        .to(
          paragraph,
          {
            filter: 'blur(10px)',
            opacity: 0,
            y: -12,
            duration: 0.65,
            ease: 'none',
          },
          0,
        )
        .to(
          intro,
          {
            opacity: 0,
            duration: 0.35,
            ease: 'none',
          },
          0.55,
        )
        .to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.65,
            ease: 'none',
          },
          0.25,
        )

      return () => {
        mobileTimeline.scrollTrigger?.kill()
        mobileTimeline.kill()
        gsap.set([intro, paragraph, cards], { clearProps: 'all' })
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-[#182219] text-[#F5F2ED]">
      {/* TESTIMONIAL EXPERIENCE */}
      <section
        ref={testimonialSectionRef}
        id="client-stories"
        aria-label="Client testimonials and photography experiences"
        className="relative min-h-screen bg-[#182219] md:h-screen md:min-h-[650px] md:overflow-hidden"
      >
        {/* DESKTOP INTRO HEADING */}
        <div
          ref={testimonialHeadingRef}
          className="absolute inset-0 z-10 hidden flex-col items-center justify-center px-6 pt-48 text-center md:flex md:translate-y-6 md:pt-32 lg:translate-y-12 lg:pt-40"
        >
          <div className="relative z-10 mb-5">
            <SectionLabel>
              THE PEOPLE BEHIND THE MOMENTS
            </SectionLabel>
          </div>

          <h1
            id="desktop-testimonials-heading"
            className="mt-2 max-w-5xl font-['Cinzel_Decorative'] text-4xl leading-[1.25] tracking-[-0.04em] text-[#F5F2ED] sm:text-5xl md:text-5xl lg:text-7xl xl:text-[88px]"
          >
            Words that make
            <br />
            <span className="font-normal italic text-[#C4B99F]">
              every story
            </span>{' '}
            special.
          </h1>

          <p className="mt-8 max-w-md text-sm leading-7 text-[#F5F2ED]/60 md:text-sm lg:text-base">
            Beyond the photographs and films are the people, emotions
            and experiences that make every story worth remembering.
          </p>

          <div className="mt-12 flex items-center gap-4 text-[9px] uppercase tracking-[0.25em] text-[#C4B99F]">
            <span className="h-px w-10 bg-[#C4B99F]/50" />
            SCROLL TO DISCOVER
            <span className="h-px w-10 bg-[#C4B99F]/50" />
          </div>
        </div>

        {/* DESKTOP TESTIMONIAL CARDS */}
        <div
          ref={testimonialCardsRef}
          className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden md:block"
        >
          <div className="testimonial-cards-track absolute inset-y-0 left-0 flex w-max items-center gap-5 px-0 lg:gap-6">
            {testimonials.map((item, index) => (
              <article
                key={item.number}
                aria-label={`Testimonial from ${item.name}`}
                style={{
                  transform: `translateY(${index % 2 === 0 ? '10px' : '-10px'}) rotate(${index % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
                }}
                className="testimonial-arc-card w-[260px] shrink-0 lg:w-[clamp(250px,28vw,330px)]"
              >
                <ReviewCard item={item} />
              </article>
            ))}
          </div>
        </div>

        {/* MOBILE: INTRO BLURS AWAY INTO THE CONTINUOUS TESTIMONIAL ROW */}
        <div
          ref={mobileStageRef}
          className="relative z-20 h-[100svh] overflow-hidden md:hidden"
        >
          <style>{`
            @keyframes testimonial-mobile-flow {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }

            .testimonial-mobile-marquee {
              display: flex;
              width: max-content;
              animation: testimonial-mobile-flow 55s linear infinite;
              will-change: transform;
            }

            @media (prefers-reduced-motion: reduce) {
              .testimonial-mobile-marquee {
                animation: none;
              }
            }
          `}</style>

          {/* FIRST VIEW: INTRO TEXT */}
          <div
            ref={mobileIntroRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <SectionLabel>
              THE PEOPLE BEHIND THE MOMENTS
            </SectionLabel>

            <h1
              id="mobile-testimonials-heading"
              className="mt-6 font-['Cinzel_Decorative'] text-3xl leading-tight"
            >
              Words that make
              <br />
              <span className="italic text-[#C4B99F]">
                every story
              </span>{' '}
              special.
            </h1>

            <p
              ref={mobileParagraphRef}
              className="mx-auto mt-6 max-w-xs text-sm leading-7 text-[#F5F2ED]/60"
            >
              Beyond the photographs and films are the people, emotions
              and experiences that make every story worth remembering.
            </p>

            <div className="mt-10 flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.25em] text-[#C4B99F]">
              <span className="h-px w-8 bg-[#C4B99F]/50" />
              SCROLL TO DISCOVER
              <span className="h-px w-8 bg-[#C4B99F]/50" />
            </div>
          </div>

          {/* SECOND VIEW: ONE ROW OF CARDS, REVEALED BY THE SAME SCROLL */}
          <div
            ref={mobileCardsRef}
            className="absolute inset-0 flex flex-col justify-center overflow-hidden"
          >
            <div className="mb-7 flex items-end justify-between px-6">
              <div>
                <SectionLabel>WORDS FROM OUR CLIENTS</SectionLabel>
                <h2 className="mt-2 font-['Cinzel_Decorative'] text-2xl text-[#F5F2ED]">
                  Their stories.
                </h2>
              </div>

              <span className="pb-1 font-serif text-sm tracking-[0.12em] text-[#C4B99F]">
                10 / 10
              </span>
            </div>

            <div className="w-full overflow-hidden">
              <div className="testimonial-mobile-marquee items-stretch">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1 ? 'true' : undefined}
                    className="flex shrink-0 items-stretch gap-4 pr-4"
                  >
                    {testimonials.map((item, index) => (
                      <article
                        key={`${copy}-${item.number}`}
                        aria-label={
  copy === 0
    ? `Testimonial from ${item.name}`
    : undefined
}
                        style={{
                          transform: `translateY(${index % 2 === 0 ? '8px' : '-8px'}) rotate(${index % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
                        }}
                        className="w-[82vw] max-w-[330px] shrink-0"
                      >
                        <ReviewCard item={item} />
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 px-6 text-center text-[9px] tracking-[0.25em] text-[#C4B99F]/70">
              EVERY STORY DESERVES TO BE REMEMBERED
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        aria-label="Frequently asked questions about photography and films"
        className="bg-[#202D23] px-6 py-24 md:px-10 md:py-28 lg:px-16 lg:py-32 xl:px-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:sticky md:top-28 md:h-fit lg:top-32"
          >
            <SectionLabel>02 / GOOD TO KNOW</SectionLabel>

            <h2 className="mt-6 font-['Cinzel_Decorative'] text-4xl leading-tight md:text-5xl lg:text-6xl">
              A few things
              <br />
              <span className="italic text-[#C4B99F]">
                you may wonder.
              </span>
            </h2>

            <p className="mt-7 max-w-sm text-sm leading-7 text-[#F5F2ED]/60">
              Before your story begins, here are a few details that may help
              you understand the process.
            </p>

            <div className="mt-10 hidden h-px w-24 bg-[#C4B99F]/60 md:block" />
          </motion.div>

          <div className="border-t border-[#F5F2ED]/20">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index

              return (
                <div
                  key={faq.question}
                  className="border-b border-[#F5F2ED]/20"
                >
                  <button
                    id={`faq-question-${index}`}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left md:py-8 lg:py-9"
                  >
                    <span className="flex items-start gap-5">
                      <span className="mt-1 text-[10px] tracking-[0.15em] text-[#C4B99F]/60">
                        0{index + 1}
                      </span>

                      <span className="font-serif text-lg leading-relaxed text-[#F5F2ED] transition-colors duration-300 md:text-lg lg:text-xl">
                        {faq.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C4B99F]/40 text-lg text-[#C4B99F] transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 pl-10 text-sm leading-8 text-[#F5F2ED]/60 md:pl-10 md:text-sm lg:pl-12 lg:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section
        aria-label="Enquire about photography and films"
        className="relative overflow-hidden px-6 py-28 text-center md:px-10 md:py-32 lg:px-16 lg:py-40"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C4B99F]/10 md:h-[500px] md:w-[500px] lg:h-[600px] lg:w-[600px]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
className="relative z-10 mx-auto max-w-4xl"        >
          <SectionLabel>YOUR STORY STARTS HERE</SectionLabel>

          <h2 className="mt-7 font-['Cinzel_Decorative'] text-4xl leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
            Have a story
            <br />
            <span className="italic text-[#C4B99F]">
              worth remembering?
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-[#F5F2ED]/60">
            Let's create something meaningful together. Tell us what you
            have in mind.
          </p>

          <Link
            to="/contact"
            className="group mt-10 inline-flex items-center gap-5 border border-[#C4B99F]/60 px-8 py-4 text-[10px] uppercase tracking-[0.22em] text-[#F5F2ED] transition-all duration-300 hover:bg-[#C4B99F] hover:text-[#182219]"
          >
            ENQUIRE NOW
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </motion.div>
      </section>

      {/* BOTTOM NAVIGATION */}
      <nav
        aria-label="Previous and next pages"
        className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 pt-10 pb-2 md:gap-8 md:px-10 md:pt-12 md:pb-3 lg:gap-10 lg:px-12 lg:pt-14 lg:pb-4"
      >
        <Link
          to="/films"
          className="group border-t border-[#e0d3b9]/30 py-5 text-left text-[#e0d3b9] transition-all duration-500 hover:border-[#c4b99f]"
        >
          <span className="flex items-center gap-2 text-[8px] tracking-[0.25em] text-[#c4b99f]">
            <span className="transition-transform duration-300 group-hover:-translate-x-2">
              ←
            </span>
            PREVIOUS PAGE
          </span>

          <span className="mt-3 block font-serif text-xl transition-colors duration-300 group-hover:text-white md:text-xl lg:text-2xl">
            FILMS
          </span>
        </Link>

        <Link
          to="/contact"
          className="group border-t border-[#e0d3b9]/30 py-5 text-right text-[#e0d3b9] transition-all duration-500 hover:border-[#c4b99f]"
        >
          <span className="flex items-center justify-end gap-2 text-[8px] tracking-[0.25em] text-[#c4b99f]">
            UP NEXT
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>

          <span className="mt-3 block font-serif text-xl transition-colors duration-300 group-hover:text-white md:text-xl lg:text-2xl">
            CONTACT
          </span>
        </Link>
      </nav>

      {/* COMPACT PREMIUM FOOTER */}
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
    </div>
  )
}