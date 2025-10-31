import React from 'react'

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dia-orange via-dia-pink to-dia-deep-purple flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="relative w-16 h-16 mx-auto mb-4">
          {/* Spinning marigold */}
          <div className="absolute inset-0 border-4 border-dia-orange border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-2 border-dia-yellow border-b-transparent rounded-full animate-spin animate-reverse"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-dia-orange text-xl animate-pulse">🌼</span>
          </div>
        </div>
        <h3 className="text-lg font-dia font-bold text-dia-purple mb-2">
          Cargando...
        </h3>
        <p className="text-sm text-gray-600">
          Preparando tu experiencia del Día de Muertos
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner