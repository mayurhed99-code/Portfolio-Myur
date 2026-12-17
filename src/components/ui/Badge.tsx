import type { ReactNode } from 'react'

type Tone = 'default' | 'accent' | 'warn'

const tones: Record<Tone, string> = {
  default: 'border-border text-muted',
  accent: 'border-accent/40 text-accent',
  warn: 'border-warn/40 text-warn',
}

export default function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
