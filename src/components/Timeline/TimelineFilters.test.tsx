import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TimelineFilters from './TimelineFilters'

const mockProps = {
  dateRange: { start: null, end: null },
  selectedTypes: ['photo', 'video', 'story'],
  selectedTags: [],
  availableTags: ['birthday', 'family', 'christmas', 'wedding'],
  selectedTimePeriod: 'all',
  onDateRangeChange: vi.fn(),
  onTypeFilterChange: vi.fn(),
  onTagFilterChange: vi.fn(),
  onTimePeriodChange: vi.fn(),
}

describe('TimelineFilters', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Time period filtering', () => {
    it('renders all time period options', () => {
      render(<TimelineFilters {...mockProps} />)

      expect(screen.getByRole('button', { name: 'All Time' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Last Year' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Last 5 Years' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Last Decade' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'This Century' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Custom Range' })).toBeInTheDocument()
    })

    it('highlights selected time period', () => {
      render(<TimelineFilters {...mockProps} selectedTimePeriod="last-year" />)

      const lastYearButton = screen.getByRole('button', { name: 'Last Year' })
      expect(lastYearButton).toHaveClass('bg-dia-orange', 'text-white')
    })

    it('calls onTimePeriodChange when time period is selected', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} />)

      const lastYearButton = screen.getByRole('button', { name: 'Last Year' })
      await user.click(lastYearButton)

      expect(mockProps.onTimePeriodChange).toHaveBeenCalledWith('last-year')
    })

    it('shows custom date inputs when custom range is selected', () => {
      render(<TimelineFilters {...mockProps} selectedTimePeriod="custom" />)

      expect(screen.getByText('to')).toBeInTheDocument()
      // Two date inputs should be present
      const dateInputs = screen.getAllByDisplayValue('')
      expect(dateInputs).toHaveLength(2)
    })

    it('calls onDateRangeChange when custom dates are entered', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} selectedTimePeriod="custom" />)

      const dateInputs = screen.getAllByDisplayValue('')
      const startDateInput = dateInputs[0]
      
      await user.type(startDateInput, '2020-01-01')

      expect(mockProps.onDateRangeChange).toHaveBeenCalledWith({
        start: new Date('2020-01-01'),
        end: null
      })
    })
  })

  describe('Memory type filtering', () => {
    it('renders all memory type options with icons', () => {
      render(<TimelineFilters {...mockProps} />)

      expect(screen.getByRole('button', { name: '📸Photos' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '🎥Videos' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '📖Stories' })).toBeInTheDocument()
    })

    it('highlights selected memory types', () => {
      render(<TimelineFilters {...mockProps} selectedTypes={['photo']} />)

      const photosButton = screen.getByRole('button', { name: '📸Photos' })
      const videosButton = screen.getByRole('button', { name: '🎥Videos' })

      expect(photosButton).toHaveClass('bg-dia-orange', 'text-white')
      expect(videosButton).toHaveClass('bg-white', 'text-gray-700')
    })

    it('toggles memory type selection', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} />)

      const photosButton = screen.getByRole('button', { name: '📸Photos' })
      await user.click(photosButton)

      // Should remove 'photo' from selected types
      expect(mockProps.onTypeFilterChange).toHaveBeenCalledWith(['video', 'story'])
    })

    it('adds memory type when not selected', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} selectedTypes={['video', 'story']} />)

      const photosButton = screen.getByRole('button', { name: '📸Photos' })
      await user.click(photosButton)

      // Should add 'photo' to selected types
      expect(mockProps.onTypeFilterChange).toHaveBeenCalledWith(['video', 'story', 'photo'])
    })
  })

  describe('Tag filtering', () => {
    it('renders available tags', () => {
      render(<TimelineFilters {...mockProps} />)

      expect(screen.getByRole('button', { name: 'birthday' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'family' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'christmas' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'wedding' })).toBeInTheDocument()
    })

    it('highlights selected tags', () => {
      render(<TimelineFilters {...mockProps} selectedTags={['birthday']} />)

      const birthdayTag = screen.getByRole('button', { name: 'birthday' })
      const familyTag = screen.getByRole('button', { name: 'family' })

      expect(birthdayTag).toHaveClass('bg-dia-purple', 'text-white')
      expect(familyTag).toHaveClass('bg-white', 'text-gray-700')
    })

    it('toggles tag selection', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} />)

      const birthdayTag = screen.getByRole('button', { name: 'birthday' })
      await user.click(birthdayTag)

      expect(mockProps.onTagFilterChange).toHaveBeenCalledWith(['birthday'])
    })

    it('removes tag when already selected', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} selectedTags={['birthday', 'family']} />)

      const birthdayTag = screen.getByRole('button', { name: 'birthday' })
      await user.click(birthdayTag)

      expect(mockProps.onTagFilterChange).toHaveBeenCalledWith(['family'])
    })

    it('does not render tag section when no tags available', () => {
      render(<TimelineFilters {...mockProps} availableTags={[]} />)

      expect(screen.queryByText('Tags:')).not.toBeInTheDocument()
    })
  })

  describe('Clear filters functionality', () => {
    it('shows clear filters button when filters are active', () => {
      render(<TimelineFilters {...mockProps} selectedTypes={['photo']} />)

      expect(screen.getByRole('button', { name: 'Clear All Filters' })).toBeInTheDocument()
    })

    it('does not show clear filters button when no filters are active', () => {
      render(<TimelineFilters {...mockProps} />)

      expect(screen.queryByRole('button', { name: 'Clear All Filters' })).not.toBeInTheDocument()
    })

    it('clears all filters when clear button is clicked', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} selectedTypes={['photo']} selectedTags={['birthday']} />)

      const clearButton = screen.getByRole('button', { name: 'Clear All Filters' })
      await user.click(clearButton)

      expect(mockProps.onDateRangeChange).toHaveBeenCalledWith({ start: null, end: null })
      expect(mockProps.onTypeFilterChange).toHaveBeenCalledWith(['photo', 'video', 'story'])
      expect(mockProps.onTagFilterChange).toHaveBeenCalledWith([])
      expect(mockProps.onTimePeriodChange).toHaveBeenCalledWith('all')
    })
  })

  describe('Mobile responsive behavior', () => {
    it('shows filter toggle button on mobile', () => {
      render(<TimelineFilters {...mockProps} />)

      // Filter toggle button should be present (though may be hidden by CSS)
      expect(screen.getByText('Filters')).toBeInTheDocument()
    })

    it('expands filters when toggle is clicked', async () => {
      const user = userEvent.setup()
      render(<TimelineFilters {...mockProps} />)

      const toggleButton = screen.getByRole('button', { name: /Filters/ })
      await user.click(toggleButton)

      // Filters should be expanded (component manages this internally)
      expect(screen.getByText('Time Period:')).toBeInTheDocument()
    })

    it('shows active indicator when filters are applied', () => {
      render(<TimelineFilters {...mockProps} selectedTypes={['photo']} />)

      expect(screen.getByText('Filters (Active)')).toBeInTheDocument()
    })
  })

  describe('Date formatting', () => {
    it('formats dates correctly for input fields', () => {
      const dateRange = {
        start: new Date('2020-01-15'),
        end: new Date('2020-12-31')
      }
      
      render(<TimelineFilters {...mockProps} dateRange={dateRange} selectedTimePeriod="custom" />)

      const dateInputs = screen.getAllByDisplayValue(/2020/)
      expect(dateInputs[0]).toHaveValue('2020-01-15')
      expect(dateInputs[1]).toHaveValue('2020-12-31')
    })
  })
})