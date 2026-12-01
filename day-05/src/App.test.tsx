import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const mockApiUsers = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@company.com', address: { city: 'Pune' } },
  { id: 2, name: 'Priya Nair', email: 'priya@company.com', address: { city: 'Kochi' } },
  { id: 3, name: 'Rohan Kulkarni', email: 'rohan@company.com', address: { city: 'Mumbai' } },
]

describe('App – Employee Mini-Dashboard', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows error state and retries successfully', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiUsers,
      } as Response)

    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Network down')

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(screen.getByText('Aarav Sharma')).toBeInTheDocument()
    })
    expect(fetchSpy).toHaveBeenCalledTimes(2)
  })

  it('filters by search query and department', async () => {
    const user = userEvent.setup()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockApiUsers,
    } as Response)

    render(<App />)

    expect(await screen.findByText('Aarav Sharma')).toBeInTheDocument()
    expect(screen.getByText('Showing 3 of 3 employees')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Filter by department'), 'Design')
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
    expect(screen.queryByText('Aarav Sharma')).not.toBeInTheDocument()
    expect(screen.getByText('Showing 1 of 3 employees')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear' }))
    expect(screen.getByText('Showing 3 of 3 employees')).toBeInTheDocument()
  })

  it('toggles employee status and removes an employee', async () => {
    const user = userEvent.setup()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockApiUsers,
    } as Response)

    render(<App />)

    expect(await screen.findByText('Priya Nair')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Remove Priya Nair' }))

    expect(screen.queryByText('Priya Nair')).not.toBeInTheDocument()
    expect(screen.getByText('Showing 2 of 2 employees')).toBeInTheDocument()
  })
})
