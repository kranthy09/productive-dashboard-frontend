// lib/api/services/github.service.ts
import { apiClient } from '../client'
import { GitHubConnectionResponse, GitHubIntegration, GitHubRepository, GitHubStats, GitHubUser } from '../types'
export const githubService = {
    // Get GitHub OAuth URL for connection
    async getConnectionUrl(): Promise<GitHubConnectionResponse> {
        return apiClient.get<GitHubConnectionResponse>('/integrations/github/connect')
    },

    // Handle OAuth callback and connect account
    async connectAccount(code: string, state: string): Promise<GitHubIntegration> {
        return apiClient.post<GitHubIntegration>('/integrations/github/callback', {
            code,
            state
        })
    },

    // Get current GitHub integration status
    async getIntegration(): Promise<GitHubIntegration | null> {
        try {
            return await apiClient.get<GitHubIntegration>('/integrations/github')
        } catch (error) {
            // Return null if no integration exists (404)
            if (error instanceof Error && error.message.includes('404')) {
                return null
            }
            throw error
        }
    },

    // Disconnect GitHub account
    async disconnect(): Promise<void> {
        return apiClient.delete<void>('/integrations/github')
    },

    // Get GitHub user profile
    async getProfile(): Promise<GitHubUser> {
        return apiClient.get<GitHubUser>('/integrations/github/profile')
    },

    // Get user's repositories
    async getRepositories(page: number = 1, per_page: number = 10): Promise<GitHubRepository[]> {
        return apiClient.get<GitHubRepository[]>(`/integrations/github/repositories?page=${page}&per_page=${per_page}`)
    },

    // Get GitHub statistics
    async getStats(): Promise<GitHubStats> {
        return apiClient.get<GitHubStats>('/integrations/github/stats')
    },

    // Force sync GitHub data
    async sync(): Promise<{ message: string; tasks_started: number }> {
        return apiClient.post('/integrations/github/sync')
    }
}