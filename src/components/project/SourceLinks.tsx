import { hasUrl } from '../../lib/url'
import ButtonLink from '../ui/ButtonLink'
import ProjectBlock from './ProjectBlock'

export default function SourceLinks({ github }: { github: string }) {
  if (!hasUrl(github)) return null
  return (
    <ProjectBlock title="source">
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={github} external>
          Repository
        </ButtonLink>
        <ButtonLink href={`${github}#readme`} external>
          README
        </ButtonLink>
      </div>
    </ProjectBlock>
  )
}
