'use client'

import { useDesign } from '@/hooks/UseDesign'
import { ThemedCard } from '@/components/ui/themed-card'
import { ThemedText } from '@/components/ui/themed-text'
import { ThemedBadge } from '@/components/ui/themed-badge'
import { motion } from 'framer-motion'
import { GitCommit, FileText, Sparkles, Activity, Calendar, ArrowRight } from 'lucide-react'

interface ActivityCardProps {
    activity: {
        id: string
        type: string
        timestamp: string
        normalized: {
            title: string
            description: string
            repository?: string
            language?: string
            word_count?: number
        }
    }
}

export function ActivityCard({ activity }: ActivityCardProps) {
    const { theme, compose, cn } = useDesign()

    const getActivityStyle = () => {
        switch (activity.type) {
            case 'commit':
                return {
                    icon: GitCommit,
                    iconColor: 'text-green-600',
                    bgColor: 'bg-green-50',
                    borderColor: 'border-l-green-500',
                    badgeVariant: 'success' as const
                }
            case 'note_created':
            case 'note_updated':
                return {
                    icon: FileText,
                    iconColor: 'text-blue-600',
                    bgColor: 'bg-blue-50',
                    borderColor: 'border-l-blue-500',
                    badgeVariant: 'primary' as const
                }
            case 'note_summarize':
            case 'note_enhance':
                return {
                    icon: Sparkles,
                    iconColor: 'text-purple-600',
                    bgColor: 'bg-purple-50',
                    borderColor: 'border-l-purple-500',
                    badgeVariant: 'accent' as const
                }
            default:
                return {
                    icon: Activity,
                    iconColor: 'text-gray-600',
                    bgColor: 'bg-gray-50',
                    borderColor: 'border-l-gray-500',
                    badgeVariant: 'default' as const
                }
        }
    }

    const style = getActivityStyle()
    const Icon = style.icon

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp)
        const now = new Date()
        const diff = now.getTime() - date.getTime()
        const hours = Math.floor(diff / (1000 * 60 * 60))

        if (hours < 1) {
            const minutes = Math.floor(diff / (1000 * 60))
            return `${minutes}m ago`
        } else if (hours < 24) {
            return `${hours}h ago`
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        }
    }

    const getActivityDisplayName = (type: string) => {
        const names = {
            'commit': 'Commit',
            'note_created': 'Note Created',
            'note_updated': 'Note Updated',
            'note_summarize': 'AI Summary',
            'note_enhance': 'AI Enhancement'
        }
        return names[type as keyof typeof names] || type.replace('_', ' ')
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: 5 }}
        >
            <ThemedCard
                variant="interactive"
                className={cn(
                    "relative flex items-start gap-4 p-4 border-l-4 transition-all duration-200 group",
                    style.borderColor,
                    style.bgColor
                )}
            >
                {/* Timeline connector */}
                <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-gray-200" />

                {/* Icon */}
                <div className={cn(
                    "relative z-10 p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow",
                    "bg-white"
                )}>
                    <Icon className={cn("h-5 w-5", style.iconColor)} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <ThemedText
                                variant="h4"
                                className="group-hover:text-purple-600 transition-colors"
                            >
                                {activity.normalized.title}
                            </ThemedText>
                            <ThemedText
                                variant="bodySecondary"
                                className="mt-1"
                            >
                                {activity.normalized.description}
                            </ThemedText>

                            {/* Metadata badges */}
                            <div className="flex items-center gap-2 mt-3">
                                <ThemedBadge variant={style.badgeVariant} className="text-xs">
                                    {getActivityDisplayName(activity.type)}
                                </ThemedBadge>

                                {activity.normalized.repository && (
                                    <ThemedBadge variant="default" className="text-xs">
                                        {activity.normalized.repository}
                                    </ThemedBadge>
                                )}

                                {activity.normalized.language && (
                                    <ThemedBadge variant="primary" className="text-xs">
                                        {activity.normalized.language}
                                    </ThemedBadge>
                                )}

                                {activity.normalized.word_count && (
                                    <ThemedBadge variant="default" className="text-xs">
                                        {activity.normalized.word_count} words
                                    </ThemedBadge>
                                )}
                            </div>
                        </div>

                        {/* Time */}
                        <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
                            <Calendar className="h-3 w-3" />
                            <span>{formatTime(activity.timestamp)}</span>
                        </div>
                    </div>
                </div>

                {/* Hover arrow */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="self-center"
                >
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                </motion.div>
            </ThemedCard>
        </motion.div>
    )
}