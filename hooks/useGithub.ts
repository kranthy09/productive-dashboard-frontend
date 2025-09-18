// hooks/useGitHub.ts
import { useState, useEffect, useCallback } from 'react'
import { githubService } from '@/lib/api/services/github.service'
import { GitHubIntegration, GitHubUser, GitHubRepository, GitHubStats } from "@/lib/api/types"


export function useGitHub() {
    const [integration, setIntegration] = useState<GitHubIntegration | null>(null)
    const [profile, setProfile] = useState<GitHubUser | null>(null)
    const [repositories, setRepositories] = useState<GitHubRepository[]>([])
    const [stats, setStats] = useState<GitHubStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isConnecting, setIsConnecting] = useState(false)
    const [isSyncing, setIsSyncing] = useState(false)

    // Check if GitHub is connected
    const isConnected = integration?.is_active || false

    // Fetch GitHub integration status
    const fetchIntegration = useCallback(async () => {
        try {
            setError(null)
            const integration = await githubService.getIntegration()
            setIntegration(integration)

            // If connected, fetch additional data
            if (integration?.is_active) {
                await Promise.all([
                    fetchProfile(),
                    fetchRepositories(),
                    fetchStats()
                ])
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch GitHub integration'
            setError(errorMessage)
            console.error('Error fetching GitHub integration:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    // Fetch GitHub profile
    const fetchProfile = useCallback(async () => {
        try {
            const profile = await githubService.getProfile()
            setProfile(profile)
        } catch (err) {
            console.error('Error fetching GitHub profile:', err)
            // Don't set error state for profile fetch failures
        }
    }, [])

    // Fetch repositories
    const fetchRepositories = useCallback(async (page: number = 1) => {
        try {
            const repos = await githubService.getRepositories(page, 10)
            if (page === 1) {
                setRepositories(repos)
            } else {
                setRepositories(prev => [...prev, ...repos])
            }
        } catch (err) {
            console.error('Error fetching repositories:', err)
        }
    }, [])

    // Fetch GitHub stats
    const fetchStats = useCallback(async () => {
        try {
            const stats = await githubService.getStats()
            setStats(stats)
        } catch (err) {
            console.error('Error fetching GitHub stats:', err)
        }
    }, [])

    // Initialize GitHub connection
    const connect = useCallback(async () => {
        try {
            setIsConnecting(true)
            setError(null)

            const { auth_url } = await githubService.getConnectionUrl()

            // Open GitHub OAuth in new window
            const popup = window.open(
                auth_url,
                'github-oauth',
                'width=600,height=700,scrollbars=yes,resizable=yes'
            )

            // Listen for OAuth completion
            return new Promise<void>((resolve, reject) => {
                const checkClosed = setInterval(() => {
                    if (popup?.closed) {
                        clearInterval(checkClosed)
                        // Refresh integration status after OAuth
                        fetchIntegration().then(resolve).catch(reject)
                    }
                }, 1000)

                // Handle OAuth success via postMessage
                const handleMessage = (event: MessageEvent) => {
                    if (event.origin !== window.location.origin) return

                    if (event.data.type === 'github-oauth-success') {
                        clearInterval(checkClosed)
                        popup?.close()
                        window.removeEventListener('message', handleMessage)
                        fetchIntegration().then(resolve).catch(reject)
                    }

                    if (event.data.type === 'github-oauth-error') {
                        clearInterval(checkClosed)
                        popup?.close()
                        window.removeEventListener('message', handleMessage)
                        reject(new Error(event.data.error || 'OAuth failed'))
                    }
                }

                window.addEventListener('message', handleMessage)

                // Timeout after 5 minutes
                setTimeout(() => {
                    clearInterval(checkClosed)
                    popup?.close()
                    window.removeEventListener('message', handleMessage)
                    reject(new Error('OAuth timeout'))
                }, 5 * 60 * 1000)
            })
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to connect GitHub'
            setError(errorMessage)
            throw err
        } finally {
            setIsConnecting(false)
        }
    }, [fetchIntegration])

    // Disconnect GitHub account
    const disconnect = useCallback(async () => {
        try {
            setError(null)
            await githubService.disconnect()

            // Reset state
            setIntegration(null)
            setProfile(null)
            setRepositories([])
            setStats(null)
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to disconnect GitHub'
            setError(errorMessage)
            throw err
        }
    }, [])

    // Sync GitHub data
    const sync = useCallback(async () => {
        try {
            setIsSyncing(true)
            setError(null)

            await githubService.sync()

            // Refresh data after sync
            await fetchIntegration()
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to sync GitHub data'
            setError(errorMessage)
            throw err
        } finally {
            setIsSyncing(false)
        }
    }, [fetchIntegration])

    // Load integration on mount
    useEffect(() => {
        fetchIntegration()
    }, [fetchIntegration])

    return {
        // State
        integration,
        profile,
        repositories,
        stats,
        loading,
        error,
        isConnected,
        isConnecting,
        isSyncing,

        // Actions
        connect,
        disconnect,
        sync,
        refetch: fetchIntegration,
        fetchMoreRepositories: (page: number) => fetchRepositories(page)
    }
}