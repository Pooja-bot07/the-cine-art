import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const modelStories = [
  {
    id: 'model-2',
    title: 'SHRUTII',
    tagline: 'Confidence in Every Frame',
    image:
      '/images/portfolio/model/model_2/SaveInta.com_535202861_17920115949134890_2611934453728087076_n.jpg',
    photos: 7,
  },
  {
    id: 'model-1',
    title: '',
    tagline: 'A Portrait of Elegance',
    image:
      '/images/portfolio/model/New folder/SnapReels.Net_874101164_17978988462134890_3141441428353126039_n.jpg',
    photos: 8,
  },
]

export default function ModelStoriesPage() {
  const [activeCard, setActiveCard] = useState<string | null>(null)

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pb-24 pt-48 text-[#f5f2ed] md:px-10 md:pt-52"
      aria-labelledby="model-portfolio-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-5 text-xs tracking-[0.45em] text-[#e0d3b9]">
            THE CINE ART
          </p>

          <h1
            id="model-portfolio-heading"
            className="font-serif text-4xl tracking-wider md:text-6xl"
          >
            MODEL PORTFOLIO
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/65">
            A collection of personalities, expressions and moments captured
            through the art of portrait photography.
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-8 h-px w-20 bg-[#e0d3b9]/60"
          />
        </div>

        <div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2"
          aria-label="Model photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {modelStories.map((story, index) => {
            const isActive = activeCard === story.id
            const hasActiveCard = activeCard !== null

            return (
              <Link
                key={story.id}
                to={`/portfolio/model/${story.id}`}
                aria-label={`View model photography gallery ${index + 1}, ${story.tagline}, ${story.photos} photographs`}
                onMouseEnter={() => setActiveCard(story.id)}
                className={`group relative block h-[520px] overflow-hidden bg-[#263329] transition-all duration-700 ease-out md:h-[600px] ${
                  isActive
                    ? 'scale-[1.025]'
                    : hasActiveCard
                      ? 'scale-[0.97] blur-[2px] opacity-50'
                      : 'scale-100'
                }`}
              >
                <img
                  src={getCloudinaryImageUrl(story.image)}
                  alt={
                    story.title
                      ? `${story.title}, model photography by The Cine Art`
                      : `${story.tagline}, model portrait photography by The Cine Art`
                  }
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5"
                />

                <div className="absolute left-6 top-6 border border-white/40 bg-black/20 px-4 py-2 backdrop-blur-sm">
                  <span className="text-[10px] tracking-[0.2em] text-white">
                    {String(index + 1).padStart(2, '0')} / 02
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                  <p className="mb-4 text-[9px] tracking-[0.3em] text-[#e0d3b9]">
                    THE CINE ART COLLECTION
                  </p>

                  <h2 className="font-serif text-3xl tracking-wide text-white md:text-4xl">
                    {story.title}
                  </h2>

                  <p className="mt-3 font-serif text-sm text-[#e0d3b9] md:text-base">
                    {story.tagline}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/30 pt-5">
                    <span className="text-[10px] tracking-[0.2em] text-white/80">
                      {story.photos} PHOTOGRAPHS
                    </span>

                    <span className="text-[10px] tracking-[0.25em] text-white transition-colors group-hover:text-[#e0d3b9]">
                      VIEW GALLERY
                      <span aria-hidden="true"> ↗</span>
                    </span>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-5 border border-white/0 transition-all duration-700 group-hover:inset-8 group-hover:border-white/30"
                />
              </Link>
            )
          })}
        </div>

        <div className="mt-20 text-center">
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
  )
}
