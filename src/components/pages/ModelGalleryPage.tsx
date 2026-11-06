import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

type ModelGalleryData = {
  tagline: string
  photos: string[]
}

const basePath = '/images/portfolio/model'

const galleryData: Record<string, ModelGalleryData> = {
  'model-2': {
    tagline: 'Confidence in Every Frame',
    photos: [
      'SaveInta.com_534559151_17920116030134890_3949244055311178960_n.jpg',
      'SaveInta.com_534802067_17920115901134890_5380943238950687084_n.jpg',
      'SaveInta.com_534992948_17920116039134890_4112305083449016712_n.jpg',
      'SaveInta.com_535165236_17920115964134890_3621838071791984820_n.jpg',
      'SaveInta.com_535202861_17920115949134890_2611934453728087076_n.jpg',
      'SaveInta.com_535475150_17920116021134890_3562107700845739485_n.jpg',
      'SaveInta.com_535774457_17920115994134890_7123867183282322420_n.jpg',
    ],
  },

  'model-1': {
    tagline: 'A Portrait of Elegance',
    photos: [
      'SnapReels.Net_870553144_17978988585134890_4626385779763796568_n.jpg',
      'SnapReels.Net_870826890_17978988528134890_7290096120323500625_n.jpg',
      'SnapReels.Net_874101164_17978988462134890_3141441428353126039_n.jpg',
      'SnapReels.Net_877443819_17978988315134890_5283785123680357278_n.jpg',
      'SnapReels.Net_877579143_17978988369134890_2812739786334931385_n.jpg',
      'SnapReels.Net_877713058_17978988489134890_5872679935812461346_n.jpg',
      'SnapReels.Net_878293385_17978988621134890_6751090447231850586_n.jpg',
      'SnapReels.Net_879812829_17978988399134890_3301107913216428543_n.jpg',
    ],
  },
}

export default function ModelGalleryPage() {
  const { modelId } = useParams()

  const gallery = modelId ? galleryData[modelId] : undefined

  // Map each gallery ID to its actual image folder.
  const folder =
    modelId === 'model-2'
      ? 'model_2'
      : modelId === 'model-1'
        ? 'New folder'
        : ''

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const getImagePath = (photo: string) =>
    `${basePath}/${folder}/${encodeURIComponent(photo)}`

  const selectedImage =
    selectedIndex !== null && gallery
      ? getImagePath(gallery.photos[selectedIndex])
      : null

  const showPrevious = useCallback(() => {
    if (!gallery || selectedIndex === null) return

    setSelectedIndex(
      (selectedIndex - 1 + gallery.photos.length) % gallery.photos.length,
    )
  }, [selectedIndex, gallery])

  const showNext = useCallback(() => {
    if (!gallery || selectedIndex === null) return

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
  }, [selectedIndex, gallery, showPrevious, showNext])

  if (!gallery || !modelId || !folder) {
    return (
      <section
        aria-labelledby="model-gallery-not-found"
        className="flex min-h-screen flex-col items-center justify-center bg-[#182219] px-5 text-center text-[#f5f2ed]"
      >
        <p className="mb-4 text-sm tracking-[0.4em] text-[#e0d3b9]">
          THE CINE ART
        </p>

        <h1 id="model-gallery-not-found" className="font-serif text-4xl">
          GALLERY NOT FOUND
        </h1>

        <Link
          to="/portfolio/model"
          aria-label="Back to model stories"
          className="mt-8 border border-[#e0d3b9] px-7 py-3 text-xs tracking-[0.2em] text-[#e0d3b9] transition hover:bg-[#e0d3b9] hover:text-[#182219]"
        >
          BACK TO MODEL STORIES
        </Link>
      </section>
    )
  }

  return (
    <>
      <section
        aria-labelledby="model-gallery-heading"
        className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
      >
        <div className="mx-auto max-w-7xl">
          {/* Gallery heading */}
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · MODEL PORTFOLIO
            </p>

            <h1
              id="model-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              {gallery.tagline}
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60"
            />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {gallery.photos.length} PHOTOGRAPHS
            </p>
          </div>

          {/* Photo grid */}
          <div
            aria-label={`${gallery.tagline} photo gallery`}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {gallery.photos.map((photo, index) => (
              <motion.button
                key={`${photo}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${gallery.tagline} photograph ${index + 1}`}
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
                  src={getCloudinaryImageUrl(
  `/images/portfolio/model/${folder}/${photo}`,
)}
                  alt={`${gallery.tagline} - photograph ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  onError={(event) => {
                    console.error(
                      'Image failed to load:',
                      event.currentTarget.src,
                    )
                  }}
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20"
                />
              </motion.button>
            ))}
          </div>

          {/* Bottom section */}
          <div className="mt-24 text-center">
            <p className="mb-5 font-serif text-xl tracking-[0.25em] text-[#e0d3b9]">
              EVERY FRAME TELLS A STORY
            </p>

            <Link
              to="/portfolio/model"
              aria-label="Back to model stories"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO MODEL STORIES
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery.tagline} photo viewer`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
              alt={`${gallery.tagline} - photograph ${(selectedIndex ?? 0) + 1}`}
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
              aria-live="polite"
              className="absolute bottom-5 text-xs tracking-[0.2em] text-white/80"
            >
              {(selectedIndex ?? 0) + 1} / {gallery.photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
