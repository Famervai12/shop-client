import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { ButtonProps as ButtonPrimitiveProps } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border-[3px] border-border text-sm font-bold transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none',
        destructive: 'bg-destructive text-white shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none',
        outline: 'bg-card text-card-foreground shadow-sm hover:bg-muted',
        secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none',
        ghost: 'border-transparent bg-transparent shadow-none hover:bg-accent',
        link: 'border-transparent bg-transparent text-foreground underline-offset-4 shadow-none hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'size-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonProps = Omit<ButtonPrimitiveProps, 'className'> &
  VariantProps<typeof buttonVariants> & {
    className?: string
  }

const Button = forwardRef<HTMLElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <ButtonPrimitive
      ref={ref}
      data-slot="button"
      data-variant={variant ?? 'default'}
      data-size={size ?? 'default'}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
)

Button.displayName = 'Button'

export { Button }
