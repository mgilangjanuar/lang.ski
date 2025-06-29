import { cn } from '@/lib/utils'
import { useEffect, useRef } from 'react'

export default function Textarea({
  className,
  value,
  onChange,
  placeholder = 'Type something...',
  minRows = 1,
  maxRows = 10,
  ...props
}: Readonly<{
  className?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  minRows?: number
  maxRows?: number
} & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'rows' | 'style'>>) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const adjustHeight = () => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Reset height to auto to get the correct scrollHeight
    textarea.style.height = 'auto'

    // Calculate the number of rows based on scrollHeight
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight)
    const paddingTop = parseInt(getComputedStyle(textarea).paddingTop)
    const paddingBottom = parseInt(getComputedStyle(textarea).paddingBottom)

    const contentHeight = textarea.scrollHeight - paddingTop - paddingBottom
    const currentRows = Math.round(contentHeight / lineHeight)

    // Clamp between minRows and maxRows
    const clampedRows = Math.max(minRows, Math.min(maxRows, currentRows))

    // Set the height based on clamped rows
    const newHeight = clampedRows * lineHeight + paddingTop + paddingBottom
    textarea.style.height = `${newHeight}px`
  }

  // Adjust height when value changes
  useEffect(() => {
    adjustHeight()
  }, [value])

  // Adjust height on mount
  useEffect(() => {
    adjustHeight()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    adjustHeight()
    onChange?.(e)
  }

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className={cn(
        'w-full resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-base text-gray-900 placeholder-gray-500 transition-colors duration-200 ease-in-out',
        'focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2',
        'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
        className
      )}
      style={{
        minHeight: `${minRows * 1.5}rem`,
        maxHeight: `${maxRows * 1.5}rem`,
        lineHeight: '1.5rem'
      }}
      {...props}
    />
  )
}
