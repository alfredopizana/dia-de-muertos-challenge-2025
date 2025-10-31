import React, { useRef, useEffect } from 'react'
import { useDrag } from 'react-dnd'
import { getEmptyImage } from 'react-dnd-html5-backend'
import { PlacedElement, Position } from '../../types'


interface PlacedElementComponentProps {
  element: PlacedElement
  onMove: (id: string, position: Position) => void
  onSelect?: (element: PlacedElement) => void
  onMemoryClick?: (memoryNodeId: string) => void
  isSelected?: boolean
  isMobile?: boolean
}

const PlacedElementComponent: React.FC<PlacedElementComponentProps> = ({
  element,
  onMove: _onMove, // Prefix with underscore to indicate intentionally unused
  onSelect,
  onMemoryClick,
  isSelected = false,
  isMobile = false
}) => {
  const elementRef = useRef<HTMLDivElement>(null)

  const [{ isDragging }, drag, preview] = useDrag({
    type: 'PLACED_ELEMENT',
    item: { id: element.id, type: element.type, originalPosition: element.position },
    end: (_item, monitor) => {
      const didDrop = monitor.didDrop()
      
      if (!didDrop) {
        // If dropped outside valid area, revert to original position
        // This could be enhanced to handle invalid drop zones
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  })

  // Hide the default drag preview
  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true })
  }, [preview])

  // Combine refs for drag functionality
  const combinedRef = React.useCallback((node: HTMLDivElement | null) => {
    // Use type assertion to bypass readonly restriction
    ;(elementRef as React.MutableRefObject<HTMLDivElement | null>).current = node
    drag(node)
  }, [drag])

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    
    // If this is a photo element with a memory connection, handle memory click
    if (element.type === 'photo' && element.memoryNodeId && onMemoryClick) {
      onMemoryClick(element.memoryNodeId)
      return
    }
    
    if (onSelect) {
      onSelect(element)
    }
  }

  const getElementContent = () => {
    // For photo elements with memory connections, show the actual photo
    if (element.type === 'photo' && element.customProperties?.photoUrl) {
      return (
        <div className="w-full h-full relative overflow-hidden rounded-lg">
          <img
            src={element.customProperties.photoUrl}
            alt={element.customProperties.photoCaption || 'Memory photo'}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/placeholder-photo.svg';
            }}
          />
          {/* Memory connection indicator */}
          <div className="absolute top-1 right-1 w-3 h-3 bg-blue-500 rounded-full border border-white shadow-sm"></div>
          {element.customProperties.photoCaption && (
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 truncate">
              {element.customProperties.photoCaption}
            </div>
          )}
        </div>
      )
    }

    // Default icon display for other elements
    const getElementIcon = () => {
      switch (element.type) {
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

    return (
      <div className="text-2xl" style={{ transform: `rotate(-${element.rotation}deg)` }}>
        {getElementIcon()}
      </div>
    )
  }

  const getElementColor = () => {
    // For photo elements with actual photos, use minimal styling
    if (element.type === 'photo' && element.customProperties?.photoUrl) {
      return 'bg-transparent border-gray-300'
    }

    switch (element.type) {
      case 'marigold':
        return 'bg-yellow-400 border-yellow-600'
      case 'candle':
        return 'bg-orange-300 border-orange-500'
      case 'photo':
        return 'bg-gray-200 border-gray-400'
      case 'food':
        return 'bg-amber-200 border-amber-400'
      case 'personal_object':
        return 'bg-purple-200 border-purple-400'
      default:
        return 'bg-gray-200 border-gray-400'
    }
  }

  return (
    <div
      ref={combinedRef}
      className={`absolute select-none transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-110' : 'opacity-100'
      } ${isSelected ? 'ring-2 ring-dia-orange ring-offset-2' : ''} ${
        isMobile ? 'cursor-pointer touch-manipulation' : 'cursor-move'
      }`}
      style={{
        left: `${element.position.x}px`,
        top: `${element.position.y}px`,
        width: `${element.size.width}px`,
        height: `${element.size.height}px`,
        transform: `rotate(${element.rotation}deg)`,
        zIndex: isSelected ? 10 : 1,
        touchAction: isMobile ? 'manipulation' : 'auto'
      }}
      onClick={handleClick}
    >
      <div
        className={`w-full h-full rounded-lg border-2 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow ${getElementColor()} ${
          element.memoryNodeId ? 'cursor-pointer' : ''
        } ${isMobile ? 'active:scale-95' : ''}`}
      >
        {getElementContent()}
      </div>
      
      {/* Selection handles */}
      {isSelected && (
        <>
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-dia-orange border border-white rounded-full"></div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-dia-orange border border-white rounded-full"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-dia-orange border border-white rounded-full"></div>
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-dia-orange border border-white rounded-full"></div>
        </>
      )}
    </div>
  )
}

export default PlacedElementComponent