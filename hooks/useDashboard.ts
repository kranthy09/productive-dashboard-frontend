// hooks/useDashboard.ts
import { useState, useEffect } from 'react'
import { dashboardService } from '@/lib/api/services/dashboard.service'
import { DashboardData } from '@/lib/api/types'

export function useDashboard() {
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchDashboard()
    }, [])

    const fetchDashboard = async () => {
        try {
            setLoading(true)
            setError(null)
            const dashboardData = await dashboardService.getOverview()
            setData(dashboardData)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard')
        } finally {
            setLoading(false)
        }
    }

    return { data, loading, error, refetch: fetchDashboard }
}