import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from '../../data/profile'
import { makeProject } from '../../test/fixtures'
import { renderWithRouter } from '../../test/renderWithRouter'
import About from './About'
import Contact from './Contact'
import Hero from './Hero'
import ProjectCard from './ProjectCard'
import ProjectsGrid from './ProjectsGrid'
import ProofStrip from './ProofStrip'
import Skills from './Skills'

describe('Hero', () => {
  it('shows the name, role and the resume and projects buttons', () => {
    renderWithRouter(<Hero githubUrl="" />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
    expect(screen.getByText(/Full-Stack Developer/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/#projects')
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', profile.resumePath)
  })

  it('hides the GitHub button when there is no url and shows it when there is', () => {
    const { unmount } = renderWithRouter(<Hero githubUrl="" />)
    expect(screen.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
    unmount()
    renderWithRouter(<Hero githubUrl="https://github.com/x" />)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/x')
  })
})

describe('ProjectCard', () => {
  it('links to the case study and shows title, tagline, status and at most five stack badges', () => {
    renderWithRouter(<ProjectCard project={makeProject()} />)
    const link = screen.getByRole('link', { name: /Demo Project/ })
    expect(link).toHaveAttribute('href', '/projects/demo')
    expect(screen.getByText('A demo tagline')).toBeInTheDocument()
    expect(screen.getByText('Runs locally')).toBeInTheDocument()
    expect(screen.getByText('Redis')).toBeInTheDocument()
    expect(screen.queryByText('JWT')).not.toBeInTheDocument()
  })

  it('lists only the proof the project actually has', () => {
    renderWithRouter(
      <ProjectCard
        project={makeProject({ architecture: { mermaid: 'flowchart LR\n A-->B', notes: [] } })}
      />,
    )
    const proof = screen.getByRole('list', { name: 'Available proof' })
    expect(within(proof).getByText('Architecture')).toBeInTheDocument()
    expect(within(proof).queryByText('Video')).not.toBeInTheDocument()
    expect(within(proof).queryByText('Source')).not.toBeInTheDocument()
  })
})

describe('ProjectsGrid', () => {
  it('renders one card per project under a projects heading', () => {
    renderWithRouter(
      <ProjectsGrid
        projects={[makeProject(), makeProject({ slug: 'other', title: 'Other Project' })]}
      />,
    )
    expect(screen.getByRole('heading', { level: 2, name: 'projects' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Demo Project/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Other Project/ })).toBeInTheDocument()
  })
})

describe('ProofStrip', () => {
  it('explains why the projects are not live', () => {
    renderWithRouter(<ProofStrip />)
    expect(screen.getByText(/run locally with Docker/i)).toBeInTheDocument()
  })
})

describe('About', () => {
  it('shows education and achievements', () => {
    renderWithRouter(<About />)
    expect(screen.getByRole('heading', { level: 2, name: 'about' })).toBeInTheDocument()
    expect(
      screen.getByText((content) => content.includes(profile.education.school)),
    ).toBeInTheDocument()
    expect(screen.getByText(profile.achievements[0])).toBeInTheDocument()
  })
})

describe('Skills', () => {
  it('renders every skill group and item', () => {
    renderWithRouter(<Skills />)
    for (const g of profile.skills) {
      expect(screen.getByText(g.group)).toBeInTheDocument()
      g.items.forEach((i) => expect(screen.getAllByText(i).length).toBeGreaterThan(0))
    }
  })
})

describe('Contact', () => {
  it('has a mailto link and only the profile links that exist', () => {
    renderWithRouter(
      <Contact links={{ github: 'https://github.com/x', linkedin: '', leetcode: '' }} />,
    )
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    )
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'LeetCode' })).not.toBeInTheDocument()
  })
})
