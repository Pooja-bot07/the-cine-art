import {
  useLayoutEffect,
  useRef,
  useState,
  useEffect,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getCloudinaryImageUrl } from "../../utils/cloudinary";
import {
  WhatsAppIcon,
  InstagramIcon,
  GmailIcon,
} from '../ui/BrandIcons'
gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    src: "/images/portfolio/Couple_wedd/A&S/img3.jpg",
    alt: "Couple captured during a cinematic wedding photoshoot",
    position: "left",
  },
  {
    src: "/images/portfolio/Wedding/bride_4/SaveInta.com_689222945_17952404910134890_3075026626041091547_n.jpg",
    alt: "Bridal portrait photography by The Cine Art",
    position: "right",
  },
  {
    src: "/images/portfolio/Couple_photos/im.jpg",
    alt: "Wedding couple photography",
    position: "left",
  },
  {
    src: "/images/portfolio/event/celebration.jpg",
    alt: "Special celebration and event photography",
    position: "right",
  },
  {
    src: "/images/portfolio/event/image-1.jpg",
    alt: "Event moments documented by The Cine Art",
    position: "left",
  },
  {
    src: "/images/portfolio/Engagement/couple/SnapReels.Net_604236413_17933829030134890_5006013920969610709_n.jpg",
    alt: "Engagement couple photography",
    position: "right",
  },
];

const storyText =
  "At The Cine Art, photographer and filmmaker Ganesh Mamid captures weddings, engagements, portraits and celebrations through artistry, storytelling and emotion. Based in Pune and Mumbai, he works across Maharashtra, creating photographs and cinematic films that preserve the feeling of every occasion and turn meaningful moments into lasting memories.";

const storyWords = storyText.split(" ");

const services = [
  {
    title: "Wedding Photography",
    description:
      "Wedding photography that preserves the emotions, traditions, details and unforgettable moments of your celebration, from the first rituals to the final memories.",
    image: "/images/portfolio/Couple_wedd/C&P/img1.jpg",
  },
  {
    title: "Pre-Wedding Photography",
    description:
      "Creative pre-wedding photoshoots that tell your story through natural moments, beautiful locations and thoughtful compositions.",
    image:
      "/images/portfolio/Pre-wedd/couple7/SaveInta.com_671238190_17949762918134890_5958367193487933225_n.jpg",
  },
  {
    title: "Cinematic Wedding Films",
    description:
      "Cinematic wedding films crafted with movement, sound and emotion, bringing the atmosphere and story of your celebration back to life.",
    image: "/images/portfolio/Pre-wedd/img.jpg",
  },
  {
    title: "Engagement Photography",
    description:
      "Intimate engagement portraits capturing the connection, excitement and beginning of your journey together.",
    image: "/images/portfolio/Engagement/img2.jpg",
  },
  {
    title: "Maternity Photography",
    description:
      "Timeless maternity portraits celebrating the beauty, anticipation and emotion of motherhood and a growing family.",
    image: "/images/portfolio/maternity/maternity.jpg",
  },
  {
    title: "Events & Celebrations",
    description:
      "Professional event photography documenting meaningful details, candid interactions and memorable moments at your celebrations.",
    image:
      "/images/portfolio/event/M&H/SaveInta.com_612205249_17935828116134890_6892035177927514448_n.jpg",
  },

  {
    title: "Model Photography",
    description:
      "Creative model photoshoots for portfolios and personal projects, with an emphasis on expression, styling, composition and visual storytelling.",
    image:
      "/images/portfolio/model/New folder/SnapReels.Net_877579143_17978988369134890_2812739786334931385_n.jpg",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);

  // Automatically change the service every 5 seconds.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveService((current) => (current + 1) % services.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousService = () => {
    setActiveService(
      (current) => (current - 1 + services.length) % services.length
    );
  };

  const showNextService = () => {
    setActiveService((current) => (current + 1) % services.length);
  };

  // Cinematic scroll storytelling animation.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = pageRef.current?.querySelector(
        ".about-story-section"
      );

      if (!section) return;

      const words = gsap.utils.toArray<HTMLElement>(
        ".story-word",
        section
      );

      const photos = gsap.utils.toArray<HTMLElement>(
        ".about-floating-photo",
        section
      );

      const finalImage = section.querySelector<HTMLElement>(
        ".about-final-image"
      );

      if (!words.length || !photos.length || !finalImage) return;

      const wordsPerImage = Math.ceil(words.length / photos.length);
      const wordDuration = 0.14;

      gsap.set(words, {
        color: "rgba(245,242,237,0.22)",
        fontWeight: 300,
      });

      gsap.set(photos, {
        yPercent: 130,
        opacity: 0,
        scale: 0.92,
      });

      gsap.set(finalImage, {
        yPercent: 110,
        opacity: 0,
        scale: 0.92,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      words.forEach((word, index) => {
        const wordStart = index * wordDuration;

        timeline.to(
          word,
          {
            color: "#f5f2ed",
            fontWeight: 700,
            duration: wordDuration,
            ease: "none",
          },
          wordStart
        );

        const imageIndex = Math.floor(index / wordsPerImage);
        const image = photos[imageIndex];

        if (index % wordsPerImage === 0 && image) {
          timeline.to(
            image,
            {
              yPercent: 0,
              opacity: 1,
              scale: 1,
              duration: 0.65,
              ease: "power2.out",
            },
            wordStart
          );
        }

        if (
          (index + 1) % wordsPerImage === 0 ||
          index === words.length - 1
        ) {
          if (image) {
            const groupEnd = wordStart + wordDuration + 0.45;

            timeline.to(
              image,
              {
                yPercent: -120,
                opacity: 0,
                scale: 0.96,
                duration: 0.65,
                ease: "power2.in",
              },
              groupEnd
            );
          }
        }
      });

      const finalStart = words.length * wordDuration + 1;

      timeline.to(
        finalImage,
        {
          yPercent: 0,
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power3.out",
        },
        finalStart
      );

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#182219] text-[#f5f2ed]"
    >
      {/* CINEMATIC SCROLL STORY */}
      <section
        className="about-story-section relative h-[900vh]"
        aria-label="About The Cine Art photography"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-5 pt-28 pb-8 md:px-12 md:pt-36">

          {/* CENTRE STORY CONTENT */}
          <div className="pointer-events-none relative z-30 mx-auto mt-16 w-full max-w-4xl text-center md:mt-20">
            <p className="mb-6 text-[10px] tracking-[0.4em] text-[#c4b99f] md:mb-8 md:text-xs">
              THE ART OF STORYTELLING
            </p>

            <h1 className="mb-6 font-serif text-3xl leading-tight md:mb-7 md:text-6xl lg:text-7xl">
              We don't just
              <br />
              <span className="italic text-[#c4b99f]">
                capture moments.
              </span>
            </h1>

            <p className="story-paragraph mx-auto max-w-3xl text-sm leading-[2.1] md:text-lg md:leading-[2.2]">
              {storyWords.map((word, index) => (
                <span
                  key={index}
                  className="story-word inline-block"
                >
                  {word}&nbsp;
                </span>
              ))}
            </p>

            <p className="mt-6 font-serif text-lg italic text-[#c4b99f] md:mt-8 md:text-2xl">
              More than moments. Stories worth remembering.
            </p>
          </div>

          {/* SIX SIDE IMAGES */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`about-floating-photo absolute top-1/2 w-[25%] max-w-[170px] -translate-y-1/2 md:w-[23%] md:max-w-[340px] ${
                  image.position === "left"
                    ? "left-[2%] md:left-[5%]"
                    : "right-[2%] md:right-[5%]"
                }`}
              >
                <div className="overflow-hidden rounded-sm border border-white/10 bg-[#263329] p-1.5 shadow-2xl md:p-2">
                  <img
                    src={getCloudinaryImageUrl(image.src)}
                    alt={image.alt}
                    className="aspect-[4/5] w-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* FINAL LARGE IMAGE */}
          <div className="about-final-image pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-[#182219] p-5 md:p-12">
            <div className="h-full w-full max-w-6xl overflow-hidden rounded-sm border border-white/10 p-2 shadow-2xl md:p-3">
              <img
                src={getCloudinaryImageUrl("/images/portfolio/Engagement/img.jpg")}
                alt="Cinematic engagement photography by The Cine Art"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PHOTOGRAPHY AND FILMMAKING SERVICES */}
      <section
        className="relative z-30 bg-[#182219] px-5 py-20 md:px-12 md:py-28"
        aria-label="Photography and filmmaking services"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT: SERVICE INTRODUCTION */}
          <div>
            <p className="mb-7 inline-flex rounded-full border border-white/15 px-5 py-2 text-[10px] tracking-[0.3em] text-[#c4b99f]">
              PHOTOGRAPHY & CINEMATOGRAPHY
            </p>

            <h2 className="font-serif text-5xl leading-[1.1] md:text-7xl">
              How can I
              <br />
              <span className="italic text-[#c4b99f]">
                help you?
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-sm leading-8 text-white/60 md:text-base">
              The Cine Art offers wedding photography, pre-wedding
              photoshoots, cinematic wedding films, engagement and
              maternity photography, event coverage, portraits and
              model photoshoots. Every frame is thoughtfully created
              to preserve the emotions, details and stories that make
              your moments unforgettable.
            </p>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/60 md:text-base">
              Led by photographer and filmmaker Ganesh Mamid, The
              Cine Art is based in Pune and Mumbai and serves clients
              across Maharashtra.
            </p>

            <div className="mt-10">
              <p className="mb-5 text-sm text-white/90">
                Every experience includes:
              </p>

              <ul className="space-y-4 text-sm text-white/65">
                {[
                  "Professional editing and colour grading",
                  "Carefully selected and edited photographs",
                  "Creative visual storytelling",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c4b99f]/15 text-xs text-[#c4b99f]">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/portfolio"
              className="mt-12 inline-flex items-center justify-center rounded-full bg-[#f5f2ed] px-9 py-4 text-sm font-medium text-[#182219] transition-all duration-300 hover:scale-[1.03] hover:bg-[#c4b99f]"
            >
              View Portfolio
              <span className="ml-3">↗</span>
            </Link>
          </div>

          {/* RIGHT: SERVICE IMAGE CAROUSEL */}
          <div className="relative min-w-0">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl md:p-5">

              {/* IMAGE */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#263329]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={services[activeService].image}
                    src={getCloudinaryImageUrl(services[activeService].image)}
                    alt={`${services[activeService].title} by The Cine Art in Pune and Maharashtra`}
                    initial={{
                      opacity: 0,
                      scale: 1.06,
                      x: 25,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.97,
                      x: -20,
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 text-[9px] tracking-[0.35em] text-white/80">
                  THE CINE ART
                </div>

                <div className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] tracking-widest text-white backdrop-blur-md">
                  {String(activeService + 1).padStart(2, "0")} /{" "}
                  {String(services.length).padStart(2, "0")}
                </div>
              </div>

              {/* SERVICE TITLE AND DESCRIPTION */}
              <div className="flex min-h-[145px] flex-col justify-center pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={services[activeService].title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h3 className="font-serif text-2xl text-[#f5f2ed] md:text-3xl">
                      {services[activeService].title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
                      {services[activeService].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* CAROUSEL CONTROLS */}
            <div className="mt-6 flex items-center justify-between">
              <p className="text-[9px] tracking-[0.3em] text-white/35">
                EXPLORE OUR SERVICES
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label="Previous service"
                  onClick={showPreviousService}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl text-white transition-all duration-300 hover:border-[#c4b99f] hover:bg-[#c4b99f] hover:text-[#182219]"
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next service"
                  onClick={showNextService}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl text-white transition-all duration-300 hover:border-[#c4b99f] hover:bg-[#c4b99f] hover:text-[#182219]"
                >
                  →
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* WEDDING PACKAGE */}
      <section
        className="relative z-30 overflow-hidden bg-[#202D23] px-5 py-20 md:px-12 md:py-28"
        aria-label="Wedding photography and cinematography package"
      >
        <div className="mx-auto max-w-7xl">
          {/* SECTION INTRO */}
          <div className="mb-14 text-center">
            <p className="mb-5 text-[10px] tracking-[0.4em] text-[#C4B99F] md:text-xs">
              YOUR STORY, BEAUTIFULLY CAPTURED
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl lg:text-7xl">
              Wedding <span className="italic text-[#C4B99F]">Package</span>
            </h2>

            <p className="mt-5 text-xs tracking-[0.3em] text-white/55 md:text-sm">
              PHOTOGRAPHY & CINEMATOGRAPHY
            </p>
          </div>

          {/* PACKAGE CONTENT */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* WEDDING IMAGE */}
            <div className="group relative overflow-hidden rounded-sm border border-white/10 p-2">
              <div className="aspect-[4/5] overflow-hidden md:aspect-[5/4]">
                <img
                  src={getCloudinaryImageUrl(
                    "/images/portfolio/Couple_wedd/A&S/img3.jpg"
                  )}
                  alt="Wedding couple captured by The Cine Art"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="pointer-events-none absolute inset-2 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <p className="absolute bottom-7 left-7 text-[10px] tracking-[0.35em] text-white">
                THE CINE ART — WEDDING STORIES
              </p>
            </div>

            {/* PACKAGE DETAILS */}
            <div>
              <p className="mb-8 font-serif text-2xl italic text-[#C4B99F] md:text-3xl">
                Every detail. Every emotion. Every timeless moment.
              </p>

              <ul className="space-y-5">
                {[
                  "Professional Wedding Shoot",
                  "Creative Photography",
                  "Cinematic Wedding Films",
                  "Traditional Wedding Moments",
                  "Couple Portraits",
                  "Candid Moments",
                  "Professional Photo & Video Editing",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-white/10 pb-4 text-sm text-white/75 md:text-base"
                  >
                    <span className="font-serif text-xs text-[#C4B99F]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* PRICING NOTE */}
              <p className="mt-8 max-w-lg text-xs leading-7 text-white/45 md:text-sm">
                Final pricing depends on event duration, location, and
                customized requirements.
              </p>

              {/* BOOKING CTA */}
              <Link
                to="/contact"
                className="mt-9 inline-flex items-center gap-5 rounded-full bg-[#F5F2ED] px-8 py-4 text-xs font-medium tracking-widest text-[#182219] transition-all duration-300 hover:scale-[1.03] hover:bg-[#C4B99F]"
              >
                BOOK YOUR DATE
                <span className="text-lg">↗</span>
              </Link>

              <p className="mt-8 font-serif text-lg italic text-[#C4B99F]">
                Let's create something timeless together.
              </p>

              <p className="mt-6 text-[10px] tracking-[0.3em] text-white/40">
                THE CINE ART
              </p>
              <p className="mt-2 text-xs tracking-wide text-white/55">
                Capturing Moments. Creating Memories.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* CLOSING NAVIGATION AND FOOTER */}
      <section className="relative z-30 w-full bg-[#182219]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 pt-16 pb-4 md:gap-10 md:px-12 md:pt-24 md:pb-5">
          {/* Previous Page - HOME */}
          <Link
            to="/"
            className="group flex items-center gap-3 border-t border-[#e0d3b9]/30 py-5 text-[#e0d3b9] transition-all duration-500 hover:border-[#e0d3b9] md:gap-5 md:py-7"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0d3b9]/50 transition-all duration-500 group-hover:-translate-x-1 group-hover:bg-[#e0d3b9] group-hover:text-[#182219] md:h-12 md:w-12">
              <span className="text-lg transition-transform duration-500 group-hover:-translate-x-1">
                ←
              </span>
            </span>

            <span className="min-w-0">
              <span className="block text-[8px] tracking-[0.2em] text-[#c4b99f] md:text-[10px] md:tracking-[0.3em]">
                PREVIOUS PAGE
              </span>

              <span className="mt-2 block font-serif text-base tracking-wide transition-colors duration-500 group-hover:text-white md:text-2xl">
                HOME
              </span>
            </span>
          </Link>

          {/* Next Page - PORTFOLIO */}
          <Link
            to="/portfolio"
            className="group flex items-center justify-end gap-3 border-t border-[#e0d3b9]/30 py-5 text-right text-[#e0d3b9] transition-all duration-500 hover:border-[#e0d3b9] md:gap-5 md:py-7"
          >
            <span className="min-w-0">
              <span className="block text-[8px] tracking-[0.2em] text-[#c4b99f] md:text-[10px] md:tracking-[0.3em]">
                UP NEXT
              </span>

              <span className="mt-2 block font-serif text-base tracking-wide transition-colors duration-500 group-hover:text-white md:text-2xl">
                PORTFOLIO
              </span>
            </span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0d3b9]/50 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[#e0d3b9] group-hover:text-[#182219] md:h-12 md:w-12">
              <span className="text-lg transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </div>

{/* COMPACT PREMIUM FOOTER */}
<footer className="border-t border-[#C4B99F]/20 bg-[#182219] px-5 py-7 md:px-12 md:py-9">
  <div className="mx-auto flex max-w-7xl flex-col items-center text-center">

    {/* BRAND */}
    <h2 className="font-['Cinzel_Decorative'] text-lg tracking-[0.22em] text-[#C4B99F] md:text-xl">
      THE CINE ART
    </h2>

   <div className="mt-5 flex items-center justify-center gap-7 md:gap-8">

  <a
    href="https://wa.me/919022727438"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
  >
    <WhatsAppIcon size={28} />
  </a>

  <a
    href="https://www.instagram.com/thecine_art_/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
  >
    <InstagramIcon size={28} />
  </a>

  <a
    href="mailto:gana2000mamid@gmail.com"
    aria-label="Email"
    className="transition-all duration-300 hover:-translate-y-1 hover:scale-110"
  >
    <GmailIcon size={30} />
  </a>

</div>

{/* PRIVACY POLICY */}
<Link
  to="/privacy-policy"
  className="mt-5 text-[9px] tracking-[0.18em] text-[#C4B99F]/70 transition-colors duration-300 hover:text-[#F5F2ED] md:text-[10px]"
>
  PRIVACY POLICY
</Link>

{/* COPYRIGHT */}
<p className="mt-4 text-[8px] tracking-[0.16em] text-[#F5F2ED]/40 md:text-[9px]">
  TCA © 2026 — ALL RIGHTS RESERVED
</p>


    {/* DEVELOPER CREDIT */}
    <a
      href="https://pooja-bot07.github.io/pooja-portfolio/"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 text-[9px] font-semibold tracking-[0.13em] text-[#C4B99F]/75 transition-colors duration-300 hover:text-[#F5F2ED] md:text-[10px]"
    >
      DESIGNED &amp; DEVELOPED BY POOJA
    </a>

  </div>
</footer>
      </section>
    </main>
  );
}
