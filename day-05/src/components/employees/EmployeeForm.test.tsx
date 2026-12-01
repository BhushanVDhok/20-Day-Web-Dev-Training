import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeForm from './EmployeeForm'

describe('EmployeeForm', () => {
  it('shows validation errors when required fields are empty', async () => {
    const user = userEvent.setup()
    const onAddEmployee = vi.fn()

    render(<EmployeeForm onAddEmployee={onAddEmployee} />)
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(screen.getByText('Name is required.')).toBeInTheDocument()
    expect(screen.getByText('Email is required.')).toBeInTheDocument()
    expect(screen.getByText('City is required.')).toBeInTheDocument()
    expect(onAddEmployee).not.toHaveBeenCalled()
  })

  it('submits valid employee data and resets the form', async () => {
    const user = userEvent.setup()
    const onAddEmployee = vi.fn()

    render(<EmployeeForm onAddEmployee={onAddEmployee} />)

    await user.type(screen.getByLabelText('Full name'), 'Meera Joshi')
    await user.type(screen.getByLabelText('Work email'), 'MEERA@COMPANY.COM')
    await user.selectOptions(screen.getByLabelText('Department'), 'Design')
    await user.type(screen.getByLabelText('City'), 'Pune')
    await user.click(screen.getByRole('button', { name: 'Add employee' }))

    expect(onAddEmployee).toHaveBeenCalledWith({
      name: 'Meera Joshi',
      email: 'meera@company.com',
      department: 'Design',
      city: 'Pune',
      status: 'Active',
    })
    expect(screen.getByLabelText('Full name')).toHaveValue('')
  })
})
