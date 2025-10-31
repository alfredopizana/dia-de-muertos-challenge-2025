import React, { useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { addMemoryNode, updateMemoryNode } from '../../store/slices/memorySlice'
import { MemoryNode, Photo } from '../../types'

interface MemoryFormProps {
  node?: MemoryNode
  onClose: () => void
  onSave?: (node: MemoryNode) => void
}

const MemoryForm: React.FC<MemoryFormProps> = ({ node, onClose, onSave }) => {
  const dispatch = useDispatch()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    name: node?.name || '',
    birthDate: node?.birthDate ? new Date(node.birthDate).toISOString().split('T')[0] : '',
    deathDate: node?.deathDate ? new Date(node.deathDate).toISOString().split('T')[0] : '',
  })
  
  const [photos, setPhotos] = useState<Photo[]>(node?.photos || [])
  const [isUploading, setIsUploading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    setIsUploading(true)
    
    try {
      const newPhotos: Photo[] = []
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        
        // Create object URL for the image
        const url = URL.createObjectURL(file)
        
        const photo: Photo = {
          id: `photo_${Date.now()}_${i}`,
          url,
          caption: '',
          uploadDate: new Date()
        }
        
        newPhotos.push(photo)
      }
      
      setPhotos(prev => [...prev, ...newPhotos])
    } catch (error) {
      console.error('Error uploading photos:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemovePhoto = (photoId: string) => {
    setPhotos(prev => {
      const photoToRemove = prev.find(p => p.id === photoId)
      if (photoToRemove) {
        // Revoke object URL to free memory
        URL.revokeObjectURL(photoToRemove.url)
      }
      return prev.filter(p => p.id !== photoId)
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      alert('Por favor ingresa el nombre del familiar')
      return
    }

    const nodeData: MemoryNode = {
      id: node?.id || `node_${Date.now()}`,
      name: formData.name.trim(),
      birthDate: formData.birthDate ? new Date(formData.birthDate) : undefined,
      deathDate: formData.deathDate ? new Date(formData.deathDate) : undefined,
      photos,
      memories: node?.memories || [],
      relationships: node?.relationships || [],
      position: node?.position || { level: 0, order: 0 }
    }

    if (node?.id) {
      dispatch(updateMemoryNode(nodeData))
    } else {
      dispatch(addMemoryNode(nodeData))
    }

    if (onSave) {
      onSave(nodeData)
    }
    
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-dia-orange text-white p-4 sm:p-6 rounded-t-lg">
          <div className="flex justify-between items-center">
            <h2 className="text-xl sm:text-2xl font-dia font-bold">
              {node?.id ? 'Editar Familiar' : 'Agregar Familiar'}
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors p-1"
              aria-label="Cerrar formulario"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                         focus:ring-2 focus:ring-dia-orange focus:border-transparent text-base sm:text-sm"
              placeholder="Ingresa el nombre del familiar"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de nacimiento
              </label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleInputChange}
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                           focus:ring-2 focus:ring-dia-orange focus:border-transparent text-base sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="deathDate" className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de fallecimiento
              </label>
              <input
                type="date"
                id="deathDate"
                name="deathDate"
                value={formData.deathDate}
                onChange={handleInputChange}
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                           focus:ring-2 focus:ring-dia-orange focus:border-transparent text-base sm:text-sm"
              />
            </div>
          </div>

          {/* Photos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fotografías
            </label>
            
            {/* Upload button */}
            <div className="mb-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                multiple
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="bg-dia-green hover:bg-dia-purple text-white px-4 py-3 sm:py-2 rounded-md 
                           transition-colors duration-200 disabled:opacity-50 flex items-center 
                           justify-center space-x-2 w-full sm:w-auto text-base sm:text-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>{isUploading ? 'Subiendo...' : 'Agregar fotos'}</span>
              </button>
            </div>

            {/* Photo grid */}
            {photos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {photos.map(photo => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.url}
                      alt="Foto familiar"
                      className="w-full h-20 sm:h-24 object-cover rounded-md border-2 border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(photo.id)}
                      className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white 
                                 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center 
                                 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 
                                 transition-opacity duration-200 hover:bg-red-600"
                      aria-label="Eliminar foto"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form actions */}
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 sm:py-2 border border-gray-300 text-gray-700 rounded-md 
                         hover:bg-gray-50 transition-colors duration-200 text-base sm:text-sm 
                         order-2 sm:order-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 sm:py-2 bg-dia-orange hover:bg-dia-yellow text-white rounded-md 
                         transition-colors duration-200 font-medium text-base sm:text-sm 
                         order-1 sm:order-2"
            >
              {node?.id ? 'Actualizar' : 'Agregar'} Familiar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MemoryForm