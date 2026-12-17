import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Project } from '../types/project'
import { getProject, projects } from './projects'

function localAssets(p: Project): string[] {
  return [
    p.thumbnail,
    ...p.screenshots.map((s) => s.src),
    p.video?.src,
    p.api?.postmanPath,
    p.api?.swaggerUrl,
  ].filter((x): x is string => typeof x === 'string' && x.startsWith('/'))
}

describe('projects data', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/))
  })

  it('has the required text on every project', () => {
    for (const p of projects) {
      expect(p.title.length, p.slug).toBeGreaterThan(0)
      expect(p.tagline.length, p.slug).toBeGreaterThan(0)
      expect(p.overview.length, p.slug).toBeGreaterThan(0)
      expect(p.stack.length, p.slug).toBeGreaterThan(0)
      expect(p.highlights.length, p.slug).toBeGreaterThan(0)
    }
  })

  it('never carries a live-demo link', () => {
    for (const p of projects) {
      expect(Object.keys(p.links), p.slug).toEqual(['github'])
    }
  })

  it('only references local assets that exist in /public', () => {
    for (const p of projects) {
      for (const asset of localAssets(p)) {
        expect(existsSync(join(process.cwd(), 'public', asset)), `${p.slug}: ${asset}`).toBe(true)
      }
    }
  })

  it('finds a project by slug', () => {
    expect(getProject(projects[0].slug)).toBe(projects[0])
    expect(getProject('does-not-exist')).toBeUndefined()
  })
})
