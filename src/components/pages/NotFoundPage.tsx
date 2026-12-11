
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[85vh] items-center justify-center bg-[#182219] px-6 py-24 text-center">
      <div className="max-w-2xl">
        <p className="mb-6 text-xs uppercase tracking-[0.5em] text-[#c4b99f]">
          The Cine Art
        </p>

        <h1 className="mb-4 font-serif text-8xl text-[#f5f2ed] md:text-9xl">
          404
        </h1>

        <div className="mx-auto mb-8 h-px w-20 bg-[#c4b99f]" />

        <h2 className="mb-4 font-serif text-2xl text-[#f5f2ed] md:text-3xl">
          Lost Beyond the Frame?
        </h2>

        <p className="mx-auto mb-10 max-w-md text-sm leading-7 text-[#c4b99f]/80">
          The page you're looking for doesn't exist or may have been moved.
          Let's take you back to where the stories begin.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center border border-[#c4b99f] px-8 py-4 text-xs uppercase tracking-[0.25em] text-[#f5f2ed] transition-all duration-300 hover:bg-[#c4b99f] hover:text-[#182219]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
