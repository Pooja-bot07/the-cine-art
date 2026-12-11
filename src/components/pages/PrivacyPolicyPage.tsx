
import { Link } from 'react-router-dom'

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#182219] px-6 py-28 text-[#f5f2ed] md:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-[#c4b99f]">
          The Cine Art
        </p>

        <h1 className="mb-6 font-serif text-4xl md:text-6xl">
          Privacy Policy
        </h1>

        <div className="mb-10 h-px w-20 bg-[#c4b99f]" />

        <p className="mb-8 text-sm leading-8 text-[#c4b99f]">
          Your privacy matters to us. This policy explains how The Cine Art
          collects, uses and protects the information you share when
          visiting our website or contacting us.
        </p>

        <div className="space-y-8 text-sm leading-8 text-[#f5f2ed]/80">
          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              1. Information We Collect
            </h2>
            <p>
              When you contact us through our enquiry form, we may collect
              information such as your name, email address, phone number,
              event details and any other information you choose to provide.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              2. How We Use Your Information
            </h2>
            <p>
              We use the information you provide to respond to enquiries,
              discuss photography or cinematography services, understand
              your requirements and communicate with you about your booking.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              3. Information Sharing
            </h2>
            <p>
              We do not sell your personal information. We may share relevant
              information with service providers when necessary to operate
              our website or respond to your enquiry.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              4. Data Security
            </h2>
            <p>
              We take reasonable steps to protect the information shared
              with us. However, no method of online transmission or
              electronic storage can be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              5. Cookies
            </h2>
            <p>
              Our website may use cookies or similar technologies to support
              website functionality and understand website usage. Any
              analytics or third-party tracking tools used will be subject
              to their applicable privacy practices.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              6. Your Choices
            </h2>
            <p>
              You may contact us to ask about the personal information you
              have shared, request corrections or ask us to delete
              information where applicable.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-[#f5f2ed]">
              7. Contact Us
            </h2>
            <p>
              For privacy-related questions, contact The Cine Art:
            </p>
            <p className="mt-3">
              Email:{' '}
              <a
                href="mailto:gana2000mamid@gmail.com"
                className="text-[#c4b99f] underline"
              >
                gana2000mamid@gmail.com
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12 border-t border-[#c4b99f]/20 pt-6 text-xs text-[#c4b99f]/60">
          Last updated: December 2026
        </p>

        <Link
          to="/"
          className="mt-8 inline-block text-xs uppercase tracking-[0.25em] text-[#c4b99f] transition hover:text-[#f5f2ed]"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  )
}
