import { useDesign } from "@/hooks/UseDesign"
import { cn } from "@/lib/utils"

interface LoadingPageProps {
    message?: string
}

export const LoadingPage = ({ message = "Loading..." }: LoadingPageProps) => {
    const { compose, theme } = useDesign()

    return (
        <div className={compose.loadingPage()}>
            <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto">
                    <div className={cn(theme.animate.spin, "w-full h-full rounded-full border-4 border-gray-200 border-t-blue-600")} />
                </div>
                <p className={theme.text('bodySecondary')}>{message}</p>
            </div>
        </div>
    )
}