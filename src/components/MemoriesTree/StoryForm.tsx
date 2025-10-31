import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addMemory } from '../../store/slices/memorySlice'
import { Memory } from '../../types'

interface StoryFormProps {
  nodeId: string
  onClose: () => void
  memory?: Memory
}

const StoryForm: React.FC<StoryFormProps> = ({ nodeId, onClose, memory }) => {
  const dispatch = useDispatch()
  
  const [formData, setFormData] = useState({
    title: memory?.title || '',
    description: memory?.description || '',
    date: memory?.date ? new Date(memory.date).toISOString().split('T')[0] : '',
    type: memory?.type || 'story' as const,
    content: memory?.content || '',
    tags: memory?.tags?.join(', ') || ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Por favor completa el título y la descripción')
      return
    }

    const memoryData: Memory = {
      id: memory?.id || `memory_${Date.now()}`,
      title: formData.title.trim(),
      description: formData.description.trim(),
      date: formData.date ? new Date(formData.date) : new Date(),
      type: formData.type,
      content: formData.content.trim(),
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
    }

    dispatch(addMemory({ nodeId, memory: memoryData }))
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-dia-purple text-white p-4 sm:p-6 rounded-t-lg">
          <div className="flex justify-between items-center">
            <h2 className="text-xl sm:text-2xl font-dia font-bold">
              {memory ? 'Editar Memoria' : 'Agregar Memoria'}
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
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Título de la memoria *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                         focus:ring-2 focus:ring-dia-purple focus:border-transparent text-base sm:text-sm"
              placeholder="Ej: Navidad de 1995, Su cumpleaños favorito..."
              required
            />
          </div>

          {/* Type and Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de memoria
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                           focus:ring-2 focus:ring-dia-purple focus:border-transparent text-base sm:text-sm"
              >
                <option value="story">Historia</option>
                <option value="photo">Fotografía</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de la memoria
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                           focus:ring-2 focus:ring-dia-purple focus:border-transparent text-base sm:text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                         focus:ring-2 focus:ring-dia-purple focus:border-transparent resize-vertical 
                         text-base sm:text-sm"
              placeholder="Describe esta memoria especial..."
              required
            />
          </div>

          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Historia completa
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                         focus:ring-2 focus:ring-dia-purple focus:border-transparent resize-vertical 
                         text-base sm:text-sm"
              placeholder="Cuenta la historia completa de esta memoria..."
            />
          </div>

          {/* Tags */}
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
              Etiquetas
            </label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none 
                         focus:ring-2 focus:ring-dia-purple focus:border-transparent text-base sm:text-sm"
              placeholder="familia, navidad, cumpleaños (separadas por comas)"
            />
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Separa las etiquetas con comas para organizar mejor tus memorias
            </p>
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
              className="px-6 py-3 sm:py-2 bg-dia-purple hover:bg-dia-pink text-white rounded-md 
                         transition-colors duration-200 font-medium text-base sm:text-sm 
                         order-1 sm:order-2"
            >
              {memory ? 'Actualizar' : 'Agregar'} Memoria
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StoryForm