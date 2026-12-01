import type { ChangeEvent, InputHTMLAttributes } from 'react'
import './Input.css'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
}

function Input({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  className = '',
  ...rest
}: InputProps) {
  const errorId = `${id}-error`

  function handleChange(e: ChangeEvent<HTMLInputElement>): void {
    onChange(e.target.value)
  }

  return (
    <div className={`field${className ? ` ${className}` : ''}`}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={`field-control${error ? ' field-control-error' : ''}`}
        value={value}
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
