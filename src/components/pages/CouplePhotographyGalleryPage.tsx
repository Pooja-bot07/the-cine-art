import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const basePath = '/images/portfolio/Couple_photos/N&S'

const photos = [
  'SaveInta.com_612182617_17936506164134890_1521364064229173856_n.jpg',
  'SaveInta.com_612995683_17936506230134890_6597629513267411706_n.jpg',
  'SaveInta.com_613098137_17936506098134890_7635353770339446725_n.jpg',
  'SaveInta.com_613104118_17936506089134890_8390724554147829996_n.jpg',
  'SaveInta.com_613106541_17936506209134890_6118275443741022837_n.jpg',
  'SaveInta.com_613118122_17936506125134890_849021710814877977_n.jpg',
  'SaveInta.com_613195602_17936506221134890_1467620639076514949_n.jpg',
  'SaveInta.com_613239377_17936506182134890_6332505964568810456_n.jpg',
  'SaveInta.com_613653619_17936506080134890_4646350633505880456_n.jpg',
  'SaveInta.com_615513471_17936506152134890_2166692709155555743_n.jpg',
  'SaveInta.com_615884874_17936506143134890_1076316120253565722_n.jpg',
  'SaveInta.com_616537024_17936506107134890_5831149920910521842_n.jpg',
  'SaveInta.com_617386902_17936506134134890_826822152085433670_n.jpg',
  'SaveInta.com_617434900_17936506191134890_3646947017365621021_n.jpg',
  'SaveInta.com_617596369_17936506044134890_1857110904592918257_n.jpg',
]

export default function CouplePhotographyGalleryPage() {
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
className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-8 md:pb-20 md:pt-40 lg:px-10 lg:pb-24 lg:pt-52"        aria-labelledby="couple-gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center md:mb-12 lg:mb-14">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · COUPLE PHOTOGRAPHY
            </p>

            <h1
              id="couple-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-4xl lg:text-5xl"
            >
              N&S
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60"
            />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              15 PHOTOGRAPHS
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
            aria-label="N&S couple photography collection"
          >
            {photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open N&S couple photograph ${index + 1} of ${photos.length}`}
                aria-haspopup="dialog"
className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#263329] text-left"                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.12,
                  ease: 'easeOut',
                }}>

                <img
                  src={getCloudinaryImageUrl(`${basePath}/${photo}`)}
                  alt={`N&S couple photography - photograph ${index + 1}`}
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

          <div className="mt-24 text-center md:mt-20 lg:mt-24">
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8 md:px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="N&S couple photograph viewer"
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
              className="absolute left-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:left-6 md:text-4xl lg:left-8"
            >
              ‹
            </button>

            <motion.img
              key={selectedImage}
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`N&S couple photography - photograph ${(selectedIndex ?? 0) + 1}`}
              decoding="async"
              className="max-h-[85vh] max-w-[85vw] object-contain md:max-h-[80vh] md:max-w-[78vw] lg:max-h-[85vh] lg:max-w-[85vw]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation()
                showNext()
              }}
className="absolute right-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:right-6 md:text-4xl lg:right-8"            >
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
