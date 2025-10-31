import { configureStore } from '@reduxjs/toolkit'
import altarReducer from './slices/altarSlice.js'
import memoryReducer from './slices/memorySlice.js'
import { persistenceMiddleware, loadPersistedState } from './middleware/persistenceMiddleware.js'

export const store = configureStore({
  reducer: {
    altar: altarReducer,
    memory: memoryReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for Date objects
        ignoredActions: ['altar/setCurrentAltar', 'altar/saveAltar', 'memory/addMemoryNode', 'memory/updateMemoryNode'],
        // Ignore these field paths in all actions
        ignoredActionsPaths: ['payload.createdAt', 'payload.updatedAt', 'payload.birthDate', 'payload.deathDate', 'payload.date', 'payload.uploadDate'],
        // Ignore these paths in the state
        ignoredPaths: ['altar.currentAltar.createdAt', 'altar.currentAltar.updatedAt', 'altar.savedAltars', 'memory.familyTree'],
      },
    }).concat(persistenceMiddleware),
  devTools: true,
})

// Initialize store with persisted state
export const initializeStore = () => {
  const persistedState = loadPersistedState()
  if (persistedState) {
    // Dispatch actions to restore state
    if (persistedState.altar) {
      store.dispatch({ type: 'altar/setState', payload: persistedState.altar })
    }
    if (persistedState.memory) {
      store.dispatch({ type: 'memory/setState', payload: persistedState.memory })
    }
  }
}

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch