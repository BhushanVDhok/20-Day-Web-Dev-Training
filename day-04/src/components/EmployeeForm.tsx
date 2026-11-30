import { useState, type FormEvent } from 'react'
import Input from './ui/Input'
import Button from './ui/Button'
import type { NewEmployeeInput } from '../types/employee'
import './EmployeeForm.css'

interface EmployeeFormProps {
  onAddEmployee: (employee: NewEmployeeInput) => void
}

interface FormErrors {
  name?: string
  email?: string
  department?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: NewEmployeeInput): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.department.trim()) {
    errors.department = 'Department is required.'
  }

  return errors
}

function EmployeeForm({ onAddEmployee }: EmployeeFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault()

    const candidate: NewEmployeeInput = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
    }

    const nextErrors = validate(candidate)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onAddEmployee(candidate)
    setName('')
    setEmail('')
    setDepartment('')
    setErrors({})
  }

  return (
    <form className="emp-form" onSubmit={handleSubmit} noValidate aria-label="Add employee">
      <h2 className="emp-form-title">Add Employee</h2>
      <div className="emp-form-grid">
        <Input
          id="emp-name"
          label="Full name"
          value={name}
          onChange={setName}
          placeholder="e.g. Meera Joshi"
          error={errors.name}
        />
        <Input
          id="emp-email"
          label="Work email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="e.g. meera@company.com"
          error={errors.email}
        />
        <Input
          id="emp-dept"
          label="Department"
          value={department}
          onChange={setDepartment}
          placeholder="e.g. Engineering"
          error={errors.department}
        />
      </div>
      <div className="emp-form-actions">
        <Button type="submit" variant="primary">
          Add employee
        </Button>
      </div>
    </form>
  )
}

export default EmployeeForm
