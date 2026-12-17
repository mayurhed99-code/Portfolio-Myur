import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '../../test/renderWithRouter'
import StatusBadge from '../project/StatusBadge'
import Badge from './Badge'
import ButtonLink from './ButtonLink'
import Section from './Section'

describe('Badge', () => {
  it('renders its text', () => {
    renderWithRouter(<Badge>Spring Boot</Badge>)
    expect(screen.getByText('Spring Boot')).toBeInTheDocument()
  })
})

describe('StatusBadge', () => {
  it('uses the warn tone for In progress and accent otherwise', () => {
    renderWithRouter(
      <>
        <StatusBadge status="In progress" />
        <StatusBadge status="Runs locally" />
      </>,
    )
    expect(screen.getByText('In progress').className).toContain('text-warn')
    expect(screen.getByText('Runs locally').className).toContain('text-accent')
  })
})

describe('ButtonLink', () => {
  it('opens external links safely in a new tab', () => {
    renderWithRouter(
      <ButtonLink href="https://github.com/x/y" external>
        GitHub
      </ButtonLink>,
    )
    const link = screen.getByRole('link', { name: 'GitHub' })
    expect(link).toHaveAttribute('href', 'https://github.com/x/y')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders internal links through the router', () => {
    renderWithRouter(<ButtonLink href="/#projects">View projects</ButtonLink>)
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/#projects')
  })

  it('supports download links', () => {
    renderWithRouter(
      <ButtonLink href="/resume/a.pdf" download>
        Resume
      </ButtonLink>,
    )
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('download')
  })
})

describe('Section', () => {
  it('renders an anchored section with a heading', () => {
    const { container } = renderWithRouter(
      <Section id="projects" title="projects">
        <p>body</p>
      </Section>,
    )
    expect(container.querySelector('section#projects')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'projects' })).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
  })
})
