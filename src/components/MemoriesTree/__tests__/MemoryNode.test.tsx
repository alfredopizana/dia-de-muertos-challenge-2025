import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import MemoryNode from '../MemoryNode'
import { mockMemoryNode, mockMemoryNodeWithoutPhoto } from '../../../test/fixtures'

describe('MemoryNode', () => {
  const mockOnSelect = vi.fn()
  const mockOnEdit = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders memory node with photo', () => {
    render(
      <MemoryNode
        node={mockMemoryNode}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
      />
    )

    expect(screen.getByText('Abuela María')).toBeInTheDocument()
    expect(screen.getByText('1930 - 2020')).toBeInTheDocument()
    expect(screen.getByText('1 fotos')).toBeInTheDocument()
    expect(screen.getByText('1 memorias')).toBeInTheDocument()
    expect(screen.getByAltText('Abuela María')).toBeInTheDocument()
  })

  it('renders memory node without photo', () => {
    render(
      <MemoryNode
        node={mockMemoryNodeWithoutPhoto}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
      />
    )

    expect(screen.getByText('Abuelo José')).toBeInTheDocument()
    expect(screen.getByText('1925 - 2018')).toBeInTheDocument()
    expect(screen.getByText('0 fotos')).toBeInTheDocument()
    expect(screen.getByText('0 memorias')).toBeInTheDocument()
    
    // Should show initial letter when no photo
    expect(screen.getByText('A')).toBeInTheDocument()
  })

  it('handles missing dates gracefully', () => {
    const nodeWithoutDates = {
      ...mockMemoryNode,
      birthDate: undefined,
      deathDate: undefined,
    }

    render(
      <MemoryNode
        node={nodeWithoutDates}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
      />
    )

    expect(screen.getByText('? - ?')).toBeInTheDocument()
  })

  it('calls onSelect when node is clicked', () => {
    render(
      <MemoryNode
        node={mockMemoryNode}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
      />
    )

    fireEvent.click(screen.getByText('Abuela María'))
    expect(mockOnSelect).toHaveBeenCalledWith(mockMemoryNode)
  })

  it('calls onEdit when edit button is clicked', () => {
    render(
      <MemoryNode
        node={mockMemoryNode}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
      />
    )

    const editButton = screen.getByTitle('Editar')
    fireEvent.click(editButton)
    
    expect(mockOnEdit).toHaveBeenCalledWith(mockMemoryNode)
    expect(mockOnSelect).not.toHaveBeenCalled()
  })

  it('applies selected styling when isSelected is true', () => {
    render(
      <MemoryNode
        node={mockMemoryNode}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
        isSelected={true}
      />
    )

    const nodeElement = screen.getByText('Abuela María').closest('div')
    expect(nodeElement).toHaveClass('border-dia-purple')
  })

  it('does not apply selected styling when isSelected is false', () => {
    render(
      <MemoryNode
        node={mockMemoryNode}
        onSelect={mockOnSelect}
        onEdit={mockOnEdit}
        isSelected={false}
      />
    )

    const nodeElement = screen.getByText('Abuela María').closest('div')
    expect(nodeElement).toHaveClass('border-transparent')
  })
})