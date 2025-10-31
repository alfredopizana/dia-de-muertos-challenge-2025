import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/test-utils'
import TimelineView from './TimelineView'
import { mockFamilyTree, emptyFamilyTree, mockMemory } from '../../test/fixtures'
import { RootState } from '../../store/store'

// Mock scrollIntoView since it's not available in jsdom
Object.defineProperty(Element.prototype, 'scrollIntoView', {
  value: vi.fn(),
  writable: true,
})

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
})

const mockStateWithMemories: Partial<RootState> = {
  memory: {
    familyTree: {
      rootNodes: [
        {
          id: 'node-1',
          name: 'Abuela María',
          birthDate: new Date('1930-03-15'),
          deathDate: new Date('2020-11-02'),
          photos: [],
          memories: [
            {
              id: 'memory-1',
              title: 'Birthday 2020',
              description: 'Last birthday celebration',
              date: new Date('2020-03-15'),
              type: 'photo',
              content: 'photo-url',
              tags: ['birthday', 'family'],
            },
            {
              id: 'memory-2',
              title: 'Christmas Story',
              description: 'A wonderful Christmas memory',
              date: new Date('2019-12-25'),
              type: 'story',
              content: 'Story content',
              tags: ['christmas', 'tradition'],
            },
          ],
          relationships: [],
          position: { level: 0, order: 0 },
        },
        {
          id: 'node-2',
          name: 'Abuelo José',
          birthDate: new Date('1925-07-20'),
          deathDate: new Date('2018-10-15'),
          photos: [],
          memories: [
            {
              id: 'memory-3',
              title: 'Wedding Video',
              description: 'Wedding day memories',
              date: new Date('1950-06-10'),
              type: 'video',
              content: 'video-url',
              tags: ['wedding', 'love'],
            },
          ],
          relationships: [],
          position: { level: 0, order: 1 },
        },
      ],
      relationships: [],
    },
  },
}

const mockEmptyState: Partial<RootState> = {
  memory: {
    familyTree: emptyFamilyTree,
  },
}

describe('TimelineView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Timeline rendering with different date ranges', () => {
    it('renders timeline with memories grouped by year', () => {
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      expect(screen.getByText('Timeline View')).toBeInTheDocument()
      expect(screen.getByText('Explore 3 memories chronologically')).toBeInTheDocument()
      
      // Check year headers - use heading role to be more specific
      expect(screen.getByRole('heading', { name: '2020' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: '2019' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: '1950' })).toBeInTheDocument()
      
      // Check memory titles
      expect(screen.getByText('Birthday 2020')).toBeInTheDocument()
      expect(screen.getByText('Christmas Story')).toBeInTheDocument()
      expect(screen.getByText('Wedding Video')).toBeInTheDocument()
    })

    it('renders empty state when no memories exist', () => {
      renderWithProviders(<TimelineView />, {
        preloadedState: mockEmptyState,
      })

      expect(screen.getByText('No Memories Yet')).toBeInTheDocument()
      expect(screen.getByText('Start by adding family members and their memories in the Memories Tree.')).toBeInTheDocument()
      expect(screen.getByText('Go to Memories Tree')).toBeInTheDocument()
    })

    it('displays memories in chronological order (newest first)', () => {
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const yearHeaders = screen.getAllByRole('heading', { level: 2 })
      const years = yearHeaders.map(header => parseInt(header.textContent!))
      
      // Years should be in descending order
      expect(years).toEqual([2020, 2019, 1950])
    })

    it('shows navigation controls when multiple years exist', () => {
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      expect(screen.getByText('Quick Navigation:')).toBeInTheDocument()
      expect(screen.getByText('⬆️ Top')).toBeInTheDocument()
      expect(screen.getByText('⬇️ Bottom')).toBeInTheDocument()
      expect(screen.getByText('Jump to year:')).toBeInTheDocument()
    })
  })

  describe('Filtering and navigation interactions', () => {
    it('filters memories by type', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Initially all memories should be visible
      expect(screen.getByText('Birthday 2020')).toBeInTheDocument()
      expect(screen.getByText('Christmas Story')).toBeInTheDocument()
      expect(screen.getByText('Wedding Video')).toBeInTheDocument()

      // Click to deselect 'Photos' filter
      const photosFilter = screen.getByRole('button', { name: '📸Photos' })
      await user.click(photosFilter)

      // Photo memory should be hidden
      expect(screen.queryByText('Birthday 2020')).not.toBeInTheDocument()
      expect(screen.getByText('Christmas Story')).toBeInTheDocument()
      expect(screen.getByText('Wedding Video')).toBeInTheDocument()
    })

    it('filters memories by date range using time periods', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Click on "Last Year" filter
      const lastYearFilter = screen.getByRole('button', { name: 'Last Year' })
      await user.click(lastYearFilter)

      // Only recent memories should be visible (none in this case since test data is older)
      expect(screen.getByText('No Memories Found')).toBeInTheDocument()
      expect(screen.getByText('Try adjusting your filters to see more memories.')).toBeInTheDocument()
    })

    it('filters memories by tags', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Click on a specific tag
      const birthdayTag = screen.getByRole('button', { name: 'birthday' })
      await user.click(birthdayTag)

      // Only memories with birthday tag should be visible
      expect(screen.getByText('Birthday 2020')).toBeInTheDocument()
      expect(screen.queryByText('Christmas Story')).not.toBeInTheDocument()
      expect(screen.queryByText('Wedding Video')).not.toBeInTheDocument()
    })

    it('clears all filters when clear button is clicked', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Apply a filter first
      const birthdayTag = screen.getByRole('button', { name: 'birthday' })
      await user.click(birthdayTag)

      // Clear all filters
      const clearButton = screen.getByRole('button', { name: 'Clear All Filters' })
      await user.click(clearButton)

      // All memories should be visible again
      expect(screen.getByText('Birthday 2020')).toBeInTheDocument()
      expect(screen.getByText('Christmas Story')).toBeInTheDocument()
      expect(screen.getByText('Wedding Video')).toBeInTheDocument()
    })

    it('navigates to specific year when year button is clicked', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const year1950Button = screen.getByRole('button', { name: '1950' })
      await user.click(year1950Button)

      // Should call scrollIntoView for the year element
      expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
    })

    it('scrolls to top when top button is clicked', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const topButton = screen.getByRole('button', { name: '⬆️ Top' })
      await user.click(topButton)

      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 0,
        behavior: 'smooth'
      })
    })
  })

  describe('Memory detail display', () => {
    it('opens memory detail modal when memory is clicked', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Modal should be open with memory details - check for modal-specific content
      const modalDescriptions = screen.getAllByText('Last birthday celebration')
      expect(modalDescriptions.length).toBeGreaterThan(1) // Should appear in both timeline and modal
      expect(screen.getByText('From:')).toBeInTheDocument()
      // Check for modal-specific Abuela María (with font-semibold class)
      const abuelaElements = screen.getAllByText('Abuela María')
      const modalAbuela = abuelaElements.find(el => el.classList.contains('font-semibold'))
      expect(modalAbuela).toBeInTheDocument()
    })

    it('closes memory detail modal when close button is clicked', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Open modal
      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Close modal
      const closeButton = screen.getByRole('button', { name: 'Close' })
      await user.click(closeButton)

      // Modal should be closed - check that modal-specific content is not visible
      expect(screen.queryByText('From:')).not.toBeInTheDocument()
    })

    it('closes memory detail modal when escape key is pressed', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Open modal
      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Press escape
      await user.keyboard('{Escape}')

      // Modal should be closed - check that modal-specific content is not visible
      expect(screen.queryByText('From:')).not.toBeInTheDocument()
    })

    it('navigates between memories using arrow keys', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Open modal with first memory
      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Press right arrow to go to next memory
      await user.keyboard('{ArrowRight}')

      // Should show the next memory in chronological order - check modal title
      const modalTitle = screen.getAllByText('Christmas Story').find(el => 
        el.classList.contains('text-2xl')
      )
      expect(modalTitle).toBeInTheDocument()
    })

    it('displays memory metadata correctly in modal', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Check metadata display
      expect(screen.getByText('Type:')).toBeInTheDocument()
      expect(screen.getByText('Year:')).toBeInTheDocument()
      // Check for modal-specific content
      expect(screen.getByText('Story')).toBeInTheDocument()
    })

    it('displays memory tags and allows filtering by clicking them', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Check tags are displayed
      expect(screen.getByText('#birthday')).toBeInTheDocument()
      expect(screen.getByText('#family')).toBeInTheDocument()

      // Click on a tag to filter
      const birthdayTag = screen.getByText('#birthday')
      await user.click(birthdayTag)

      // Modal should close and filter should be applied - check modal-specific content is gone
      expect(screen.queryByText('From:')).not.toBeInTheDocument()
    })

    it('shows image for photo type memories', async () => {
      const user = userEvent.setup()
      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      const memoryItem = screen.getByText('Birthday 2020')
      await user.click(memoryItem)

      // Should show image - get all images and find the modal one
      const images = screen.getAllByRole('img', { name: 'Birthday 2020' })
      const modalImage = images.find(img => 
        img.classList.contains('shadow-md')
      )
      expect(modalImage).toBeInTheDocument()
      expect(modalImage).toHaveAttribute('src', 'photo-url')
    })
  })

  describe('Responsive behavior', () => {
    it('shows filter toggle button on mobile', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })

      renderWithProviders(<TimelineView />, {
        preloadedState: mockStateWithMemories,
      })

      // Filter toggle should be visible (though hidden by CSS classes)
      expect(screen.getByText('Filters')).toBeInTheDocument()
    })
  })
})