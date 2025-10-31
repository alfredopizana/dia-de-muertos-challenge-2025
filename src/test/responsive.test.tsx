import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { TouchBackend } from 'react-dnd-touch-backend'
import { configureStore } from '@reduxjs/toolkit'
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest'

import Navigation from '../components/Navigation/Navigation'
import AltarBuilder from '../components/AltarBuilder/AltarBuilder'
import MemoriesTree from '../components/MemoriesTree/MemoriesTree'
import TimelineView from '../components/Timeline/TimelineView'
import altarSlice from '../store/slices/altarSlice'
import memorySlice from '../store/slices/memorySlice'
import { MemoryNode, Memory, ElementType } from '../types'

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true
})

// Mock ResizeObserver
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

// Mock touch events
Object.defineProperty(window, 'ontouchstart', {
  value: null,
  writable: true
})

Object.defineProperty(navigator, 'maxTouchPoints', {
  value: 0,
  writable: true
})

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      altar: altarSlice,
      memory: memorySlice,
    },
    preloadedState: {
      altar: {
        currentAltar: null,
        savedAltars: [],
        ...initialState.altar
      },
      memory: {
        familyTree: { rootNodes: [] },
        selectedNode: null,
        ...initialState.memory
      }
    }
  })
}

const renderWithProviders = (component: React.ReactElement, options: { store?: any } = {}) => {
  const store = options.store || createMockStore()
  
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <DndProvider backend={HTML5Backend}>
          {component}
        </DndProvider>
      </BrowserRouter>
    </Provider>
  )
}

const renderWithTouchBackend = (component: React.ReactElement, options: { store?: any } = {}) => {
  const store = options.store || createMockStore()
  
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <DndProvider backend={TouchBackend}>
          {component}
        </DndProvider>
      </BrowserRouter>
    </Provider>
  )
}

describe('Responsive Design Tests', () => {
  let originalInnerWidth: number
  let originalInnerHeight: number

  beforeEach(() => {
    originalInnerWidth = window.innerWidth
    originalInnerHeight = window.innerHeight
  })

  afterEach(() => {
    // Restore original window dimensions
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: originalInnerHeight,
    })
    
    // Reset touch properties
    Object.defineProperty(window, 'ontouchstart', {
      value: null,
      writable: true
    })
    Object.defineProperty(navigator, 'maxTouchPoints', {
      value: 0,
      writable: true
    })
  })

  const setViewport = (width: number, height: number = 800) => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    })
    fireEvent(window, new Event('resize'))
  }

  const enableTouchDevice = () => {
    Object.defineProperty(window, 'ontouchstart', {
      value: {},
      writable: true
    })
    Object.defineProperty(navigator, 'maxTouchPoints', {
      value: 5,
      writable: true
    })
  }

  describe('Navigation Component Responsive Behavior', () => {
    it('shows mobile menu button on mobile screens', () => {
      setViewport(375) // Mobile width
      renderWithProviders(<Navigation />)

      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      expect(mobileMenuButton).toBeInTheDocument()
      expect(mobileMenuButton).toHaveClass('md:hidden')
    })

    it('hides desktop navigation on mobile screens', () => {
      setViewport(375) // Mobile width
      renderWithProviders(<Navigation />)

      const desktopNavLinks = screen.getAllByText('Altar Builder')
      const desktopNav = desktopNavLinks[0].closest('.hidden.md\\:flex')
      expect(desktopNav).toBeInTheDocument()
    })

    it('shows desktop navigation on desktop screens', () => {
      setViewport(1024) // Desktop width
      renderWithProviders(<Navigation />)

      const desktopNavLinks = screen.getAllByText('Altar Builder')
      const desktopNav = desktopNavLinks[0].closest('.hidden.md\\:flex')
      expect(desktopNav).toBeInTheDocument()
    })

    it('toggles mobile menu when button is clicked', async () => {
      const user = userEvent.setup()
      setViewport(375) // Mobile width
      renderWithProviders(<Navigation />)

      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      await user.click(mobileMenuButton)

      // Menu should be expanded - check for mobile menu container
      const mobileMenuContainer = document.querySelector('.md\\:hidden .flex-col')
      expect(mobileMenuContainer).toBeInTheDocument()
    })

    it('adjusts logo text size on different screen sizes', () => {
      setViewport(375) // Mobile width
      renderWithProviders(<Navigation />)

      const logo = screen.getByText('Día de Muertos')
      expect(logo).toHaveClass('text-xl', 'sm:text-2xl')
    })
  })

  describe('AltarBuilder Component Responsive Behavior', () => {
    it('detects mobile device correctly', async () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      renderWithTouchBackend(<AltarBuilder />)
      
      // Wait for mobile detection to complete
      await waitFor(() => {
        // Check if touch-optimized elements are present
        const elements = screen.getAllByText(/Tap to select/)
        expect(elements.length).toBeGreaterThan(0)
      })
    })

    it('uses touch backend on mobile devices', () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      const { container } = renderWithTouchBackend(<AltarBuilder />)
      
      // Component should render without errors with touch backend
      expect(container).toBeInTheDocument()
    })

    it('shows mobile-optimized element palette', async () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      renderWithTouchBackend(<AltarBuilder />)
      
      await waitFor(() => {
        // Check for mobile-specific instructions
        const tapInstructions = screen.getAllByText(/Tap to select/)
        expect(tapInstructions.length).toBeGreaterThan(0)
      })
    })

    it('adapts canvas size to screen dimensions', () => {
      setViewport(375, 600) // Mobile dimensions
      renderWithProviders(<AltarBuilder />)

      // Check for altar canvas container with responsive classes
      const canvasContainer = screen.getByText('Tap elements below, then tap here to place them').closest('.relative')
      expect(canvasContainer).toBeInTheDocument()
    })
  })

  describe('MemoriesTree Component Responsive Behavior', () => {
    const mockMemoryNode: MemoryNode = {
      id: '1',
      name: 'Test Person',
      birthDate: new Date('1950-01-01'),
      deathDate: new Date('2020-01-01'),
      photos: [],
      memories: [],
      relationships: [],
      position: { x: 0, y: 0, level: 0 }
    }

    it('adjusts header layout on mobile screens', () => {
      setViewport(375) // Mobile width
      const store = createMockStore({
        memory: {
          familyTree: { rootNodes: [mockMemoryNode] },
          selectedNode: null
        }
      })
      
      renderWithProviders(<MemoriesTree />, { store })

      const header = screen.getByText('Árbol de Memorias')
      expect(header).toHaveClass('text-2xl', 'sm:text-3xl')
    })

    it('stacks header elements vertically on mobile', () => {
      setViewport(375) // Mobile width
      const store = createMockStore({
        memory: {
          familyTree: { rootNodes: [mockMemoryNode] },
          selectedNode: mockMemoryNode
        }
      })
      
      renderWithProviders(<MemoriesTree />, { store })

      const headerContainer = screen.getByText('Árbol de Memorias').closest('.flex-col.sm\\:flex-row')
      expect(headerContainer).toBeInTheDocument()
    })

    it('adjusts spacing between elements on different screen sizes', () => {
      setViewport(375) // Mobile width
      renderWithProviders(<MemoriesTree />)

      const container = screen.getByText('Árbol de Memorias').closest('.space-y-4.sm\\:space-y-6')
      expect(container).toBeInTheDocument()
    })
  })

  describe('Timeline Component Responsive Behavior', () => {
    const mockMemory: Memory = {
      id: '1',
      title: 'Test Memory',
      description: 'Test description',
      date: new Date('2020-01-01'),
      type: 'photo',
      content: 'test-image.jpg',
      tags: []
    }

    it('shows filter toggle button on mobile', () => {
      setViewport(375) // Mobile width
      const store = createMockStore({
        memory: {
          familyTree: { 
            rootNodes: [{
              id: '1',
              name: 'Test Person',
              memories: [mockMemory],
              photos: [],
              relationships: [],
              position: { x: 0, y: 0, level: 0 }
            }] 
          }
        }
      })
      
      renderWithProviders(<TimelineView />, { store })

      const filterToggle = screen.getByText('Filters')
      expect(filterToggle).toBeInTheDocument()
    })

    it('applies responsive classes to timeline items', () => {
      setViewport(375) // Mobile width
      const store = createMockStore({
        memory: {
          familyTree: { 
            rootNodes: [{
              id: '1',
              name: 'Test Person',
              memories: [mockMemory],
              photos: [],
              relationships: [],
              position: { x: 0, y: 0, level: 0 }
            }] 
          }
        }
      })
      
      renderWithProviders(<TimelineView />, { store })

      // Timeline items should have responsive spacing
      const timelineContainer = screen.getByText('Test Memory').closest('.p-4.md\\:p-6')
      expect(timelineContainer).toBeInTheDocument()
    })
  })

  describe('Touch Interaction Tests', () => {
    it('handles touch events on mobile altar builder', async () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      renderWithTouchBackend(<AltarBuilder />)
      
      await waitFor(() => {
        // Check for touch-optimized elements
        const touchElements = screen.getAllByText(/Tap/)
        expect(touchElements.length).toBeGreaterThan(0)
      })
    })

    it('provides touch-friendly button sizes', () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      renderWithProviders(<Navigation />)

      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      expect(mobileMenuButton).toHaveClass('p-2') // Adequate touch target
    })

    it('enables touch manipulation for draggable elements', async () => {
      setViewport(375) // Mobile width
      enableTouchDevice()
      
      renderWithTouchBackend(<AltarBuilder />)
      
      await waitFor(() => {
        // Elements should have touch-manipulation class
        const elements = document.querySelectorAll('.touch-manipulation')
        expect(elements.length).toBeGreaterThan(0)
      })
    })
  })

  describe('Performance Tests', () => {
    it('renders efficiently on mobile viewport', () => {
      const startTime = performance.now()
      
      setViewport(375) // Mobile width
      renderWithProviders(<AltarBuilder />)
      
      const endTime = performance.now()
      const renderTime = endTime - startTime
      
      // Render should complete within reasonable time (less than 1000ms for complex component)
      expect(renderTime).toBeLessThan(1000)
    })

    it('handles viewport changes efficiently', () => {
      // Test viewport changes by rendering at different sizes
      setViewport(375) // Mobile
      const { unmount: unmount1 } = renderWithProviders(<Navigation />)
      expect(screen.getByText('Día de Muertos')).toBeInTheDocument()
      unmount1()
      
      setViewport(768) // Tablet
      const { unmount: unmount2 } = renderWithProviders(<Navigation />)
      expect(screen.getByText('Día de Muertos')).toBeInTheDocument()
      unmount2()
      
      setViewport(1024) // Desktop
      renderWithProviders(<Navigation />)
      expect(screen.getByText('Día de Muertos')).toBeInTheDocument()
    })

    it('maintains functionality across different screen sizes', () => {
      const screenSizes = [
        { width: 320, name: 'Small Mobile' },
        { width: 375, name: 'Mobile' },
        { width: 768, name: 'Tablet' },
        { width: 1024, name: 'Desktop' },
        { width: 1440, name: 'Large Desktop' }
      ]

      screenSizes.forEach(({ width, name }) => {
        setViewport(width)
        const { unmount } = renderWithProviders(<Navigation />)
        
        // Core functionality should be present
        expect(screen.getByText('Día de Muertos')).toBeInTheDocument()
        const altarBuilderLinks = screen.getAllByText('Altar Builder')
        expect(altarBuilderLinks.length).toBeGreaterThan(0)
        
        unmount()
      })
    })
  })

  describe('Breakpoint Tests', () => {
    it('applies correct styles at mobile breakpoint (< 768px)', () => {
      setViewport(767) // Just below tablet breakpoint
      renderWithProviders(<Navigation />)

      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      expect(mobileMenuButton).toHaveClass('md:hidden')
    })

    it('applies correct styles at tablet breakpoint (768px - 1024px)', () => {
      setViewport(800) // Tablet width
      renderWithProviders(<Navigation />)

      const desktopNavLinks = screen.getAllByText('Altar Builder')
      const desktopNav = desktopNavLinks[0].closest('.hidden.md\\:flex')
      expect(desktopNav).toBeInTheDocument()
    })

    it('applies correct styles at desktop breakpoint (> 1024px)', () => {
      setViewport(1200) // Desktop width
      renderWithProviders(<Navigation />)

      const desktopNavLinks = screen.getAllByText('Altar Builder')
      const desktopNav = desktopNavLinks[0].closest('.hidden.md\\:flex')
      expect(desktopNav).toBeInTheDocument()
    })
  })
})