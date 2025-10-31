import { describe, it, expect, beforeEach, vi } from 'vitest'
import { screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from './test-utils'
import { store } from '../store/store'
import { addMemoryNode, updateMemoryNode } from '../store/slices/memorySlice'
import { addElement, updateElement } from '../store/slices/altarSlice'
import { mockMemoryNode, mockPhoto } from './fixtures'
import { ElementType, PlacedElement } from '../types'
import MemoriesTree from '../components/MemoriesTree/MemoriesTree'
import AltarBuilder from '../components/AltarBuilder/AltarBuilder'
import TimelineView from '../components/Timeline/TimelineView'

// Mock photo integration service
vi.mock('../services/photoIntegrationService', () => ({
  linkPhotoToAltar: vi.fn(),
  getAvailablePhotos: vi.fn(() => [mockPhoto]),
  syncAltarWithMemoryUpdates: vi.fn(),
}))

describe('Feature Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Altar Builder ↔ Memories Tree Integration', () => {
    it('should display available photos from memory nodes in altar builder', async () => {
      const user = userEvent.setup()
      
      // Add memory node with photo to store
      const memoryNodeWithPhoto = {
        ...mockMemoryNode,
        photos: [mockPhoto],
      }
      
      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryNodeWithPhoto],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<AltarBuilder />, { preloadedState })

      // Open photo selector
      const photoSelector = screen.getByTestId('photo-selector')
      await user.click(photoSelector)

      // Should show available photos from memory nodes
      await waitFor(() => {
        expect(screen.getByText('Abuela María')).toBeInTheDocument()
        expect(screen.getByAltText('A beautiful memory')).toBeInTheDocument()
      })
    })

    it('should maintain connection between altar photos and memory nodes', async () => {
      const user = userEvent.setup()
      
      const memoryNodeWithPhoto = {
        ...mockMemoryNode,
        photos: [mockPhoto],
      }

      const placedPhotoElement: PlacedElement = {
        id: 'placed-photo-1',
        type: ElementType.PHOTO,
        position: { x: 100, y: 100 },
        size: { width: 150, height: 150 },
        rotation: 0,
        memoryNodeId: mockMemoryNode.id,
        customProperties: {
          photoId: mockPhoto.id,
          photoUrl: mockPhoto.url,
        },
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryNodeWithPhoto],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
        altar: {
          currentAltar: {
            id: 'altar-1',
            name: 'Test Altar',
            elements: [placedPhotoElement],
            backgroundStyle: 'default',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          savedAltars: [],
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<AltarBuilder />, { preloadedState })

      // Click on the placed photo
      const placedPhoto = screen.getByTestId('placed-element-photo')
      await user.click(placedPhoto)

      // Should show memory node details
      await waitFor(() => {
        expect(screen.getByText('Abuela María')).toBeInTheDocument()
        expect(screen.getByText('A beautiful memory')).toBeInTheDocument()
      })
    })

    it('should update altar photos when memory node photos change', async () => {
      const memoryNodeWithPhoto = {
        ...mockMemoryNode,
        photos: [mockPhoto],
      }

      const placedPhotoElement: PlacedElement = {
        id: 'placed-photo-1',
        type: ElementType.PHOTO,
        position: { x: 100, y: 100 },
        size: { width: 150, height: 150 },
        rotation: 0,
        memoryNodeId: mockMemoryNode.id,
        customProperties: {
          photoId: mockPhoto.id,
          photoUrl: mockPhoto.url,
        },
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryNodeWithPhoto],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
        altar: {
          currentAltar: {
            id: 'altar-1',
            name: 'Test Altar',
            elements: [placedPhotoElement],
            backgroundStyle: 'default',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          savedAltars: [],
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<AltarBuilder />, { preloadedState })

      // Update the memory node photo
      const updatedPhoto = {
        ...mockPhoto,
        caption: 'Updated caption',
        url: 'https://example.com/updated-photo.jpg',
      }

      const updatedMemoryNode = {
        ...memoryNodeWithPhoto,
        photos: [updatedPhoto],
      }

      // Dispatch update
      store.dispatch(updateMemoryNode(updatedMemoryNode))

      // The altar should reflect the updated photo
      await waitFor(() => {
        const photoElement = screen.getByTestId('placed-element-photo')
        expect(photoElement).toHaveAttribute('data-photo-url', updatedPhoto.url)
      })
    })
  })

  describe('Timeline ↔ Memories Tree Integration', () => {
    it('should display memories from family tree in chronological order', async () => {
      const memoryWithTimeline = {
        ...mockMemoryNode,
        memories: [
          {
            id: 'memory-1',
            title: 'Birthday 1950',
            description: 'A wonderful birthday',
            date: new Date('1950-03-15'),
            type: 'story' as const,
            content: 'Great celebration',
            tags: ['birthday'],
          },
          {
            id: 'memory-2',
            title: 'Wedding 1955',
            description: 'Beautiful wedding day',
            date: new Date('1955-06-20'),
            type: 'photo' as const,
            content: 'Wedding photo',
            tags: ['wedding'],
          },
        ],
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryWithTimeline],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<TimelineView />, { preloadedState })

      // Should display memories in chronological order
      await waitFor(() => {
        expect(screen.getByText('Birthday 1950')).toBeInTheDocument()
        expect(screen.getByText('Wedding 1955')).toBeInTheDocument()
        expect(screen.getByText('1950')).toBeInTheDocument()
        expect(screen.getByText('1955')).toBeInTheDocument()
      })

      // Verify chronological order
      const timelineItems = screen.getAllByTestId('timeline-item')
      expect(timelineItems[0]).toHaveTextContent('Birthday 1950')
      expect(timelineItems[1]).toHaveTextContent('Wedding 1955')
    })

    it('should filter timeline by date range', async () => {
      const user = userEvent.setup()
      
      const memoryWithMultipleEvents = {
        ...mockMemoryNode,
        memories: [
          {
            id: 'memory-1',
            title: 'Early Memory',
            description: 'From the 1940s',
            date: new Date('1945-01-01'),
            type: 'story' as const,
            content: 'Early life',
            tags: [],
          },
          {
            id: 'memory-2',
            title: 'Later Memory',
            description: 'From the 1960s',
            date: new Date('1965-01-01'),
            type: 'story' as const,
            content: 'Later life',
            tags: [],
          },
        ],
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryWithMultipleEvents],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<TimelineView />, { preloadedState })

      // Set date filter to 1950-1970
      const startDateInput = screen.getByLabelText(/start date/i)
      const endDateInput = screen.getByLabelText(/end date/i)

      await user.clear(startDateInput)
      await user.type(startDateInput, '1950')
      await user.clear(endDateInput)
      await user.type(endDateInput, '1970')

      // Apply filter
      const applyFilterButton = screen.getByRole('button', { name: /apply filter/i })
      await user.click(applyFilterButton)

      // Should only show the 1965 memory
      await waitFor(() => {
        expect(screen.queryByText('Early Memory')).not.toBeInTheDocument()
        expect(screen.getByText('Later Memory')).toBeInTheDocument()
      })
    })
  })

  describe('Cross-Feature Data Synchronization', () => {
    it('should synchronize data changes across all features', async () => {
      const user = userEvent.setup()
      
      const initialMemoryNode = {
        ...mockMemoryNode,
        photos: [mockPhoto],
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [initialMemoryNode],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
      }

      // Render memories tree
      const { rerender } = renderWithProviders(<MemoriesTree />, { preloadedState })

      // Verify initial state
      expect(screen.getByText('Abuela María')).toBeInTheDocument()

      // Update memory node
      const updatedMemoryNode = {
        ...initialMemoryNode,
        name: 'Abuela María González',
        photos: [
          ...initialMemoryNode.photos,
          {
            id: 'photo-2',
            url: 'https://example.com/photo2.jpg',
            caption: 'Another photo',
            uploadDate: new Date(),
          },
        ],
      }

      store.dispatch(updateMemoryNode(updatedMemoryNode))

      // Re-render with updated state
      rerender(<MemoriesTree />)

      // Should show updated name
      await waitFor(() => {
        expect(screen.getByText('Abuela María González')).toBeInTheDocument()
      })

      // Now render altar builder and verify it sees the updated data
      rerender(<AltarBuilder />)

      const photoSelector = screen.getByTestId('photo-selector')
      await user.click(photoSelector)

      // Should show updated name and both photos
      await waitFor(() => {
        expect(screen.getByText('Abuela María González')).toBeInTheDocument()
        expect(screen.getAllByRole('img')).toHaveLength(2)
      })
    })

    it('should handle memory node deletion and clean up altar references', async () => {
      const memoryNodeWithPhoto = {
        ...mockMemoryNode,
        photos: [mockPhoto],
      }

      const placedPhotoElement: PlacedElement = {
        id: 'placed-photo-1',
        type: ElementType.PHOTO,
        position: { x: 100, y: 100 },
        size: { width: 150, height: 150 },
        rotation: 0,
        memoryNodeId: mockMemoryNode.id,
        customProperties: {
          photoId: mockPhoto.id,
          photoUrl: mockPhoto.url,
        },
      }

      const preloadedState = {
        memory: {
          familyTree: {
            rootNodes: [memoryNodeWithPhoto],
            relationships: [],
          },
          selectedNode: null,
          isLoading: false,
          error: null,
        },
        altar: {
          currentAltar: {
            id: 'altar-1',
            name: 'Test Altar',
            elements: [placedPhotoElement],
            backgroundStyle: 'default',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          savedAltars: [],
          isLoading: false,
          error: null,
        },
      }

      renderWithProviders(<AltarBuilder />, { preloadedState })

      // Verify photo is initially present
      expect(screen.getByTestId('placed-element-photo')).toBeInTheDocument()

      // Remove the memory node (simulating deletion)
      store.dispatch(updateMemoryNode({
        ...memoryNodeWithPhoto,
        photos: [], // Remove all photos
      }))

      // The altar should show a broken link indicator
      await waitFor(() => {
        expect(screen.getByTestId('broken-link-indicator')).toBeInTheDocument()
      })
    })
  })
})