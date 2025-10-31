import React, { useState, useMemo, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { Memory, MemoryNode } from '../../types'
import { TimelineItem, TimelineFilters } from './'
import { CandleGlow } from '../Decorative/CulturalPatterns'
import { TimelineIcon } from '../Icons/DiaIcons'

interface DateRange {
  start: Date | null
  end: Date | null
}

const TimelineView: React.FC = () => {
  const { familyTree } = useSelector((state: RootState) => state.memory)
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null)
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null })
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['photo', 'video', 'story'])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<string>('all')
  const [isScrolling, setIsScrolling] = useState<boolean>(false)

  // Collect all memories from all family members
  const allMemories = useMemo(() => {
    const memories: (Memory & { memoryNodeName: string; memoryNodeId: string })[] = []
    
    familyTree.rootNodes.forEach((node: MemoryNode) => {
      node.memories.forEach((memory: Memory) => {
        memories.push({
          ...memory,
          memoryNodeName: node.name,
          memoryNodeId: node.id
        })
      })
    })
    
    return memories.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [familyTree.rootNodes])

  // Filter memories based on selected criteria
  const filteredMemories = useMemo(() => {
    return allMemories.filter(memory => {
      // Filter by date range
      if (dateRange.start && new Date(memory.date) < dateRange.start) return false
      if (dateRange.end && new Date(memory.date) > dateRange.end) return false
      
      // Filter by type
      if (!selectedTypes.includes(memory.type)) return false
      
      // Filter by tags
      if (selectedTags.length > 0 && !memory.tags.some(tag => selectedTags.includes(tag))) return false
      
      return true
    })
  }, [allMemories, dateRange, selectedTypes, selectedTags])

  // Get all available tags for filtering
  const availableTags = useMemo(() => {
    const tags = new Set<string>()
    allMemories.forEach(memory => {
      memory.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [allMemories])

  // Group memories by year for better organization
  const memoriesByYear = useMemo(() => {
    const grouped: { [year: string]: typeof filteredMemories } = {}
    
    filteredMemories.forEach(memory => {
      const year = new Date(memory.date).getFullYear().toString()
      if (!grouped[year]) {
        grouped[year] = []
      }
      grouped[year].push(memory)
    })
    
    return grouped
  }, [filteredMemories])

  const handleMemorySelect = (memory: Memory & { memoryNodeName: string; memoryNodeId: string }) => {
    setSelectedMemory(memory)
  }

  const handleDateRangeChange = (range: DateRange) => {
    setDateRange(range)
  }

  const handleTypeFilterChange = (types: string[]) => {
    setSelectedTypes(types)
  }

  const handleTagFilterChange = (tags: string[]) => {
    setSelectedTags(tags)
  }

  const handleTimePeriodChange = (period: string) => {
    setSelectedTimePeriod(period)
  }

  const scrollToYear = (year: string) => {
    setIsScrolling(true)
    const element = document.getElementById(`year-${year}`)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest'
      })
      // Reset scrolling state after animation completes
      setTimeout(() => setIsScrolling(false), 1000)
    }
  }

  const scrollToDecade = (decade: number) => {
    setIsScrolling(true)
    const decadeYears = availableYears.filter(year => {
      const yearNum = parseInt(year)
      return yearNum >= decade && yearNum < decade + 10
    })
    
    if (decadeYears.length > 0) {
      scrollToYear(decadeYears[0])
    }
  }

  const scrollToTop = () => {
    setIsScrolling(true)
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    })
    setTimeout(() => setIsScrolling(false), 1000)
  }

  const scrollToBottom = () => {
    setIsScrolling(true)
    window.scrollTo({ 
      top: document.body.scrollHeight, 
      behavior: 'smooth' 
    })
    setTimeout(() => setIsScrolling(false), 1000)
  }

  const availableYears = useMemo(() => {
    return Object.keys(memoriesByYear).sort((a, b) => parseInt(b) - parseInt(a))
  }, [memoriesByYear])

  // Group years by decades for enhanced navigation
  const availableDecades = useMemo(() => {
    const decades = new Set<number>()
    availableYears.forEach(year => {
      const decade = Math.floor(parseInt(year) / 10) * 10
      decades.add(decade)
    })
    return Array.from(decades).sort((a, b) => b - a)
  }, [availableYears])

  // Keyboard navigation
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (selectedMemory) {
      if (event.key === 'Escape') {
        setSelectedMemory(null)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        const currentIndex = filteredMemories.findIndex(m => m.id === selectedMemory.id)
        if (currentIndex !== -1) {
          const nextIndex = event.key === 'ArrowRight' 
            ? Math.min(currentIndex + 1, filteredMemories.length - 1)
            : Math.max(currentIndex - 1, 0)
          setSelectedMemory(filteredMemories[nextIndex])
        }
      }
    } else {
      // Global navigation shortcuts
      if (event.key === 'Home' && event.ctrlKey) {
        event.preventDefault()
        scrollToTop()
      } else if (event.key === 'End' && event.ctrlKey) {
        event.preventDefault()
        scrollToBottom()
      }
    }
  }, [selectedMemory, filteredMemories, scrollToTop, scrollToBottom])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  if (allMemories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-dia-deep p-6 relative overflow-hidden">
        <CandleGlow />
        <div className="relative z-10">
          <h1 className="text-3xl font-dia font-bold text-dia-purple mb-6 flex items-center space-x-2">
            <TimelineIcon size={32} className="text-dia-gold animate-glow" />
            <span className="bg-gradient-to-r from-dia-purple to-dia-pink bg-clip-text text-transparent">
              Timeline View
            </span>
          </h1>
          <div className="text-center py-12">
            <div className="text-6xl mb-4 animate-float">📅</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Memories Yet</h3>
            <p className="text-gray-500 mb-4">
              Start by adding family members and their memories in the Memories Tree.
            </p>
            <a 
              href="/memories-tree" 
              className="inline-block bg-gradient-to-r from-dia-purple to-dia-pink text-white px-6 py-2 rounded-lg hover:shadow-dia-glow transition-all duration-200"
            >
              Go to Memories Tree
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-dia-deep overflow-hidden relative">
      <CandleGlow />
      {/* Header */}
      <div className="bg-gradient-to-r from-dia-orange via-dia-yellow to-dia-pink p-6 relative z-10">
        <h1 className="text-3xl font-dia font-bold text-white mb-2 flex items-center space-x-2">
          <TimelineIcon size={32} className="text-dia-candle animate-glow" />
          <span className="drop-shadow-lg">Timeline View</span>
        </h1>
        <p className="text-white opacity-90">
          Explore {allMemories.length} memories chronologically
        </p>
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200">
        <TimelineFilters
          dateRange={dateRange}
          selectedTypes={selectedTypes}
          selectedTags={selectedTags}
          availableTags={availableTags}
          selectedTimePeriod={selectedTimePeriod}
          onDateRangeChange={handleDateRangeChange}
          onTypeFilterChange={handleTypeFilterChange}
          onTagFilterChange={handleTagFilterChange}
          onTimePeriodChange={handleTimePeriodChange}
        />
      </div>

      {/* Enhanced Navigation */}
      {availableYears.length > 1 && (
        <div className="border-b border-gray-200 bg-gray-50">
          {/* Quick Navigation Controls */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">
                  Quick Navigation:
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={scrollToTop}
                    disabled={isScrolling}
                    className="px-3 py-1 bg-dia-purple bg-opacity-20 text-dia-purple rounded-full text-sm hover:bg-opacity-30 transition-colors disabled:opacity-50"
                  >
                    ⬆️ Top
                  </button>
                  <button
                    onClick={scrollToBottom}
                    disabled={isScrolling}
                    className="px-3 py-1 bg-dia-purple bg-opacity-20 text-dia-purple rounded-full text-sm hover:bg-opacity-30 transition-colors disabled:opacity-50"
                  >
                    ⬇️ Bottom
                  </button>
                </div>
              </div>
              {isScrolling && (
                <div className="text-sm text-gray-500 animate-pulse">
                  Navigating...
                </div>
              )}
            </div>
          </div>

          {/* Decade Navigation */}
          {availableDecades.length > 1 && (
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-2 overflow-x-auto">
                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Jump to decade:
                </span>
                <div className="flex space-x-2">
                  {availableDecades.map(decade => (
                    <button
                      key={decade}
                      onClick={() => scrollToDecade(decade)}
                      disabled={isScrolling}
                      className="px-3 py-1 bg-dia-green bg-opacity-20 text-dia-green rounded-full text-sm hover:bg-opacity-30 transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      {decade}s
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Year Navigation */}
          <div className="p-4">
            <div className="flex items-center space-x-2 overflow-x-auto">
              <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                Jump to year:
              </span>
              <div className="flex space-x-2">
                {availableYears.map(year => (
                  <button
                    key={year}
                    onClick={() => scrollToYear(year)}
                    disabled={isScrolling}
                    className="px-3 py-1 bg-dia-orange bg-opacity-20 text-dia-orange rounded-full text-sm hover:bg-opacity-30 transition-colors whitespace-nowrap disabled:opacity-50"
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline Content */}
      <div className="p-6">
        {filteredMemories.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Memories Found</h3>
            <p className="text-gray-500">
              Try adjusting your filters to see more memories.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(memoriesByYear)
              .sort(([a], [b]) => parseInt(b) - parseInt(a))
              .map(([year, memories]) => (
                <div key={year} className="relative" id={`year-${year}`}>
                  {/* Year Header */}
                  <div className="sticky top-0 bg-white z-10 pb-4">
                    <h2 className="text-2xl font-dia font-bold text-dia-purple border-b-2 border-dia-orange pb-2">
                      {year}
                    </h2>
                  </div>
                  
                  {/* Timeline Items for this year */}
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-dia-orange"></div>
                    
                    <div className="space-y-6">
                      {memories.map((memory) => (
                        <TimelineItem
                          key={memory.id}
                          memory={memory}
                          isSelected={selectedMemory?.id === memory.id}
                          onSelect={() => handleMemorySelect(memory)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Enhanced Memory Detail Modal */}
      {selectedMemory && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedMemory(null)
            }
          }}
        >
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-dia-orange to-dia-yellow p-6 rounded-t-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-dia font-bold text-white mb-1">
                    {selectedMemory.title}
                  </h3>
                  <p className="text-white opacity-90 text-sm">
                    {new Date(selectedMemory.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedMemory(null)}
                  className="text-white hover:text-gray-200 text-3xl font-light transition-colors"
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              {/* Memory Metadata */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">From:</span>
                    <p className="font-semibold text-dia-purple">
                      {(selectedMemory as any).memoryNodeName}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Type:</span>
                    <p className="font-semibold capitalize flex items-center">
                      <span className="mr-2">
                        {selectedMemory.type === 'photo' ? '📸' : 
                         selectedMemory.type === 'video' ? '🎥' : '📖'}
                      </span>
                      {selectedMemory.type}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Year:</span>
                    <p className="font-semibold">
                      {new Date(selectedMemory.date).getFullYear()}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Memory Content */}
              {selectedMemory.type === 'photo' && selectedMemory.content && (
                <div className="mb-6">
                  <img
                    src={selectedMemory.content}
                    alt={selectedMemory.title}
                    className="w-full h-auto rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  />
                </div>
              )}
              
              {selectedMemory.type === 'video' && selectedMemory.content && (
                <div className="mb-6">
                  <video
                    src={selectedMemory.content}
                    controls
                    className="w-full h-auto rounded-lg shadow-md"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}
              
              {/* Description */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Story</h4>
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selectedMemory.description}
                  </p>
                </div>
              </div>
              
              {/* Tags */}
              {selectedMemory.tags.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMemory.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => {
                          if (!selectedTags.includes(tag)) {
                            handleTagFilterChange([...selectedTags, tag])
                          }
                          setSelectedMemory(null)
                        }}
                        className="px-3 py-1 bg-dia-orange bg-opacity-20 text-dia-orange rounded-full text-sm hover:bg-opacity-30 transition-colors cursor-pointer"
                        title={`Filter by ${tag}`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Navigation Hints */}
              <div className="mb-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
                <div className="flex items-center justify-between">
                  <span>💡 Use arrow keys to navigate between memories</span>
                  <span className="text-xs opacity-75">ESC to close</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => {
                      const year = new Date(selectedMemory.date).getFullYear().toString()
                      setSelectedMemory(null)
                      setTimeout(() => scrollToYear(year), 100)
                    }}
                    className="text-dia-purple hover:text-dia-orange transition-colors text-sm font-medium"
                  >
                    📅 Go to {new Date(selectedMemory.date).getFullYear()}
                  </button>
                  <div className="text-xs text-gray-500">
                    {filteredMemories.findIndex(m => m.id === selectedMemory.id) + 1} of {filteredMemories.length}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMemory(null)}
                  className="px-4 py-2 bg-dia-purple text-white rounded-lg hover:bg-opacity-90 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TimelineView