import { FileJson, GitBranch, Images, Network, Video } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProof } from '../../lib/proof'
import type { ProofKey } from '../../lib/proof'
import type { Project } from '../../types/project'
import StatusBadge from '../project/StatusBadge'
import Badge from '../ui/Badge'

const proofItems: { key: ProofKey; label: string; Icon: LucideIcon }[] = [
  { key: 'video', label: 'Video', Icon: Video },
  { key: 'screenshots', label: 'Screenshots', Icon: Images },
  { key: 'architecture', label: 'Architecture', Icon: Network },
  { key: 'api', label: 'API docs', Icon: FileJson },
  { key: 'source', label: 'Source', Icon: GitBranch },
]

export default function ProjectCard({ project }: { project: Project }) {
  const proof = getProof(project)
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-2"
    >
      {project.thumbnail && (
        <img
          src={project.thumbnail}
          alt=""
          loading="lazy"
          className="mb-4 aspect-video w-full rounded-md border border-border object-cover"
        />
      )}
      <div className="mb-3">
        <StatusBadge status={project.status} />
      </div>
      <h3 className="text-lg font-semibold group-hover:text-accent">{project.title}</h3>
      <p className="mt-1 text-sm text-muted">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.slice(0, 5).map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
      <ul
        className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 font-mono text-xs text-muted"
        aria-label="Available proof"
      >
        {proofItems
          .filter((item) => proof[item.key])
          .map(({ key, label, Icon }) => (
            <li key={key} className="inline-flex items-center gap-1.5">
              <Icon size={14} aria-hidden="true" />
              {label}
            </li>
          ))}
      </ul>
    </Link>
  )
}
