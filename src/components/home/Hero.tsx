import { profile } from '../../data/profile'
import { hasUrl } from '../../lib/url'
import ButtonLink from '../ui/ButtonLink'

export default function Hero({ githubUrl = profile.links.github }: { githubUrl?: string }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_0%,rgba(61,220,151,0.10),transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-[1100px] px-5 pb-16 pt-20 sm:pt-28">
        <p className="mb-4 font-mono text-sm text-accent">$ whoami</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
        <p className="mt-3 font-mono text-base text-muted sm:text-lg">
          {profile.role} — {profile.stackLine}
        </p>
        <p className="mt-6 max-w-2xl text-muted">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#projects" variant="primary">
            View projects
          </ButtonLink>
          {hasUrl(githubUrl) && (
            <ButtonLink href={githubUrl} external>
              GitHub
            </ButtonLink>
          )}
          <ButtonLink href={profile.resumePath} download>
            Resume
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
