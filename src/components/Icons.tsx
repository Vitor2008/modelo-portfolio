import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number, props: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
  ...props,
})

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} fill="currentColor">
      <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.07L2 22l5.06-1.5A9.94 9.94 0 1 0 12.04 2Zm0 1.8a8.13 8.13 0 1 1-4.3 15.03l-.3-.19-2.84.84.86-2.76-.2-.3A8.13 8.13 0 0 1 12.04 3.8Zm-3.5 4.03c-.2 0-.5.07-.76.35-.26.29-1 .98-1 2.38s1.03 2.76 1.17 2.95c.14.19 2 3.17 4.93 4.32 2.43.96 2.93.77 3.46.72.53-.05 1.7-.7 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33-.29-.15-1.7-.84-1.97-.94-.26-.1-.45-.14-.65.15-.19.29-.74.93-.9 1.12-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.32-1.43a8.7 8.7 0 0 1-1.6-2c-.17-.29-.02-.44.12-.59.13-.13.29-.34.43-.5.15-.17.2-.3.3-.49.09-.19.04-.36-.03-.5-.07-.15-.64-1.57-.9-2.15-.2-.47-.42-.4-.64-.4h-.57Z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-1.9 3.76-1.9 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.1c0-1.22-.02-2.78-1.76-2.78-1.77 0-2.04 1.32-2.04 2.69V21h-4V9.75h-.58Z" />
    </svg>
  )
}

export function GitHubIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

export function MailIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function PlusIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} {...stroke} strokeWidth={2}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function CheckIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} {...stroke} strokeWidth={2.4}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function ExternalIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} {...stroke} strokeWidth={2}>
      <path d="M8 16 17 7M9 7h8v8" />
    </svg>
  )
}

// Marca: dois pontos ligados por um fio, o tema do site.
export function Mark({ size = 30, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="9" fill="#101a3a" />
      <path d="M9 21c6 0 8-10 14-10" fill="none" stroke="#7f9aff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="9" cy="21" r="3.2" fill="#ffb01f" />
      <circle cx="23" cy="11" r="3.2" fill="#ffffff" />
    </svg>
  )
}
