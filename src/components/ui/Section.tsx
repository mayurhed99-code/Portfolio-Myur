import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:py-20">
      <Reveal>
        <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
          <span aria-hidden="true">{'// '}</span>
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  )
}
