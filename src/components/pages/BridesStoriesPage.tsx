import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const weddingStories = [
  {
    id: 'bride_1',
    title: 'BRIDE 01',
    tagline: 'A Day to Remember',
    image:
      '/images/portfolio/Wedding/bride_1/SaveInta.com_556496336_17925051762134890_4080383972394412949_n.jpg',
    photos: 4,
  },
  {
    id: 'bride_2',
    title: 'PRACHI',
    tagline: 'Elegance in Every Detail',
    image:
      '/images/portfolio/Wedding/bride_2/SaveInta.com_599510944_17933049858134890_1099731153275513292_n.jpg',
    photos: 8,
  },
  {
    id: 'bride_3',
    title: 'SHRUTIKA',
    tagline: 'The Beginning of Forever',
    image:
      '/images/portfolio/Wedding/bride_3/SaveInta.com_620876066_17937469500134890_5746498032453581198_n.jpg',
    photos: 7,
  },
  {
    id: 'bride_4',
    title: 'SHRUTIKA',
    tagline: 'Grace and Tradition',
    image:
      '/images/portfolio/Wedding/bride_4/SaveInta.com_694131063_17952404889134890_3298276632103285865_n.jpg',
    photos: 4,
  },
  {
    id: 'bride_5',
    title: 'PRACHI',
    tagline: 'A Beautiful Celebration',
    image:
      '/images/portfolio/Wedding/bride_5/SaveInta.com_741475511_17961893169134890_6472219463817289960_n.jpg',
    photos: 7,
  },
  {
    id: 'bride_6',
    title: 'DAMINI',
    tagline: 'Moments Made Timeless',
    image:
      '/images/portfolio/Wedding/bride_6/SaveInta.com_657726630_17945492613134890_3133875894707972541_n.jpg',
    photos: 3,
  },
  {
    id: 'bride_7',
    title: 'SHRUTIKA',
    tagline: 'A Story of Love',
    image:
      '/images/portfolio/Wedding/bride_7/SaveInta.com_642944609_17942710023134890_5509045371108989587_n.jpg',
    photos: 3,
  },
]

export default function WeddingStoriesPage() {
  const [activeCard, setActiveCard] = useState<string | null>(null)

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pt-36 pb-24 text-[#f5f2ed] md:px-10 md:pt-44 md:pb-24"
      aria-labelledby="bridal-stories-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-4 font-[Raleway] text-xs tracking-[0.4em] text-[#e0d3b9]">
            THE CINE ART
          </p>

          <h1
            id="bridal-stories-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            Bridal Grace
          </h1>

          <p className="mt-5 font-[Raleway] text-sm tracking-wider text-[#e0d3b9]/70">
            Every wedding holds a beautiful story.
          </p>
        </div>

        <div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2"
          aria-label="Bridal photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {weddingStories.map((story) => {
            const isActive = activeCard === story.id
            const hasActiveCard = activeCard !== null

            return (
              <Link
                key={story.id}
                to={`/portfolio/brides/${story.id}`}
                aria-label={`View ${story.title} bridal photography gallery: ${story.tagline}, ${story.photos} photographs`}
                onMouseEnter={() => setActiveCard(story.id)}
                className="group relative block h-[520px] overflow-hidden bg-black transition-all duration-500 ease-out md:h-[600px]"
                style={{
                  transform: isActive
                    ? 'scale(1.025)'
                    : hasActiveCard
                      ? 'scale(0.97)'
                      : 'scale(1)',
                  filter:
                    hasActiveCard && !isActive
                      ? 'blur(2px)'
                      : 'blur(0px)',
                  opacity: hasActiveCard && !isActive ? 0.5 : 1,
                }}
              >
                <img
                  src={getCloudinaryImageUrl(story.image)}
                  alt={`${story.title} bridal photography by The Cine Art — ${story.tagline}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10"
                />

                <div className="absolute right-6 top-6 border border-white/40 px-4 py-2 font-[Raleway] text-xs tracking-widest">
                  {story.photos} PHOTOS
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 text-center">
                  <h2 className="font-[Cinzel_Decorative] text-2xl tracking-widest md:text-3xl">
                    {story.title}
                  </h2>

                  <p className="mt-3 font-[Raleway] text-sm tracking-wider text-[#e0d3b9]">
                    {story.tagline}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-7 inline-block border border-[#e0d3b9] px-7 py-3 font-[Raleway] text-xs tracking-[0.25em] transition-colors duration-300 group-hover:bg-[#e0d3b9] group-hover:text-[#182219]"
                  >
                    VIEW GALLERY
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/portfolio"
            aria-label="Back to portfolio"
            className="inline-block border border-[#e0d3b9]/60 px-8 py-3 font-[Raleway] text-xs tracking-[0.25em] text-[#e0d3b9] transition-all duration-300 hover:bg-[#e0d3b9] hover:text-[#182219]"
          >
            BACK TO PORTFOLIO
          </Link>
        </div>
      </div>
    </section>
  )
}
