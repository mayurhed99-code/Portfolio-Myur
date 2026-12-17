import type { Project } from '../types/project'

export function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: 'demo',
    title: 'Demo Project',
    tagline: 'A demo tagline',
    period: 'Jan 2026 – Feb 2026',
    status: 'Runs locally',
    stack: ['React', 'Spring Boot', 'MySQL', 'Redis', 'Docker', 'JWT'],
    overview: 'Overview text',
    highlights: ['First highlight'],
    screenshots: [],
    challenges: [],
    runLocally: [],
    links: { github: '' },
    ...overrides,
  }
}
