import FloatingWhatsApp from './components/ui/FloatingWhatsApp'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import CustomCursor from './components/CustomCursor'
import LogoIntro from './components/animations/LogoIntro'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
// Lazy-loaded pages
const PortfolioPage = lazy(() => import('./components/pages/PortfolioPage'))
const WeddingStoriesPage = lazy(() => import('./components/pages/WeddingStoriesPage'))
const WeddingGalleryPage = lazy(() => import('./components/pages/WeddingGalleryPage'))
const PreWeddingStoriesPage = lazy(() => import('./components/pages/PreWeddingStoriesPage'))
const PreWeddingGalleryPage = lazy(() => import('./components/pages/PreWeddingGalleryPage'))
const CouplePhotographyGalleryPage = lazy(() => import('./components/pages/CouplePhotographyGalleryPage'))
const EngagementStoriesPage = lazy(() => import('./components/pages/EngagementStoriesPage'))
const EngagementGalleryPage = lazy(() => import('./components/pages/EngagementGalleryPage'))
const EventStoriesPage = lazy(() => import('./components/pages/EventStoriesPage'))
const EventGalleryPage = lazy(() => import('./components/pages/EventGalleryPage'))
const MaternityGalleryPage = lazy(() => import('./components/pages/MaternityGalleryPage'))
const ModelStoriesPage = lazy(() => import('./components/pages/ModelStoriesPage'))
const ModelGalleryPage = lazy(() => import('./components/pages/ModelGalleryPage'))
const BridesStoriesPage = lazy(() => import('./components/pages/BridesStoriesPage'))
const BridesGalleryPage = lazy(() => import('./components/pages/BridesGalleryPage'))
const FilmsPage = lazy(() => import('./components/pages/FilmsPage'))
const AboutPage = lazy(() => import('./components/pages/AboutPage'))
const TestimonialsPage = lazy(() => import('./components/pages/TestimonialsPage'))
const ContactPage = lazy(() => import('./components/pages/ContactPage'))
const NotFoundPage = lazy(() => import('./components/pages/NotFoundPage'))
const PrivacyPolicyPage = lazy(() => import('./components/pages/PrivacyPolicyPage'))

// SEO information for each page
const seoData: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'The Cine Art | Wedding & Professional Photography',
    description:
      'The Cine Art captures weddings, pre-wedding stories, engagements, maternity, events and portraits through photography and cinematic films.',
  },
  '/about': {
    title: 'About Us | The Cine Art',
    description:
      'Discover The Cine Art and our approach to capturing meaningful moments through photography and cinematic storytelling.',
  },
  '/portfolio': {
    title: 'Photography Portfolio | The Cine Art',
    description:
      'Explore The Cine Art photography portfolio featuring weddings, pre-wedding shoots, engagements, celebrations and portraits.',
  },
  '/films': {
    title: 'Cinematic Films & Wedding Videos | The Cine Art',
    description:
      'Explore cinematic wedding films, pre-wedding videos, engagement stories and celebration films by The Cine Art.',
  },
  '/testimonials': {
    title: 'Client Testimonials | The Cine Art',
    description:
      'Read client experiences and stories about working with The Cine Art for photography and cinematic films.',
  },
  '/contact': {
    title: 'Contact | Book a Photography Session | The Cine Art',
    description:
      'Get in touch with The Cine Art to discuss wedding photography, pre-wedding shoots, events, portraits and film enquiries.',
  },
  '/privacy-policy': {
  title: 'Privacy Policy | The Cine Art',
  description:
    'Learn how The Cine Art collects, uses and protects personal information shared through our photography website.',
},
  '/portfolio/weddings': {
    title: 'Wedding Photography Stories | The Cine Art',
    description:
      'Explore wedding photography stories capturing ceremonies, emotions, celebrations and unforgettable wedding moments.',
  },
  '/portfolio/pre-wedding': {
    title: 'Pre-Wedding Photography | The Cine Art',
    description:
      'Explore pre-wedding photography stories featuring couples, romantic moments and creative photoshoot experiences.',
  },
  '/portfolio/couple-photography': {
    title: 'Couple Photography | The Cine Art',
    description:
      'Discover couple photography by The Cine Art, capturing connection, personality and meaningful moments.',
  },
  '/portfolio/engagement': {
    title: 'Engagement Photography | The Cine Art',
    description:
      'Explore engagement photography stories and celebrations captured by The Cine Art.',
  },
  '/portfolio/events': {
    title: 'Event Photography | The Cine Art',
    description:
      'Explore event photography covering celebrations, special occasions and memorable gatherings.',
  },
  '/portfolio/maternity': {
    title: 'Maternity Photography | The Cine Art',
    description:
      'Discover maternity photography celebrating motherhood, beautiful moments and the journey to parenthood.',
  },
  '/portfolio/model': {
    title: 'Model & Portrait Photography | The Cine Art',
    description:
      'Explore model photography and portrait sessions showcasing individual style, expression and personality.',
  },
  '/portfolio/brides': {
    title: 'Bridal Photography | The Cine Art',
    description:
      'Explore bridal photography capturing wedding looks, details, emotions and beautiful bridal moments.',
  },
}


function getSeoDetails(pathname: string) {
  if (seoData[pathname]) {
    return seoData[pathname]
  }

  if (/^\/portfolio\/weddings\/[^/]+$/.test(pathname)) {
    return {
      title: 'Wedding Gallery | The Cine Art',
      description:
        'View a wedding photography gallery by The Cine Art, capturing special moments and celebrations.',
    }
  }

  if (/^\/portfolio\/pre-wedding\/[^/]+$/.test(pathname)) {
    return {
      title: 'Pre-Wedding Gallery | The Cine Art',
      description:
        'View a pre-wedding photography story by The Cine Art, featuring beautiful moments and couple portraits.',
    }
  }

  if (/^\/portfolio\/engagement\/[^/]+$/.test(pathname)) {
    return {
      title: 'Engagement Gallery | The Cine Art',
      description:
        'View engagement photography moments and celebration stories captured by The Cine Art.',
    }
  }

  if (/^\/portfolio\/events\/[^/]+$/.test(pathname)) {
    return {
      title: 'Event Gallery | The Cine Art',
      description:
        'View event photography capturing special celebrations and memorable occasions.',
    }
  }

  if (/^\/portfolio\/model\/[^/]+$/.test(pathname)) {
    return {
      title: 'Model Photography Gallery | The Cine Art',
      description:
        'Explore a model photography gallery featuring portraits, expressions and creative photography.',
    }
  }

  if (/^\/portfolio\/brides\/[^/]+$/.test(pathname)) {
    return {
      title: 'Bridal Photography Gallery | The Cine Art',
      description:
        'Explore bridal portraits and wedding moments captured by The Cine Art.',
    }
  }

  return {
    title: '404 - Page Not Found | The Cine Art',
    description:
      'The page you are looking for does not exist or may have been moved. Visit The Cine Art homepage to explore our photography and cinematic films.',
  }
}

function SEOManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = getSeoDetails(pathname)

    document.title = title

    const updateMeta = (
      attribute: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    const socialImage = `${window.location.origin}${import.meta.env.BASE_URL}og-image.png`

    updateMeta('name', 'description', description)

    updateMeta('property', 'og:type', 'website')
    updateMeta('property', 'og:site_name', 'The Cine Art')
    updateMeta('property', 'og:title', title)
    updateMeta('property', 'og:description', description)
    updateMeta('property', 'og:image', socialImage)

    updateMeta('name', 'twitter:card', 'summary_large_image')
    updateMeta('name', 'twitter:title', title)
    updateMeta('name', 'twitter:description', description)
    updateMeta('name', 'twitter:image', socialImage)
  }, [pathname])

  return null
}


function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    })
  }, [pathname])

  return null
}

function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <>
      <Hero introComplete={introComplete} />

      {!introComplete && (
        <LogoIntro onComplete={handleIntroComplete} />
      )}
    </>
  )
}

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#182219]">
      <div className="text-center">
        <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border border-[#c5a77b]/30 border-t-[#c5a77b]" />
        <p className="text-xs uppercase tracking-[0.3em] text-[#c5a77b]">
          Loading
        </p>
      </div>
    </div>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-[#182219] text-[#f5f2ed]">
      <SEOManager />
        <CustomCursor />
      <ScrollToTop />

     <Navbar />

<FloatingWhatsApp />

<Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/films" element={<FilmsPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/portfolio/weddings" element={<WeddingStoriesPage />} />
          <Route
            path="/portfolio/weddings/:coupleId"
            element={<WeddingGalleryPage />}
          />

          <Route
            path="/portfolio/pre-wedding"
            element={<PreWeddingStoriesPage />}
          />
          <Route
            path="/portfolio/pre-wedding/:coupleId"
            element={<PreWeddingGalleryPage />}
          />

          <Route
            path="/portfolio/couple-photography"
            element={<CouplePhotographyGalleryPage />}
          />

          <Route
            path="/portfolio/engagement"
            element={<EngagementStoriesPage />}
          />
          <Route
            path="/portfolio/engagement/:coupleId"
            element={<EngagementGalleryPage />}
          />

          <Route path="/portfolio/events" element={<EventStoriesPage />} />
          <Route
            path="/portfolio/events/:eventId"
            element={<EventGalleryPage />}
          />

          <Route path="/portfolio/maternity" element={<MaternityGalleryPage />} />

          <Route path="/portfolio/model" element={<ModelStoriesPage />} />
          <Route
            path="/portfolio/model/:modelId"
            element={<ModelGalleryPage />}
          />

          <Route path="/portfolio/brides" element={<BridesStoriesPage />} />
          <Route
            path="/portfolio/brides/:brideId"
            element={<BridesGalleryPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default App
