import type { ReactNode } from 'react'

export default function ProjectBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h2 className="mb-5 font-mono text-sm uppercase tracking-widest text-accent">
        <span aria-hidden="true">{'// '}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}
