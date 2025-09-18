// lib/api/services/dashboard.service.ts
import { apiClient } from '../client'
import { ActivitiesData } from '../types'

export const activityservice = {
    async getActivities(): Promise<ActivitiesData> {
        return apiClient.get<ActivitiesData>('/activities')
    }
}