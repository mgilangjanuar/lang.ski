import { cn } from '@/lib/utils'

export default function Card({
  children,
  className,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        'rounded-md p-6 transition-all duration-200 ease-in-out',
        'border border-gray-200 shadow-sm hover:shadow-md',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Optional: Card sub-components for better composition
export function CardHeader({
  children,
  className,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn('mb-4', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({
  children,
  className,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLHeadingElement>>) {
  return (
    <h3
      className={cn('text-lg font-medium text-gray-900', className)}
      {...props}
    >
      {children}
    </h3>
  )
}

export function CardContent({
  children,
  className,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn('prose max-w-full whitespace-pre-line break-words', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardFooter({
  children,
  className,
  ...props
}: Readonly<{
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn('mt-4 flex items-center justify-between', className)}
      {...props}
    >
      {children}
    </div>
  )
}
