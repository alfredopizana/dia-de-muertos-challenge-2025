import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderWithProviders } from './test-utils'
import { store, initializeStore } from '../store/store'
import { addMemoryNode, setFamilyTree } from '../store/slices/memorySlice'
import { saveAltar, setCurrentAltar } from '../store/slices/altarSlice'
import { mockMemoryNode, mockFamilyTree } from './fixtures'
import { Altar } from '../types'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('Data Persistence', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  it('should save state to localStorage when memory data changes', () => {
    // Add a memory node
    store.dispatch(addMemoryNode(mockMemoryNode))

    // Verify localStorage was called
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'dia-de-muertos-app-state',
      expect.stringContaining('Abuela María')
    )
  })

  it('should save state to localStorage when altar data changes', () => {
    const mockAltar: Altar = {
      id: 'altar-1',
      name: 'Test Altar',
      elements: [],
      backgroundStyle: 'default',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Save an altar
    store.dispatch(saveAltar(mockAltar))

    // Verify localStorage was called
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'dia-de-muertos-app-state',
      expect.stringContaining('Test Altar')
    )
  })

  it('should load persisted state on app initialization', () => {
    const mockPersistedState = {
      altar: {
        currentAltar: null,
        savedAltars: [{
          id: 'altar-1',
          name: 'Persisted Altar',
          elements: [],
          backgroundStyle: 'default',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
        }],
        isLoading: false,
        error: null,
      },
      memory: {
        familyTree: mockFamilyTree,
        selectedNode: null,
        isLoading: false,
        error: null,
      },
    }

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockPersistedState))

    // Initialize store
    initializeStore()

    // Verify state was loaded
    const state = store.getState()
    expect(state.altar.savedAltars).toHaveLength(1)
    expect(state.altar.savedAltars[0].name).toBe('Persisted Altar')
    expect(state.memory.familyTree.rootNodes).toHaveLength(2)
  })

  it('should handle corrupted localStorage data gracefully', () => {
    // Mock corrupted JSON
    localStorageMock.getItem.mockReturnValue('invalid json{')

    // Should not throw error
    expect(() => initializeStore()).not.toThrow()

    // State should remain at initial values
    const state = store.getState()
    expect(state.altar.savedAltars).toHaveLength(0)
    expect(state.memory.familyTree.rootNodes).toHaveLength(0)
  })

  it('should handle localStorage quota exceeded error', () => {
    // Mock localStorage to throw quota exceeded error
    localStorageMock.setItem.mockImplementation(() => {
      throw new DOMException('QuotaExceededError')
    })

    // Should not crash when trying to save
    expect(() => {
      store.dispatch(addMemoryNode(mockMemoryNode))
    }).not.toThrow()
  })

  it('should preserve Date objects during serialization/deserialization', () => {
    const memoryNodeWithDates = {
      ...mockMemoryNode,
      birthDate: new Date('1930-03-15'),
      deathDate: new Date('2020-11-02'),
    }

    // Add memory node with dates
    store.dispatch(addMemoryNode(memoryNodeWithDates))

    // Get the serialized data that would be saved
    const savedCall = localStorageMock.setItem.mock.calls[0]
    const serializedData = savedCall[1]
    const parsedData = JSON.parse(serializedData)

    // Verify dates are preserved as ISO strings
    const savedNode = parsedData.memory.familyTree.rootNodes.find(
      (node: any) => node.id === mockMemoryNode.id
    )
    expect(savedNode.birthDate).toBe('1930-03-15T00:00:00.000Z')
    expect(savedNode.deathDate).toBe('2020-11-02T00:00:00.000Z')
  })

  it('should maintain data integrity across multiple operations', () => {
    // Perform multiple operations
    store.dispatch(setFamilyTree(mockFamilyTree))
    
    const altar1: Altar = {
      id: 'altar-1',
      name: 'First Altar',
      elements: [],
      backgroundStyle: 'default',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    const altar2: Altar = {
      id: 'altar-2',
      name: 'Second Altar',
      elements: [],
      backgroundStyle: 'marigold',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    store.dispatch(saveAltar(altar1))
    store.dispatch(saveAltar(altar2))
    store.dispatch(setCurrentAltar(altar1))

    // Verify final state
    const state = store.getState()
    expect(state.memory.familyTree.rootNodes).toHaveLength(2)
    expect(state.altar.savedAltars).toHaveLength(2)
    expect(state.altar.currentAltar?.id).toBe('altar-1')

    // Verify localStorage was called multiple times
    expect(localStorageMock.setItem).toHaveBeenCalledTimes(4) // setFamilyTree + 2 saveAltar + setCurrentAltar
  })
})