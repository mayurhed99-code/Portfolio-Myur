import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { makeProject } from '../../test/fixtures'
import { renderWithRouter } from '../../test/renderWithRouter'
import ApiDocs from './ApiDocs'
import ArchitectureDiagram from './ArchitectureDiagram'
import Challenges from './Challenges'
import Gallery from './Gallery'
import ProjectHeader from './ProjectHeader'
import RunLocally from './RunLocally'
import SourceLinks from './SourceLinks'
import VideoPlayer from './VideoPlayer'

vi.mock('mermaid', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn().mockResolvedValue({ svg: '<svg data-testid="diagram"></svg>' }),
  },
}))

describe('ProjectHeader', () => {
  it('shows title, tagline, period, status, stack and a GitHub button when a url exists', () => {
    renderWithRouter(
      <ProjectHeader project={makeProject({ links: { github: 'https://github.com/x/y' } })} />,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Demo Project' })).toBeInTheDocument()
    expect(screen.getByText('A demo tagline')).toBeInTheDocument()
    expect(screen.getByText('Jan 2026 – Feb 2026')).toBeInTheDocument()
    expect(screen.getByText('Runs locally')).toBeInTheDocument()
    expect(screen.getByText('JWT')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/x/y')
    expect(screen.getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/#projects')
  })

  it('hides the GitHub button when the url is empty', () => {
    renderWithRouter(<ProjectHeader project={makeProject()} />)
    expect(screen.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
  })
})

describe('VideoPlayer', () => {
  it('renders nothing without a video', () => {
    const { container } = renderWithRouter(<VideoPlayer title="Demo" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('embeds a YouTube video and lists chapters', () => {
    renderWithRouter(
      <VideoPlayer
        title="Demo"
        video={{ youtubeId: 'abc123', chapters: [{ time: '0:30', label: 'Dashboard' }] }}
      />,
    )
    const frame = screen.getByTitle('Demo demo video')
    expect(frame).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/abc123')
    expect(frame).toHaveAttribute('loading', 'lazy')
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('0:30')).toBeInTheDocument()
  })

  it('plays a local file with controls', () => {
    const { container } = renderWithRouter(
      <VideoPlayer title="Demo" video={{ src: '/projects/demo/demo.mp4' }} />,
    )
    const video = container.querySelector('video')
    expect(video).toHaveAttribute('src', '/projects/demo/demo.mp4')
    expect(video).toHaveAttribute('controls')
    expect(video).toHaveAttribute('preload', 'metadata')
  })
})

describe('Gallery', () => {
  const shots = [
    { src: '/a.png', alt: 'Login screen', caption: 'Login' },
    { src: '/b.png', alt: 'Dashboard screen', caption: 'Dashboard' },
  ]

  it('renders nothing without screenshots', () => {
    const { container } = renderWithRouter(<Gallery screenshots={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('lazy-loads thumbnails with alt text', () => {
    renderWithRouter(<Gallery screenshots={shots} />)
    const img = screen.getByAltText('Login screen')
    expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('opens a lightbox, navigates with the arrow keys and closes with Escape', async () => {
    const user = userEvent.setup()
    renderWithRouter(<Gallery screenshots={shots} />)

    await user.click(screen.getByAltText('Login screen'))
    expect(screen.getByRole('dialog', { name: 'Screenshot viewer' })).toBeInTheDocument()
    expect(screen.getByText(/\(1\/2\)/)).toBeInTheDocument()

    await user.keyboard('{ArrowRight}')
    expect(screen.getByText(/\(2\/2\)/)).toBeInTheDocument()

    await user.keyboard('{ArrowRight}')
    expect(screen.getByText(/\(1\/2\)/)).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('ArchitectureDiagram', () => {
  it('renders nothing without architecture data', () => {
    const { container } = renderWithRouter(<ArchitectureDiagram />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the diagram and the notes', async () => {
    renderWithRouter(
      <ArchitectureDiagram
        architecture={{ mermaid: 'flowchart LR\n A-->B', notes: ['Redis holds live metrics.'] }}
      />,
    )
    await waitFor(() => expect(screen.getByTestId('diagram')).toBeInTheDocument())
    expect(screen.getByText('Redis holds live metrics.')).toBeInTheDocument()
  })
})

describe('ApiDocs', () => {
  it('renders nothing without api data', () => {
    const { container } = renderWithRouter(<ApiDocs />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders an endpoint table and the Postman download', () => {
    renderWithRouter(
      <ApiDocs
        api={{
          endpoints: [
            { method: 'POST', path: '/api/auth/login', auth: 'Public', description: 'Log in' },
          ],
          postmanPath: '/projects/demo/postman_collection.json',
          swaggerUrl: 'https://example.com/swagger-ui',
        }}
      />,
    )
    expect(screen.getByRole('columnheader', { name: 'Method' })).toBeInTheDocument()
    expect(screen.getByText('/api/auth/login')).toBeInTheDocument()
    expect(screen.getByText('Public')).toBeInTheDocument()
    const postman = screen.getByRole('link', { name: /Postman collection/ })
    expect(postman).toHaveAttribute('href', '/projects/demo/postman_collection.json')
    expect(postman).toHaveAttribute('download')
    expect(screen.getByRole('link', { name: /Swagger/ })).toHaveAttribute(
      'href',
      'https://example.com/swagger-ui',
    )
  })
})

describe('Challenges', () => {
  it('renders nothing when empty', () => {
    const { container } = renderWithRouter(<Challenges challenges={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders problem, decision and result', () => {
    renderWithRouter(
      <Challenges
        challenges={[{ problem: 'Too many writes', decision: 'Buffer in Redis', result: 'Fewer DB writes' }]}
      />,
    )
    expect(screen.getByText('Too many writes')).toBeInTheDocument()
    expect(screen.getByText('Buffer in Redis')).toBeInTheDocument()
    expect(screen.getByText('Fewer DB writes')).toBeInTheDocument()
  })
})

describe('RunLocally', () => {
  it('renders nothing when there are no steps', () => {
    const { container } = renderWithRouter(<RunLocally steps={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the commands in a code block', () => {
    const { container } = renderWithRouter(
      <RunLocally steps={['git clone https://github.com/x/y', 'docker compose up']} />,
    )
    const code = container.querySelector('pre code')
    expect(code?.textContent).toBe('git clone https://github.com/x/y\ndocker compose up')
  })
})

describe('SourceLinks', () => {
  it('renders nothing without a url', () => {
    const { container } = renderWithRouter(<SourceLinks github="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('links to the repository and its README', () => {
    renderWithRouter(<SourceLinks github="https://github.com/x/y" />)
    expect(screen.getByRole('link', { name: 'Repository' })).toHaveAttribute('href', 'https://github.com/x/y')
    expect(screen.getByRole('link', { name: 'README' })).toHaveAttribute(
      'href',
      'https://github.com/x/y#readme',
    )
  })
})
