// app/dashboard/page.tsx
'use client'

import { useDashboard } from '@/hooks/useDashboard'
import { useDesign } from '@/hooks/UseDesign'
import { NoteCard } from '@/components/notes/NoteCard'
import { ThemedPage } from '@/components/ui/themed-page'
import { ThemedCard } from '@/components/ui/themed-card'
import { ThemedText } from '@/components/ui/themed-text'
import { ThemedButton } from '@/components/ui/themed-button'
import { ThemedBadge } from '@/components/ui/themed-badge'
import { LoadingPage } from '@/components/ui/loading-page'
import { ErrorPage } from '@/components/ui/error-page'
import { EmptyState } from '@/components/ui/empty-state'
import { motion } from 'framer-motion'
import {
    Plus, GitCommit, FileText,
    Sparkles, Activity, BookOpen,
    TrendingUp
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
    const { data, loading, error, refetch } = useDashboard()
    const { theme, compose, cn } = useDesign()

    if (loading) {
        return <LoadingPage message="Loading your workspace..." />
    }

    if (error) {
        return <ErrorPage message={error} onRetry={refetch} />
    }

    const stats = [
        {
            title: "Weekly Commits",
            value: data?.summary.this_week_commits || 0,
            icon: GitCommit,
            color: "text-green-600",
            bgColor: "bg-green-50",
            change: "+12%",
            changeType: "increase" as const
        },
        {
            title: "Notes Created",
            value: data?.summary.notes_this_week || 0,
            icon: FileText,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            change: "+24%",
            changeType: "increase" as const
        },
        {
            title: "Total Notes",
            value: data?.summary.total_notes || 0,
            icon: BookOpen,
            color: "text-purple-600",
            bgColor: "bg-purple-50",
            change: "+8%",
            changeType: "increase" as const
        },
        {
            title: "Total Activities",
            value: data?.summary.total_activities || 0,
            icon: Activity,
            color: "text-orange-600",
            bgColor: "bg-orange-50",
            change: "+32%",
            changeType: "increase" as const
        }
    ]

    return (
        <ThemedPage
            title="Productivity Dashboard"
            subtitle="Track your progress, organize your thoughts"
            actions={
                <Link href="/notes/new">
                    <ThemedButton variant="accent" className='flex'>
                        <Plus className="mt-1 mr-3 h-4 w-4" />
                        New Note
                    </ThemedButton>
                </Link>
            }
        >
            <div className={theme.spacing.section}>
                {/* Stats Grid */}
                <div className={theme.grid(true, true, true, true)}>
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ThemedCard variant="elevated" className="relative overflow-hidden p-6 group hover:scale-105 transition-transform">
                                <div className={cn("absolute inset-0 opacity-5", stat.bgColor)} />
                                <div className="relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={cn("p-3 rounded-xl", stat.bgColor)}>
                                            <stat.icon className={cn("h-6 w-6", stat.color)} />
                                        </div>
                                        <ThemedBadge variant="success" className="text-xs">
                                            {stat.change}
                                        </ThemedBadge>
                                    </div>
                                    <div className={theme.spacing.stack}>
                                        <ThemedText variant="h2" className="text-3xl font-bold">
                                            {stat.value}
                                        </ThemedText>
                                        <ThemedText variant="bodySecondary">
                                            {stat.title}
                                        </ThemedText>
                                    </div>
                                </div>
                            </ThemedCard>
                        </motion.div>
                    ))}
                </div>

                {/* Recent Notes Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="flex items-center justify-between mb-6">
                        <ThemedText variant="h2" className="flex items-center gap-2">
                            <FileText className="h-6 w-6 text-blue-600" />
                            Recent Notes
                        </ThemedText>
                        <Link href="/notes" className={cn(theme.colors.primary, "hover:underline font-medium")}>
                            View all →
                        </Link>
                    </div>

                    {!data?.recent_notes || data.recent_notes.length === 0 ? (
                        <ThemedCard className="p-12">
                            <EmptyState
                                icon={<FileText className="h-6 w-6 text-gray-400" />}
                                title="No notes yet"
                                description="Create your first note to get started tracking your thoughts and ideas!"
                                actionLabel="Create Note"
                                onAction={() => window.location.href = '/notes/new'}
                            />
                        </ThemedCard>
                    ) : (
                        <div className={theme.grid(true, true, true)}>
                            {data.recent_notes.map((note, index) => (
                                <Link key={note.id} href={`/notes/${note.id}`}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                    >
                                        <NoteCard note={note} />
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <ThemedText variant="h3" className="mb-4">
                        Quick Actions
                    </ThemedText>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/notes/new">
                            <ThemedCard variant="interactive" className="p-6 text-center group">
                                <div className="w-12 h-12 mx-auto mb-4 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                    <Plus className="h-6 w-6 text-blue-600" />
                                </div>
                                <ThemedText variant="h4" className="mb-2">Create Note</ThemedText>
                                <ThemedText variant="bodySecondary">
                                    Start writing your thoughts and ideas
                                </ThemedText>
                            </ThemedCard>
                        </Link>

                        <Link href="/activity">
                            <ThemedCard variant="interactive" className="p-6 text-center group">
                                <div className="w-12 h-12 mx-auto mb-4 bg-green-50 rounded-lg flex items-center justify-center group-hover:bg-green-100 transition-colors">
                                    <Activity className="h-6 w-6 text-green-600" />
                                </div>
                                <ThemedText variant="h4" className="mb-2">View Activity</ThemedText>
                                <ThemedText variant="bodySecondary">
                                    See your productivity timeline
                                </ThemedText>
                            </ThemedCard>
                        </Link>

                        <Link href="/settings">
                            <ThemedCard variant="interactive" className="p-6 text-center group">
                                <div className="w-12 h-12 mx-auto mb-4 bg-purple-50 rounded-lg flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                                    <Sparkles className="h-6 w-6 text-purple-600" />
                                </div>
                                <ThemedText variant="h4" className="mb-2">AI Features</ThemedText>
                                <ThemedText variant="bodySecondary">
                                    Configure AI enhancements
                                </ThemedText>
                            </ThemedCard>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </ThemedPage>
    )
}