import type { Project } from '../../types/project'
import Section from '../ui/Section'
import ProjectCard from './ProjectCard'

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" title="projects">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
