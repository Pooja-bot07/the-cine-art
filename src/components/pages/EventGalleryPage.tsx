import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const eventGalleries: Record<
  string,
  { name: string; folder: string; photos: string[] }
> = {
  birthday: {
    name: 'BIRTHDAY CELEBRATION',
    folder: 'birthday',
    photos: [
      'SaveInta.com_554987308_17925061239134890_5810502217122262417_n.jpg',
      'SaveInta.com_555333134_17925061230134890_525952511978266216_n.jpg',
      'SaveInta.com_556169012_17925061212134890_6838400589355852523_n.jpg',
      'SaveInta.com_556394372_17925061194134890_329666589277410343_n.jpg',
      'SaveInta.com_556461938_17925061185134890_9051506324303261070_n.jpg',
      'SaveInta.com_556466617_17925061167134890_419186077926006403_n.jpg',
      'SaveInta.com_556652158_17925061221134890_3120234286422457841_n.jpg',
      'SaveInta.com_556708673_17925061176134890_1850490216586879215_n.jpg',
    ],
  },

  mh: {
    name: 'MAKAR SANKRANTI',
    folder: 'M&H',
    photos: [
      'SaveInta.com_612038748_17935828164134890_8981559060743918789_n.jpg',
      'SaveInta.com_612055229_17935828080134890_1894891277007503704_n.jpg',
      'SaveInta.com_612119783_17935828053134890_5761658000814685254_n.jpg',
      'SaveInta.com_612205249_17935828116134890_6892035177927514448_n.jpg',
      'SaveInta.com_612231371_17935828089134890_1284603666286630066_n.jpg',
      'SaveInta.com_612483945_17935828023134890_7998239103252378189_n.jpg',
      'SaveInta.com_612577595_17935828203134890_7987184805940312661_n.jpg',
      'SaveInta.com_612621496_17935828071134890_8610253981551697510_n.jpg',
      'SaveInta.com_613547224_17935828173134890_7638629870155700770_n.jpg',
      'SaveInta.com_613770360_17935828194134890_993637884885776648_n.jpg',
    ],
  },
}

export default function EventGalleryPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const gallery = eventId ? eventGalleries[eventId] : undefined

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const basePath = `/images/portfolio/event/${gallery?.folder}`

  const selectedImage =
    selectedIndex !== null
      ? `${basePath}/${gallery?.photos[selectedIndex]}`
      : null

  const showPrevious = useCallback(() => {
    if (selectedIndex === null || !gallery) return

    setSelectedIndex(
      (selectedIndex - 1 + gallery.photos.length) % gallery.photos.length,
    )
  }, [selectedIndex, gallery])

  const showNext = useCallback(() => {
    if (selectedIndex === null || !gallery) return

    setSelectedIndex((selectedIndex + 1) % gallery.photos.length)
  }, [selectedIndex, gallery])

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

  if (!gallery) {
    return (
      <section
        className="flex min-h-screen flex-col items-center justify-center bg-[#182219] px-6 text-center text-[#f5f2ed]"
        aria-labelledby="gallery-not-found-heading"
      >
        <h1
          id="gallery-not-found-heading"
          className="font-serif text-4xl"
        >
          GALLERY NOT FOUND
        </h1>

        <Link
  to="/portfolio/events"
  aria-label="Back to events portfolio"
  className="relative z-10 inline-block cursor-pointer border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
>
  BACK TO EVENTS
</Link>
      </section>
    )
  }

  return (
    <>
      <section className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
      >
        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · BIRTHDAYS & EVENTS
            </p>

            <h1
              id="event-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              {gallery.name}
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60"
            />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {gallery.photos.length} PHOTOGRAPHS
            </p>
          </div>

          {/* Photo Grid */}
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={`${gallery.name} photography collection`}
          >
            {gallery.photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${gallery.name.toLowerCase()} photograph ${index + 1} of ${gallery.photos.length}`}
                aria-haspopup="dialog"
                className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#263329] text-left"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.12,
                  ease: 'easeOut',
                }}
              >
                <img
                  src={getCloudinaryImageUrl(`${basePath}/${photo}`)}
                  alt={`${gallery.name} - photograph ${index + 1}`}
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

          {/* Bottom Section */}
          <div className="mt-24 text-center">
            <p className="mb-5 font-serif text-xl tracking-[0.25em] text-[#e0d3b9]">
              EVERY FRAME TELLS A STORY
            </p>

            <Link
              to="/portfolio/events"
              aria-label="Back to events portfolio"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO EVENTS
            </Link>
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery.name} photograph viewer`}
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close image"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-6 top-6 z-20 text-3xl text-white transition hover:text-[#e0d3b9]"
            >
              ×
            </button>

            {/* Previous Button */}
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

            {/* Selected Image */}
            <img
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`${gallery.name} - photograph ${(selectedIndex ?? 0) + 1}`}
              decoding="async"
              className="max-h-[85vh] max-w-[85vw] object-contain"
              onClick={(event) => event.stopPropagation()}
            />

            {/* Next Button */}
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation()
                showNext()
              }}
className="absolute right-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:right-8 md:text-4xl"            >
              ›
            </button>

            {/* Image Counter */}
            <p
              className="absolute bottom-5 text-xs tracking-[0.2em] text-white/80"
              aria-live="polite"
            >
              {(selectedIndex ?? 0) + 1} / {gallery.photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
