import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import AltarManager from '../AltarManager'
import altarReducer from '../../../store/slices/altarSlice'
import memoryReducer from '../../../store/slices/memorySlice'

const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      altar: altarReducer,
      memory: memoryReducer,
    },
    preloadedState: initialState,
  })
}

const renderWithProvider = (component: React.ReactElement, initialState = {}) => {
  const store = createTestStore(initialState)
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  )
}

describe('AltarManager', () => {
  const mockOnClose = vi.fn()

  beforeEach(() => {
    mockOnClose.mockClear()
  })

  it('renders altar management title and close button', () => {
    renderWithProvider(<AltarManager onClose={mockOnClose} />)
    
    expect(screen.getByText('Altar Management')).toBeInTheDocument()
    expect(screen.getByText('✕')).toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    renderWithProvider(<AltarManager onClose={mockOnClose} />)
    
    const closeButton = screen.getByText('✕')
    fireEvent.click(closeButton)
    
    expect(mockOnClose).toHaveBeenCalled()
  })

  it('displays current altar information when altar exists', () => {
    const initialState = {
      altar: {
        currentAltar: {
          id: 'test-altar',
          name: 'Test Altar',
          elements: [
            {
              id: 'element-1',
              type: 'marigold',
              position: { x: 100, y: 100 },
              size: { width: 100, height: 100 },
              rotation: 0,
              customProperties: {}
            }
          ],
          backgroundStyle: 'default',
          createdAt: new Date('2023-01-01'),
          updatedAt: new Date('2023-01-02')
        },
        savedAltars: [],
        isLoading: false,
        error: null
      }
    }

    renderWithProvider(<AltarManager onClose={mockOnClose} />, initialState)
    
    expect(screen.getByText('Current Altar')).toBeInTheDocument()
    expect(screen.getByText(/Test Altar/)).toBeInTheDocument()
    expect(screen.getByText('Elements: 1')).toBeInTheDocument()
  })

  it('shows save button disabled when no elements exist', () => {
    const initialState = {
      altar: {
        currentAltar: {
          id: 'test-altar',
          name: 'Empty Altar',
          elements: [],
          backgroundStyle: 'default',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        savedAltars: [],
        isLoading: false,
        error: null
      }
    }

    renderWithProvider(<AltarManager onClose={mockOnClose} />, initialState)
    
    const saveButton = screen.getByText('Save Current Altar')
    expect(saveButton).toBeDisabled()
  })

  it('shows create new altar button', () => {
    renderWithProvider(<AltarManager onClose={mockOnClose} />)
    
    expect(screen.getByText('Create New Altar')).toBeInTheDocument()
  })

  it('displays saved altars list', () => {
    const initialState = {
      altar: {
        currentAltar: null,
        savedAltars: [
          {
            id: 'altar-1',
            name: 'Saved Altar 1',
            elements: [
              {
                id: 'element-1',
                type: 'candle',
                position: { x: 50, y: 50 },
                size: { width: 100, height: 100 },
                rotation: 0,
                customProperties: {}
              }
            ],
            backgroundStyle: 'default',
            createdAt: new Date('2023-01-01'),
            updatedAt: new Date('2023-01-02')
          }
        ],
        isLoading: false,
        error: null
      }
    }

    renderWithProvider(<AltarManager onClose={mockOnClose} />, initialState)
    
    expect(screen.getByText('Saved Altars (1)')).toBeInTheDocument()
    expect(screen.getByText('Saved Altar 1')).toBeInTheDocument()
  })

  it('shows empty state when no saved altars exist', () => {
    const initialState = {
      altar: {
        currentAltar: null,
        savedAltars: [],
        isLoading: false,
        error: null
      }
    }

    renderWithProvider(<AltarManager onClose={mockOnClose} />, initialState)
    
    expect(screen.getByText('Saved Altars (0)')).toBeInTheDocument()
    expect(screen.getByText('No saved altars yet')).toBeInTheDocument()
  })

  it('opens save form when save button is clicked', () => {
    const initialState = {
      altar: {
        currentAltar: {
          id: 'test-altar',
          name: 'Test Altar',
          elements: [
            {
              id: 'element-1',
              type: 'marigold',
              position: { x: 100, y: 100 },
              size: { width: 100, height: 100 },
              rotation: 0,
              customProperties: {}
            }
          ],
          backgroundStyle: 'default',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        savedAltars: [],
        isLoading: false,
        error: null
      }
    }

    renderWithProvider(<AltarManager onClose={mockOnClose} />, initialState)
    
    const saveButton = screen.getByText('Save Current Altar')
    fireEvent.click(saveButton)
    
    expect(screen.getByText('Save Altar')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter altar name')).toBeInTheDocument()
  })
})