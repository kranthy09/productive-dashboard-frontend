import { useDesign } from '@/hooks/UseDesign'
import { HTMLAttributes, forwardRef } from 'react'

interface ThemedBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'accent'
}

export const ThemedBadge = forwardRef<HTMLSpanElement, ThemedBadgeProps>(
    ({ variant = 'default', children, className, ...props }, ref) => {
        const { theme, cn } = useDesign()

        return (
            <span
                ref={ref}
                className={cn(theme.badge(variant), className)}
                {...props}
            >
                {children}
            </span>
        )
    }
)