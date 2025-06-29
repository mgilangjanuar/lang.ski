import { cn } from '@/lib/utils'

const btnVariant = {
  default: 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-500 disabled:bg-gray-400 disabled:text-gray-300 disabled:cursor-not-allowed disabled:hover:bg-gray-400',
  ghost: 'bg-transparent text-gray-900 hover:bg-gray-100 focus:ring-gray-500 disabled:text-gray-400 disabled:cursor-not-allowed disabled:hover:bg-transparent'
}

export default function Button({
  children,
  className,
  variant = 'default',
  ref,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'ghost'
  ref?: React.Ref<HTMLButtonElement>
} & React.ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      ref={ref}
      className={cn('inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer disabled:shadow-none', btnVariant[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}
