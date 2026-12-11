
import { WhatsAppIcon } from './BrandIcons'

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919022727438"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Cine Art on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[80] flex items-center justify-center transition-transform duration-300 hover:scale-110 md:bottom-7 md:right-7"
    >
      <WhatsAppIcon
        size={48}
        className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]"
      />
    </a>
  )
}
