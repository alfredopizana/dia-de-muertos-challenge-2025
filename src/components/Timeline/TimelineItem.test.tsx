import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TimelineItem from './TimelineItem'
import { Memory } from '../../types'

const mockMemory: Memory & { memoryNodeName: string; memoryNodeId: string } = {
  id: 'memory-1',
  title: 'Birthday Celebration',
  description: 'A wonderful birthday party with family and friends. We had cake, music, and lots of laughter.',
  date: new Date('2022-05-15'),
  type: 'photo',
  content: 'https://example.com/photo.jpg',
  tags: ['birthday', 'family', 'celebration', 'joy'],
  memoryNodeName: 'Abuela María',
  memoryNodeId: 'node-1',
}

const mockVideoMemory: Memory & { memoryNodeName: string; memoryNodeId: string } = {
  ...mockMemory,
  id: 'memory-2',
  title: 'Wedding Video',
  type: 'video',
  content: 'https://example.com/video.mp4',
  tags: ['wedding', 'love'],
}

const mockStoryMemory: Memory & { memoryNodeName: string; memoryNodeId: string } = {
  ...mockMemory,
  id: 'memory-3',
  title: 'Family Story',
  type: 'story',
  content: 'A beautiful story about family traditions',
  tags: ['story', 'tradition'],
}

const mockProps = {
  memory: mockMemory,
  isSelected: false,
  onSelect: vi.fn(),
}

describe('TimelineItem', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Basic rendering', () => {
    it('renders memory title and description', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('Birthday Celebration')).toBeInTheDocument()
      expect(screen.getByText('A wonderful birthday party with family and friends. We had cake, music, and lots of laughter.')).toBeInTheDocument()
    })

    it('renders memory node name', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('Abuela María')).toBeInTheDocument()
    })

    it('renders formatted date', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('May 14')).toBeInTheDocument()
    })

    it('renders memory type', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('photo')).toBeInTheDocument()
    })

    it('calls onSelect when clicked', async () => {
      const user = userEvent.setup()
      render(<TimelineItem {...mockProps} />)

      const timelineItem = screen.getByText('Birthday Celebration').closest('.timeline-item-hover')
      await user.click(timelineItem!)

      expect(mockProps.onSelect).toHaveBeenCalledTimes(1)
    })
  })

  describe('Memory type icons and colors', () => {
    it('displays correct icon and color for photo type', () => {
      render(<TimelineItem {...mockProps} memory={mockMemory} />)

      const iconContainer = screen.getByText('📸').closest('div')
      expect(iconContainer).toHaveClass('bg-dia-green')
    })

    it('displays correct icon and color for video type', () => {
      render(<TimelineItem {...mockProps} memory={mockVideoMemory} />)

      const iconContainer = screen.getByText('🎥').closest('div')
      expect(iconContainer).toHaveClass('bg-dia-pink')
    })

    it('displays correct icon and color for story type', () => {
      render(<TimelineItem {...mockProps} memory={mockStoryMemory} />)

      const iconContainer = screen.getByText('📖').closest('div')
      expect(iconContainer).toHaveClass('bg-dia-purple')
    })
  })

  describe('Photo preview', () => {
    it('shows photo preview for photo type memories', () => {
      render(<TimelineItem {...mockProps} memory={mockMemory} />)

      const image = screen.getByRole('img', { name: 'Birthday Celebration' })
      expect(image).toBeInTheDocument()
      expect(image).toHaveAttribute('src', 'https://example.com/photo.jpg')
    })

    it('does not show photo preview for video type memories', () => {
      render(<TimelineItem {...mockProps} memory={mockVideoMemory} />)

      expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })

    it('does not show photo preview for story type memories', () => {
      render(<TimelineItem {...mockProps} memory={mockStoryMemory} />)

      expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })
  })

  describe('Tags display', () => {
    it('displays first 3 tags', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('birthday')).toBeInTheDocument()
      expect(screen.getByText('family')).toBeInTheDocument()
      expect(screen.getByText('celebration')).toBeInTheDocument()
    })

    it('shows "+X more" indicator when more than 3 tags', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('+1 more')).toBeInTheDocument()
    })

    it('does not show "+X more" when 3 or fewer tags', () => {
      const memoryWithFewTags = {
        ...mockMemory,
        tags: ['birthday', 'family']
      }
      
      render(<TimelineItem {...mockProps} memory={memoryWithFewTags} />)

      expect(screen.queryByText(/\+\d+ more/)).not.toBeInTheDocument()
    })

    it('handles memories with no tags', () => {
      const memoryWithNoTags = {
        ...mockMemory,
        tags: []
      }
      
      render(<TimelineItem {...mockProps} memory={memoryWithNoTags} />)

      expect(screen.queryByText('birthday')).not.toBeInTheDocument()
    })
  })

  describe('Selection state', () => {
    it('applies selected styling when isSelected is true', () => {
      render(<TimelineItem {...mockProps} isSelected={true} />)

      const container = screen.getByText('Birthday Celebration').closest('.timeline-item-hover')
      expect(container).toHaveClass('border-dia-orange', 'shadow-lg', 'ring-2', 'ring-dia-orange', 'ring-opacity-20')
    })

    it('applies default styling when isSelected is false', () => {
      render(<TimelineItem {...mockProps} isSelected={false} />)

      const container = screen.getByText('Birthday Celebration').closest('.timeline-item-hover')
      expect(container).toHaveClass('border-gray-200')
      expect(container).not.toHaveClass('border-dia-orange', 'shadow-lg', 'ring-2')
    })
  })

  describe('Interactive elements', () => {
    it('shows click to view details text', () => {
      render(<TimelineItem {...mockProps} />)

      expect(screen.getByText('Click to view details')).toBeInTheDocument()
    })

    it('shows quick actions button on hover', () => {
      render(<TimelineItem {...mockProps} />)

      const quickActionsButton = screen.getByTitle('Quick actions')
      expect(quickActionsButton).toBeInTheDocument()
    })

    it('prevents event propagation when quick actions button is clicked', async () => {
      const user = userEvent.setup()
      render(<TimelineItem {...mockProps} />)

      const quickActionsButton = screen.getByTitle('Quick actions')
      await user.click(quickActionsButton)

      // onSelect should not be called when quick actions is clicked
      expect(mockProps.onSelect).not.toHaveBeenCalled()
    })
  })

  describe('Date formatting', () => {
    it('formats dates correctly for different months', () => {
      const januaryMemory = {
        ...mockMemory,
        date: new Date('2022-01-01')
      }
      
      render(<TimelineItem {...mockProps} memory={januaryMemory} />)

      expect(screen.getByText('Dec 31')).toBeInTheDocument()
    })

    it('formats dates correctly for December', () => {
      const decemberMemory = {
        ...mockMemory,
        date: new Date('2022-12-25')
      }
      
      render(<TimelineItem {...mockProps} memory={decemberMemory} />)

      expect(screen.getByText('Dec 24')).toBeInTheDocument()
    })
  })

  describe('Responsive behavior', () => {
    it('applies responsive classes for different screen sizes', () => {
      render(<TimelineItem {...mockProps} />)

      const container = screen.getByText('Birthday Celebration').closest('.timeline-item-hover')
      const imageElement = screen.getByRole('img')
      
      // Check for responsive spacing classes
      expect(container?.querySelector('.p-4.md\\:p-6')).toBeInTheDocument()
      
      // Check for responsive image height classes
      expect(imageElement).toHaveClass('h-32', 'sm:h-40')
    })
  })
})