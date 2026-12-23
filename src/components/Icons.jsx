const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const InstagramIcon = () => (
  <svg {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>
)
export const FacebookIcon = () => (
  <svg {...base}><path d="M14 21v-7.5h2.8l.5-3.3H14V8.1c0-1 .4-1.7 1.8-1.7h1.6V3.5C17 3.4 16 3.3 15 3.3c-2.6 0-4.3 1.6-4.3 4.400v2.500H8v3.300h2.700V21z" /></svg>
)
export const MailIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
)
export const BagIcon = () => (
  <svg {...base}><path d="M5 8h14l1 12.500H4z" /><path d="M8.5 10.500V7a3.5 3.5 0 0 1 7 0v3.5" /></svg>
)
export const MenuIcon = () => (<svg {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>)
export const CloseIcon = () => (<svg {...base}><path d="m6 6 12 12M18 6 6 18" /></svg>)
export const PrevIcon = () => (<svg {...base}><path d="m14.5 5-7 7 7 7" /></svg>)
export const NextIcon = () => (<svg {...base}><path d="m9.5 5 7 7-7 7" /></svg>)
export const PauseIcon = () => (<svg {...base}><path d="M9 6v12M15 6v12" /></svg>)
export const PlayIcon = () => (<svg {...base}><path d="M8 5.500v13l10.5-6.500z" /></svg>)
