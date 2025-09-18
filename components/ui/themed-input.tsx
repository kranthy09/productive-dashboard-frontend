import { useDesign } from "@/hooks/UseDesign"
import { InputHTMLAttributes, forwardRef } from 'react'

interface ThemedInputProps extends InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean
    label?: string
    helpText?: string
    errorText?: string
}

export const ThemedInput = forwardRef<HTMLInputElement, ThemedInputProps>(
    ({ hasError, label, helpText, errorText, className, ...props }, ref) => {
        const { theme, compose, cn } = useDesign()
        const field = compose.formField(hasError)

        return (
            <div className={field.container}>
                {label && (
                    <label className={field.label}>
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={cn(field.input, className)}
                    {...props}
                />
                {helpText && !hasError && (
                    <p className={field.help}>{helpText}</p>
                )}
                {errorText && hasError && (
                    <p className={field.error}>{errorText}</p>
                )}
            </div>
        )
    }
)