import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

type WeddingGallery = {
  name: string
  folder: string
  photos: string[]
}

const basePath = '/images/portfolio/Couple_wedd'

const weddingGalleries: Record<string, WeddingGallery> = {
  ad: {
    name: 'A & D',
    folder: 'A&D',
    photos: [
      'SaveInta.com_652674170_17944410765134890_5780001372552124940_n.jpg',
      'SaveInta.com_652776088_17944410774134890_2292679378779692713_n.jpg',
      'SaveInta.com_652792293_17944410783134890_3924777952078669584_n.jpg',
      'SaveInta.com_652799800_17944410756134890_1756352856635877132_n.jpg',
      'SaveInta.com_652801268_17944410792134890_6107742310746400890_n.jpg',
      'SaveInta.com_652815141_17944410810134890_6598813385331491733_n.jpg',
      'SaveInta.com_652874596_17944410744134890_8020991181176600746_n.jpg',
      'SaveInta.com_653064061_17944410942134890_6076143962615107953_n.jpg',
      'SaveInta.com_653587487_17944410663134890_8006245725273325526_n.jpg',
      'SaveInta.com_653914902_17944410828134890_5264966066907095648_n.jpg',
      'SaveInta.com_653994385_17944410726134890_8595589962965144079_n.jpg',
      'SaveInta.com_654013287_17944410801134890_7757231999844689541_n.jpg',
      'SaveInta.com_654020321_17944410741134890_3684377598865621197_n.jpg',
      'SaveInta.com_654020889_17944410675134890_3993545347717564830_n.jpg',
      'SaveInta.com_654025007_17944410819134890_1873124337503489855_n.jpg',
    ],
  },

  as: {
    name: 'A & S',
    folder: 'A&S',
    photos: [
      'img1.jpg',
      'img2.jpg',
      'img3.jpg',
      'img4.jpg',
      'img5.jpg',
      'img6.jpg',
      'img7.jpg',
      'img8.jpg',
      'img9.jpg',
      'img10.jpg',
      'img11.jpg',
      'img12.jpg',
    ],
  },

  cp: {
    name: 'C & P',
    folder: 'C&P',
    photos: [
      'img1.jpg',
      'img2.jpg',
      'img3.jpg',
      'img4.jpg',
      'img5.jpg',
      'img6.jpg',
      'img7.jpg',
      'img8.jpg',
      'img9.jpg',
      'img10.jpg',
      'img11.jpg',
      'img12.jpg',
      'img13.jpg',
      'img14.jpg',
      'img15.jpg',
      'img16.jpg',
    ],
  },

  rd: {
    name: 'S & D',
    folder: 'R&D',
    photos: [
      'SaveInta.com_655488443_17945492571134890_4652079517541539192_n.jpg',
      'SaveInta.com_656003631_17945492625134890_4509306999278919963_n.jpg',
      'SaveInta.com_656024130_17945492580134890_6728988218442636432_n.jpg',
      'SaveInta.com_656054170_17945492634134890_3017203495055428770_n.jpg',
      'SaveInta.com_656291154_17945492523134890_8807050313425617726_n.jpg',
      'SaveInta.com_656409899_17945492541134890_518126477707374221_n.jpg',
      'SaveInta.com_656634296_17945492532134890_6403264215314407678_n.jpg',
      'SaveInta.com_656642790_17945492598134890_7896242481695902051_n.jpg',
      'SaveInta.com_657412572_17945492553134890_3633674288657949861_n.jpg',
      'SaveInta.com_657526571_17945492616134890_7560201456717371581_n.jpg',
      'SaveInta.com_657726630_17945492613134890_3133875894707972541_n.jpg',
      'SaveInta.com_657929386_17945492589134890_4442200683545170203_n.jpg',
    ],
  },

  rs: {
    name: 'R & S',
    folder: 'R&S',
    photos: [
      'SaveInta.com_640440807_17942709891134890_3009001156064542885_n.jpg',
      'SaveInta.com_641604306_17942710014134890_6984104109032380345_n.jpg',
      'SaveInta.com_641784052_17942709939134890_5518799911124762663_n.jpg',
      'SaveInta.com_641787575_17942709996134890_1469327753700237394_n.jpg',
      'SaveInta.com_642252579_17942709966134890_6808283013755114649_n.jpg',
      'SaveInta.com_642803819_17942709987134890_537835349938542902_n.jpg',
      'SaveInta.com_642833501_17942710032134890_2218029941078132697_n.jpg',
      'SaveInta.com_642836169_17942709921134890_7020635227944810702_n.jpg',
      'SaveInta.com_642926944_17942709903134890_2446091565892305896_n.jpg',
      'SaveInta.com_642944609_17942710023134890_5509045371108989587_n.jpg',
      'SaveInta.com_643008459_17942709912134890_1375294410885246896_n.jpg',
      'SaveInta.com_643115187_17942710005134890_8610358696197241459_n.jpg',
      'SaveInta.com_646017744_17942709948134890_4503785053034883275_n.jpg',
    ],
  },

  sa: {
    name: 'H & E ',
    folder: 'S&A',
    photos: [
      'SaveInta.com_656676231_17946692640134890_276720764901498129_n.jpg',
      'SaveInta.com_656802417_17946692622134890_6271480611476627902_n.jpg',
      'SaveInta.com_657170682_17946692658134890_7241676022496194237_n.jpg',
      'SaveInta.com_657183968_17946692511134890_3977265648242244678_n.jpg',
      'SaveInta.com_657232786_17946692550134890_3638625691813058644_n.jpg',
      'SaveInta.com_657330198_17946692676134890_4276344540612290309_n.jpg',
      'SaveInta.com_657405365_17946692613134890_1388726048378723383_n.jpg',
      'SaveInta.com_657607744_17946692508134890_7628953016390362195_n.jpg',
      'SaveInta.com_657836382_17946692604134890_8063011439538299559_n.jpg',
      'SaveInta.com_658431258_17946692577134890_6921545657132327053_n.jpg',
      'SaveInta.com_658480027_17946692595134890_5052835189427194854_n (1).jpg',
      'SaveInta.com_658570439_17946692667134890_5459463215089894616_n.jpg',
      'img.jpg',
      'SaveInta.com_658855629_17946692559134890_8400970634432665420_n.jpg',
      'SaveInta.com_661475878_17946692532134890_2414400169327179313_n.jpg',
    ],
  },

  sn: {
    name: 'S & N',
    folder: 'S&N',
    photos: [
      'SaveInta.com_610562186_17935350615134890_4144424841417763527_n.jpg',
      'SaveInta.com_610620820_17935350600134890_1297007590481480536_n.jpg',
      'SaveInta.com_610665745_17935350432134890_4828013567195920863_n.jpg',
      'SaveInta.com_610800034_17935350618134890_7582766497717413594_n.jpg',
      'SaveInta.com_610925509_17935350561134890_6640199381169986230_n.jpg',
      'SaveInta.com_610961183_17935350591134890_7913532488696337365_n.jpg',
      'SaveInta.com_611680342_17935350573134890_744022289509891261_n.jpg',
    ],
  },
}

export default function WeddingGalleryPage() {
  const { coupleId } = useParams<{ coupleId: string }>()
  const gallery = coupleId ? weddingGalleries[coupleId] : undefined

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedImage =
    selectedIndex !== null && gallery
      ? `${basePath}/${gallery.folder}/${gallery.photos[selectedIndex]}`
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

  if (!gallery) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-[#182219] px-5 text-center text-[#f5f2ed]">
        <p className="mb-4 text-sm tracking-[0.4em] text-[#e0d3b9]">
          THE CINE ART
        </p>

        <h1 className="font-serif text-4xl">STORY NOT FOUND</h1>

        <Link
          to="/portfolio/weddings"
          className="mt-8 border border-[#e0d3b9] px-7 py-3 text-xs tracking-[0.2em] text-[#e0d3b9] transition hover:bg-[#e0d3b9] hover:text-[#182219]"
        >
          BACK TO WEDDING STORIES
        </Link>
      </section>
    )
  }

  return (
    <>
      <section
        aria-labelledby="wedding-gallery-heading"
        className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART Â· WEDDING STORY
            </p>

            <h1
              id="wedding-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              {gallery.name}
            </h1>

            <div className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60" />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {gallery.photos.length} PHOTOGRAPHS
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={`${gallery.name} wedding photography gallery`}
          >
            {gallery.photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${gallery.name} wedding photograph ${index + 1}`}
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
                  src={getCloudinaryImageUrl(`${basePath}/${gallery.folder}/${photo}`)}
                  alt={`${gallery.name} wedding photograph ${index + 1}`}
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
              to="/portfolio/weddings"
              aria-label="Back to all wedding stories"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO WEDDING STORIES
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery.name} wedding photograph viewer`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-6 top-6 z-20 text-3xl text-white transition hover:text-[#e0d3b9]"
            >
              Ã—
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
              â€¹
            </button>

            <img
              src={getCloudinaryImageUrl(selectedImage)}
              alt={`${gallery.name} wedding photograph ${(selectedIndex ?? 0) + 1}`}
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
              â€º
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
