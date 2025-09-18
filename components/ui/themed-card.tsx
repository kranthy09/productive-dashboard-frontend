
// components/ui/themed-card.tsx
import { useDesign } from '@/hooks/UseDesign'
import { HTMLAttributes, forwardRef } from 'react'

interface ThemedCardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'base' | 'elevated' | 'interactive' | 'dark'
}

export const ThemedCard = forwardRef<HTMLDivElement, ThemedCardProps>(
    ({ variant = 'base', children, className, ...props }, ref) => {
        const { theme, cn } = useDesign()

        return (
            <div
                ref={ref}
                className={cn(theme.card(variant), className)}
                {...props}
            >
                {children}
            </div>
        )
    }
)