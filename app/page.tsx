'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    // Add stagger animation on mount
    const elements = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('scale-in')
          }, index * 100)
          observer.unobserve(entry.target)
        }
      })
    })
    elements.forEach((el) => observer.observe(el))
  }, [])

  return (
    <>
      <Navbar />
      <main className="min-h-screen gradient-bg relative">
        {/* Floating Orbs Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl float"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-cyan-300/30 rounded-full blur-3xl float-delay-1"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-teal-300/30 rounded-full blur-3xl float-delay-2"></div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          {/* Hero Section */}
          <div className="text-center mb-20 mt-16 animate-on-scroll">
            <h1 className="text-8xl font-extrabold mb-8 leading-tight">
              <span className="gradient-text block">Generate READMEs</span>
              <span className="text-gray-800 block mt-2">in Seconds</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Stop wasting time on documentation. Paste your GitHub repo URL and get a 
              professional README with AI-powered analysis.
            </p>
            <Link
              href="/generate"
              className="inline-block px-10 py-5 glass-strong glass-hover glass-glow rounded-2xl text-lg font-semibold text-gray-800 pulse-glow transform transition-all duration-300 hover:scale-110 shimmer"
            >
              <span className="relative z-10">Get Started Free ✨</span>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            <div className="glass glass-hover glass-glow p-8 rounded-3xl animate-on-scroll transform transition-all duration-500 hover:scale-105">
              <div className="text-6xl mb-6 float">🚀</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">AI-Powered</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced AI analyzes your codebase and generates comprehensive READMEs with intelligent context understanding
              </p>
            </div>
            <div className="glass glass-hover glass-glow p-8 rounded-3xl animate-on-scroll transform transition-all duration-500 hover:scale-105">
              <div className="text-6xl mb-6 float-delay-1">⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Generate professional documentation in seconds, not hours. No more waiting around
              </p>
            </div>
            <div className="glass glass-hover glass-glow p-8 rounded-3xl animate-on-scroll transform transition-all duration-500 hover:scale-105">
              <div className="text-6xl mb-6 float-delay-2">💎</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Beautiful Results</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional formatting with badges, code blocks, and proper structure that impresses
              </p>
            </div>
          </div>

          {/* Pricing */}
          <div className="max-w-5xl mx-auto animate-on-scroll">
            <h2 className="text-5xl font-extrabold text-center mb-16 gradient-text">Simple Pricing</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass glass-hover glass-glow p-10 rounded-3xl transform transition-all duration-500 hover:scale-105">
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Free</h3>
                <div className="text-5xl font-extrabold mb-6 gradient-text">
                  $0<span className="text-xl text-gray-500">/month</span>
                </div>
                <ul className="space-y-4 mb-8 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>3 READMEs per month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>3 Repo summaries per month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Public repositories only</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Basic templates</span>
                  </li>
                </ul>
              </div>
              <div className="glass-strong glass-hover glass-glow p-10 rounded-3xl transform transition-all duration-500 hover:scale-105 pulse-glow relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-to-br from-blue-500 to-cyan-500 text-white px-4 py-1 rounded-bl-2xl text-sm font-bold">
                  POPULAR
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800 mt-4">Pro</h3>
                <div className="text-5xl font-extrabold mb-6 gradient-text">
                  $5<span className="text-xl text-gray-500">/month</span>
                </div>
                <ul className="space-y-4 mb-8 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Unlimited READMEs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Unlimited summaries</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Private repositories</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>Custom templates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>API access</span>
                  </li>
                </ul>
                <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transform transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-cyan-600">
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
