import React from 'react'
import { screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import MemoryForm from '../MemoryForm'
import { renderWithProviders } from '../../../test/test-utils'
import { mockMemoryNode } from '../../../test/fixtures'

// Mock URL.createObjectURL and URL.revokeObjectURL
global.URL.createObjectURL = vi.fn(() => 'mock-url')
global.URL.revokeObjectURL = vi.fn()

describe('MemoryForm', () => {
  const mockOnClose = vi.fn()
  const mockOnSave = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders form for adding new family member', () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    expect(screen.getByRole('heading', { name: 'Agregar Familiar' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre completo *')).toBeInTheDocument()
    expect(screen.getByLabelText('Fecha de nacimiento')).toBeInTheDocument()
    expect(screen.getByLabelText('Fecha de fallecimiento')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /agregar familiar/i })).toBeInTheDocument()
  })

  it('renders form for editing existing family member', () => {
    renderWithProviders(
      <MemoryForm 
        node={mockMemoryNode} 
        onClose={mockOnClose} 
        onSave={mockOnSave} 
      />
    )

    expect(screen.getByText('Editar Familiar')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Abuela María')).toBeInTheDocument()
    expect(screen.getByDisplayValue('1930-03-15')).toBeInTheDocument()
    expect(screen.getByDisplayValue('2020-11-02')).toBeInTheDocument()
    expect(screen.getByText('Actualizar Familiar')).toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    // Find the close button by its SVG content (X icon)
    const closeButton = screen.getByRole('button', { name: '' })
    fireEvent.click(closeButton)
    
    expect(mockOnClose).toHaveBeenCalled()
  })

  it('calls onClose when cancel button is clicked', () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    fireEvent.click(screen.getByText('Cancelar'))
    expect(mockOnClose).toHaveBeenCalled()
  })

  it('updates form fields when user types', () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    const nameInput = screen.getByLabelText('Nombre completo *')
    fireEvent.change(nameInput, { target: { value: 'Test Name' } })
    
    expect(nameInput).toHaveValue('Test Name')
  })

  it('shows validation error when submitting empty name', () => {
    // Mock window.alert
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    // Submit the form (which triggers validation)
    const form = screen.getByRole('button', { name: /agregar familiar/i }).closest('form')
    fireEvent.submit(form!)
    
    expect(alertSpy).toHaveBeenCalledWith('Por favor ingresa el nombre del familiar')
    alertSpy.mockRestore()
  })

  it('submits form with valid data for new member', () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    fireEvent.change(screen.getByLabelText('Nombre completo *'), {
      target: { value: 'New Family Member' }
    })
    
    fireEvent.change(screen.getByLabelText('Fecha de nacimiento'), {
      target: { value: '1950-01-01' }
    })

    fireEvent.click(screen.getByRole('button', { name: /agregar familiar/i }))

    expect(mockOnSave).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'New Family Member',
        birthDate: new Date('1950-01-01'),
      })
    )
    expect(mockOnClose).toHaveBeenCalled()
  })

  it('handles photo upload', async () => {
    renderWithProviders(
      <MemoryForm onClose={mockOnClose} onSave={mockOnSave} />
    )

    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    const fileInput = screen.getByRole('button', { name: /agregar fotos/i })
    
    // Click the upload button to trigger file input
    fireEvent.click(fileInput)
    
    // Find the hidden file input and simulate file selection
    const hiddenInput = document.querySelector('input[type="file"]') as HTMLInputElement
    Object.defineProperty(hiddenInput, 'files', {
      value: [file],
      writable: false,
    })
    
    fireEvent.change(hiddenInput)

    await waitFor(() => {
      expect(global.URL.createObjectURL).toHaveBeenCalledWith(file)
    })
  })

  it('removes photo when delete button is clicked', async () => {
    renderWithProviders(
      <MemoryForm 
        node={mockMemoryNode} 
        onClose={mockOnClose} 
        onSave={mockOnSave} 
      />
    )

    // The existing photo should be displayed
    expect(screen.getByAltText('Foto familiar')).toBeInTheDocument()

    // Find and click the remove button (it appears on hover)
    const photoContainer = screen.getByAltText('Foto familiar').closest('div')
    const removeButton = photoContainer?.querySelector('button')
    
    if (removeButton) {
      fireEvent.click(removeButton)
      expect(global.URL.revokeObjectURL).toHaveBeenCalled()
    }
  })
})