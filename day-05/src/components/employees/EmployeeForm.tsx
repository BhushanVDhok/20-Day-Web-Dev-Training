import { useState, type FormEvent } from 'react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { DEPARTMENTS, type Department, type NewEmployeeInput } from '../../types/employee'
import './EmployeeForm.css'

interface EmployeeFormProps {
  onAddEmployee: (employee: NewEmployeeInput) => void
}

interface FormErrors {
  name?: string
  email?: string
  city?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(name: string, email: string, city: string): FormErrors {
  const errors: FormErrors = {}
  if (!name.trim()) errors.name = 'Name is required.'
  if (!email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!city.trim()) errors.city = 'City is required.'
  return errors
}

function EmployeeForm({ onAddEmployee }: EmployeeFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState<Department>('Engineering')
  const [city, setCity] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault()
    const nextErrors = validate(name, email, city)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onAddEmployee({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department,
      city: city.trim(),
      status: 'Active',
    })

    setName('')
    setEmail('')
    setDepartment('Engineering')
    setCity('')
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
        <Select
          id="emp-dept"
          label="Department"
          value={department}
          options={DEPARTMENTS.map((d) => ({ label: d, value: d }))}
          onChange={(val) => setDepartment(val as Department)}
        />
        <Input
          id="emp-city"
          label="City"
          value={city}
          onChange={setCity}
          placeholder="e.g. Pune"
          error={errors.city}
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
