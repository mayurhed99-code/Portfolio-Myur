import { describe, expect, it } from 'vitest'
import { hasUrl } from './url'

describe('hasUrl', () => {
  it('is false for undefined, empty and whitespace', () => {
    expect(hasUrl(undefined)).toBe(false)
    expect(hasUrl('')).toBe(false)
    expect(hasUrl('   ')).toBe(false)
  })
  it('is true for a real url', () => {
    expect(hasUrl('https://github.com/x/y')).toBe(true)
  })
})
