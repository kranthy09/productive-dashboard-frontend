import { useDesign } from '@/hooks/UseDesign'
import { AlertCircle } from 'lucide-react'
import { ThemedButton } from './themed-button'
import { cn } from '@/lib/utils'

interface ErrorPageProps {
    title?: string
    message: string
    onRetry?: () => void
}

export const ErrorPage = ({
    title = "Something went wrong",
    message,
    onRetry
}: ErrorPageProps) => {
    const { compose, theme } = useDesign()

    return (
        <div className={compose.errorState()}>
            <div className={compose.emptyState()}>
                <div className="rounded-full bg-red-100 p-3 mb-4">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <h3 className={theme.text('h3')}>{title}</h3>
                <p className={cn(theme.text('bodySecondary'), 'max-w-md mb-4')}>
                    {message}
                </p>
                {onRetry && (
                    <ThemedButton variant="secondary" onClick={onRetry}>
                        Try again
                    </ThemedButton>
                )}
            </div>
        </div>
    )
}
