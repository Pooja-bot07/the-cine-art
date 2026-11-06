import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const engagementStories = [
  {
    id: 'a-s',
    title: 'Forever Starts Here',
    tagline: 'A Promise of Forever',
    image:
      '/images/portfolio/Engagement/A&S/SaveInta.com_708881770_17955685650134890_5726440086620618787_n.jpg',
    photos: 11,
  },
  {
    id: 'couple',
    title: 'A Beautiful Beginning',
    tagline: 'Two Hearts, One Promise',
    image:
      '/images/portfolio/Engagement/couple/SnapReels.Net_604129957_17933829048134890_6580150955015419653_n.jpg',
    photos: 17,
  },
]

export default function EngagementStoriesPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pt-36 pb-24 text-[#f5f2ed] md:px-10 md:pt-44 md:pb-24"
      aria-labelledby="engagement-stories-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-[10px] tracking-[0.45em] text-[#c4b99f]">
            THE CINE ART
          </p>

          <h1
            id="engagement-stories-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            ENGAGEMENT STORIES
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#c9c8bd]">
            Celebrating the beautiful beginning of forever,
            one frame at a time.
          </p>
        </div>

        {/* Focus Slider Cards */}
        <div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2"
          aria-label="Engagement photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {engagementStories.map((story, index) => {
            const isActive = activeCard === index
            const isOtherActive = activeCard !== null && !isActive

            return (
              <Link
                key={story.id}
                to={`/portfolio/engagement/${story.id}`}
                aria-label={`View ${story.title} engagement photography gallery, ${story.photos} photographs`}
                onMouseEnter={() => setActiveCard(index)}
                className={`
                  group relative block h-[520px] cursor-pointer overflow-hidden
                  bg-[#263329] transition-all duration-700 ease-out
                  md:h-[600px]
                  ${isActive ? 'z-10 scale-[1.025]' : ''}
                  ${isOtherActive ? 'scale-[0.97] blur-[2px] opacity-50' : ''}
                `}
              >
                <img
                  src={getCloudinaryImageUrl(story.image)}
                  alt={`${story.title} engagement photography by The Cine Art`}
                  loading="lazy"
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
                    {story.photos} PHOTOS
                  </span>
                </div>

                {/* Engagement Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="mb-3 text-[9px] tracking-[0.3em] text-[#e0d3b9]">
                    ENGAGEMENT STORY 0{index + 1}
                  </p>

                  <h2 className="font-serif text-3xl tracking-wider md:text-4xl">
                    {story.title}
                  </h2>

                  <p className="mt-3 text-sm tracking-wide text-white/75">
                    {story.tagline}
                  </p>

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
