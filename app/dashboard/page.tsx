'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import LoadingSpinner from '@/components/LoadingSpinner'

interface UsageData {
  plan: string
  usage: {
    readme: { current: number; limit: number | string }
    summary: { current: number; limit: number | string }
  }
  subscription: any
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [usageData, setUsageData] = useState<UsageData | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchUsage = useCallback(async () => {
    try {
      const res = await fetch('/api/user/usage')
      const data = await res.json()
      setUsageData(data)
    } catch (error) {
      console.error('Failed to fetch usage:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const getProgressWidth = (current: number, limit: number | string) => {
    if (limit === Infinity) return 0
    return Math.min((current / Number(limit || 3)) * 100, 100)
  }

  useEffect(() => {
    if (status === 'authenticated') {
      fetchUsage()
    }
  }, [status, fetchUsage])

  if (status === 'unauthenticated') {
    router.push('/')
    return null
  }

  if (status === 'loading' || loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen gradient-bg flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading your dashboard..." />
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen gradient-bg py-8 pt-24 relative overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl float"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl float-delay-1"></div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <h1 className="text-5xl font-extrabold mb-12 text-center scale-in">
            <span className="gradient-text">Dashboard</span>
          </h1>

          {/* Plan Info */}
          <div className="glass glass-glow p-8 rounded-3xl mb-8 glass-hover scale-in">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Current Plan</h2>
            <div className="text-4xl font-extrabold capitalize mb-4 gradient-text">
              {usageData?.plan || 'Free'}
            </div>
            {usageData?.plan === 'free' && (
              <button className="mt-4 px-8 py-4 rounded-2xl transition-all duration-300 font-semibold glass-hover transform hover:scale-105 bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-cyan-600">
                Upgrade to Pro ($5/month) 🚀
              </button>
            )}
          </div>

          {/* Usage Stats */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="glass glass-glow p-8 rounded-3xl glass-hover scale-in">
              <h3 className="text-xl font-bold mb-6 text-gray-800">README Generation</h3>
              <div className="text-4xl font-extrabold mb-4 gradient-text">
                {usageData?.usage.readme.current || 0} / {usageData?.usage.readme.limit === Infinity ? '∞' : usageData?.usage.readme.limit || 3}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                  style={{
                    width: `${getProgressWidth(
                      usageData?.usage.readme.current || 0,
                      usageData?.usage.readme.limit || 3
                    )}%`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent shimmer"></div>
                </div>
              </div>
            </div>

            <div className="glass glass-glow p-8 rounded-3xl glass-hover scale-in">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Repo Summaries</h3>
              <div className="text-4xl font-extrabold mb-4 gradient-text">
                {usageData?.usage.summary.current || 0} / {usageData?.usage.summary.limit === Infinity ? '∞' : usageData?.usage.summary.limit || 3}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                  style={{
                    width: `${getProgressWidth(
                      usageData?.usage.summary.current || 0,
                      usageData?.usage.summary.limit || 3
                    )}%`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent shimmer"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass glass-glow p-8 rounded-3xl glass-hover scale-in">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Quick Actions</h2>
            <div className="flex gap-4">
              <button
                onClick={() => router.push('/generate')}
                className="flex-1 px-8 py-4 glass-strong rounded-2xl hover:bg-white/50 transition-all duration-300 font-semibold text-gray-800 glass-hover pulse-glow transform hover:scale-105"
              >
                📝 Generate README
              </button>
              <button
                onClick={() => router.push('/generate')}
                className="flex-1 px-8 py-4 glass rounded-2xl hover:bg-white/40 transition-all duration-300 font-medium text-gray-700 glass-hover transform hover:scale-105"
              >
                📊 Generate Summary
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
