import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-amber)] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--color-navy)] text-white hover:bg-[var(--color-navy-light)]",
        secondary:
          "border-transparent bg-[var(--color-surface-dark)] text-white hover:opacity-80",
        destructive:
          "border-transparent bg-[var(--color-error)] text-white hover:bg-[var(--color-error-light)]",
        outline: "text-[var(--color-text-primary)] border-[var(--color-border)]",
        success:
          "border-transparent bg-[var(--color-success)] text-white hover:opacity-80",
        amber:
          "border-transparent bg-[var(--color-amber)] text-[var(--color-navy)] hover:opacity-80",
        copper:
          "border-transparent bg-[var(--color-copper)] text-white hover:opacity-80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
