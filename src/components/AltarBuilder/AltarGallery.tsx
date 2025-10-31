import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { setCurrentAltar } from '../../store/slices/altarSlice'
import { Altar } from '../../types'

interface AltarGalleryProps {
  onClose: () => void
  isMobile?: boolean
}

const AltarGallery: React.FC<AltarGalleryProps> = ({ onClose, isMobile = false }) => {
  const dispatch = useDispatch()
  const { savedAltars, currentAltar } = useSelector((state: RootState) => state.altar)

  const handleLoadAltar = (altar: Altar) => {
    dispatch(setCurrentAltar(altar))
    onClose()
  }

  const getElementIcon = (type: string) => {
    switch (type) {
      case 'marigold':
        return '🌼'
      case 'candle':
        return '🕯️'
      case 'photo':
        return '🖼️'
      case 'food':
        return '🍞'
      case 'personal_object':
        return '💎'
      default:
        return '⭐'
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg max-w-4xl w-full max-h-[85vh] overflow-y-auto ${
      isMobile ? 'p-4' : 'p-6'
    }`}>
      <div className={`flex items-center justify-between ${isMobile ? 'mb-4' : 'mb-6'}`}>
        <h2 className={`font-semibold text-gray-800 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
          Altar Gallery
        </h2>
        <button
          onClick={onClose}
          className={`text-gray-400 hover:text-gray-600 transition-colors ${
            isMobile ? 'text-lg p-2 -m-2' : 'text-xl'
          }`}
          aria-label="Close gallery"
        >
          ✕
        </button>
      </div>

      {savedAltars.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🕯️</div>
          <h3 className="text-xl font-medium text-gray-800 mb-2">No saved altars yet</h3>
          <p className="text-gray-600">Create and save your first altar to see it here</p>
        </div>
      ) : (
        <div className={`grid gap-4 ${
          isMobile 
            ? 'grid-cols-1 sm:grid-cols-2' 
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        }`}>
          {savedAltars.map((altar) => (
            <div
              key={altar.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-lg ${
                currentAltar?.id === altar.id
                  ? 'border-dia-orange bg-dia-orange/5'
                  : 'border-gray-200 hover:border-dia-orange/50'
              }`}
              onClick={() => handleLoadAltar(altar)}
            >
              {/* Altar Preview */}
              <div className="relative bg-gradient-to-b from-amber-50 to-orange-100 rounded-lg h-32 mb-3 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-800 to-transparent"></div>
                </div>
                
                {/* Mini elements preview */}
                <div className="absolute inset-2">
                  {altar.elements.slice(0, 6).map((element) => (
                    <div
                      key={element.id}
                      className="absolute text-sm"
                      style={{
                        left: `${(element.position.x / 800) * 100}%`,
                        top: `${(element.position.y / 600) * 100}%`,
                        transform: `rotate(${element.rotation}deg) scale(0.6)`,
                      }}
                    >
                      {getElementIcon(element.type)}
                    </div>
                  ))}
                  
                  {altar.elements.length > 6 && (
                    <div className="absolute bottom-1 right-1 text-xs text-gray-500 bg-white/80 rounded px-1">
                      +{altar.elements.length - 6} more
                    </div>
                  )}
                </div>

                {/* Current altar indicator */}
                {currentAltar?.id === altar.id && (
                  <div className="absolute top-2 right-2 bg-dia-orange text-white text-xs px-2 py-1 rounded-full">
                    Current
                  </div>
                )}
              </div>

              {/* Altar Info */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 truncate">
                  {altar.name}
                </h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>{altar.elements.length} elements</div>
                  <div>Updated {formatDate(altar.updatedAt)}</div>
                </div>
              </div>

              {/* Element types summary */}
              <div className="mt-3 flex flex-wrap gap-1">
                {Array.from(new Set(altar.elements.map(el => el.type))).slice(0, 4).map((type) => (
                  <span
                    key={type}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                  >
                    {getElementIcon(type)} {type}
                  </span>
                ))}
                {Array.from(new Set(altar.elements.map(el => el.type))).length > 4 && (
                  <span className="text-xs text-gray-500">
                    +{Array.from(new Set(altar.elements.map(el => el.type))).length - 4} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AltarGallery