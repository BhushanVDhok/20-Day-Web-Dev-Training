/// <reference types="vite/client" />

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primary' | 'secondary' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = `btn btn-${variant}${className ? ` ${className}` : ''}`

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}

export default Button
