import { useDesign } from '@/hooks/UseDesign'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ThemedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger'
    size?: 'sm' | 'default' | 'lg'
    loading?: boolean
}

export const ThemedButton = forwardRef<HTMLButtonElement, ThemedButtonProps>(
    ({ variant = 'primary', size = 'default', loading, children, className, disabled, ...props }, ref) => {
        const { theme, cn } = useDesign()

        const sizeClasses = {
            sm: 'px-3 py-1.5 text-sm',
            default: 'px-4 py-2 text-base',
            lg: 'px-6 py-3 text-lg'
        }

        return (
            <button
                ref={ref}
                disabled={disabled || loading}
                className={cn(
                    theme.button(variant),
                    sizeClasses[size],
                    loading && theme.state.disabled,
                    disabled && theme.state.disabled,
                    theme.state.focus,
                    className
                )}
                {...props}
            >
                {loading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                )}
                {children}
            </button>
        )
    }
)
