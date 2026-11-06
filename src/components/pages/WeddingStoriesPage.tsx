import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const couples = [
  {
    id: 'ad',
    name: 'A & D',
    image:
      '/images/portfolio/Couple_wedd/A&D/SaveInta.com_652674170_17944410765134890_5780001372552124940_n.jpg',
    photos: 15,
  },
  {
    id: 'as',
    name: 'A & S',
    image: '/images/portfolio/Couple_wedd/A&S/img1.jpg',
    photos: 12,
  },
  {
    id: 'cp',
    name: 'S & P',
    image: '/images/portfolio/Couple_wedd/C&P/img1.jpg',
    photos: 16,
  },
  {
    id: 'rd',
    name: 'S & D',
    image:
      '/images/portfolio/Couple_wedd/R&D/SaveInta.com_655488443_17945492571134890_4652079517541539192_n.jpg',
    photos: 12,
  },
  {
    id: 'rs',
    name: 'R & S',
    image:
      '/images/portfolio/Couple_wedd/R&S/SaveInta.com_640440807_17942709891134890_3009001156064542885_n.jpg',
    photos: 13,
  },
  {
    id: 'sa',
    name: 'H & E',
    image:
      '/images/portfolio/Couple_wedd/S&A/SaveInta.com_656676231_17946692640134890_276720764901498129_n.jpg',
    photos: 16,
  },
  {
    id: 'sn',
    name: 'S & N',
    image:
      '/images/portfolio/Couple_wedd/S&N/SaveInta.com_610562186_17935350615134890_4144424841417763527_n.jpg',
    photos: 7,
  },
]

function WeddingStoriesPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pt-36 pb-24 text-[#f5f2ed] md:px-10 md:pt-44 md:pb-24"
      aria-labelledby="wedding-stories-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-[10px] tracking-[0.45em] text-[#c4b99f]">
            THE CINE ART
          </p>

          <h1
            id="wedding-stories-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            WEDDING STORIES
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#c9c8bd]">
            Seven celebrations. Seven unique love stories.
            Each one captured with emotion and artistry.
          </p>
        </div>

        {/* Focus Slider Cards */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Wedding photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {couples.map((couple, index) => {
            const isActive = activeCard === index
            const isOtherActive = activeCard !== null && !isActive

            return (
              <Link
                key={couple.id}
                to={`/portfolio/weddings/${couple.id}`}
                aria-label={`View wedding photography gallery for ${couple.name}, ${couple.photos} photographs`}
                onMouseEnter={() => setActiveCard(index)}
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
                  alt={`${couple.name} wedding photography story by The Cine Art`}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`
                    h-full w-full object-cover
                    transition-all duration-700 ease-out
                    ${isActive ? 'scale-110' : 'scale-100'}
                  `}
                />

                {/* Cinematic Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/5"
                />

                {/* Photo Count */}
                <div className="absolute right-5 top-5">
                  <span className="border border-white/40 bg-black/30 px-3 py-2 text-[9px] tracking-[0.2em] text-white backdrop-blur-md">
                    {couple.photos} PHOTOS
                  </span>
                </div>

                {/* Couple Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="mb-3 text-[9px] tracking-[0.3em] text-[#e0d3b9]">
                    WEDDING STORY 0{index + 1}
                  </p>

                  <h2 className="font-serif text-3xl tracking-wider md:text-4xl">
                    {couple.name}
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
      </div>

      {/* Back to Portfolio Button */}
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
    </section>
  )
}

export default WeddingStoriesPage
