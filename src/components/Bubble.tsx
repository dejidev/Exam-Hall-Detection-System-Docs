type BubbleProps = {
  state?: 'empty' | 'filled' | 'pen'
  className?: string
}

const fills = {
  empty: 'border-mark',
  filled: 'border-ink bg-ink',
  pen: 'border-pen bg-pen',
}

/** One answer-sheet bubble. Decorative: always pair it with text. */
export function Bubble({ state = 'empty', className = '' }: BubbleProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-3 w-[1.375rem] shrink-0 rounded-full border-2 transition-colors duration-300 ${fills[state]} ${className}`}
    />
  )
}
