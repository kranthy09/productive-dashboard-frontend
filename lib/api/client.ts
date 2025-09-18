// frontend/lib/api/client.ts
import Cookies from 'js-cookie'

class APIClient {
    private baseURL: string

    constructor() {
        this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'
    }

    private getHeaders(): HeadersInit {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        }

        // Get token from cookies instead of localStorage
        const token = Cookies.get('auth_token')
        if (token) {
            headers['Authorization'] = `Bearer ${token}`
        }

        return headers
    }

    async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        const url = `${this.baseURL}${endpoint}`

        const config: RequestInit = {
            ...options,
            headers: {
                ...this.getHeaders(),
                ...options.headers,
            },
        }

        const response = await fetch(url, config)

        if (response.status === 401) {
            // Token expired - clear cookie and redirect
            Cookies.remove('auth_token')
            if (typeof window !== 'undefined') {
                window.location.href = '/login'
            }
            throw new Error('Authentication required')
        }

        if (!response.ok) {
            const error = await response.json().catch(() => ({}))
            throw new Error(error.detail || `Request failed: ${response.statusText}`)
        }

        return response.json()
    }

    // Remove the login method from here since AuthContext handles it now

    get<T>(endpoint: string) { return this.request<T>(endpoint, { method: 'GET' }) }
    post<T>(endpoint: string, data?: any) {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined
        })
    }
    put<T>(endpoint: string, data?: any) {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined
        })
    }
    delete<T>(endpoint: string) { return this.request<T>(endpoint, { method: 'DELETE' }) }
}

export const apiClient = new APIClient()