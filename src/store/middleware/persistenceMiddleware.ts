import { Middleware } from '@reduxjs/toolkit'
import { LocalStorageService } from '../../services/localStorage'

// Actions that should trigger a save to localStorage
const SAVE_ACTIONS = [
  'altar/setCurrentAltar',
  'altar/addElement',
  'altar/updateElement',
  'altar/removeElement',
  'altar/saveAltar',
  'memory/setFamilyTree',
  'memory/addMemoryNode',
  'memory/updateMemoryNode',
  'memory/removeMemoryNode',
  'memory/addMemory',
]

// Debounce delay for saving (in milliseconds)
const SAVE_DEBOUNCE_DELAY = 1000

let saveTimeout: number | null = null

/**
 * Middleware that automatically saves state to localStorage
 */
export const persistenceMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)

  // Check if this action should trigger a save
  if (action && typeof action === 'object' && 'type' in action && typeof action.type === 'string') {
    if (SAVE_ACTIONS.includes(action.type)) {
      // Clear existing timeout
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }

      // Set new timeout for debounced save
      saveTimeout = window.setTimeout(() => {
        const state = store.getState()
        LocalStorageService.saveState(state)
        saveTimeout = null
      }, SAVE_DEBOUNCE_DELAY)
    }
  }

  return result
}

/**
 * Load initial state from localStorage
 */
export const loadPersistedState = () => {
  if (!LocalStorageService.isAvailable()) {
    console.warn('localStorage is not available, state persistence disabled')
    return undefined
  }

  return LocalStorageService.loadState()
}