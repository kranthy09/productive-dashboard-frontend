// app/page.tsx
import Link from 'next/link'
import { ThemedButton } from '@/components/ui/themed-button'
import { ThemedText } from '@/components/ui/themed-text'
import { ArrowRight, Brain } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <div className="text-center space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Brain className="h-16 w-16 text-blue-600" />
          </div>

          <ThemedText variant="h1" className="text-5xl font-bold">
            Personal Productivity Dashboard
          </ThemedText>

          <ThemedText variant="body" className="text-xl max-w-2xl mx-auto">
            Track your coding, organize your notes, and boost your productivity
            with AI-powered insights.
          </ThemedText>

          <div className="pt-8">
            <ThemedButton variant="accent" className="px-8 py-3 text-lg">
              <Link href="/dashboard" className="flex items-center">
                Go to Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </ThemedButton>
          </div>

          <ThemedText variant="caption" className="pt-12">
            Version 1.0 • Built with Next.js, TypeScript & AI
          </ThemedText>
        </div>
      </div>
    </div>
  )
}