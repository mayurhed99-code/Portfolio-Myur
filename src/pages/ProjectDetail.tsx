import { useParams } from 'react-router-dom'
import ApiDocs from '../components/project/ApiDocs'
import ArchitectureDiagram from '../components/project/ArchitectureDiagram'
import Challenges from '../components/project/Challenges'
import Gallery from '../components/project/Gallery'
import ProjectBlock from '../components/project/ProjectBlock'
import ProjectHeader from '../components/project/ProjectHeader'
import RunLocally from '../components/project/RunLocally'
import SourceLinks from '../components/project/SourceLinks'
import VideoPlayer from '../components/project/VideoPlayer'
import { getProject } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  usePageMeta(project ? project.title : 'Not found', project?.tagline)

  if (!project) return <NotFound />

  return (
    <article className="mx-auto w-full max-w-[1100px] px-5 py-12">
      <ProjectHeader project={project} />
      <div className="mt-12 space-y-14">
        <VideoPlayer video={project.video} title={project.title} />
        <Gallery screenshots={project.screenshots} />
        <ProjectBlock title="overview">
          <p className="max-w-3xl text-muted">{project.overview}</p>
        </ProjectBlock>
        <ProjectBlock title="key features">
          <ul className="list-disc space-y-2 pl-5 text-muted">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </ProjectBlock>
        <ArchitectureDiagram architecture={project.architecture} />
        <ApiDocs api={project.api} />
        <Challenges challenges={project.challenges} />
        <RunLocally steps={project.runLocally} />
        <SourceLinks github={project.links.github} />
      </div>
    </article>
  )
}
