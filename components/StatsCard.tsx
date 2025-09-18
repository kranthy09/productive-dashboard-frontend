'use client'

import { ThemedCard } from "@/components/ui/themed-card"
import { ThemedText } from "@/components/ui/themed-text"
import { useDesign } from "@/hooks/UseDesign"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatsCardProps {
    title: string
    value: number | string
    icon?: React.ReactNode
    trend?: {
        value: number
        isPositive: boolean
    }
    description?: string
}

export function StatsCard({ title, value, icon, trend, description }: StatsCardProps) {
    const { theme, cn } = useDesign()

    return (
        <ThemedCard variant="base">
            <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                    <ThemedText variant="bodySecondary" className="font-medium">
                        {title}
                    </ThemedText>
                    {icon && <div className="text-gray-400">{icon}</div>}
                </div>

                <ThemedText variant="h2" className="text-2xl font-bold mb-1">
                    {value}
                </ThemedText>

                {trend && (
                    <div className={cn(
                        "flex items-center gap-1 text-xs mb-1",
                        trend.isPositive ? "text-green-600" : "text-red-600"
                    )}>
                        {trend.isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                        ) : (
                            <TrendingDown className="h-3 w-3" />
                        )}
                        <span>{trend.value}% from last week</span>
                    </div>
                )}

                {description && (
                    <ThemedText variant="caption">
                        {description}
                    </ThemedText>
                )}
            </div>
        </ThemedCard>
    )
}