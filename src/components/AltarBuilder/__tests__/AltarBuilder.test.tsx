import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import AltarBuilder from '../AltarBuilder'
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

const renderWithProviders = (component: React.ReactElement, initialState = {}) => {
  const store = createTestStore(initialState)
  return render(
    <Provider store={store}>
      <DndProvider backend={HTML5Backend}>
        {component}
      </DndProvider>
    </Provider>
  )
}

describe('AltarBuilder', () => {
  beforeEach(() => {
    // Clear any existing state
  })

  it('renders altar builder with title and description', () => {
    renderWithProviders(<AltarBuilder />)
    
    expect(screen.getByText('Altar Builder')).toBeInTheDocument()
    expect(screen.getByText(/Create your virtual Día de Muertos altar/)).toBeInTheDocument()
  })

  it('shows manage altars button', () => {
    renderWithProviders(<AltarBuilder />)
    
    expect(screen.getByText('Manage')).toBeInTheDocument()
    expect(screen.getByText('Gallery')).toBeInTheDocument()
  })

  it('opens altar manager modal when manage button is clicked', () => {
    renderWithProviders(<AltarBuilder />)
    
    const manageButton = screen.getByText('Manage')
    fireEvent.click(manageButton)
    
    expect(screen.getByText('Altar Management')).toBeInTheDocument()
  })

  it('opens altar gallery modal when gallery button is clicked', () => {
    renderWithProviders(<AltarBuilder />)
    
    const galleryButton = screen.getByText('Gallery')
    fireEvent.click(galleryButton)
    
    expect(screen.getByText('Altar Gallery')).toBeInTheDocument()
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
          createdAt: new Date(),
          updatedAt: new Date()
        },
        savedAltars: [],
        isLoading: false,
        error: null
      },
      memory: {
        familyTree: { rootNodes: [], relationships: [] },
        selectedNode: null,
        isLoading: false,
        error: null
      }
    }

    renderWithProviders(<AltarBuilder />, initialState)
    
    expect(screen.getByText('Test Altar')).toBeInTheDocument()
    expect(screen.getByText('(1 elements)')).toBeInTheDocument()
  })

  it('renders element palette with draggable elements', () => {
    renderWithProviders(<AltarBuilder />)
    
    expect(screen.getByText('Altar Elements')).toBeInTheDocument()
    expect(screen.getByText('Marigolds')).toBeInTheDocument()
    expect(screen.getByText('Candles')).toBeInTheDocument()
    expect(screen.getByText('Photos')).toBeInTheDocument()
    expect(screen.getByText('Food')).toBeInTheDocument()
    expect(screen.getByText('Personal Items')).toBeInTheDocument()
  })

  it('renders altar canvas with drop zone', () => {
    renderWithProviders(<AltarBuilder />)
    
    expect(screen.getByText('Your Altar')).toBeInTheDocument()
    expect(screen.getByText('Drag elements here to build your altar')).toBeInTheDocument()
  })
})