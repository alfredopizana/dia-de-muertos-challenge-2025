import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import ElementPalette from '../ElementPalette'

const renderWithDnd = (component: React.ReactElement) => {
  return render(
    <DndProvider backend={HTML5Backend}>
      {component}
    </DndProvider>
  )
}

describe('ElementPalette', () => {
  it('renders all altar elements', () => {
    renderWithDnd(<ElementPalette />)
    
    expect(screen.getByText('Altar Elements')).toBeInTheDocument()
    expect(screen.getByText('Marigolds')).toBeInTheDocument()
    expect(screen.getByText('Candles')).toBeInTheDocument()
    expect(screen.getByText('Photos')).toBeInTheDocument()
    expect(screen.getByText('Food')).toBeInTheDocument()
    expect(screen.getByText('Personal Items')).toBeInTheDocument()
  })

  it('displays element descriptions', () => {
    renderWithDnd(<ElementPalette />)
    
    expect(screen.getByText('Cempasúchil flowers')).toBeInTheDocument()
    expect(screen.getByText('Light the way')).toBeInTheDocument()
    expect(screen.getByText('Memories of loved ones')).toBeInTheDocument()
    expect(screen.getByText('Favorite dishes')).toBeInTheDocument()
    expect(screen.getByText('Cherished belongings')).toBeInTheDocument()
  })

  it('displays element icons', () => {
    renderWithDnd(<ElementPalette />)
    
    expect(screen.getByText('🌼')).toBeInTheDocument()
    expect(screen.getByText('🕯️')).toBeInTheDocument()
    expect(screen.getByText('🖼️')).toBeInTheDocument()
    expect(screen.getByText('🍞')).toBeInTheDocument()
    expect(screen.getByText('💎')).toBeInTheDocument()
  })

  it('shows helpful tip about dragging elements', () => {
    renderWithDnd(<ElementPalette />)
    
    expect(screen.getByText(/Drag elements onto the altar canvas/)).toBeInTheDocument()
  })
})