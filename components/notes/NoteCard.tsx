'use client'

import { useDesign } from '@/hooks/UseDesign'
import { ThemedCard } from '@/components/ui/themed-card'
import { ThemedText } from '../ui/themed-text'
import { ThemedBadge } from '../ui/themed-badge'
import { FileText, Sparkles, Clock, Hash, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

interface NoteCardProps {
    note: {
        id: string
        title: string
        content_preview?: string
        word_count: number
        has_ai_summary?: boolean
        updated_at: string
        tags?: string[]
    }
}

export function NoteCard({ note }: NoteCardProps) {
    const { theme, compose, cn } = useDesign()

    const formatTimeAgo = (dateString: string) => {
        const date = new Date(dateString)
        const now = new Date()
        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

        if (seconds < 60) return 'just now'
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
        return `${Math.floor(seconds / 86400)}d ago`
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.02, translateY: -5 }}
            className="h-full"
        >
            <ThemedCard variant="interactive" className="h-full overflow-hidden group">
                {/* Gradient accent bar */}
                <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

                <div className="p-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <ThemedText
                            variant="h4"
                            className={cn(
                                "line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
                            )}
                        >
                            {note.title}
                        </ThemedText>
                        <div className="p-2 rounded-lg bg-blue-50 opacity-60 group-hover:opacity-100 transition-opacity">
                            <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                    </div>

                    {/* Content preview */}
                    <ThemedText
                        variant="bodySecondary"
                        className="line-clamp-3 leading-relaxed"
                    >
                        {note.content_preview}
                    </ThemedText>

                    {/* Tags */}
                    {note.tags && note.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {note.tags.slice(0, 3).map((tag, i) => (
                                <ThemedBadge
                                    key={i}
                                    variant="accent"
                                    className="text-xs"
                                >
                                    <Hash className="h-3 w-3 mr-1" />
                                    {tag}
                                </ThemedBadge>
                            ))}
                            {note.tags.length > 3 && (
                                <ThemedBadge variant="default" className="text-xs">
                                    +{note.tags.length - 3} more
                                </ThemedBadge>
                            )}
                        </div>
                    )}

                    {/* Footer */}
                    <div className={cn(
                        "flex items-center justify-between pt-3 border-t",
                        theme.colors.border
                    )}>
                        <div className="flex items-center gap-3 text-xs">
                            <div className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3 text-gray-500" />
                                <ThemedText variant="caption">
                                    {note.word_count} words
                                </ThemedText>
                            </div>
                            {note.has_ai_summary && (
                                <ThemedBadge variant="accent" className="text-xs">
                                    <Sparkles className="h-3 w-3 mr-1" />
                                    AI Enhanced
                                </ThemedBadge>
                            )}
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-gray-500" />
                            <ThemedText variant="caption">
                                {formatTimeAgo(note.updated_at)}
                            </ThemedText>
                        </div>
                    </div>
                </div>
            </ThemedCard>
        </motion.div>
    )
}