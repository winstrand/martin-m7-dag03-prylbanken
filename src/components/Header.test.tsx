import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Header from './Header.tsx'

describe('Header', () => {
  it('är sidans topp (header) med Prylbanken som rubrik nivå 1', () => {
    render(<Header antalFavoriter={0} onNollstall={() => {}} />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: 'Prylbanken' })
    ).toBeInTheDocument()
  })
  it('visar sloganen och menyn med tre länkar', () => {
    render(<Header antalFavoriter={0} onNollstall={() => {}} />)
    expect(screen.getByText('Låna prylar av dina grannar')).toBeInTheDocument()
    const meny = screen.getByRole('navigation', { name: 'Huvudmeny' })
    expect(
      Array.from(meny.querySelectorAll('a')).map((a) => a.textContent)
    ).toEqual(['Start', 'Prylar', 'Om oss'])
  })
  it('visar antalet favoriter', () => {
    render(<Header antalFavoriter={3} onNollstall={() => {}} />)
    expect(screen.getByText('Favoriter: 3')).toBeInTheDocument()
  })
  it('visar 0 favoriter från början', () => {
    render(<Header antalFavoriter={0} onNollstall={() => {}} />)
    expect(screen.getByText('Favoriter: 0')).toBeInTheDocument()
  })
})

describe('Header – nollställ favoriter', () => {
  it('visar antal favoriter', () => {
    render(<Header antalFavoriter={3} onNollstall={() => {}} />)
    expect(screen.getByText('Favoriter: 3')).toBeInTheDocument()
  })

  it('anropar onNollstall när man klickar på knappen', async () => {
    const onNollstall = vi.fn()
    render(<Header antalFavoriter={2} onNollstall={onNollstall} />)

    await userEvent.click(screen.getByRole('button', { name: 'Nollställ' }))

    expect(onNollstall).toHaveBeenCalledTimes(1)
  })

  it('är inaktiverad när det inte finns några favoriter', () => {
    render(<Header antalFavoriter={0} onNollstall={() => {}} />)
    expect(screen.getByRole('button', { name: 'Nollställ' })).toBeDisabled()
  })

  it('är aktiverad när det finns favoriter', () => {
    render(<Header antalFavoriter={1} onNollstall={() => {}} />)
    expect(screen.getByRole('button', { name: 'Nollställ' })).toBeEnabled()
  })
})
