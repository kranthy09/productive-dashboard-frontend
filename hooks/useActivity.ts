// hooks/useDashboard.ts
import { useState, useEffect } from 'react'
import { activityservice } from '@/lib/api/services/activity.service'
import { ActivitiesData } from '@/lib/api/types'
export function useActivity() {
    const [data, setData] = useState<ActivitiesData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchActivities()
    }, [])

    const fetchActivities = async () => {
        try {
            setLoading(true)
            setError(null)
            const activitiesdata = await activityservice.getActivities()
            setData(activitiesdata)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard')
        } finally {
            setLoading(false)
        }
    }

    return { data, loading, error, refetch: fetchActivities }
}