import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface LogoIntroProps {
  onComplete: () => void
}

export default function LogoIntro({ onComplete }: LogoIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const logo = logoRef.current
    const navbarLogo = document.getElementById('navbar-logo')

    if (!container || !logo || !navbarLogo) return

    let introFinished = false

    const context = gsap.context(() => {
      const startRect = logo.getBoundingClientRect()
      const endRect = navbarLogo.getBoundingClientRect()

      const moveX =
        endRect.left +
        endRect.width / 2 -
        (startRect.left + startRect.width / 2)

      const moveY =
        endRect.top +
        endRect.height / 2 -
        (startRect.top + startRect.height / 2)

      const scaleX = endRect.width / startRect.width
      const scaleY = endRect.height / startRect.height

      gsap.set(navbarLogo, { opacity: 0 })

      const timeline = gsap.timeline({
        onComplete: () => {
          introFinished = true

          gsap.set(navbarLogo, { opacity: 1 })
          onComplete()
        },
      })

      timeline
        // Paint reveal
        .fromTo(
          logo,
          {
            clipPath: 'inset(0 100% 0 0)',
            scale: 1.04,
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            scale: 1,
            duration: 2.5,
            ease: 'power2.inOut',
          },
        )

        // Hold the complete logo
        .to({}, { duration: 1.5 })

        // Travel into the navbar
        .to(logo, {
          x: moveX,
          y: moveY,
          scaleX,
          scaleY,
          duration: 1.3,
          ease: 'power3.inOut',
        })

        // Reveal the page behind it
        .to(
          container,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.35',
        )
    }, container)

    return () => {
      context.revert()

      // Preserve the completed Navbar logo visibility
      if (introFinished) {
        gsap.set(navbarLogo, { opacity: 1 })
      }
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      role="presentation"
      aria-label="The Cine Art introduction"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#182219]"
    >
      <img
        ref={logoRef}
       src={`${import.meta.env.BASE_URL}tca-logo.jpg`}
        alt="TCA - The Cine Art"
        decoding="async"
        fetchPriority="high"
        className="h-auto w-[min(78vw,620px)] object-contain"
      />
    </div>
  )
}