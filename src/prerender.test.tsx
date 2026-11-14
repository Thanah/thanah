import { act, StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { profile } from './data/profile'
import { render } from './entry-server'

describe('prerendering', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('puts the content in the HTML before any JavaScript runs', () => {
    const html = render()
    expect(html).toContain(profile.name)
    expect(html).toContain(profile.tagline)
    expect(html).toContain('id="projects"')
  })

  it('hydrates the prerendered HTML without mismatches', async () => {
    const container = document.createElement('div')
    container.innerHTML = render()
    document.body.append(container)

    const errors: unknown[] = []
    vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args))

    await act(async () => {
      hydrateRoot(
        container,
        <StrictMode>
          <App />
        </StrictMode>,
        { onRecoverableError: (error) => errors.push(error) },
      )
    })

    expect(errors).toEqual([])
    expect(container.querySelector('h1')?.textContent).toBe(profile.name)
  })
})
