import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const basePath = '/images/portfolio/maternity'

const photos = [
  // Existing SaveInta photographs
  'SaveInta.com_545462880_17922799407134890_6669208378961240159_n.jpg',

  // Additional photographs
  'img (2).jpg',
  'img (3).jpg',
  'img (4).jpg',
  'img (5).jpg',
  'img (6).jpg',
  'img (7).jpg',
  'img1.jpg',

  // Existing SaveInta photographs
  'SaveInta.com_546472431_17922799425134890_219575040964289956_n.jpg',
  'SaveInta.com_546489137_17922799350134890_2805225859366940591_n.jpg',
  'SaveInta.com_546513416_17922799335134890_4223905871025612143_n.jpg',
  'SaveInta.com_547915748_17922799371134890_370295748258890535_n (1).jpg',
  'SaveInta.com_547915748_17922799371134890_370295748258890535_n.jpg',
]

export default function MaternityGalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedImage =
    selectedIndex !== null ? `${basePath}/${photos[selectedIndex]}` : null

  const showPrevious = useCallback(() => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
  }, [selectedIndex])

  const showNext = useCallback(() => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex + 1) % photos.length)
  }, [selectedIndex])

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedIndex, showPrevious, showNext])

  return (
    <>
      <section
        className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
        aria-labelledby="maternity-gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · MATERNITY
            </p>

            <h1
              id="maternity-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              A Beautiful Beginning
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60"
            />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {photos.length} PHOTOGRAPHS
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Maternity photography collection"
          >
            {photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open maternity photograph ${index + 1} of ${photos.length}`}
                aria-haspopup="dialog"
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#263329] text-left"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.2,
                  ease: 'easeOut',
                }}
              >
                <img
                  src={getCloudinaryImageUrl(`${basePath}/${photo}`)}
                  alt={`Maternity photograph ${index + 1} by The Cine Art`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20"
                />
              </motion.button>
            ))}
          </div>

          <div className="mt-24 text-center">
            <p className="mb-5 font-serif text-xl tracking-[0.25em] text-[#e0d3b9]">
              EVERY FRAME TELLS A STORY
            </p>

            <Link
              to="/portfolio"
              aria-label="Back to portfolio"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO PORTFOLIO
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Maternity photograph viewer"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              aria-label="Close image"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-6 top-6 z-20 text-3xl text-white transition hover:text-[#e0d3b9]"
            >
              ×
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation()
                showPrevious()
              }}
              className="absolute left-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:left-8 md:text-4xl"
            >
              ‹
            </button>

            <img
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`Maternity photograph ${(selectedIndex ?? 0) + 1} by The Cine Art`}
              decoding="async"
              className="max-h-[85vh] max-w-[85vw] object-contain"
              onClick={(event) => event.stopPropagation()}
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation()
                showNext()
              }}
              className="absolute right-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:right-8 md:text-4xl"
            >
              ›
            </button>

            <p
              className="absolute bottom-5 text-xs tracking-[0.2em] text-white/80"
              aria-live="polite"
            >
              {(selectedIndex ?? 0) + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}