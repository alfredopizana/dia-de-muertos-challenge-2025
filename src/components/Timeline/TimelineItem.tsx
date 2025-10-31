import React from 'react'
import { Memory } from '../../types'

interface TimelineItemProps {
  memory: Memory & { memoryNodeName: string; memoryNodeId: string }
  isSelected: boolean
  onSelect: () => void
}

const TimelineItem: React.FC<TimelineItemProps> = ({ memory, isSelected, onSelect }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'photo':
        return '📸'
      case 'video':
        return '🎥'
      case 'story':
        return '📖'
      default:
        return '📝'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'photo':
        return 'bg-dia-green'
      case 'video':
        return 'bg-dia-pink'
      case 'story':
        return 'bg-dia-purple'
      default:
        return 'bg-gray-500'
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="relative flex items-start space-x-4 md:space-x-6">
      {/* Timeline dot */}
      <div className="relative flex-shrink-0">
        <div className={`w-8 h-8 rounded-full ${getTypeColor(memory.type)} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
          <span className="text-xs">{getTypeIcon(memory.type)}</span>
        </div>
      </div>

      {/* Content */}
      <div 
        className={`flex-1 bg-white rounded-lg shadow-md border-l-4 timeline-item-hover cursor-pointer group ${
          isSelected ? 'border-dia-orange shadow-lg ring-2 ring-dia-orange ring-opacity-20' : 'border-gray-200'
        }`}
        onClick={onSelect}
      >
        <div className="p-4 md:p-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 sm:mb-0">
              {memory.title}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{formatDate(memory.date)}</span>
              <span>•</span>
              <span className="capitalize">{memory.type}</span>
            </div>
          </div>

          {/* Memory node info */}
          <div className="mb-3">
            <span className="text-sm text-dia-purple font-medium">
              {memory.memoryNodeName}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-4 line-clamp-3">
            {memory.description}
          </p>

          {/* Photo preview for photo type */}
          {memory.type === 'photo' && memory.content && (
            <div className="mb-4">
              <img
                src={memory.content}
                alt={memory.title}
                className="w-full h-32 sm:h-40 object-cover rounded-lg"
              />
            </div>
          )}

          {/* Tags */}
          {memory.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {memory.tags.slice(0, 3).map(tag => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                >
                  {tag}
                </span>
              ))}
              {memory.tags.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                  +{memory.tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Interactive elements */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-gray-400">
              Click to view details
            </div>
            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  // Could add quick actions here like sharing or editing
                }}
                className="text-dia-orange hover:text-dia-purple transition-colors"
                title="Quick actions"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TimelineItem