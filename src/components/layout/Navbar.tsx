import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

const links = [
  { label: 'Projects', to: '/#projects' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 font-mono text-sm"
      >
        <Link to="/" className="text-text hover:text-accent">
          {profile.name}
        </Link>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-muted">
          {links.map((l) => (
            <li key={l.to}>
              <Link className="hover:text-text" to={l.to}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a className="text-accent hover:underline" href={profile.resumePath} download>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
