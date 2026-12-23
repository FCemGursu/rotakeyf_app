export function Instagram({ compact = false }: { compact?: boolean }) {
  return <a className={compact ? "ig-icon" : "ig-contact"} href="https://www.instagram.com/rotakeyfmotor/"
    target="_blank" rel="noopener noreferrer" aria-label="Instagram · @rotakeyfmotor">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5"/>
      <circle cx="12" cy="12" r="4.2"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
    {!compact && <><strong>Instagram</strong><p>@rotakeyfmotor ↗</p></>}
  </a>
}
