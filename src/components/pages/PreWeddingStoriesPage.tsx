import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const couples = [
  {
    id: 'couple2',
    tagline: 'Before Forever Begins',
    image: '/images/portfolio/Pre-wedd/couple2/SaveInta.com_786166784_17969238423134890_927083117039457248_n.jpg',
    photos: 8,
  },
  {
    id: 'couple3',
    tagline: 'A Love Like No Other',
    image: '/images/portfolio/Pre-wedd/couple3/SaveInta.com_772611634_17966979000134890_1814565098303447521_n.jpg',
    photos: 14,
  },
  {
    id: 'couple4',
    tagline: 'Lost in Each Other',
    image: '/images/portfolio/Pre-wedd/couple4/SaveInta.com_760068554_17964907788134890_8034601230572488374_n.jpg',
    photos: 6,
  },
  {
    id: 'couple5',
    tagline: 'Moments Made of Magic',
    image: '/images/portfolio/Pre-wedd/couple5/SaveInta.com_747718464_17962906629134890_1414394492402452093_n.jpg',
    photos: 10,
  },
  {
    id: 'couple6',
    tagline: 'Two Hearts, One Story',
    image: '/images/portfolio/Pre-wedd/couple6/SaveInta.com_657872406_17950360899134890_3428350902948669674_n.jpg',
    photos: 21,
  },
  {
    id: 'couple7',
    tagline: 'Written in the Stars',
    image: '/images/portfolio/Pre-wedd/couple7/SaveInta.com_671238190_17949762918134890_5958367193487933225_n.jpg',
    photos: 18,
  },
  {
    id: 'couple8',
    tagline: 'Every Love Has a Story',
    image: '/images/portfolio/Pre-wedd/couple8/SaveInta.com_625773351_17938577871134890_1751544175449092412_n.jpg',
    photos: 10,
  },
  {
    id: 'couple9',
    tagline: 'Together Feels Like Home',
    image: '/images/portfolio/Pre-wedd/couple9/SaveInta.com_613035363_17936037690134890_6558356403310136281_n.jpg',
    photos: 14,
  },
  {
    id: 'couple10',
    tagline: 'A Little More Forever',
    image: '/images/portfolio/Pre-wedd/couple10/SaveInta.com_562935270_17926522581134890_8824318050393285402_n.jpg',
    photos: 17,
  },
  {
    id: 'couple11',
    tagline: 'Where Love Takes Us',
    image: '/images/portfolio/Pre-wedd/couple11/SaveInta.com_600845842_17933326890134890_7982283747418261381_n.jpg',
    photos: 12,
  },
  {
    id: 'sy',
    tagline: 'Just You & Me',
    image: '/images/portfolio/Pre-wedd/S&Y/img7.jpg',
    photos: 11,
  },
  {
    id: 'couple12',
    tagline: 'US',
    image: '/images/portfolio/Pre-wedd/couple12/img.jpg',
    photos: 11,
  },
]

function PreWeddingStoriesPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section
      aria-labelledby="pre-wedding-heading"
      className="min-h-screen bg-[#182219] px-5 pt-36 pb-24 text-[#f5f2ed] md:px-10 md:pt-44 md:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-[10px] tracking-[0.45em] text-[#c4b99f]">
            THE CINE ART
          </p>

          <h1
            id="pre-wedding-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            PRE-WEDDING STORIES
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#c9c8bd]">
            Before the wedding, there is a story of two hearts.
            Beautiful moments, candid emotions and memories captured forever.
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Pre-wedding photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {couples.map((couple, index) => {
            const isActive = activeCard === index
            const isOtherActive = activeCard !== null && !isActive

            return (
              <Link
                key={couple.id}
                to={`/portfolio/pre-wedding/${couple.id}`}
                aria-label={`View ${couple.tagline} pre-wedding photography gallery, ${couple.photos} photos`}
                onMouseEnter={() => setActiveCard(index)}
                onFocus={() => setActiveCard(index)}
                className={`
                  group relative block h-[400px] cursor-pointer overflow-hidden
                  bg-[#263329] transition-all duration-700 ease-out
                  md:h-[460px]
                  ${isActive ? 'z-10 scale-[1.025]' : ''}
                  ${isOtherActive ? 'scale-[0.97] blur-[2px] opacity-50' : ''}
                `}
              >
                <img
                  src={getCloudinaryImageUrl(couple.image)}
                  alt={`${couple.tagline} — pre-wedding photography by The Cine Art`}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`
                    h-full w-full object-cover
                    transition-all duration-700 ease-out
                    ${isActive ? 'scale-110' : 'scale-100'}
                  `}
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/5"
                />

                <div className="absolute right-5 top-5">
                  <span className="border border-white/40 bg-black/30 px-3 py-2 text-[9px] tracking-[0.2em] text-white backdrop-blur-md">
                    {couple.photos} PHOTOS
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="mb-3 text-[9px] tracking-[0.3em] text-[#e0d3b9]">
                    A LOVE STORY
                  </p>

                  <h2 className="font-serif text-2xl tracking-wider md:text-3xl">
                    {couple.tagline}
                  </h2>

                  <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-4">
                    <span className="text-[10px] tracking-[0.2em] text-white/80">
                      VIEW GALLERY
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-lg text-[#e0d3b9] transition-transform duration-500 group-hover:translate-x-2"
                    >
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-16 flex justify-center border-t border-[#e0d3b9]/20 pt-10">
          <Link
            to="/portfolio"
            aria-label="Back to portfolio"
            className="inline-flex items-center gap-3 border border-[#e0d3b9]/60 bg-[#e0d3b9]/10 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#e0d3b9] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e0d3b9] hover:text-[#182219]"
          >
            <span aria-hidden="true" className="text-base">←</span>
            BACK TO PORTFOLIO
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PreWeddingStoriesPage
