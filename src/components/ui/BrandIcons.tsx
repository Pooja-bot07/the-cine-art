import { useId } from 'react'
type BrandIconProps = {
  size?: number
  className?: string
}

export function WhatsAppIcon({
  size = 28,
  className = '',
}: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#25D366"
        d="M12 1.5a10.5 10.5 0 0 0-9.02 15.87L1.5 22.5l5.28-1.38A10.5 10.5 0 1 0 12 1.5Z"
      />
      <path
        fill="#FFFFFF"
        d="M17.1 14.35c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.19.28-.72.9-.88 1.09-.16.19-.33.21-.61.07-.28-.14-1.18-.44-2.25-1.39-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.17.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.63-1.51-.86-2.07-.22-.54-.45-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.33s1 2.7 1.14 2.89c.14.19 1.97 3.01 4.76 4.22.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.12-.26-.19-.54-.33Z"
      />
    </svg>
  )
}

export function InstagramIcon({
  size = 28,
  className = '',
}: BrandIconProps) {
  const gradientId = useId().replace(/:/g, '')

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="30%" stopColor="#FA7E1E" />
          <stop offset="60%" stopColor="#D62976" />
          <stop offset="85%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>

      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.8"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.8"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="#D62976"
      />
    </svg>
  )
}

export function GmailIcon({
  size = 28,
  className = '',
}: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M3.5 6.5v11c0 .83.67 1.5 1.5 1.5h2V9.2L3.5 6.5Z"
      />
      <path
        fill="#34A853"
        d="M17 19h2c.83 0 1.5-.67 1.5-1.5v-11L17 9.2V19Z"
      />
      <path
        fill="#FBBC04"
        d="M17 9.2v9.8h2c.83 0 1.5-.67 1.5-1.5V6.5L17 9.2Z"
      />
      <path
        fill="#EA4335"
        d="M3.5 6.5 12 12.8l8.5-6.3V5.7c0-1.24-1.42-1.94-2.4-1.18L12 8.9 5.9 4.52C4.92 3.76 3.5 4.46 3.5 5.7v.8Z"
      />
      <path
        fill="#C5221F"
        d="M7 9.2V19h2V10.7L7 9.2Z"
      />
    </svg>
  )
}
