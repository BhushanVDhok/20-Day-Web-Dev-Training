import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App – Employee Directory', () => {
  it('filters employees by name or department and clears the filter', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('Showing 4 of 4 employees')).toBeInTheDocument()

    const searchInput = screen.getByLabelText('Filter employees')
    await user.type(searchInput, 'Engineering')

    expect(screen.getByText('Aarav Sharma')).toBeInTheDocument()
    expect(screen.getByText('Sneha Patel')).toBeInTheDocument()
    expect(screen.queryByText('Priya Nair')).not.toBeInTheDocument()
    expect(screen.getByText('Showing 2 of 4 employees')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear' }))
    expect(screen.getByText('Showing 4 of 4 employees')).toBeInTheDocument()
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
  })

  it('shows an empty message when no employees match the search', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Filter employees'), 'zzzzzz')

    expect(screen.getByText('No employees match "zzzzzz".')).toBeInTheDocument()
    expect(screen.getByText('Showing 0 of 4 employees')).toBeInTheDocument()
  })

  it('adds a new employee via the form and displays them in the table', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Full name'), 'Kabir Verma')
    await user.type(screen.getByLabelText('Work email'), 'kabir@company.com')
    await user.type(screen.getByLabelText('Department'), 'Product')
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(screen.getByText('Kabir Verma')).toBeInTheDocument()
    expect(screen.getByText('Showing 5 of 5 employees')).toBeInTheDocument()
  })
})
