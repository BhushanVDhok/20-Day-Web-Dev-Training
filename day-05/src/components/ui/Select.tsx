import type { ChangeEvent } from 'react'
import './Input.css'

export interface SelectOption {
  label: string
  value: string
}

interface SelectProps {
  id: string
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
}

function Select({ id, label, value, options, onChange }: SelectProps) {
  function handleChange(e: ChangeEvent<HTMLSelectElement>): void {
    onChange(e.target.value)
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select
        id={id}
        className="field-control"
        value={value}
        onChange={handleChange}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select
