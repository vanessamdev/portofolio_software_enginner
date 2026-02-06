import { useState } from 'react'

interface ImageProps {
  src: string
  alt: string
  className?: string
  fallback?: React.ReactNode
}

export default function Image({ src, alt, className = '', fallback }: ImageProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  if (hasError) {
    return (
      <div className={`flex items-center justify-center bg-dark-800 ${className}`}>
        {fallback || <span className="text-4xl">🖼️</span>}
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-dark-800 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
