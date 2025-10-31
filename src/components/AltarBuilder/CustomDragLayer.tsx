import React from 'react'
import { useDragLayer } from 'react-dnd'

const CustomDragLayer: React.FC = () => {
  const {
    itemType,
    isDragging,
    item,
    currentOffset,
  } = useDragLayer((monitor) => ({
    item: monitor.getItem(),
    itemType: monitor.getItemType(),
    currentOffset: monitor.getClientOffset(),
    isDragging: monitor.isDragging(),
  }))

  if (!isDragging || !currentOffset) {
    return null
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

  const getElementColor = (type: string) => {
    switch (type) {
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

  const renderItem = () => {
    if (itemType === 'ALTAR_ELEMENT' || itemType === 'PLACED_ELEMENT') {
      return (
        <div
          className={`w-20 h-20 rounded-lg border-2 flex items-center justify-center shadow-lg opacity-80 ${getElementColor(item.type)}`}
        >
          <div className="text-2xl">
            {getElementIcon(item.type)}
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: currentOffset.x - 40, // Center the drag preview
        top: currentOffset.y - 40,
      }}
    >
      {renderItem()}
    </div>
  )
}

export default CustomDragLayer