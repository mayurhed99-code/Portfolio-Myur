import { profile } from '../../data/profile'
import { hasUrl } from '../../lib/url'

export default function Footer({ githubUrl = profile.links.github }: { githubUrl?: string }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with React + Tailwind</p>
        {hasUrl(githubUrl) && (
          <a
            className="hover:text-accent"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </footer>
  )
}
