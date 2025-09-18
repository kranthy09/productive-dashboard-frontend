'use client';

import { useActivity } from '@/hooks/useActivity';
import { useDesign } from '@/hooks/UseDesign';
import { ActivityCard } from '@/components/ActivityCard';
import { ThemedPage } from '@/components/ui/themed-page';
import { ThemedCard } from '@/components/ui/themed-card';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedBadge } from '@/components/ui/themed-badge';
import { LoadingPage } from '@/components/ui/loading-page';
import { ErrorPage } from '@/components/ui/error-page';
import { EmptyState } from '@/components/ui/empty-state';
import { Activity, Calendar, GitCommit, FileText, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ActivityPage() {
    const { data, loading, error, refetch } = useActivity();
    const { theme, compose } = useDesign();
    const [filterType, setFilterType] = useState<string | null>(null);

    if (loading) {
        return <LoadingPage message="Loading activities..." />;
    }

    if (error) {
        return <ErrorPage message={error} onRetry={refetch} />;
    }

    const activities = data?.activities || [];

    // Filter activities by type
    const filteredActivities = filterType
        ? activities.filter(activity => activity.type === filterType)
        : activities;

    // Get activity type counts
    const activityCounts = activities.reduce((acc, activity) => {
        acc[activity.type] = (acc[activity.type] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const activityTypes = [
        { type: 'commit', label: 'Commits', icon: GitCommit, count: activityCounts.commit || 0 },
        { type: 'note_created', label: 'Notes Created', icon: FileText, count: activityCounts.note_created || 0 },
        { type: 'note_updated', label: 'Notes Updated', icon: FileText, count: activityCounts.note_updated || 0 },
    ];

    return (
        <ThemedPage
            title="Activity Timeline"
            subtitle="Track your productivity journey across all platforms"
        >
            <div className={theme.spacing.section}>
                {/* Activity Summary Cards */}
                <div className={theme.grid(true, true, true, false)}>
                    {activityTypes.map((type, index) => (
                        <motion.div
                            key={type.type}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ThemedCard
                                variant="interactive"
                                className={`p-6 cursor-pointer ${filterType === type.type ? 'ring-2 ring-blue-500' : ''}`}
                                onClick={() => setFilterType(filterType === type.type ? null : type.type)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-blue-50 rounded-lg">
                                            <type.icon className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <ThemedText variant="h4">{type.count}</ThemedText>
                                            <ThemedText variant="bodySecondary">{type.label}</ThemedText>
                                        </div>
                                    </div>
                                    {filterType === type.type && (
                                        <ThemedBadge variant="primary">Filtered</ThemedBadge>
                                    )}
                                </div>
                            </ThemedCard>
                        </motion.div>
                    ))}
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-500" />
                        <ThemedText variant="bodySecondary">Filter:</ThemedText>
                    </div>
                    <div className="flex gap-2">
                        {filterType && (
                            <ThemedBadge
                                variant="primary"
                                className="cursor-pointer"
                                onClick={() => setFilterType(null)}
                            >
                                {activityTypes.find(t => t.type === filterType)?.label} ✕
                            </ThemedBadge>
                        )}
                        {!filterType && (
                            <ThemedText variant="bodySecondary">Showing all activities</ThemedText>
                        )}
                    </div>
                </div>

                {/* Activity Timeline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Activity className="h-6 w-6 text-purple-600" />
                        <ThemedText variant="h2">
                            {filterType ? 'Filtered Activities' : 'Recent Activity'}
                        </ThemedText>
                        <ThemedBadge variant="default">
                            {filteredActivities.length}
                        </ThemedBadge>
                    </div>

                    {filteredActivities.length === 0 ? (
                        <ThemedCard className="p-12">
                            <EmptyState
                                icon={<Activity className="h-6 w-6 text-gray-400" />}
                                title={filterType ? "No activities found" : "No activities yet"}
                                description={
                                    filterType
                                        ? `No ${activityTypes.find(t => t.type === filterType)?.label.toLowerCase()} found. Try a different filter.`
                                        : "Start creating notes or connecting GitHub to see your activity timeline!"
                                }
                            />
                        </ThemedCard>
                    ) : (
                        <div className={theme.spacing.stack}>
                            {filteredActivities.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + index * 0.05 }}
                                >
                                    <ActivityCard activity={activity} />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </ThemedPage>
    );
}