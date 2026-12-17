import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import Home from './Home'
import NotFound from './NotFound'
import ProjectDetail from './ProjectDetail'

function renderAt(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Home', () => {
  it('renders hero, projects, about, skills and contact', () => {
    const { container } = renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Mayur Hedau' })).toBeInTheDocument()
    for (const id of ['projects', 'about', 'skills', 'contact']) {
      expect(container.querySelector(`section#${id}`), id).not.toBeNull()
    }
    for (const p of projects) {
      expect(screen.getByRole('link', { name: new RegExp(p.title) })).toBeInTheDocument()
    }
  })
})

describe('ProjectDetail', () => {
  it('renders the case study for a known slug', () => {
    const p = projects[0]
    renderAt(`/projects/${p.slug}`)
    expect(screen.getByRole('heading', { level: 1, name: p.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /overview/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /key features/i })).toBeInTheDocument()
    expect(screen.getByText(p.highlights[0])).toBeInTheDocument()
  })

  it('shows not found for an unknown slug', () => {
    renderAt('/projects/does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: /not found/i })).toBeInTheDocument()
  })
})

describe('NotFound', () => {
  it('links back home', () => {
    renderAt('/nope')
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/')
  })
})
