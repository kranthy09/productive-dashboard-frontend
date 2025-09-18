import { useDesign } from '@/hooks/UseDesign'
import { HTMLAttributes, forwardRef } from 'react'

interface ThemedTextProps extends HTMLAttributes<HTMLElement> {
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySecondary' | 'caption' | 'inverse'
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
}

export const ThemedText = forwardRef<HTMLElement, ThemedTextProps>(
    ({ variant = 'body', as = 'p', children, className, ...props }, ref) => {
        const { theme, cn } = useDesign()
        const Component = as as any

        return (
            <Component
                ref={ref}
                className={cn(theme.text(variant), className)}
                {...props}
            >
                {children}
            </Component>
        )
    }
)
