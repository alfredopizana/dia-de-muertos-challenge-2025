import React, { useRef, useCallback } from 'react'
import { useDrop } from 'react-dnd'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { addElement, updateElement } from '../../store/slices/altarSlice'
import { PlacedElement, ElementType, Position } from '../../types'
import PlacedElementComponent from './PlacedElementComponent'

interface AltarCanvasProps {
  width?: number
  height?: number
  onElementSelect?: (element: PlacedElement) => void
  onMemoryClick?: (memoryNodeId: string) => void
  selectedElementId?: string
  isMobile?: boolean
}

const AltarCanvas: React.FC<AltarCanvasProps> = ({ 
  width = 800, 
  height = 600,
  onElementSelect,
  onMemoryClick,
  selectedElementId,
  isMobile = false
}) => {
  const dispatch = useDispatch()
  const currentAltar = useSelector((state: RootState) => state.altar.currentAltar)
  const canvasRef = useRef<HTMLDivElement>(null)

  const [{ isOver }, drop] = useDrop({
    accept: ['ALTAR_ELEMENT', 'PLACED_ELEMENT'],
    drop: (item: { type: ElementType; id: string; originalPosition?: Position }, monitor) => {
      if (!monitor.didDrop() && canvasRef.current) {
        const offset = monitor.getClientOffset()
        const canvasRect = canvasRef.current.getBoundingClientRect()
        
        if (offset) {
          const position: Position = {
            x: Math.max(0, Math.min(offset.x - canvasRect.left - 50, width - 100)), // Keep within bounds
            y: Math.max(0, Math.min(offset.y - canvasRect.top - 50, height - 100))
          }

          if (item.id.startsWith('placed-')) {
            // Moving existing element
            moveElement(item.id, position)
          } else {
            // Creating new element from palette
            const newElement: PlacedElement = {
              id: `placed-${Date.now()}-${Math.random()}`,
              type: item.type,
              position,
              size: { width: 100, height: 100 }, // Default size
              rotation: 0,
              customProperties: {}
            }

            dispatch(addElement(newElement))
          }
        }
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  })

  const moveElement = useCallback((id: string, position: Position) => {
    if (currentAltar) {
      const element = currentAltar.elements.find(el => el.id === id)
      if (element) {
        dispatch(updateElement({
          ...element,
          position
        }))
      }
    }
  }, [currentAltar, dispatch])

  // Combine refs for drop functionality
  const combinedRef = useCallback((node: HTMLDivElement | null) => {
    // Use type assertion to bypass readonly restriction
    ;(canvasRef as React.MutableRefObject<HTMLDivElement | null>).current = node
    drop(node)
  }, [drop])

  return (
    <div className="relative">
      <div
        ref={combinedRef}
        className={`relative border-2 border-dashed rounded-lg overflow-hidden transition-colors ${
          isOver ? 'border-dia-orange bg-dia-orange/10' : 'border-gray-300 bg-gradient-to-b from-amber-50 to-orange-100'
        } ${isMobile ? 'touch-manipulation' : ''}`}
        style={{ 
          width: `${width}px`, 
          height: `${height}px`,
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(251, 191, 36, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(217, 119, 6, 0.2) 0%, transparent 50%)
          `,
          touchAction: isMobile ? 'manipulation' : 'auto'
        }}
      >
        {/* Altar background decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-800 to-transparent"></div>
          <div className="absolute top-4 left-4 w-8 h-8 border-2 border-amber-600 rounded-full opacity-30"></div>
          <div className="absolute top-8 right-8 w-6 h-6 border-2 border-orange-600 rounded-full opacity-30"></div>
        </div>

        {/* Drop zone indicator */}
        {isOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-dia-orange/20 border-2 border-dia-orange rounded-lg">
            <div className="text-dia-orange font-semibold text-lg">
              Drop element here
            </div>
          </div>
        )}

        {/* Render placed elements */}
        {currentAltar?.elements.map((element) => (
          <PlacedElementComponent
            key={element.id}
            element={element}
            onMove={moveElement}
            onSelect={onElementSelect}
            onMemoryClick={onMemoryClick}
            isSelected={element.id === selectedElementId}
            isMobile={isMobile}
          />
        ))}

        {/* Canvas info overlay */}
        {(!currentAltar?.elements || currentAltar.elements.length === 0) && !isOver && (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="text-center text-gray-500">
              <div className="text-2xl mb-2">🕯️</div>
              <div className={`font-medium ${isMobile ? 'text-sm' : 'text-base'}`}>
                {isMobile ? 'Tap elements below, then tap here to place them' : 'Drag elements here to build your altar'}
              </div>
              <div className={`mt-1 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                {isMobile ? 'Start with marigolds, candles, or photos' : 'Start by dragging marigolds, candles, or photos'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AltarCanvas