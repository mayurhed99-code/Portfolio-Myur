import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  external?: boolean
  download?: boolean
}

const base =
  'inline-flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-sm transition-colors'

const variants = {
  primary: 'border-accent bg-accent text-bg hover:bg-accent/90',
  ghost: 'border-border text-text hover:bg-surface-2',
}

export default function ButtonLink({
  href,
  children,
  variant = 'ghost',
  external = false,
  download = false,
}: ButtonLinkProps) {
  const className = `${base} ${variants[variant]}`

  if (external) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  if (download) {
    return (
      <a className={className} href={href} download>
        {children}
      </a>
    )
  }
  return (
    <Link className={className} to={href}>
      {children}
    </Link>
  )
}
