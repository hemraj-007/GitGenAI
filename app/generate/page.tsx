'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useREADMEStore } from '@/store/useREADMEStore'
import Navbar from '@/components/Navbar'
import { useRouter } from 'next/navigation'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function GeneratePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [repoUrl, setRepoUrl] = useState('')
  const { 
    readmeContent, 
    summary, 
    isLoading, 
    error,
    setRepoUrl: setStoreUrl,
    setREADME,
    setSummary,
    setLoading,
    setError,
    reset,
  } = useREADMEStore()
  const [activeTab, setActiveTab] = useState<'readme' | 'summary'>('readme')

  // Redirect if not authenticated
  if (status === 'unauthenticated') {
    router.push('/')
    return null
  }

  const handleGenerate = async () => {
    if (!repoUrl.trim()) {
      setError('Please enter a repository URL')
      return
    }

    setLoading(true)
    setError(null)
    setStoreUrl(repoUrl)

    try {
      const endpoint = activeTab === 'readme' 
        ? '/api/readme/generate' 
        : '/api/readme/summary'

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoUrl }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate')
      }

      if (activeTab === 'readme') {
        setREADME(data.readme)
      } else {
        setSummary(data.summary)
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    const content = activeTab === 'readme' ? readmeContent : summary
    navigator.clipboard.writeText(content)
    // You could add a toast notification here
  }

  const handleDownload = () => {
    const content = activeTab === 'readme' ? readmeContent : summary
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'README.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (status === 'loading') {
    return (
      <>
        <Navbar />
        <div className="min-h-screen gradient-bg flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading generator..." />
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
          <div className="absolute top-20 right-10 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl float"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl float-delay-1"></div>
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <h1 className="text-5xl font-extrabold mb-10 text-center">
            <span className="gradient-text">Generate README</span>
          </h1>

          {/* Input Section */}
          <div className="glass glass-glow p-8 rounded-3xl mb-8 glass-hover scale-in">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveTab('readme')}
                className={`px-8 py-3 rounded-2xl transition-all duration-300 font-semibold transform ${
                  activeTab === 'readme'
                    ? 'glass-strong bg-white/90 text-gray-800 scale-105 pulse-glow'
                    : 'glass text-gray-600 hover:bg-white/30'
                }`}
              >
                📝 README
              </button>
              <button
                onClick={() => setActiveTab('summary')}
                className={`px-8 py-3 rounded-2xl transition-all duration-300 font-semibold transform ${
                  activeTab === 'summary'
                    ? 'glass-strong bg-white/90 text-gray-800 scale-105 pulse-glow'
                    : 'glass text-gray-600 hover:bg-white/30'
                }`}
              >
                📊 Repo Summary
              </button>
            </div>

            <div className="flex gap-4">
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repository"
                className="flex-1 px-6 py-4 glass rounded-2xl bg-white/60 border border-white/40 focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:bg-white/80 text-gray-800 placeholder-gray-500 transition-all duration-300"
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleGenerate()}
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="px-10 py-4 glass-strong rounded-2xl hover:bg-white/50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed font-semibold text-gray-800 glass-hover pulse-glow transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center gap-3 min-w-[180px]"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  '✨ Generate'
                )}
              </button>
            </div>

            {error && (
              <div className="mt-6 p-4 glass bg-red-50 border border-red-200 rounded-2xl text-red-700 glass-hover scale-in">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚠️</span>
                  <span>{error}</span>
                </div>
              </div>
            )}
          </div>

          {/* Output Section */}
          {(readmeContent || summary) && (
            <div className="glass glass-glow p-8 rounded-3xl glass-hover scale-in">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold gradient-text">
                  {activeTab === 'readme' ? '📄 Generated README' : '📊 Repository Summary'}
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={handleCopy}
                    className="px-6 py-3 glass rounded-xl hover:bg-white/40 transition-all duration-300 font-medium text-gray-700 glass-hover transform hover:scale-105"
                  >
                    📋 Copy
                  </button>
                  {activeTab === 'readme' && (
                    <button
                      onClick={handleDownload}
                      className="px-6 py-3 glass rounded-xl hover:bg-white/40 transition-all duration-300 font-medium text-gray-700 glass-hover transform hover:scale-105"
                    >
                      💾 Download
                    </button>
                  )}
                </div>
              </div>

              <div className="glass bg-white/40 p-6 rounded-2xl overflow-auto max-h-[600px] border border-white/50">
                <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800 leading-relaxed">
                  {activeTab === 'readme' ? readmeContent : summary}
                </pre>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
