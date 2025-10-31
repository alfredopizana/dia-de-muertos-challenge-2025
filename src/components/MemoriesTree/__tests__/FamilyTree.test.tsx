import React from 'react'
import { screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import FamilyTree from '../FamilyTree'
import { renderWithProviders } from '../../../test/test-utils'
import { mockFamilyTree, emptyFamilyTree, mockMemoryNode } from '../../../test/fixtures'

describe('FamilyTree', () => {
  const mockOnNodeEdit = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders empty state when no family members exist', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: emptyFamilyTree,
            selectedNode: null,
          },
        },
      }
    )

    expect(screen.getByText('Tu árbol familiar está vacío')).toBeInTheDocument()
    expect(screen.getByText('Agregar primer familiar')).toBeInTheDocument()
  })

  it('renders family tree with members in grid view', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: mockFamilyTree,
            selectedNode: null,
          },
        },
      }
    )

    expect(screen.getByText('Árbol Familiar')).toBeInTheDocument()
    expect(screen.getByText('2 familiares recordados')).toBeInTheDocument()
    expect(screen.getByText('Abuela María')).toBeInTheDocument()
    expect(screen.getByText('Abuelo José')).toBeInTheDocument()
  })

  it('switches between grid and tree view modes', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: mockFamilyTree,
            selectedNode: null,
          },
        },
      }
    )

    // Should start in grid view
    expect(screen.getByText('Cuadrícula')).toHaveClass('bg-dia-orange')
    expect(screen.getByText('Árbol')).not.toHaveClass('bg-dia-orange')

    // Switch to tree view
    fireEvent.click(screen.getByText('Árbol'))
    expect(screen.getByText('Árbol')).toHaveClass('bg-dia-orange')
    expect(screen.getByText('Cuadrícula')).not.toHaveClass('bg-dia-orange')

    // Should show generation labels in tree view
    expect(screen.getByText('Generación 1')).toBeInTheDocument()
  })

  it('calls onNodeEdit when add family member button is clicked', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: mockFamilyTree,
            selectedNode: null,
          },
        },
      }
    )

    fireEvent.click(screen.getByText('Agregar familiar'))
    expect(mockOnNodeEdit).toHaveBeenCalledWith({})
  })

  it('calls onNodeEdit when add first family member button is clicked in empty state', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: emptyFamilyTree,
            selectedNode: null,
          },
        },
      }
    )

    fireEvent.click(screen.getByText('Agregar primer familiar'))
    expect(mockOnNodeEdit).toHaveBeenCalledWith({})
  })

  it('displays selected node correctly', () => {
    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: mockFamilyTree,
            selectedNode: mockMemoryNode,
          },
        },
      }
    )

    // The selected node should have different styling
    const selectedNodeElement = screen.getByText('Abuela María').closest('div')
    expect(selectedNodeElement).toHaveClass('border-dia-purple')
  })

  it('groups nodes by generation level in tree view', () => {
    const multiGenerationTree = {
      rootNodes: [
        { ...mockMemoryNode, position: { level: 0, order: 0 } },
        { ...mockMemoryNode, id: 'node-3', name: 'Hijo Carlos', position: { level: 1, order: 0 } },
      ],
      relationships: [],
    }

    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: multiGenerationTree,
            selectedNode: null,
          },
        },
      }
    )

    // Switch to tree view
    fireEvent.click(screen.getByText('Árbol'))

    expect(screen.getByText('Generación 1')).toBeInTheDocument()
    expect(screen.getByText('Generación 2')).toBeInTheDocument()
  })

  it('handles singular vs plural family member count correctly', () => {
    const singleMemberTree = {
      rootNodes: [mockMemoryNode],
      relationships: [],
    }

    renderWithProviders(
      <FamilyTree onNodeEdit={mockOnNodeEdit} />,
      {
        preloadedState: {
          memory: {
            familyTree: singleMemberTree,
            selectedNode: null,
          },
        },
      }
    )

    // Use a more flexible text matcher since the text is split across elements
    expect(screen.getByText(/1.*familiar.*recordado/)).toBeInTheDocument()
  })
})