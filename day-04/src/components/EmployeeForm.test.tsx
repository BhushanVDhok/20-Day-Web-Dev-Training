import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeForm from './EmployeeForm'

describe('EmployeeForm', () => {
  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup()
    const onAddEmployee = vi.fn()

    render(<EmployeeForm onAddEmployee={onAddEmployee} />)
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(screen.getByText('Name is required.')).toBeInTheDocument()
    expect(screen.getByText('Email is required.')).toBeInTheDocument()
    expect(screen.getByText('Department is required.')).toBeInTheDocument()
    expect(onAddEmployee).not.toHaveBeenCalled()
  })

  it('shows an email validation error for an invalid email', async () => {
    const user = userEvent.setup()
    const onAddEmployee = vi.fn()

    render(<EmployeeForm onAddEmployee={onAddEmployee} />)

    await user.type(screen.getByLabelText('Full name'), 'Meera Joshi')
    await user.type(screen.getByLabelText('Work email'), 'not-an-email')
    await user.type(screen.getByLabelText('Department'), 'Engineering')
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(onAddEmployee).not.toHaveBeenCalled()
  })

  it('submits trimmed data and resets fields when valid', async () => {
    const user = userEvent.setup()
    const onAddEmployee = vi.fn()

    render(<EmployeeForm onAddEmployee={onAddEmployee} />)

    await user.type(screen.getByLabelText('Full name'), '  Meera Joshi  ')
    await user.type(screen.getByLabelText('Work email'), 'meera@company.com')
    await user.type(screen.getByLabelText('Department'), 'Engineering')
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(onAddEmployee).toHaveBeenCalledWith({
      name: 'Meera Joshi',
      email: 'meera@company.com',
      department: 'Engineering',
    })
    expect(screen.getByLabelText('Full name')).toHaveValue('')
    expect(screen.getByLabelText('Work email')).toHaveValue('')
    expect(screen.getByLabelText('Department')).toHaveValue('')
  })
})
