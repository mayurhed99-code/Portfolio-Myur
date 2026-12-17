import type { ProjectStatus } from '../../types/project'
import Badge from '../ui/Badge'

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge tone={status === 'In progress' ? 'warn' : 'accent'}>{status}</Badge>
}
