import React, { useState } from 'react'

interface DateRange {
  start: Date | null
  end: Date | null
}

interface TimelineFiltersProps {
  dateRange: DateRange
  selectedTypes: string[]
  selectedTags: string[]
  availableTags: string[]
  selectedTimePeriod: string
  onDateRangeChange: (range: DateRange) => void
  onTypeFilterChange: (types: string[]) => void
  onTagFilterChange: (tags: string[]) => void
  onTimePeriodChange: (period: string) => void
}

const TimelineFilters: React.FC<TimelineFiltersProps> = ({
  dateRange,
  selectedTypes,
  selectedTags,
  availableTags,
  selectedTimePeriod,
  onDateRangeChange,
  onTypeFilterChange,
  onTagFilterChange,
  onTimePeriodChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const memoryTypes = [
    { value: 'photo', label: 'Photos', icon: '📸' },
    { value: 'video', label: 'Videos', icon: '🎥' },
    { value: 'story', label: 'Stories', icon: '📖' },
  ]

  const handleTypeToggle = (type: string) => {
    if (selectedTypes.includes(type)) {
      onTypeFilterChange(selectedTypes.filter(t => t !== type))
    } else {
      onTypeFilterChange([...selectedTypes, type])
    }
  }

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagFilterChange(selectedTags.filter(t => t !== tag))
    } else {
      onTagFilterChange([...selectedTags, tag])
    }
  }

  const handleDateChange = (field: 'start' | 'end', value: string) => {
    const date = value ? new Date(value) : null
    onDateRangeChange({
      ...dateRange,
      [field]: date
    })
  }

  const timePeriods = [
    { value: 'all', label: 'All Time' },
    { value: 'last-year', label: 'Last Year' },
    { value: 'last-5-years', label: 'Last 5 Years' },
    { value: 'last-decade', label: 'Last Decade' },
    { value: 'this-century', label: 'This Century' },
    { value: 'custom', label: 'Custom Range' },
  ]

  const handleTimePeriodChange = (period: string) => {
    onTimePeriodChange(period)
    
    if (period !== 'custom') {
      const now = new Date()
      let startDate: Date | null = null
      
      switch (period) {
        case 'last-year':
          startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
          break
        case 'last-5-years':
          startDate = new Date(now.getFullYear() - 5, now.getMonth(), now.getDate())
          break
        case 'last-decade':
          startDate = new Date(now.getFullYear() - 10, now.getMonth(), now.getDate())
          break
        case 'this-century':
          startDate = new Date(2000, 0, 1)
          break
        case 'all':
        default:
          startDate = null
          break
      }
      
      onDateRangeChange({
        start: startDate,
        end: period === 'all' ? null : now
      })
    }
  }

  const clearAllFilters = () => {
    onDateRangeChange({ start: null, end: null })
    onTypeFilterChange(['photo', 'video', 'story'])
    onTagFilterChange([])
    onTimePeriodChange('all')
  }

  const formatDateForInput = (date: Date | null) => {
    if (!date) return ''
    return date.toISOString().split('T')[0]
  }

  const hasActiveFilters = dateRange.start || dateRange.end || selectedTypes.length < 3 || selectedTags.length > 0 || selectedTimePeriod !== 'all'

  return (
    <div className="bg-gray-50">
      {/* Filter Toggle Button (Mobile) */}
      <div className="md:hidden p-4 border-b border-gray-200">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="font-medium text-gray-700">
            Filters {hasActiveFilters && '(Active)'}
          </span>
          <span className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>
      </div>

      {/* Filter Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} md:block p-4 space-y-4`}>
        {/* Time Period Selection */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
          <label className="text-sm font-medium text-gray-700 min-w-max">
            Time Period:
          </label>
          <div className="flex flex-wrap gap-2">
            {timePeriods.map(period => (
              <button
                key={period.value}
                onClick={() => handleTimePeriodChange(period.value)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedTimePeriod === period.value
                    ? 'bg-dia-orange text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date Range Filters - Only show when custom is selected */}
        {selectedTimePeriod === 'custom' && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
          <label className="text-sm font-medium text-gray-700 min-w-max">
            Date Range:
          </label>
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0">
            <input
              type="date"
              value={formatDateForInput(dateRange.start)}
              onChange={(e) => handleDateChange('start', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-dia-orange focus:border-transparent"
              placeholder="Start date"
            />
            <span className="text-gray-500 text-sm">to</span>
            <input
              type="date"
              value={formatDateForInput(dateRange.end)}
              onChange={(e) => handleDateChange('end', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-dia-orange focus:border-transparent"
              placeholder="End date"
            />
          </div>
        </div>
        )}

        {/* Memory Type Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
          <label className="text-sm font-medium text-gray-700 min-w-max">
            Memory Types:
          </label>
          <div className="flex flex-wrap gap-2">
            {memoryTypes.map(type => (
              <button
                key={type.value}
                onClick={() => handleTypeToggle(type.value)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedTypes.includes(type.value)
                    ? 'bg-dia-orange text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="mr-1">{type.icon}</span>
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tag Filters */}
        {availableTags.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-4 space-y-2 sm:space-y-0">
            <label className="text-sm font-medium text-gray-700 min-w-max pt-2">
              Tags:
            </label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {availableTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-dia-purple text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clear Filters */}
        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              onClick={clearAllFilters}
              className="px-4 py-2 text-sm text-dia-orange hover:text-dia-purple transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TimelineFilters