import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('customer inquiry', () => {
  it('explains that submitting a request does not confirm an order', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    render(<MemoryRouter initialEntries={['/contact']}><App /></MemoryRouter>)

    await user.click(screen.getByRole('button', { name: /envoyer ma demande/i }))

    expect(await screen.findByText('Votre accord est nécessaire pour envoyer votre demande.')).toBeInTheDocument()
    expect(screen.getByText(/ne constitue pas une confirmation de commande/i)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('submits a valid inquiry and shows a non-acceptance confirmation', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ reference: 'RS-EXAMPLE' }),
    })
    vi.stubGlobal('fetch', fetchMock)
    render(<MemoryRouter initialEntries={['/contact']}><App /></MemoryRouter>)

    await user.type(screen.getByLabelText(/^Prénom/), 'Camille')
    await user.type(screen.getByLabelText('Nom *'), 'Martin')
    await user.type(screen.getByLabelText(/^E-mail/), 'camille@example.com')
    await user.type(screen.getByLabelText(/^Téléphone/), '+41 79 000 00 00')
    await user.type(screen.getByLabelText(/^Date de l’événement/), '2030-07-14')
    await user.type(screen.getByLabelText(/^Lieu de l’événement/), 'Fribourg')
    await user.type(screen.getByLabelText(/^Votre projet/), 'Un gâteau floral pour une célébration familiale.')
    await user.type(screen.getByLabelText(/^Budget envisagé/), 'À définir ensemble')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /envoyer ma demande/i }))

    await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce())
    expect(fetchMock).toHaveBeenCalledWith('/api/inquiries/', expect.objectContaining({ method: 'POST' }))
    expect(await screen.findByText(/ne confirme pas une commande/i)).toBeInTheDocument()
    expect(screen.getByText('Merci, RS-EXAMPLE.')).toBeInTheDocument()
  })
})
