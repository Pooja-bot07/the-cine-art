import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const basePath = '/images/portfolio/Wedding'

const brideGalleries: Record<
  string,
  { title: string; photos: string[] }
> = {
  bride_1: {
    title: 'BRIDE 01',
    photos: [
      'SaveInta.com_554981251_17925051744134890_637525909780945677_n.jpg',
      'SaveInta.com_556086307_17925051783134890_7319610439935538450_n.jpg',
      'SaveInta.com_556496336_17925051762134890_4080383972394412949_n.jpg',
      'SaveInta.com_556989080_17925051801134890_1532008319741941036_n.jpg',
    ],
  },
  bride_2: {
    title: 'PRACHI',
    photos: [
      'SaveInta.com_589818025_17933049891134890_3481472522917134596_n.jpg',
      'SaveInta.com_598738860_17933049987134890_463145194849519436_n.jpg',
      'SaveInta.com_599261053_17933049912134890_8196205362984601746_n.jpg',
      'SaveInta.com_599416923_17933049969134890_298678017711379085_n.jpg',
      'SaveInta.com_599510944_17933049858134890_1099731153275513292_n (1).jpg',
      'SaveInta.com_599510944_17933049858134890_1099731153275513292_n.jpg',
      'SaveInta.com_599536834_17933049996134890_1243178893481573211_n.jpg',
      'SaveInta.com_600545030_17933050005134890_8546818242390480776_n.jpg',
    ],
  },
  bride_3: {
    title: 'SHRUTIKA',
    photos: [
      'SaveInta.com_620876066_17937469500134890_5746498032453581198_n.jpg',
      'SaveInta.com_620920675_17937469518134890_4541153527369649745_n.jpg',
      'SaveInta.com_620949175_17937469452134890_6267509120510802796_n.jpg',
      'SaveInta.com_621348295_17937469473134890_2053413934350881959_n.jpg',
      'SaveInta.com_621357390_17937469443134890_5301352486265629284_n.jpg',
      'SaveInta.com_621673386_17937469482134890_3310891022115412136_n.jpg',
      'SaveInta.com_622049502_17937469527134890_7285938065226656156_n.jpg',
    ],
  },
  bride_4: {
    title: 'SHRUTIKA',
    photos: [
      'SaveInta.com_686902091_17952404880134890_8558539192507323039_n.jpg',
      'SaveInta.com_689222945_17952404910134890_3075026626041091547_n.jpg',
      'SaveInta.com_694131063_17952404889134890_3298276632103285865_n.jpg',
      'SaveInta.com_695710267_17952404928134890_752078323133018251_n.jpg',
    ],
  },
  bride_5: {
    title: 'PRACHI',
    photos: [
      'SaveInta.com_741475511_17961893169134890_6472219463817289960_n.jpg',
      'SaveInta.com_742417771_17961893211134890_5065796204825886105_n.jpg',
      'SaveInta.com_742620084_17961893160134890_5101008960610951024_n.jpg',
      'SaveInta.com_743841856_17961893220134890_4499601368271418756_n.jpg',
      'SaveInta.com_745342003_17961893142134890_4653090555918081468_n.jpg',
      'SaveInta.com_745964056_17961893193134890_8011417562375321822_n.jpg',
      'SaveInta.com_746308292_17961893124134890_3529412182297166120_n.jpg',
    ],
  },
  bride_6: {
    title: 'DAMINI',
    photos: [
      'SaveInta.com_656642790_17945492598134890_7896242481695902051_n.jpg',
      'SaveInta.com_657526571_17945492616134890_7560201456717371581_n.jpg',
      'SaveInta.com_657726630_17945492613134890_3133875894707972541_n.jpg',
    ],
  },
  bride_7: {
    title: 'SHRUTIKA',
    photos: [
      'SaveInta.com_641604306_17942710014134890_6984104109032380345_n.jpg',
      'SaveInta.com_642833501_17942710032134890_2218029941078132697_n.jpg',
      'SaveInta.com_642944609_17942710023134890_5509045371108989587_n.jpg',
    ],
  },
}

export default function BridesGalleryPage() {
  const { brideId } = useParams<{ brideId: string }>()
  const gallery = brideId ? brideGalleries[brideId] : undefined

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedImage =
    selectedIndex !== null && gallery
      ? `${basePath}/${brideId}/${gallery.photos[selectedIndex]}`
      : ''

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const showPrevious = useCallback(() => {
    if (!gallery || selectedIndex === null) return

    setSelectedIndex(
      (selectedIndex - 1 + gallery.photos.length) % gallery.photos.length,
    )
  }, [gallery, selectedIndex])

  const showNext = useCallback(() => {
    if (!gallery || selectedIndex === null) return

    setSelectedIndex((selectedIndex + 1) % gallery.photos.length)
  }, [gallery, selectedIndex])

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, gallery, closeLightbox, showPrevious, showNext])

  if (!gallery) {
    return (
      <section
        className="flex min-h-screen flex-col items-center justify-center bg-[#182219] text-[#f5f2ed]"
        aria-labelledby="gallery-not-found-heading"
      >
        <h1
          id="gallery-not-found-heading"
          className="font-[Cinzel_Decorative] text-3xl"
        >
          Gallery Not Found
        </h1>
        <Link
          to="/portfolio/brides"
          className="mt-8 border border-[#e0d3b9] px-7 py-3 font-[Raleway] text-xs tracking-widest text-[#e0d3b9] hover:bg-[#e0d3b9] hover:text-[#182219]"
        >
          BACK TO BRIDE STORIES
        </Link>
      </section>
    )
  }

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pb-24 pt-46 text-[#f5f2ed] md:px-10 md:pt-54"
      aria-labelledby="bride-gallery-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 font-[Raleway] text-xs tracking-[0.4em] text-[#e0d3b9]">
            THE CINE ART · BRIDAL STORIES
          </p>

          <h1
            id="bride-gallery-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            {gallery.title}
          </h1>

          <p className="mt-5 font-[Raleway] text-sm tracking-wider text-[#e0d3b9]/70">
            {gallery.photos.length} PHOTOGRAPHS
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3"
          aria-label={`${gallery.title} bridal photography collection`}
        >
          {gallery.photos.map((photo, index) => (
            <motion.button
              key={photo}
              type="button"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.2,
                ease: 'easeOut',
              }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open ${gallery.title} bridal photograph ${index + 1} of ${gallery.photos.length}`}
              aria-haspopup="dialog"
              className="group relative aspect-[4/5] overflow-hidden bg-black text-left"
            >
              <img
src={getCloudinaryImageUrl(`${basePath}/${brideId}/${photo}`)}                alt={`${gallery.title} bridal photograph ${index + 1} by The Cine Art`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20"
              />
            </motion.button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/portfolio/brides"
            aria-label="Back to bride stories"
            className="inline-block border border-[#e0d3b9]/60 px-8 py-3 font-[Raleway] text-xs tracking-[0.25em] text-[#e0d3b9] transition-all duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
          >
            BACK TO BRIDE STORIES
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery.title} photograph viewer`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 z-10 text-4xl text-white transition-opacity hover:opacity-60"
              aria-label="Close gallery"
            >
              &times;
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                showPrevious()
              }}
              className="absolute left-3 z-10 px-3 py-4 text-4xl text-white transition-opacity hover:opacity-60 md:left-8"
              aria-label="Previous photograph"
            >
              &#8249;
            </button>

            <img
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`${gallery.title} bridal photograph ${selectedIndex + 1} of ${gallery.photos.length}`}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[85vh] max-w-[85vw] object-contain"
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                showNext()
              }}
              className="absolute right-3 z-10 px-3 py-4 text-4xl text-white transition-opacity hover:opacity-60 md:right-8"
              aria-label="Next photograph"
            >
              &#8250;
            </button>

            <div
              className="absolute bottom-6 font-[Raleway] text-sm tracking-widest text-white/80"
              aria-live="polite"
            >
              {selectedIndex + 1} / {gallery.photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
