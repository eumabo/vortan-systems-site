/**
 * Minimal line icons, all sharing the same stroke weight and cap style so
 * they read as one drawn set rather than mixed clip-art. Colored via
 * `currentColor` — callers set text color (usually a gold tone).
 */
const common = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function ClipboardIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="6" y="4.5" width="12" height="16" rx="2" />
      <path d="M9 4.5V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v.5" />
      <path d="M9 11h6M9 15h6M9 19h3" />
    </svg>
  )
}

export function UsersIcon(props) {
  return (
    <svg {...common} {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M15.5 5.8c1.4.4 2.4 1.7 2.4 3.2 0 1.5-1 2.8-2.4 3.2" />
      <path d="M15.5 14.5c2.6.4 4.5 2.2 4.5 5" />
    </svg>
  )
}

export function CarIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M4 16V12l1.8-4.4A2 2 0 0 1 7.6 6.3h8.8a2 2 0 0 1 1.8 1.3L20 12v4" />
      <path d="M4 16h16" />
      <path d="M4 16v2a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-2" />
      <path d="M16.8 16v2a1 1 0 0 0 1 1H19a1 1 0 0 0 1-1v-2" />
      <circle cx="8" cy="16" r="0.4" />
      <circle cx="16" cy="16" r="0.4" />
      <path d="M6.5 10.5h11" />
    </svg>
  )
}

export function ChartIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16v-4" />
      <path d="M12.5 16V8" />
      <path d="M17 16v-7" />
    </svg>
  )
}

export function ChatIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M4 12.4c0-4.1 3.6-7.4 8-7.4s8 3.3 8 7.4-3.6 7.4-8 7.4a9 9 0 0 1-2.7-.4L5 20.5l1-3.3A6.9 6.9 0 0 1 4 12.4Z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </svg>
  )
}

export function ReportIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5A1.5 1.5 0 0 1 7 3.5Z" />
      <path d="M14 3.5V8h4.2" />
      <path d="M9 13h6M9 16h6M9 10h2" />
    </svg>
  )
}

export function GridIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="4" y="4" width="7" height="7" rx="1.3" />
      <rect x="13" y="4" width="7" height="7" rx="1.3" />
      <rect x="4" y="13" width="7" height="7" rx="1.3" />
      <rect x="13" y="13" width="7" height="7" rx="1.3" />
    </svg>
  )
}

export function BoltIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M13 3 5 13.5h5.5L11 21l8-11h-5.5L13 3Z" />
    </svg>
  )
}

export function WalletIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="3.5" y="6.5" width="17" height="12" rx="2" />
      <path d="M3.5 10h17" />
      <circle cx="16.5" cy="14.2" r="1.1" />
      <path d="M7 6.5 12 3.5l4.2 3" />
    </svg>
  )
}

export function HeadsetIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3.2" y="13" width="4" height="6" rx="1.4" />
      <rect x="16.8" y="13" width="4" height="6" rx="1.4" />
      <path d="M18.8 19v.8a2.6 2.6 0 0 1-2.6 2.6H13" />
    </svg>
  )
}

export function CloudIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M7.5 18.5a4 4 0 0 1-.6-7.95 5 5 0 0 1 9.6-1.8 4.3 4.3 0 0 1 1.5 9.75" />
      <path d="M7.5 18.5h9" />
    </svg>
  )
}

export function TrendIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M4 16.5 9.5 11l3.5 3.5L20 7" />
      <path d="M14.5 7H20v5.5" />
    </svg>
  )
}

export function WhatsappIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M6.5 17.5 4 20l2.6-2.4A8 8 0 1 1 6.5 17.5Z" />
      <path d="M9 9.3c0-.5.4-.9.9-.7.4.1.7.6.9 1.1.2.5.5 1 .3 1.5-.1.3-.4.5-.6.7-.2.2-.3.4-.1.7.5.9 1.5 1.8 2.4 2.2.3.1.5.1.7-.1.2-.2.4-.5.7-.6.5-.2 1 .1 1.5.3.5.2 1 .5 1.1.9.2.6-.2 1.2-.7 1.5-.6.4-1.3.5-2 .3-1.9-.5-3.9-1.8-5.1-3.6-.6-.9-1-1.9-1-3Z" />
    </svg>
  )
}

export function InstagramIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 6.5 12 13l8-6.5" />
    </svg>
  )
}

export function GlobeIcon(props) {
  return (
    <svg {...common} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.4 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.4-3.6-8.5S9.6 5.9 12 3.5Z" />
    </svg>
  )
}

export const iconMap = {
  clipboard: ClipboardIcon,
  users: UsersIcon,
  car: CarIcon,
  chart: ChartIcon,
  chat: ChatIcon,
  report: ReportIcon,
  grid: GridIcon,
  bolt: BoltIcon,
  wallet: WalletIcon,
  headset: HeadsetIcon,
  cloud: CloudIcon,
  trend: TrendIcon,
  whatsapp: WhatsappIcon,
  instagram: InstagramIcon,
  mail: MailIcon,
  globe: GlobeIcon,
}
