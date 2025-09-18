import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"
import { Sidebar } from "@/components/layout/Sidebar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Productivity Dashboard",
  description: "AI-powered personal productivity tracking",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen bg-gray-50">
          <AuthProvider>
            <Sidebar />
            <main className="flex-1 overflow-y-auto md:ml-64">
              {children}
            </main>
          </AuthProvider>
        </div>
      </body>
    </html>
  )
}