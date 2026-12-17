import { describe, expect, it } from 'vitest'
import { makeProject } from '../test/fixtures'
import { getProof } from './proof'

describe('getProof', () => {
  it('is all false for an empty project', () => {
    expect(getProof(makeProject())).toEqual({
      video: false,
      screenshots: false,
      architecture: false,
      api: false,
      source: false,
    })
  })

  it('detects each kind of proof', () => {
    const p = makeProject({
      video: { youtubeId: 'abc123' },
      screenshots: [{ src: '/a.png', alt: 'a', caption: 'A' }],
      architecture: { mermaid: 'flowchart LR\n A-->B', notes: [] },
      api: { endpoints: [], postmanPath: '/projects/demo/postman_collection.json' },
      links: { github: 'https://github.com/x/y' },
    })
    expect(getProof(p)).toEqual({
      video: true,
      screenshots: true,
      architecture: true,
      api: true,
      source: true,
    })
  })

  it('treats an api object with nothing in it as no api proof', () => {
    expect(getProof(makeProject({ api: { endpoints: [] } })).api).toBe(false)
  })
})
