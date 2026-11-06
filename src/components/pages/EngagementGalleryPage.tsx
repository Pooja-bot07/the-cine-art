import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

type EngagementGallery = {
  title: string
  tagline: string
  folder: string
  photos: string[]
}

const basePath = '/images/portfolio/Engagement'

const galleries: Record<string, EngagementGallery> = {
  'a-s': {
    title: 'A&S',
    tagline: 'A Promise of Forever',
    folder: 'A&S',
    photos: [
      'SaveInta.com_707763641_17955685668134890_2396171387420276586_n.jpg',
      'SaveInta.com_708674816_17955685626134890_2730466601901204344_n.jpg',
      'SaveInta.com_708793198_17955685659134890_3155293926993551813_n.jpg',
      'SaveInta.com_708833496_17955685731134890_6751112549384896336_n.jpg',
      'SaveInta.com_708881770_17955685650134890_5726440086620618787_n.jpg',
      'SaveInta.com_708909957_17955685740134890_1253789717761681228_n.jpg',
      'SaveInta.com_708926498_17955685704134890_2350479105887297518_n.jpg',
      'SaveInta.com_708967043_17955685713134890_1201851919126891575_n.jpg',
      'SaveInta.com_712307595_17955685677134890_5773156985061530170_n.jpg',
      'SaveInta.com_712484893_17955685722134890_2626153843518994650_n.jpg',
      'SaveInta.com_713143855_17955685686134890_2381322961696885179_n.jpg',
    ],
  },

  couple: {
    title: 'A Beautiful Beginning',
    tagline: 'Two Hearts, One Promise',
    folder: 'couple',
    photos: [
      'SnapReels.Net_587789408_17933828949134890_8673258564026893056_n.jpg',
      'SnapReels.Net_587866655_17933828910134890_7585701798343521118_n.jpg',
      'SnapReels.Net_589563051_17933829057134890_1088083597328970689_n.jpg',
      'SnapReels.Net_590403135_17933828967134890_655659618200890807_n.jpg',
      'SnapReels.Net_590886199_17933828940134890_14204230713750986_n.jpg',
      'SnapReels.Net_602392683_17933829018134890_7928755671854967623_n.jpg',
      'SnapReels.Net_603948473_17933828979134890_6378270845645731542_n.jpg',
      'SnapReels.Net_604063532_17933828898134890_3524062440478542047_n.jpg',
      'SnapReels.Net_604099036_17933829009134890_523569561696175019_n.jpg',
      'SnapReels.Net_604123223_17933829039134890_8789021078216605255_n.jpg',
      'SnapReels.Net_604129957_17933829048134890_6580150955015419653_n.jpg',
      'SnapReels.Net_604236413_17933829030134890_5006013920969610709_n.jpg',
      'SnapReels.Net_604247959_17933828883134890_4389821804812482025_n.jpg',
      'SnapReels.Net_604265393_17933828928134890_5365298637622052106_n.jpg',
      'SnapReels.Net_604383368_17933828919134890_2491954777390938438_n.jpg',
      'SnapReels.Net_604928865_17933828988134890_4529261571980190977_n.jpg',
      'SnapReels.Net_605802104_17933828958134890_2011928134923427_n.jpg',
    ],
  },
}

export default function EngagementGalleryPage() {
  const { coupleId } = useParams()
  const gallery = coupleId ? galleries[coupleId] : undefined

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedImage =
    selectedIndex !== null && gallery
      ? `${basePath}/${gallery.folder}/${gallery.photos[selectedIndex]}`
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
  }, [selectedIndex, gallery, showPrevious, showNext])

  if (!gallery) {
    return (
      <section
        className="flex min-h-screen flex-col items-center justify-center bg-[#182219] px-5 text-center text-[#f5f2ed]"
        aria-labelledby="story-not-found-heading"
      >
        <p className="mb-4 text-sm tracking-[0.4em] text-[#e0d3b9]">
          THE CINE ART
        </p>

        <h1
          id="story-not-found-heading"
          className="font-serif text-4xl"
        >
          STORY NOT FOUND
        </h1>

        <Link
          to="/portfolio/engagement"
          aria-label="Back to engagement stories"
          className="mt-8 border border-[#e0d3b9] px-7 py-3 text-xs tracking-[0.2em] text-[#e0d3b9] transition hover:bg-[#e0d3b9] hover:text-[#182219]"
        >
          BACK TO ENGAGEMENT STORIES
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
        aria-labelledby="engagement-gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · ENGAGEMENT
            </p>

            <h1
              id="engagement-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              {gallery.title}
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60"
            />

            <p className="mb-3 text-sm text-[#f5f2ed]/70">
              {gallery.tagline}
            </p>

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {gallery.photos.length} PHOTOGRAPHS
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={`${gallery.title} engagement photography collection`}
          >
            {gallery.photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${gallery.title} engagement photograph ${index + 1} of ${gallery.photos.length}`}
                aria-haspopup="dialog"
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#263329] text-left"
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
                  src={getCloudinaryImageUrl(`${basePath}/${gallery.folder}/${photo}`)}
                  alt={`${gallery.title} engagement photograph ${index + 1}`}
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
              to="/portfolio/engagement"
              aria-label="Back to engagement stories"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO ENGAGEMENT STORIES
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
            aria-label={`${gallery.title} engagement photograph viewer`}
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

            <motion.img
              key={selectedImage}
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`${gallery.title} engagement photograph ${(selectedIndex ?? 0) + 1}`}
              decoding="async"
              className="max-h-[85vh] max-w-[85vw] object-contain"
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
className="absolute right-3 z-20 px-3 py-4 text-3xl text-white transition hover:text-[#e0d3b9] md:right-8 md:text-4xl" >
              ›
            </button>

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
