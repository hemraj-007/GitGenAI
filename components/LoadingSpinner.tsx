'use client'

export default function LoadingSpinner({ size = 'lg', text }: { size?: 'sm' | 'md' | 'lg'; text?: string }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20'
  }

  const ringSizeClasses = {
    sm: 'border-2',
    md: 'border-2',
    lg: 'border-4'
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className={`relative ${sizeClasses[size]}`}>
        {/* Outer rotating ring with gradient */}
        <div className={`absolute inset-0 ${ringSizeClasses[size]} border-blue-200/50 rounded-full`}></div>
        <div className={`absolute inset-0 ${ringSizeClasses[size]} border-transparent border-t-blue-500 rounded-full animate-spin`} style={{ animationDuration: '1s' }}></div>
        <div className={`absolute inset-0 ${ringSizeClasses[size]} border-transparent border-r-cyan-500 rounded-full animate-spin`} style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
        
        {/* Middle pulsing gradient circle */}
        <div className="absolute inset-1 bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 rounded-full animate-pulse" style={{ animationDuration: '2s' }}></div>
        
        {/* Inner rotating dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-white rounded-full shadow-lg animate-ping" style={{ animationDuration: '1.5s' }}></div>
        </div>

        {/* Floating particles */}
        <div className="absolute top-0 left-1/2 w-1 h-1 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
        <div className="absolute top-1/2 right-0 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '0.5s', animationDuration: '2s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-teal-400 rounded-full animate-ping" style={{ animationDelay: '1s', animationDuration: '2s' }}></div>
        <div className="absolute top-1/2 left-0 w-1 h-1 bg-blue-300 rounded-full animate-ping" style={{ animationDelay: '1.5s', animationDuration: '2s' }}></div>
      </div>
      {text && (
        <div className="text-center">
          <p className="text-gray-700 font-semibold text-lg mb-2 animate-pulse">{text}</p>
          <div className="flex gap-1 justify-center">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      )}
    </div>
  )
}
