/** A detection box around a filled answer bubble. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <path d="M2 9V2h7M19 2h7v7M26 19v7h-7M9 26H2v-7" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="6.5" y="9.5" width="15" height="9" rx="4.5" fill="currentColor" />
    </svg>
  )
}
