import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
}

export function Button({ 
  variant = 'default', 
  className = '', 
  ...props 
}: ButtonProps) {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-all'
  const variantStyles = {
    default: 'bg-tp-accent text-tp-bg hover:opacity-90',
    outline: 'border border-tp-border text-tp-text hover:bg-tp-card-hover',
    ghost: 'hover:bg-tp-card-hover text-tp-text'
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  )
}