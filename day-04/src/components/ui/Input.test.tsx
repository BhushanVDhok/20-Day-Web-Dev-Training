import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Input from './Input'

describe('Input', () => {
  it('associates label with input and calls onChange on typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(
      <Input id="username" label="Username" value="" onChange={handleChange} />
    )

    const input = screen.getByLabelText('Username')
    await user.type(input, 'a')

    expect(handleChange).toHaveBeenCalledWith('a')
  })

  it('renders accessible error message and sets aria-invalid', () => {
    render(
      <Input
        id="email"
        label="Email"
        value=""
        onChange={vi.fn()}
        error="Email is required."
      />
    )

    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required.')
  })
})
