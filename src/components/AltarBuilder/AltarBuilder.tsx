import React, { useEffect, useState } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { TouchBackend } from 'react-dnd-touch-backend'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { setCurrentAltar, addElement } from '../../store/slices/altarSlice'
import { setSelectedNode } from '../../store/slices/memorySlice'
import { Altar, PlacedElement, ElementType } from '../../types'
import { PhotoWithMemoryInfo } from '../../services/photoIntegrationService'
import { usePhotoSynchronization } from '../../hooks/usePhotoSynchronization'
import AltarCanvas from './AltarCanvas'
import ElementPalette from './ElementPalette'
import ElementControls from './ElementControls'
import CustomDragLayer from './CustomDragLayer'
import AltarManager from './AltarManager'
import AltarGallery from './AltarGallery'
import { PhotoSyncIndicator } from './PhotoSyncIndicator'
import { AltarDecorations } from '../Decorative/CulturalPatterns'
import { FadeInUp, HoverEffect, StaggeredAnimation } from '../Animations'

const AltarBuilder: React.FC = () => {
  const dispatch = useDispatch()
  const currentAltar = useSelector((state: RootState) => state.altar.currentAltar)
  const memoryNodes = useSelector((state: RootState) => state.memory.familyTree.rootNodes)
  const [selectedElement, setSelectedElement] = useState<PlacedElement | null>(null)
  const [showAltarManager, setShowAltarManager] = useState(false)
  const [showAltarGallery, setShowAltarGallery] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Enable automatic photo synchronization
  usePhotoSynchronization()

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(isTouchDevice && isSmallScreen)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Initialize a new altar if none exists
  useEffect(() => {
    if (!currentAltar) {
      const newAltar: Altar = {
        id: `altar-${Date.now()}`,
        name: 'My Altar',
        elements: [],
        backgroundStyle: 'default',
        createdAt: new Date(),
        updatedAt: new Date()
      }
      dispatch(setCurrentAltar(newAltar))
    }
  }, [currentAltar, dispatch])

  const handleElementSelect = (element: PlacedElement) => {
    setSelectedElement(element)
  }

  const handleCanvasClick = () => {
    setSelectedElement(null)
  }

  const handlePhotoSelected = (photo: PhotoWithMemoryInfo) => {
    // Create a new photo element with the selected photo
    const newElement: PlacedElement = {
      id: `element-${Date.now()}`,
      type: ElementType.PHOTO,
      position: { x: 100, y: 100 }, // Default position
      size: { width: 120, height: 120 }, // Default size for photos
      rotation: 0,
      memoryNodeId: photo.memoryNodeId,
      customProperties: {
        photoId: photo.id,
        photoUrl: photo.url,
        photoCaption: photo.caption,
      }
    }

    dispatch(addElement(newElement))
  }

  const handleMemoryClick = (memoryNodeId: string) => {
    // Find and select the memory node
    const memoryNode = memoryNodes.find(node => node.id === memoryNodeId)
    if (memoryNode) {
      dispatch(setSelectedNode(memoryNode))
      // You could also navigate to the memories tree view here
      // For now, we'll just select the node in the store
    }
  }

  // Choose appropriate backend based on device
  const dndBackend = isMobile ? TouchBackend : HTML5Backend
  const backendOptions = isMobile ? {
    enableMouseEvents: true,
    delayTouchStart: 200,
    delayMouseStart: 0,
    touchSlop: 5
  } : {}

  return (
    <DndProvider backend={dndBackend} options={backendOptions}>
      <CustomDragLayer />
      <StaggeredAnimation delay={150}>
        <FadeInUp>
          <HoverEffect effect="cultural" className="bg-white rounded-lg shadow-dia-deep p-4 sm:p-6 relative overflow-hidden">
            <AltarDecorations />
            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-dia font-bold text-dia-purple mb-2 flex items-center space-x-2">
                <span className="text-dia-gold text-3xl animate-float">🏛️</span>
                <span className="bg-gradient-to-r from-dia-purple to-dia-pink bg-clip-text text-transparent">
                  Altar Builder
                </span>
              </h1>
              <p className="text-sm sm:text-base text-gray-700 mb-4 font-medium">
                {isMobile 
                  ? 'Tap elements below and then tap the altar to place them'
                  : 'Create your virtual Día de Muertos altar by dragging elements from the palette'
                }
              </p>
            </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {currentAltar && (
              <div className="text-sm text-gray-500 order-2 sm:order-1">
                Current altar: <span className="font-medium">{currentAltar.name}</span>
                {currentAltar.elements.length > 0 && (
                  <span className="ml-2">({currentAltar.elements.length} elements)</span>
                )}
              </div>
            )}
            
            <div className="flex items-center gap-2 order-1 sm:order-2">
              <PhotoSyncIndicator />
              <HoverEffect effect="glow">
                <button
                  onClick={() => setShowAltarGallery(true)}
                  className="px-3 py-2 sm:px-4 sm:py-2 dia-button text-white 
                             rounded-lg text-sm font-medium flex-1 sm:flex-none"
                >
                  Gallery
                </button>
              </HoverEffect>
              <HoverEffect effect="glow">
                <button
                  onClick={() => setShowAltarManager(true)}
                  className="px-3 py-2 sm:px-4 sm:py-2 dia-button text-white 
                             rounded-lg text-sm font-medium flex-1 sm:flex-none"
                >
                  Manage
                </button>
              </HoverEffect>
            </div>
          </div>
          </HoverEffect>
        </FadeInUp>

        <FadeInUp delay={300}>
          <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'lg:grid-cols-4 gap-6'}`}>
          {/* Mobile: Altar Canvas First */}
          {isMobile && (
            <div className="order-1">
              <div className="bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Your Altar
                  </h2>
                  {selectedElement && (
                    <div className="text-sm text-gray-600">
                      Selected: {selectedElement.type}
                    </div>
                  )}
                </div>
                
                <div onClick={handleCanvasClick}>
                  <AltarCanvas 
                    width={Math.min(350, window.innerWidth - 60)} 
                    height={Math.min(280, (window.innerWidth - 60) * 0.8)}
                    onElementSelect={handleElementSelect}
                    onMemoryClick={handleMemoryClick}
                    selectedElementId={selectedElement?.id}
                    isMobile={isMobile}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Element Palette */}
          <div className={`${isMobile ? 'order-2' : 'lg:col-span-1'} space-y-4`}>
            <ElementPalette 
              onPhotoSelected={handlePhotoSelected} 
              isMobile={isMobile}
            />
            
            {/* Element Controls */}
            {selectedElement && (
              <ElementControls
                element={selectedElement}
                onClose={() => setSelectedElement(null)}
                isMobile={isMobile}
              />
            )}
          </div>

          {/* Desktop: Altar Canvas */}
          {!isMobile && (
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Your Altar
                  </h2>
                  {selectedElement && (
                    <div className="text-sm text-gray-600">
                      Selected: {selectedElement.type}
                    </div>
                  )}
                </div>
                
                <div onClick={handleCanvasClick}>
                  <AltarCanvas 
                    width={800} 
                    height={600}
                    onElementSelect={handleElementSelect}
                    onMemoryClick={handleMemoryClick}
                    selectedElementId={selectedElement?.id}
                    isMobile={isMobile}
                  />
                </div>
              </div>
            </div>
          )}
          </div>
        </FadeInUp>
      </StaggeredAnimation>

      {/* Altar Manager Modal */}
      {showAltarManager && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <AltarManager onClose={() => setShowAltarManager(false)} isMobile={isMobile} />
        </div>
      )}

      {/* Altar Gallery Modal */}
      {showAltarGallery && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <AltarGallery onClose={() => setShowAltarGallery(false)} isMobile={isMobile} />
        </div>
      )}
    </DndProvider>
  )
}

export default AltarBuilder