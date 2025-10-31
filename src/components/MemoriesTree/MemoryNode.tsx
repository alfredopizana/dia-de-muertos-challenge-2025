import React from 'react'
import { MemoryNode as MemoryNodeType } from '../../types'

interface MemoryNodeProps {
  node: MemoryNodeType
  onSelect: (node: MemoryNodeType) => void
  onEdit: (node: MemoryNodeType) => void
  isSelected?: boolean
}

const MemoryNode: React.FC<MemoryNodeProps> = ({ 
  node, 
  onSelect, 
  onEdit, 
  isSelected = false 
}) => {
  const handleClick = () => {
    onSelect(node)
  }

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onEdit(node)
  }

  const formatDate = (date?: Date) => {
    if (!date) return '?'
    return new Date(date).getFullYear().toString()
  }

  const primaryPhoto = node.photos.length > 0 ? node.photos[0] : null

  return (
    <div 
      className={`
        relative bg-gradient-to-br from-dia-orange to-dia-yellow 
        rounded-lg shadow-lg p-4 cursor-pointer transition-all duration-300
        hover:shadow-xl hover:scale-105 border-2
        ${isSelected ? 'border-dia-purple ring-2 ring-dia-purple ring-opacity-50' : 'border-transparent'}
        min-w-[200px] max-w-[250px]
      `}
      onClick={handleClick}
    >
      {/* Decorative border pattern */}
      <div className="absolute inset-0 rounded-lg border-2 border-dia-pink opacity-20 pointer-events-none" />
      
      {/* Photo section */}
      <div className="flex justify-center mb-3">
        {primaryPhoto ? (
          <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-white shadow-md">
            <img 
              src={primaryPhoto.url} 
              alt={node.name}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full bg-dia-purple flex items-center justify-center border-3 border-white shadow-md">
            <span className="text-white text-2xl font-dia">
              {node.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className="text-white font-dia font-bold text-center text-lg mb-2 drop-shadow-sm">
        {node.name}
      </h3>

      {/* Dates */}
      <div className="text-center text-white text-sm mb-3 drop-shadow-sm">
        <span className="font-medium">
          {formatDate(node.birthDate)} - {formatDate(node.deathDate)}
        </span>
      </div>

      {/* Memory count */}
      <div className="flex justify-center items-center space-x-4 text-white text-xs">
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-white rounded-full"></span>
          <span>{node.photos.length} fotos</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-white rounded-full"></span>
          <span>{node.memories.length} memorias</span>
        </div>
      </div>

      {/* Edit button */}
      <button
        onClick={handleEditClick}
        className="absolute top-2 right-2 w-6 h-6 bg-white bg-opacity-20 hover:bg-opacity-30 
                   rounded-full flex items-center justify-center transition-all duration-200"
        title="Editar"
      >
        <svg 
          className="w-3 h-3 text-white" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" 
          />
        </svg>
      </button>

      {/* Marigold decorative elements */}
      <div className="absolute -top-1 -left-1 w-3 h-3 bg-dia-yellow rounded-full opacity-60"></div>
      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-dia-pink rounded-full opacity-60"></div>
    </div>
  )
}

export default MemoryNode