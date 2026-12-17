import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('test infrastructure', () => {
  it('renders into jsdom and supports jest-dom matchers', () => {
    render(<p>hello</p>)
    expect(screen.getByText('hello')).toBeInTheDocument()
  })
})
