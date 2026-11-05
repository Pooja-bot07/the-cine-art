import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

type GalleryData = {
  tagline: string
  folder?: string
  photos: string[]
  videos?: string[]
}

const basePath = '/images/portfolio/Pre-wedd'

const galleryData: Record<string, GalleryData> = {
  couple2: {
    folder:'couple2',
    tagline: 'Before Forever Begins',
    photos: [
      'SaveInta.com_786166784_17969238423134890_927083117039457248_n.jpg',
      'SaveInta.com_786442451_17969238132134890_1312305385672110934_n.jpg',
      'SaveInta.com_786656683_17969238372134890_3461942469936777416_n.jpg',
      'SaveInta.com_786818512_17969238114134890_4787397921551440872_n.jpg',
      'SaveInta.com_786853631_17969238243134890_1977174138281326214_n.jpg',
      'SaveInta.com_787244298_17969238096134890_8565986799672894183_n.jpg',
      'SaveInta.com_788102705_17969238198134890_2470268061968105161_n.jpg',
      'SaveInta.com_788139895_17969238177134890_6376772156202093401_n.jpg',
    ],
    videos: [
      'SaveInta.com_AQM64oWObhy7UyIwxXmOMMbYsodeulH5AZUYZ0i3Va6yYrBZKKYUkUwiTsVrLuY9umbFCXrIPnXFjwIntX_InB0OhA9TtEtjgydhMEk.mp4',
      'SaveInta.com_AQMKu7FK87z4yXFU5s7fIaeG5lrHca08OPSNKoF35njEjFQAvsMQFv5b7B11MMPlbiPaZu-V6mtp2TXgOg1OQPH2Ly0pSSSlVw8hGsg.mp4',
      'SaveInta.com_AQPPAdOpyiwDjmYpJ9FBAUU08fCR0OWXxSxs9Rd9atdi7L2nlAWMFQXtGwuXCtu1xmO8mfyrNrMsRWamqQ_GVLk5iIRyddEGducoQJY.mp4',
    ],
  },

  couple3: {
    tagline: 'A Love Like No Other',
    photos: [
      'SaveInta.com_770618055_17966978976134890_8561629284568662163_n.jpg',
      'SaveInta.com_770701601_17966979039134890_658842059494072948_n.jpg',
      'SaveInta.com_770729863_17966979057134890_6172245461156392504_n.jpg',
      'SaveInta.com_770866280_17966979048134890_95809762661731211_n.jpg',
      'SaveInta.com_770920323_17966979102134890_944588416475048861_n.jpg',
      'SaveInta.com_771814732_17966978967134890_2990597415846867814_n.jpg',
      'SaveInta.com_771820988_17966979093134890_2795940260985113739_n.jpg',
      'SaveInta.com_773624386_17966979003134890_8123908467257562233_n (1).jpg',
      'SaveInta.com_773624386_17966979003134890_8123908467257562233_n.jpg',
      'SaveInta.com_773756928_17966979012134890_6686618578682311511_n.jpg',
    ],
  },

  couple4: {
    tagline: 'Lost in Each Other',
    photos: [
      'SaveInta.com_758469828_17964908223134890_2590669174632458207_n.jpg',
      'SaveInta.com_758501725_17964908214134890_4831538445166382961_n.jpg',
      'SaveInta.com_759308513_17964908256134890_63830173298305605_n.jpg',
      'SaveInta.com_760068554_17964907788134890_8034601230572488374_n.jpg',
      'SaveInta.com_760331620_17964907647134890_7963648527478446864_n.jpg',
      'SaveInta.com_761064001_17964907779134890_223119859703474881_n.jpg',
    ],
  },

  couple5: {
    tagline: 'Moments Made of Magic',
    photos: [
      'SaveInta.com_747718464_17962906629134890_1414394492402452093_n.jpg',
      'SaveInta.com_748243260_17962906497134890_7961293300560664159_n.jpg',
      'SaveInta.com_748452470_17962906599134890_8972267882946244837_n.jpg',
      'SaveInta.com_748873855_17962906617134890_7702996176527808559_n.jpg',
      'SaveInta.com_748873856_17962906554134890_5815086222547997873_n.jpg',
      'SaveInta.com_748986045_17962906572134890_4801059656546080741_n.jpg',
      'SaveInta.com_749084835_17962906470134890_99338935853414148_n.jpg',
      'SaveInta.com_749096326_17962906581134890_6669004111359742068_n.jpg',
      'SaveInta.com_749223117_17962906536134890_4510233315597239674_n.jpg',
      'SaveInta.com_749232547_17962906545134890_6510432059834336278_n.jpg',
    ],
  },

  couple6: {
    tagline: 'Two Hearts, One Story',
    photos: [
      'SaveInta.com_657872406_17950360899134890_3428350902948669674_n.jpg',
      'SaveInta.com_670887012_17950360878134890_1832105195145819703_n.jpg',
      'SaveInta.com_670887746_17950360998134890_5574199912558484439_n.jpg',
      'SaveInta.com_671279633_17950360848134890_4479345265823251747_n.jpg',
      'SaveInta.com_672381695_17950360917134890_29150305915937184_n.jpg',
      'SaveInta.com_673832001_17950360962134890_1880486071931833547_n.jpg',
      'SaveInta.com_675370792_17950360971134890_1169379205366967506_n.jpg',
      'SaveInta.com_675374255_17950360863134890_5242291224101587723_n.jpg',
      'SaveInta.com_675404583_17950360785134890_5763316481259609309_n.jpg',
      'SaveInta.com_675452042_17950360938134890_2418373469015561298_n.jpg',
      'SaveInta.com_680776738_17950360980134890_7409097140987571640_n.jpg',
      'SaveInta.com_681263532_17950360776134890_2927973311013020411_n.jpg',
      'SaveInta.com_681299726_17950360989134890_5819202272205360609_n.jpg',
      'SaveInta.com_682087192_17950360887134890_7073951995514771593_n.jpg',
      'SaveInta.com_682120720_17950360821134890_2820641262744973401_n.jpg',
      'SaveInta.com_682591040_17950360947134890_5258325578523430026_n.jpg',
      'SaveInta.com_720065096_17957190711134890_4576996707510867126_n.jpg',
      'SaveInta.com_720486773_17957190693134890_1847256233216476711_n.jpg',
      'SaveInta.com_720509323_17957190684134890_4261878008791457227_n.jpg',
      'SaveInta.com_721152245_17957190594134890_2292898788971679291_n.jpg',
      'SaveInta.com_721817615_17957190720134890_1547102086244501396_n.jpg',
    ],
  },

  couple7: {
    tagline: 'Written in the Stars',
    photos: [
      'SaveInta.com_669924348_17949762954134890_7344011502883278218_n.jpg',
      'SaveInta.com_670259518_17949762786134890_8418710370561802072_n.jpg',
      'SaveInta.com_670424387_17949762999134890_5667091622024163167_n.jpg',
      'SaveInta.com_670493062_17949762936134890_722376884678946289_n.jpg',
      'SaveInta.com_670778429_17949762909134890_7792389472528199406_n.jpg',
      'SaveInta.com_670912779_17949762807134890_5260916017610709763_n.jpg',
      'SaveInta.com_670919841_17949762717134890_2497137683730578231_n.jpg',
      'SaveInta.com_671025658_17949762798134890_1605908397142160850_n.jpg',
      'SaveInta.com_671034072_17949762879134890_1779922299930914372_n.jpg',
      'SaveInta.com_671129828_17949762825134890_5162732266917343247_n.jpg',
      'SaveInta.com_671147174_17949762891134890_3435135708539121227_n.jpg',
      'SaveInta.com_671238190_17949762918134890_5958367193487933225_n.jpg',
      'SaveInta.com_672223309_17949762837134890_6271256650024076120_n.jpg',
      'SaveInta.com_672328009_17949762978134890_7973297857721091718_n.jpg',
      'SaveInta.com_673116680_17949762738134890_4382708187364202561_n.jpg',
    ],
  },

  couple8: {
    tagline: 'Every Love Has a Story',
    photos: [
      'SaveInta.com_624692630_17938577853134890_1348135618412873224_n.jpg',
      'SaveInta.com_624834609_17938577790134890_7200675000226382928_n.jpg',
      'SaveInta.com_625015397_17938577814134890_2080522893755296888_n.jpg',
      'SaveInta.com_625197974_17938577862134890_3245808144398245229_n.jpg',
      'SaveInta.com_625550059_17938577823134890_1300540568417984257_n.jpg',
      'SaveInta.com_625773351_17938577871134890_1751544175449092412_n.jpg',
      'SaveInta.com_625952192_17938577889134890_5882141128382838418_n.jpg',
      'SaveInta.com_626453292_17938577832134890_8715730740620059961_n.jpg',
      'SaveInta.com_626569429_17938577844134890_4332440390559065550_n.jpg',
      'SaveInta.com_626887901_17938577799134890_4952602599062402950_n.jpg',
    ],
  },

  couple9: {
    tagline: 'Together Feels Like Home',
    photos: [
      'SaveInta.com_613035363_17936037690134890_6558356403310136281_n.jpg',
      'SaveInta.com_613049244_17936037699134890_8341641540208067478_n.jpg',
      'SaveInta.com_613063452_17936037663134890_6537856059477097906_n.jpg',
      'SaveInta.com_613084162_17936037636134890_3396679773411199898_n.jpg',
      'SaveInta.com_613097517_17936037627134890_3863281853047800198_n.jpg',
      'SaveInta.com_613139689_17936037618134890_5941761174521862959_n.jpg',
      'SaveInta.com_613182613_17936037717134890_7420831684071597567_n.jpg',
      'SaveInta.com_613190366_17936037645134890_6246606112090837653_n.jpg',
      'SaveInta.com_613559497_17936037708134890_2937121206633150219_n.jpg',
      'SaveInta.com_613582118_17936037726134890_9154067045728864125_n.jpg',
      'SaveInta.com_613615042_17936037654134890_8792691411691622123_n.jpg',
      'SaveInta.com_613668197_17936037681134890_624330416456101428_n.jpg',
      'SaveInta.com_614856518_17936037735134890_4516972655200058561_n.jpg',
      'SaveInta.com_615423938_17936037744134890_7901119965778757504_n.jpg',
          ],
  },

  couple10: {
    tagline: 'A Little More Forever',
    photos: [
      'SaveInta.com_562935270_17926522581134890_8824318050393285402_n.jpg',
      'SaveInta.com_563236219_17926522638134890_1013829942504524389_n.jpg',
      'SaveInta.com_563366967_17926522599134890_7321633930937566799_n.jpg',
      'SaveInta.com_563458750_17926522662134890_4475627998184646714_n.jpg',
      'SaveInta.com_563718638_17926522572134890_181793414279386372_n.jpg',
      'SaveInta.com_563920123_17926522716134890_1723148657604453060_n.jpg',
      'SaveInta.com_563954422_17926522608134890_1216068797844498488_n.jpg',
      'SaveInta.com_564092492_17926522707134890_7608022879876787692_n.jpg',
      'SaveInta.com_564280163_17926522680134890_7498863413382342527_n.jpg',
      'SaveInta.com_564447188_17926522590134890_3720576474660482765_n.jpg',
      'SaveInta.com_564543336_17926522554134890_8702506724890457930_n.jpg',
      'SaveInta.com_564586217_17926522563134890_7876430174930628008_n.jpg',
      'SaveInta.com_564687067_17926522689134890_4245624106152845481_n.jpg',
      'SaveInta.com_564876458_17926522698134890_4978481358137141144_n.jpg',
      'SaveInta.com_565984799_17926522671134890_7942945601520907438_n.jpg',
      'SaveInta.com_564911792_17926522629134890_6032269006043183168_n.jpg',
      'SaveInta.com_565834130_17926522536134890_5913426087952271632_n.jpg',
    ],
  },

  couple11: {
    tagline: 'Where Love Takes Us',
    photos: [
      'SaveInta.com_582768350_17933327016134890_648734579297223780_n.jpg',
      'SaveInta.com_584404436_17933327034134890_6740419077896773921_n.jpg',
      'SaveInta.com_587816435_17933326866134890_4055431157640489638_n.jpg',
      'SaveInta.com_588127521_17933327061134890_8908259300121817239_n.jpg',
      'SaveInta.com_588817928_17933326941134890_607014876918366484_n.jpg',
      'SaveInta.com_588952671_17933327052134890_5127565798887391041_n.jpg',
      'SaveInta.com_589277341_17933326929134890_6539655528428725844_n.jpg',
      'SaveInta.com_589795256_17933326998134890_8887830733788284268_n.jpg',
      'SaveInta.com_589829327_17933326920134890_4889421322840350253_n.jpg',
      'SaveInta.com_590970805_17933326950134890_8835220634992885720_n.jpg',
      'SaveInta.com_600500497_17933326899134890_8845878486158229615_n.jpg',
      'SaveInta.com_600845842_17933326890134890_7982283747418261381_n.jpg',
    ],
  },

  sy: {
    tagline: 'Just You & Me',
    folder: 'S&Y',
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
     'mg11.jpg',
    ],
  },

  couple12: {
    tagline: 'US',
    folder: 'couple12',
    photos: [
      'img.jpg',
      'img2.jpg',
      'img3.jpg',
      'img4.jpg',
      'img5.jpg',
    ],
  },
}

export default function PreWeddingGalleryPage() {
  const { coupleId } = useParams()
  const gallery = coupleId ? galleryData[coupleId] : undefined
  const folder = gallery?.folder ?? coupleId

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedImage =
    selectedIndex !== null && gallery && folder
      ? `${basePath}/${folder}/${gallery.photos[selectedIndex]}`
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

  if (!gallery || !folder) {
    return (
      <section
        className="flex min-h-screen flex-col items-center justify-center bg-[#182219] px-5 text-center text-[#f5f2ed]"
        aria-labelledby="story-not-found-heading"
      >
        <p className="mb-4 text-sm tracking-[0.4em] text-[#e0d3b9]">
          THE CINE ART
        </p>
        <h1 id="story-not-found-heading" className="font-serif text-4xl">
          STORY NOT FOUND
        </h1>
        <Link
          to="/portfolio/pre-wedding"
          aria-label="Back to pre-wedding stories"
          className="mt-8 border border-[#e0d3b9] px-7 py-3 text-xs tracking-[0.2em] text-[#e0d3b9] transition hover:bg-[#e0d3b9] hover:text-[#182219]"
        >
          BACK TO PRE-WEDDING STORIES
        </Link>
      </section>
    )
  }

  return (
    <>
      <section
        className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
        aria-labelledby="pre-wedding-gallery-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
              THE CINE ART · PRE-WEDDING
            </p>

            <h1
              id="pre-wedding-gallery-heading"
              className="font-serif text-3xl tracking-wide sm:text-4xl md:text-5xl"
            >
              {gallery.tagline}
            </h1>

            <div className="mx-auto mb-6 mt-7 h-px w-20 bg-[#e0d3b9]/60" />

            <p className="text-xs tracking-[0.25em] text-[#e0d3b9]/80">
              {gallery.photos.length} PHOTOGRAPHS
              {gallery.videos?.length
                ? ` · ${gallery.videos.length} FILMS`
                : ''}
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={`${gallery.tagline} pre-wedding photographs and films`}
          >
            {gallery.photos.map((photo, index) => (
              <motion.button
                key={photo}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photograph ${index + 1} of ${gallery.photos.length}: ${gallery.tagline}`}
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
                  src={`${basePath}/${folder}/${photo}`}
                  alt={`${gallery.tagline} pre-wedding photograph ${index + 1}`}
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

            {gallery.videos?.map((video, index) => (
              <motion.div
                key={video}
                className="aspect-[4/5] overflow-hidden bg-black"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: ((gallery.photos.length + index) % 3) * 0.12,
                  ease: 'easeOut',
                }}
              >
                <video
                  src={`${basePath}/${folder}/${video}`}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${gallery.tagline} pre-wedding film ${index + 1}`}
                  className="h-full w-full object-cover"
                >
                  Your browser does not support video playback.
                </video>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <p className="mb-5 font-serif text-xl tracking-[0.25em] text-[#e0d3b9]">
              EVERY FRAME TELLS A STORY
            </p>

            <Link
              to="/portfolio/pre-wedding"
              aria-label="Back to pre-wedding stories"
              className="inline-block border border-[#e0d3b9] px-8 py-4 text-xs tracking-[0.2em] text-[#e0d3b9] transition duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
            >
              BACK TO PRE-WEDDING STORIES
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${gallery.tagline} photograph viewer`}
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
              src={selectedImage}
              alt={`${gallery.tagline} pre-wedding photograph ${(selectedIndex ?? 0) + 1}`}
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
              aria-atomic="true"
            >
              {(selectedIndex ?? 0) + 1} / {gallery.photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}