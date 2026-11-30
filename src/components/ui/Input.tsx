import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: ReactNode
}

export default function Input({ label, icon, className = '', id, ...rest }: InputProps) {
  return (
    <label className="block" htmlFor={id}>
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      )}
      <span className="relative block">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        <input
          id={id}
          className={`w-full rounded-lg border border-black/10 bg-white px-3.5 py-2.5 text-sm text-maroon-deep placeholder:text-gray-400 shadow-sm transition focus:border-maroon/50 focus:outline-none focus:ring-2 focus:ring-maroon/20 ${
            icon ? 'pl-10' : ''
          } ${className}`}
          {...rest}
        />
      </span>
    </label>
  )
}
