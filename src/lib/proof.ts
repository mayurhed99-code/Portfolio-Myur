import type { Project } from '../types/project'
import { hasUrl } from './url'

export type ProofKey = 'video' | 'screenshots' | 'architecture' | 'api' | 'source'

export function getProof(p: Project): Record<ProofKey, boolean> {
  return {
    video: Boolean(p.video?.youtubeId || p.video?.src),
    screenshots: p.screenshots.length > 0,
    architecture: Boolean(p.architecture),
    api: Boolean(
      p.api && (p.api.endpoints.length > 0 || hasUrl(p.api.swaggerUrl) || hasUrl(p.api.postmanPath)),
    ),
    source: hasUrl(p.links.github),
  }
}
