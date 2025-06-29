import { cn } from '@/lib/utils'

export default function Checkbox({
  children,
  className,
  id,
  checked,
  onChange,
  disabled = false,
  ...props
}: Readonly<{
  children?: React.ReactNode
  className?: string
  id?: string
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'checked' | 'type'>>) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked)
  }

  return (
    <div className={cn('flex items-center', className)}>
      <div className="relative w-4 h-4">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className={cn(
            'h-4 w-4 rounded border-2 border-gray-300 bg-white',
            'checked:bg-gray-900 checked:border-gray-900',
            'focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:checked:bg-gray-400',
            'cursor-pointer transition-colors duration-200 ease-in-out',
            'appearance-none relative'
          )}
          {...props}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute top-[2.5px] left-[1px] w-3.5 h-3.5 text-white pointer-events-none z-10"
        >
          <path d="M5 12l5 5l10 -10" />
        </svg>
      </div>
      {children && (
        <label
          htmlFor={id}
          className={cn(
            'ml-2 text-sm text-gray-900 cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          {children}
        </label>
      )}
    </div>
  )
}
