import { useDesign } from '@/hooks/UseDesign'
import { ReactNode } from 'react'
import { ThemedButton } from './themed-button'

interface EmptyStateProps {
    icon?: ReactNode
    title: string
    description: string
    actionLabel?: string
    onAction?: () => void
}

export const EmptyState = ({
    icon,
    title,
    description,
    actionLabel,
    onAction
}: EmptyStateProps) => {
    const { compose, theme, cn } = useDesign()

    return (
        <div className={compose.emptyState()}>
            {icon && (
                <div className="rounded-full bg-gray-100 p-3 mb-4">
                    {icon}
                </div>
            )}
            <h3 className={theme.text('h3')}>{title}</h3>
            <p className={cn(theme.text('bodySecondary'), 'max-w-md mb-4')}>
                {description}
            </p>
            {actionLabel && onAction && (
                <ThemedButton onClick={onAction}>
                    {actionLabel}
                </ThemedButton>
            )}
        </div>
    )
}