import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { saveAltar, setCurrentAltar } from '../../store/slices/altarSlice'
import { Altar } from '../../types'

interface AltarManagerProps {
  onClose: () => void
  isMobile?: boolean
}

const AltarManager: React.FC<AltarManagerProps> = ({ onClose, isMobile = false }) => {
  const dispatch = useDispatch()
  const { currentAltar, savedAltars } = useSelector((state: RootState) => state.altar)
  const [altarName, setAltarName] = useState(currentAltar?.name || '')
  const [showSaveForm, setShowSaveForm] = useState(false)

  const handleSaveAltar = () => {
    if (!currentAltar || !altarName.trim()) return

    const altarToSave: Altar = {
      ...currentAltar,
      name: altarName.trim(),
      updatedAt: new Date()
    }

    dispatch(saveAltar(altarToSave))
    dispatch(setCurrentAltar(altarToSave))
    setShowSaveForm(false)
    onClose()
  }

  const handleLoadAltar = (altar: Altar) => {
    dispatch(setCurrentAltar(altar))
    onClose()
  }

  const handleNewAltar = () => {
    const newAltar: Altar = {
      id: `altar-${Date.now()}`,
      name: 'New Altar',
      elements: [],
      backgroundStyle: 'default',
      createdAt: new Date(),
      updatedAt: new Date()
    }
    dispatch(setCurrentAltar(newAltar))
    onClose()
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg max-w-md w-full ${isMobile ? 'p-4' : 'p-6'}`}>
      <div className={`flex items-center justify-between ${isMobile ? 'mb-4' : 'mb-6'}`}>
        <h2 className={`font-semibold text-gray-800 ${isMobile ? 'text-lg' : 'text-xl'}`}>
          Altar Management
        </h2>
        <button
          onClick={onClose}
          className={`text-gray-400 hover:text-gray-600 transition-colors ${
            isMobile ? 'p-2 -m-2' : ''
          }`}
          aria-label="Close"
        >
          ✕
        </button>
      </div>

      {/* Current Altar Info */}
      {currentAltar && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-2">Current Altar</h3>
          <div className="text-sm text-gray-600">
            <div>Name: {currentAltar.name}</div>
            <div>Elements: {currentAltar.elements.length}</div>
            <div>Last updated: {formatDate(currentAltar.updatedAt)}</div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3 mb-6">
        <button
          onClick={() => setShowSaveForm(true)}
          disabled={!currentAltar || currentAltar.elements.length === 0}
          className="w-full px-4 py-2 bg-dia-orange hover:bg-dia-orange/90 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium"
        >
          Save Current Altar
        </button>
        
        <button
          onClick={handleNewAltar}
          className="w-full px-4 py-2 bg-dia-purple hover:bg-dia-purple/90 text-white rounded-lg transition-colors font-medium"
        >
          Create New Altar
        </button>
      </div>

      {/* Save Form */}
      {showSaveForm && (
        <div className="mb-6 p-4 border border-gray-200 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-3">Save Altar</h4>
          <input
            type="text"
            value={altarName}
            onChange={(e) => setAltarName(e.target.value)}
            placeholder="Enter altar name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dia-orange focus:border-transparent mb-3"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSaveAltar}
              disabled={!altarName.trim()}
              className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white rounded-lg transition-colors text-sm font-medium"
            >
              Save
            </button>
            <button
              onClick={() => setShowSaveForm(false)}
              className="flex-1 px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Saved Altars */}
      <div>
        <h3 className="font-medium text-gray-800 mb-3">
          Saved Altars ({savedAltars.length})
        </h3>
        
        {savedAltars.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">🕯️</div>
            <div>No saved altars yet</div>
            <div className="text-sm mt-1">Create and save your first altar</div>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {savedAltars.map((altar) => (
              <div
                key={altar.id}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => handleLoadAltar(altar)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">{altar.name}</div>
                    <div className="text-sm text-gray-600">
                      {altar.elements.length} elements • {formatDate(altar.updatedAt)}
                    </div>
                  </div>
                  <div className="text-gray-400">
                    {currentAltar?.id === altar.id ? '✓' : '→'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AltarManager