import type { Decision } from '../../types/project'
import ProjectBlock from './ProjectBlock'

export default function Challenges({ challenges }: { challenges: Decision[] }) {
  if (challenges.length === 0) return null
  return (
    <ProjectBlock title="challenges and decisions">
      <ul className="space-y-4">
        {challenges.map((c) => (
          <li key={c.problem} className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs text-muted">Problem</p>
            <p className="mb-3">{c.problem}</p>
            <p className="font-mono text-xs text-muted">Decision</p>
            <p className="mb-3">{c.decision}</p>
            <p className="font-mono text-xs text-muted">Result</p>
            <p>{c.result}</p>
          </li>
        ))}
      </ul>
    </ProjectBlock>
  )
}
