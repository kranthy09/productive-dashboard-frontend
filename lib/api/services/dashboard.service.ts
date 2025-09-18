// lib/api/services/dashboard.service.ts
import { apiClient } from '../client'
import { DashboardData } from '../types'

export const dashboardService = {
    async getOverview(): Promise<DashboardData> {
        return apiClient.get<DashboardData>('/dashboard/overview')
    }
}