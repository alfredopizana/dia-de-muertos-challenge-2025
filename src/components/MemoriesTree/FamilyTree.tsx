import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { setSelectedNode } from '../../store/slices/memorySlice'
import { MemoryNode as MemoryNodeType } from '../../types'
import MemoryNode from './MemoryNode'

interface FamilyTreeProps {
  onNodeEdit: (node: MemoryNodeType) => void
}

const FamilyTree: React.FC<FamilyTreeProps> = ({ onNodeEdit }) => {
  const dispatch = useDispatch()
  const { familyTree, selectedNode } = useSelector((state: RootState) => state.memory)
  const [viewMode, setViewMode] = useState<'grid' | 'tree'>('grid')

  const handleNodeSelect = (node: MemoryNodeType) => {
    dispatch(setSelectedNode(node))
  }

  // Group nodes by generation level for tree view
  const groupNodesByLevel = () => {
    const levels: { [key: number]: MemoryNodeType[] } = {}
    
    familyTree.rootNodes.forEach(node => {
      const level = node.position.level
      if (!levels[level]) {
        levels[level] = []
      }
      levels[level].push(node)
    })

    // Sort nodes within each level by order
    Object.keys(levels).forEach(levelKey => {
      const level = parseInt(levelKey)
      levels[level].sort((a, b) => a.position.order - b.position.order)
    })

    return levels
  }

  const renderGridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {familyTree.rootNodes.map(node => (
        <MemoryNode
          key={node.id}
          node={node}
          onSelect={handleNodeSelect}
          onEdit={onNodeEdit}
          isSelected={selectedNode?.id === node.id}
        />
      ))}
    </div>
  )

  const renderTreeView = () => {
    const levels = groupNodesByLevel()
    const sortedLevels = Object.keys(levels).sort((a, b) => parseInt(a) - parseInt(b))

    return (
      <div className="space-y-8">
        {sortedLevels.map(levelKey => {
          const level = parseInt(levelKey)
          const nodes = levels[level]
          
          return (
            <div key={level} className="relative">
              {/* Level indicator */}
              <div className="flex items-center mb-4">
                <div className="bg-dia-purple text-white px-3 py-1 rounded-full text-sm font-medium">
                  Generación {level + 1}
                </div>
                <div className="flex-1 h-px bg-dia-purple opacity-30 ml-4"></div>
              </div>
              
              {/* Nodes in this level */}
              <div className="flex flex-wrap justify-center gap-6">
                {nodes.map((node, index) => (
                  <div key={node.id} className="relative">
                    <MemoryNode
                      node={node}
                      onSelect={handleNodeSelect}
                      onEdit={onNodeEdit}
                      isSelected={selectedNode?.id === node.id}
                    />
                    
                    {/* Connection lines (simplified) */}
                    {level > 0 && index < nodes.length - 1 && (
                      <div className="absolute top-1/2 -right-3 w-6 h-px bg-dia-purple opacity-50"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderEmptyState = () => (
    <div className="text-center py-12">
      <div className="w-24 h-24 mx-auto mb-6 bg-dia-orange rounded-full flex items-center justify-center">
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-dia font-bold text-dia-purple mb-2">
        Tu árbol familiar está vacío
      </h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Comienza agregando a tus seres queridos para crear un hermoso árbol de memorias.
      </p>
      <button
        onClick={() => onNodeEdit({} as MemoryNodeType)}
        className="bg-dia-orange hover:bg-dia-yellow text-white font-medium px-6 py-3 rounded-lg 
                   transition-colors duration-200 shadow-lg hover:shadow-xl"
      >
        Agregar primer familiar
      </button>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header with view controls */}
      {familyTree.rootNodes.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-dia font-bold text-dia-purple">
              Árbol Familiar
            </h2>
            <p className="text-gray-600 text-sm">
              {familyTree.rootNodes.length} {familyTree.rootNodes.length === 1 ? 'familiar' : 'familiares'} recordados
            </p>
          </div>
          
          {/* View mode toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                viewMode === 'grid' 
                  ? 'bg-dia-orange text-white shadow-sm' 
                  : 'text-gray-600 hover:text-dia-orange'
              }`}
            >
              Cuadrícula
            </button>
            <button
              onClick={() => setViewMode('tree')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                viewMode === 'tree' 
                  ? 'bg-dia-orange text-white shadow-sm' 
                  : 'text-gray-600 hover:text-dia-orange'
              }`}
            >
              Árbol
            </button>
          </div>
        </div>
      )}

      {/* Tree content */}
      <div className="min-h-[400px]">
        {familyTree.rootNodes.length === 0 
          ? renderEmptyState()
          : viewMode === 'grid' 
            ? renderGridView() 
            : renderTreeView()
        }
      </div>

      {/* Add new member button (when tree has members) */}
      {familyTree.rootNodes.length > 0 && (
        <div className="flex justify-center items-center pt-8 pb-4">
          <button
            onClick={() => onNodeEdit({} as MemoryNodeType)}
            className="bg-dia-green hover:bg-dia-purple text-white font-medium px-8 py-4 rounded-lg 
                       transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105
                       flex items-center space-x-3 text-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Agregar familiar</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default FamilyTree