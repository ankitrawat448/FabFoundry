'use client'

import { InputHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-stone font-ui text-sm font-light tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full px-4 py-3 rounded text-cream text-sm',
            'bg-forest/50 border border-fern/40',
            'focus:outline-none focus:border-brass focus:ring-2 focus:ring-brass/15',
            'transition-all duration-200',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/15',
            className
          )}
          {...props}
        />
        {error && <p className="text-red-400 text-xs font-ui">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
