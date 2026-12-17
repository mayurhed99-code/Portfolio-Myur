import { Link } from 'react-router-dom'
import { hasUrl } from '../../lib/url'
import type { Project } from '../../types/project'
import Badge from '../ui/Badge'
import ButtonLink from '../ui/ButtonLink'
import StatusBadge from './StatusBadge'

export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <header>
      <Link to="/#projects" className="font-mono text-sm text-muted hover:text-accent">
        ← All projects
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={project.status} />
        <span className="font-mono text-xs text-muted">{project.period}</span>
      </div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
      <p className="mt-2 max-w-2xl text-muted">{project.tagline}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
      {hasUrl(project.links.github) && (
        <div className="mt-6">
          <ButtonLink href={project.links.github} external variant="primary">
            GitHub
          </ButtonLink>
        </div>
      )}
    </header>
  )
}
