import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryImageUrl } from '../../utils/cloudinary'

const events = [
  {
    id: 'birthday',
    name: 'BIRTHDAY CELEBRATION',
    image:
      '/images/portfolio/event/birthday/SaveInta.com_554987308_17925061239134890_5810502217122262417_n.jpg',
    photos: 8,
  },
  {
    id: 'mh',
    name: 'MAKAR SANKRANTI',
    image:
      '/images/portfolio/event/M&H/SaveInta.com_612205249_17935828116134890_6892035177927514448_n.jpg',
    photos: 10,
  },
]

function EventStoriesPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section
      className="min-h-screen bg-[#182219] px-5 pt-36 pb-24 text-[#f5f2ed] md:px-10 md:pt-44 md:pb-24"
      aria-labelledby="event-stories-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-[10px] tracking-[0.45em] text-[#c4b99f]">
            THE CINE ART
          </p>

          <h1
            id="event-stories-heading"
            className="font-[Cinzel_Decorative] text-3xl tracking-widest md:text-5xl"
          >
            BIRTHDAYS  EVENTS
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#c9c8bd]">
            Beautiful celebrations. Unforgettable memories.
            Every special moment captured with emotion and artistry.
          </p>
        </div>

        {/* Focus Slider Cards */}
        <div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2"
          aria-label="Event photography galleries"
          onMouseLeave={() => setActiveCard(null)}
        >
          {events.map((event, index) => {
            const isActive = activeCard === index
            const isOtherActive = activeCard !== null && !isActive

            return (
              <Link
                key={event.id}
                to={`/portfolio/events/${event.id}`}
                aria-label={`View ${event.name} event photography gallery, ${event.photos} photographs`}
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
src={getCloudinaryImageUrl(event.image)}                  alt={`${event.name} photography by The Cine Art`}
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
                    {event.photos} PHOTOS
                  </span>
                </div>

                {/* Event Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="mb-3 text-[9px] tracking-[0.3em] text-[#e0d3b9]">
                    EVENT STORY 0{index + 1}
                  </p>

                  <h2 className="font-serif text-2xl tracking-wider md:text-3xl">
                    {event.name}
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

export default EventStoriesPage
