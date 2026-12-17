import About from '../components/home/About'
import Contact from '../components/home/Contact'
import Hero from '../components/home/Hero'
import ProjectsGrid from '../components/home/ProjectsGrid'
import ProofStrip from '../components/home/ProofStrip'
import Skills from '../components/home/Skills'
import { projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta()
  return (
    <>
      <Hero />
      <ProjectsGrid projects={projects} />
      <ProofStrip />
      <About />
      <Skills />
      <Contact />
    </>
  )
}
