import { describe, it, expect, beforeEach, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from './test-utils'
import App from '../App'
import { mockMemoryNode, mockPhoto } from './fixtures'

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

// Mock URL.createObjectURL for file uploads
Object.defineProperty(URL, 'createObjectURL', {
  writable: true,
  value: vi.fn(() => 'mocked-url'),
})

describe('End-to-End User Workflows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  it('should navigate between different sections of the app', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    // Start on altar builder (default route)
    expect(screen.getByRole('heading', { name: /altar builder/i })).toBeInTheDocument()

    // Navigate to Memories Tree
    const memoriesLink = screen.getAllByRole('link', { name: /memories tree/i })[0]
    await user.click(memoriesLink)

    // Verify we're on the memories page
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /árbol de memorias/i })).toBeInTheDocument()
    })

    // Navigate to Timeline
    const timelineLink = screen.getAllByRole('link', { name: /timeline/i })[0]
    await user.click(timelineLink)

    // Verify we're on the timeline page
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /timeline/i })).toBeInTheDocument()
    })

    // Navigate back to Altar Builder
    const altarBuilderLink = screen.getAllByRole('link', { name: /altar builder/i })[0]
    await user.click(altarBuilderLink)

    // Verify we're back on the altar builder page
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /altar builder/i })).toBeInTheDocument()
    })
  })

  it('should persist data across browser sessions', async () => {
    // Mock localStorage with existing data
    const mockStorageData = {
      version: '1.0.0',
      state: {
        altar: {
          currentAltar: null,
          savedAltars: [{
            id: 'altar-1',
            name: 'Test Altar',
            elements: [],
            backgroundStyle: 'default',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }],
          isLoading: false,
          error: null,
        },
        memory: {
          familyTree: {
            rootNodes: [mockMemoryNode],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
      },
      timestamp: Date.now(),
    }
    
    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockStorageData))

    renderWithProviders(<App />)

    // Verify data was loaded from localStorage
    await waitFor(() => {
      expect(localStorageMock.getItem).toHaveBeenCalledWith('dia-de-muertos-app')
    })

    // Navigate to memories tree and verify data is there
    const user = userEvent.setup()
    const memoriesLink = screen.getAllByRole('link', { name: /memories tree/i })[0]
    await user.click(memoriesLink)

    await waitFor(() => {
      expect(screen.getByText('Abuela María')).toBeInTheDocument()
    })
  })

  it('should display memory nodes when they exist', async () => {
    // Start with a memory node that has a photo
    const preloadedState = {
      memory: {
        familyTree: {
          rootNodes: [{
            ...mockMemoryNode,
            photos: [mockPhoto],
          }],
          relationships: [],
        },
        selectedNode: null,
        isLoading: false,
        error: null,
      },
    }

    const user = userEvent.setup()
    renderWithProviders(<App />, { preloadedState })

    // Navigate to memories tree
    const memoriesLink = screen.getAllByRole('link', { name: /memories tree/i })[0]
    await user.click(memoriesLink)

    // Verify memory node is displayed
    await waitFor(() => {
      expect(screen.getByText('Abuela María')).toBeInTheDocument()
    })

    // Navigate to altar builder and verify it can access the memory data
    const altarBuilderLink = screen.getAllByRole('link', { name: /altar builder/i })[0]
    await user.click(altarBuilderLink)

    // Verify we're on the altar builder page
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /altar builder/i })).toBeInTheDocument()
    })
  })

  it('should handle localStorage errors gracefully', async () => {
    // Mock localStorage to throw an error
    localStorageMock.setItem.mockImplementation(() => {
      throw new Error('Storage quota exceeded')
    })

    // App should still render without crashing
    expect(() => renderWithProviders(<App />)).not.toThrow()

    // Verify basic functionality still works
    expect(screen.getByRole('heading', { name: /altar builder/i })).toBeInTheDocument()

    const user = userEvent.setup()
    const memoriesLink = screen.getAllByRole('link', { name: /memories tree/i })[0]
    await user.click(memoriesLink)

    // Should navigate successfully even with localStorage errors
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /árbol de memorias/i })).toBeInTheDocument()
    })
  })
})