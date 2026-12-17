export type ProjectStatus = 'Runs locally' | 'Docker Compose ready' | 'In progress'

export interface Screenshot {
  src: string
  alt: string
  caption: string
}

export interface VideoChapter {
  time: string
  label: string
}

export interface ProjectVideo {
  youtubeId?: string
  src?: string
  chapters?: VideoChapter[]
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  auth: 'Public' | 'JWT' | 'Role'
  description: string
}

export interface ProjectApi {
  endpoints: ApiEndpoint[]
  swaggerUrl?: string
  postmanPath?: string
}

export interface ProjectArchitecture {
  mermaid: string
  notes: string[]
}

export interface Decision {
  problem: string
  decision: string
  result: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  period: string
  status: ProjectStatus
  stack: string[]
  overview: string
  highlights: string[]
  thumbnail?: string
  screenshots: Screenshot[]
  video?: ProjectVideo
  architecture?: ProjectArchitecture
  api?: ProjectApi
  challenges: Decision[]
  runLocally: string[]
  links: { github: string }
}
