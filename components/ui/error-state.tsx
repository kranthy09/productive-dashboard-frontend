// components/ui/error-state.tsx
import { AlertCircle } from 'lucide-react'
import { ThemedButton } from './themed-button'

interface ErrorStateProps {
    title?: string
    message: string
    onRetry?: () => void
}

export function ErrorState({
    title = "Something went wrong",
    message,
    onRetry
}: ErrorStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-red-100 p-3 mb-4">
                <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-black text-center max-w-md mb-4">
                {message}
            </p>
            {onRetry && (
                <ThemedButton onClick={onRetry} size="sm">
                    Try again
                </ThemedButton>
            )}
        </div>
    )
}