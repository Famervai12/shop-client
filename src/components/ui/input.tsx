import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        'h-11 w-full border-[3px] border-border bg-card px-3 text-sm font-medium outline-none transition-all placeholder:text-muted-foreground focus-visible:-translate-y-0.5 focus-visible:shadow-sm read-only:bg-muted disabled:opacity-50',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export { Input }
