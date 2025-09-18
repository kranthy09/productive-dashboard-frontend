'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { ThemedButton } from '@/components/ui/themed-button'
import { ThemedCard } from '@/components/ui/themed-card'
import { ThemedText } from '@/components/ui/themed-text'
import { ThemedInput } from '@/components/ui/themed-input'
import { useDesign } from '@/hooks/UseDesign'
import Link from 'next/link'
import { Loader2, Brain } from 'lucide-react'

export default function LoginPage() {
    const { login } = useAuth()
    const { theme, cn } = useDesign()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(email, password)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed')
            setLoading(false)
        }
    }

    return (
        <div className={cn(theme.layout.page, "flex items-center justify-center")}>
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                        <Brain className="h-12 w-12 text-blue-600" />
                    </div>
                    <ThemedText variant="h2">Productivity AI</ThemedText>
                    <ThemedText variant="bodySecondary">
                        Sign in to your account
                    </ThemedText>
                </div>

                <ThemedCard variant="elevated">
                    <div className="p-6">
                        <div className="mb-6">
                            <ThemedText variant="h3" className="text-center">Welcome Back</ThemedText>
                        </div>

                        <form onSubmit={handleSubmit} className={theme.spacing.stack}>
                            <ThemedInput
                                type="email"
                                label="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                disabled={loading}
                                hasError={!!error}
                            />

                            <ThemedInput
                                type="password"
                                label="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                disabled={loading}
                                hasError={!!error}
                            />

                            {error && (
                                <div className={cn(
                                    "p-3 rounded-lg text-sm",
                                    theme.colors.error[50]
                                )}>
                                    {error}
                                </div>
                            )}

                            <ThemedButton
                                type="submit"
                                variant="primary"
                                className="w-full"
                                loading={loading}
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </ThemedButton>
                        </form>

                        <div className="mt-6 text-center">
                            <ThemedText variant="bodySecondary">
                                Don't have an account?{' '}
                                <Link href="/register" className="text-blue-600 hover:underline font-medium">
                                    Sign up
                                </Link>
                            </ThemedText>
                        </div>
                    </div>
                </ThemedCard>
            </div>
        </div>
    )
}