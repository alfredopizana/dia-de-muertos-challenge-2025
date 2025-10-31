import React from 'react'
import { useDispatch } from 'react-redux'
import { updateElement, removeElement } from '../../store/slices/altarSlice'
import { PlacedElement } from '../../types'

interface ElementControlsProps {
  element: PlacedElement
  onClose: () => void
  isMobile?: boolean
}

const ElementControls: React.FC<ElementControlsProps> = ({ element, onClose, isMobile = false }) => {
  const dispatch = useDispatch()

  const handleSizeChange = (dimension: 'width' | 'height', value: number) => {
    const newSize = { ...element.size, [dimension]: value }
    dispatch(updateElement({ ...element, size: newSize }))
  }

  const handleRotationChange = (rotation: number) => {
    dispatch(updateElement({ ...element, rotation }))
  }

  const handleDelete = () => {
    dispatch(removeElement(element.id))
    onClose()
  }

  const getElementName = () => {
    switch (element.type) {
      case 'marigold':
        return 'Marigold'
      case 'candle':
        return 'Candle'
      case 'photo':
        return 'Photo'
      case 'food':
        return 'Food'
      case 'personal_object':
        return 'Personal Item'
      default:
        return 'Element'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className={`font-semibold text-gray-800 ${isMobile ? 'text-base' : 'text-lg'}`}>
          {getElementName()} Properties
        </h3>
        <button
          onClick={onClose}
          className={`text-gray-400 hover:text-gray-600 transition-colors ${
            isMobile ? 'p-2 -m-2' : ''
          }`}
          aria-label="Close controls"
        >
          ✕
        </button>
      </div>

      <div className={`space-y-3 ${isMobile ? 'sm:space-y-4' : 'space-y-4'}`}>
        {/* Size Controls */}
        <div>
          <label className={`block font-medium text-gray-700 mb-2 ${isMobile ? 'text-sm' : 'text-sm'}`}>
            Size
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Width</label>
              <input
                type="range"
                min="50"
                max="200"
                value={element.size.width}
                onChange={(e) => handleSizeChange('width', parseInt(e.target.value))}
                className={`w-full bg-gray-200 rounded-lg appearance-none cursor-pointer ${
                  isMobile ? 'h-3 touch-manipulation' : 'h-2'
                }`}
                style={{ touchAction: 'manipulation' }}
              />
              <div className="text-xs text-gray-500 text-center mt-1">
                {element.size.width}px
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Height</label>
              <input
                type="range"
                min="50"
                max="200"
                value={element.size.height}
                onChange={(e) => handleSizeChange('height', parseInt(e.target.value))}
                className={`w-full bg-gray-200 rounded-lg appearance-none cursor-pointer ${
                  isMobile ? 'h-3 touch-manipulation' : 'h-2'
                }`}
                style={{ touchAction: 'manipulation' }}
              />
              <div className="text-xs text-gray-500 text-center mt-1">
                {element.size.height}px
              </div>
            </div>
          </div>
        </div>

        {/* Rotation Control */}
        <div>
          <label className={`block font-medium text-gray-700 mb-2 ${isMobile ? 'text-sm' : 'text-sm'}`}>
            Rotation
          </label>
          <input
            type="range"
            min="0"
            max="360"
            value={element.rotation}
            onChange={(e) => handleRotationChange(parseInt(e.target.value))}
            className={`w-full bg-gray-200 rounded-lg appearance-none cursor-pointer ${
              isMobile ? 'h-3 touch-manipulation' : 'h-2'
            }`}
            style={{ touchAction: 'manipulation' }}
          />
          <div className="text-xs text-gray-500 text-center mt-1">
            {element.rotation}°
          </div>
        </div>

        {/* Quick Size Presets */}
        <div>
          <label className={`block font-medium text-gray-700 mb-2 ${isMobile ? 'text-sm' : 'text-sm'}`}>
            Quick Sizes
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => {
                handleSizeChange('width', 75)
                handleSizeChange('height', 75)
              }}
              className={`px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors flex-1 ${
                isMobile ? 'active:scale-95 touch-manipulation' : ''
              }`}
              style={{ touchAction: 'manipulation' }}
            >
              Small
            </button>
            <button
              onClick={() => {
                handleSizeChange('width', 100)
                handleSizeChange('height', 100)
              }}
              className={`px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors flex-1 ${
                isMobile ? 'active:scale-95 touch-manipulation' : ''
              }`}
              style={{ touchAction: 'manipulation' }}
            >
              Medium
            </button>
            <button
              onClick={() => {
                handleSizeChange('width', 150)
                handleSizeChange('height', 150)
              }}
              className={`px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors flex-1 ${
                isMobile ? 'active:scale-95 touch-manipulation' : ''
              }`}
              style={{ touchAction: 'manipulation' }}
            >
              Large
            </button>
          </div>
        </div>

        {/* Delete Button */}
        <div className="pt-2 border-t border-gray-200">
          <button
            onClick={handleDelete}
            className={`w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg 
                       transition-colors font-medium ${
              isMobile ? 'text-base active:scale-95 touch-manipulation' : 'text-sm'
            }`}
            style={{ touchAction: 'manipulation' }}
          >
            Delete Element
          </button>
        </div>
      </div>
    </div>
  )
}

export default ElementControls