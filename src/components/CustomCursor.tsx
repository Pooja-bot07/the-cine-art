
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    )

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    if (!finePointer.matches || reducedMotion.matches) return

    const dot = dotRef.current
    const ring = ringRef.current

    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let frame = 0
    let visible = false

    const handleMove = (event: PointerEvent) => {
      mouseX = event.clientX
      mouseY = event.clientY

      if (!visible) {
        ringX = mouseX
        ringY = mouseY
        visible = true
      }

      dot.style.transform =
        `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`

      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }

    const handleLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14

      ring.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`

      frame = requestAnimationFrame(animate)
    }

    document.addEventListener('pointermove', handleMove)
    document.addEventListener('pointerleave', handleLeave)

    frame = requestAnimationFrame(animate)

    document.documentElement.classList.add('custom-cursor-active')

    return () => {
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
      cancelAnimationFrame(frame)

      document.documentElement.classList.remove(
        'custom-cursor-active',
      )
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring"
      />

      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot"
      />
    </>
  )
}
