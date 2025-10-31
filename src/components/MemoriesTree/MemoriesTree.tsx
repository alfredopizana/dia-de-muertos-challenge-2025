import { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { MemoryNode } from '../../types'
import FamilyTree from './FamilyTree'
import MemoryForm from './MemoryForm'
import StoryForm from './StoryForm'
import { MemoryTreeDecorations } from '../Decorative/CulturalPatterns'
import { FlowerPetalIcon } from '../Icons/DiaIcons'
import { FadeInUp, HoverEffect, StaggeredAnimation } from '../Animations'

const MemoriesTree = () => {
  const { selectedNode } = useSelector((state: RootState) => state.memory)
  const [showMemoryForm, setShowMemoryForm] = useState(false)
  const [showStoryForm, setShowStoryForm] = useState(false)
  const [editingNode, setEditingNode] = useState<MemoryNode | undefined>()

  const handleNodeEdit = (node: MemoryNode) => {
    setEditingNode(node)
    setShowMemoryForm(true)
  }

  const handleAddStory = () => {
    if (selectedNode) {
      setShowStoryForm(true)
    }
  }

  const handleCloseMemoryForm = () => {
    setShowMemoryForm(false)
    setEditingNode(undefined)
  }

  const handleCloseStoryForm = () => {
    setShowStoryForm(false)
  }

  return (
    <StaggeredAnimation delay={150}>
      <FadeInUp>
        <HoverEffect effect="cultural" className="bg-white rounded-lg shadow-dia-deep p-4 sm:p-6 relative overflow-hidden">
          <MemoryTreeDecorations />
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-dia font-bold text-dia-purple mb-2 flex items-center space-x-2">
                <FlowerPetalIcon size={32} className="text-dia-pink animate-float" />
                <span className="bg-gradient-to-r from-dia-purple to-dia-pink bg-clip-text text-transparent">
                  Árbol de Memorias
                </span>
              </h1>
              <p className="text-sm sm:text-base text-gray-700 font-medium">
                Preserva y honra los recuerdos de tus seres queridos
              </p>
            </div>
          
          {selectedNode && (
            <HoverEffect effect="glow">
              <button
                onClick={handleAddStory}
                className="dia-button text-white px-3 py-2 sm:px-4 sm:py-2 
                           rounded-lg flex items-center space-x-2 
                           text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Agregar Historia</span>
              </button>
            </HoverEffect>
          )}
          </div>
        </HoverEffect>
      </FadeInUp>

      {/* Selected Node Details */}
      {selectedNode && (
        <FadeInUp delay={200}>
          <HoverEffect effect="lift" className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Photo */}
            <div className="flex-shrink-0 self-center sm:self-start">
              {selectedNode.photos.length > 0 ? (
                <img
                  src={selectedNode.photos[0].url}
                  alt={selectedNode.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-3 border-dia-orange"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-dia-orange flex items-center justify-center">
                  <span className="text-white text-xl sm:text-2xl font-dia">
                    {selectedNode.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 w-full">
              <h3 className="text-xl sm:text-2xl font-dia font-bold text-dia-purple mb-2 text-center sm:text-left">
                {selectedNode.name}
              </h3>
              
              {(selectedNode.birthDate || selectedNode.deathDate) && (
                <p className="text-gray-600 mb-3 text-center sm:text-left">
                  {selectedNode.birthDate && new Date(selectedNode.birthDate).getFullYear()} - {' '}
                  {selectedNode.deathDate && new Date(selectedNode.deathDate).getFullYear()}
                </p>
              )}

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4 text-sm text-gray-600 mb-4">
                <span className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{selectedNode.photos.length} fotos</span>
                </span>
                <span className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>{selectedNode.memories.length} memorias</span>
                </span>
              </div>

              {/* Recent memories */}
              {selectedNode.memories.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-gray-800 mb-2 text-center sm:text-left">
                    Memorias recientes:
                  </h4>
                  <div className="space-y-2">
                    {selectedNode.memories.slice(0, 2).map(memory => (
                      <div key={memory.id} className="bg-gray-50 rounded-md p-3">
                        <h5 className="font-medium text-dia-purple text-sm sm:text-base">
                          {memory.title}
                        </h5>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">
                          {memory.description}
                        </p>
                        {memory.date && (
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(memory.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    ))}
                    {selectedNode.memories.length > 2 && (
                      <p className="text-xs text-gray-500 text-center sm:text-left">
                        +{selectedNode.memories.length - 2} memorias más
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          </HoverEffect>
        </FadeInUp>
      )}

      {/* Family Tree */}
      <FadeInUp delay={400}>
        <HoverEffect effect="lift" className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
          <FamilyTree onNodeEdit={handleNodeEdit} />
        </HoverEffect>
      </FadeInUp>

      {/* Modals */}
      {showMemoryForm && (
        <MemoryForm
          node={editingNode}
          onClose={handleCloseMemoryForm}
        />
      )}

      {showStoryForm && selectedNode && (
        <StoryForm
          nodeId={selectedNode.id}
          onClose={handleCloseStoryForm}
        />
      )}
    </StaggeredAnimation>
  )
}

export default MemoriesTree