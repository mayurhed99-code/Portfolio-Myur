import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { profile } from '../../data/profile'
import { renderWithRouter } from '../../test/renderWithRouter'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollToHash from './ScrollToHash'

describe('Navbar', () => {
  it('links to each home section and downloads the resume', () => {
    renderWithRouter(<Navbar />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#projects')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about')
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/#skills')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact')
    const resume = screen.getByRole('link', { name: 'Resume' })
    expect(resume).toHaveAttribute('href', profile.resumePath)
    expect(resume).toHaveAttribute('download')
  })
})

describe('Footer', () => {
  it('shows copyright and the stack, and only shows GitHub with a url', () => {
    const { unmount } = renderWithRouter(<Footer githubUrl="" />)
    expect(screen.getByText(new RegExp(profile.name))).toBeInTheDocument()
    expect(screen.getByText(/Built with React \+ Tailwind/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
    unmount()
    renderWithRouter(<Footer githubUrl="https://github.com/x" />)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/x')
  })
})

describe('ScrollToHash', () => {
  it('scrolls to the element named by the hash', () => {
    document.body.innerHTML = '<div id="about"></div>'
    renderWithRouter(<ScrollToHash />, '/#about')
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })

  it('scrolls to the top when there is no hash', () => {
    vi.mocked(window.scrollTo).mockClear()
    renderWithRouter(<ScrollToHash />, '/projects/x')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })
})
