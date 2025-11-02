'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass-strong shadow-lg' : 'glass'
    } border-b border-white/20 py-4 px-6 backdrop-blur-xl`}>
      <div className="container mx-auto flex items-center justify-between">
        <Link 
          href="/" 
          className="text-3xl font-extrabold gradient-text hover:scale-110 transform transition-all duration-300"
        >
          GitMicro
        </Link>
        
        <div className="flex items-center gap-4">
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="px-5 py-2.5 glass rounded-xl hover:bg-white/30 transition-all duration-300 font-medium text-gray-700 glass-hover"
              >
                Dashboard
              </Link>
              <Link
                href="/generate"
                className="px-5 py-2.5 glass-strong rounded-xl hover:bg-white/40 transition-all duration-300 font-semibold text-gray-800 glass-hover pulse-glow"
              >
                Generate
              </Link>
              <button
                onClick={() => signOut()}
                className="px-5 py-2.5 glass rounded-xl hover:bg-white/30 transition-all duration-300 font-medium text-gray-700 glass-hover"
              >
                Sign Out
              </button>
            </>
          ) : (
            <button
              onClick={() => signIn('github')}
              className="px-8 py-3 glass-strong rounded-xl hover:bg-white/40 transition-all duration-300 font-semibold text-gray-800 glass-hover pulse-glow transform hover:scale-105"
            >
              Sign In with GitHub
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
