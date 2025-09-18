import { useDesign } from '@/hooks/UseDesign'
import { ReactNode } from 'react'

interface ThemedPageProps {
    children: ReactNode
    title?: string
    subtitle?: string
    actions?: ReactNode
}

export const ThemedPage = ({ children, title, subtitle, actions }: ThemedPageProps) => {
    const { theme, cn } = useDesign()

    return (
        <div className={theme.layout.page}>
            <div className={theme.layout.container}>
                {(title || subtitle || actions) && (
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            {title && (
                                <h1 className={theme.text('h1')}>{title}</h1>
                            )}
                            {subtitle && (
                                <p className={cn(theme.text('bodySecondary'), 'mt-2')}>{subtitle}</p>
                            )}
                        </div>
                        {actions && (
                            <div className="flex items-center gap-4">
                                {actions}
                            </div>
                        )}
                    </div>
                )}
                {children}
            </div>
        </div>
    )
}