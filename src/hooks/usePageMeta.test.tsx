import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { usePageMeta } from './usePageMeta'

describe('usePageMeta', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="description" content="old" />'
    document.title = ''
  })

  it('sets a project title and description', () => {
    renderHook(() => usePageMeta('StormAPI', 'Benchmarking'))
    expect(document.title).toBe('StormAPI · Mayur Hedau')
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', 'Benchmarking')
  })

  it('falls back to the default title and description', () => {
    renderHook(() => usePageMeta())
    expect(document.title).toBe('Mayur Hedau — Full-Stack Developer')
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(
      /full-stack developer/i,
    )
  })
})
