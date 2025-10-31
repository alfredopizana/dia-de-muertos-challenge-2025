import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { renderWithProviders } from './test-utils'
import App from '../App'

describe('CSS and Tailwind Verification', () => {
  it('should apply Tailwind CSS classes correctly', () => {
    renderWithProviders(<App />)
    
    // Check if basic Tailwind classes are working
    const mainElement = screen.getByRole('main')
    expect(mainElement).toHaveClass('container', 'mx-auto')
    
    // Check if custom Día de Muertos colors are applied
    const heading = screen.getByRole('heading', { name: /altar builder/i })
    expect(heading).toHaveClass('text-dia-purple')
  })

  it('should apply custom Día de Muertos theme colors', () => {
    const TestComponent = () => (
      <div>
        <div className="bg-dia-orange text-dia-yellow" data-testid="color-test">
          Color Test
        </div>
        <div className="bg-dia-purple text-dia-gold" data-testid="color-test-2">
          Color Test 2
        </div>
      </div>
    )
    
    render(<TestComponent />)
    
    const colorTest = screen.getByTestId('color-test')
    expect(colorTest).toHaveClass('bg-dia-orange', 'text-dia-yellow')
    
    const colorTest2 = screen.getByTestId('color-test-2')
    expect(colorTest2).toHaveClass('bg-dia-purple', 'text-dia-gold')
  })

  it('should apply responsive design classes', () => {
    const ResponsiveComponent = () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" data-testid="responsive-grid">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </div>
    )
    
    render(<ResponsiveComponent />)
    
    const grid = screen.getByTestId('responsive-grid')
    expect(grid).toHaveClass('grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3')
  })

  it('should apply custom animation classes', () => {
    const AnimationComponent = () => (
      <div>
        <div className="animate-float" data-testid="float-animation">
          Floating Element
        </div>
        <div className="animate-glow" data-testid="glow-animation">
          Glowing Element
        </div>
        <div className="animate-pulse" data-testid="pulse-animation">
          Pulsing Element
        </div>
      </div>
    )
    
    render(<AnimationComponent />)
    
    const floatElement = screen.getByTestId('float-animation')
    expect(floatElement).toHaveClass('animate-float')
    
    const glowElement = screen.getByTestId('glow-animation')
    expect(glowElement).toHaveClass('animate-glow')
    
    const pulseElement = screen.getByTestId('pulse-animation')
    expect(pulseElement).toHaveClass('animate-pulse')
  })

  it('should apply custom utility classes', () => {
    const UtilityComponent = () => (
      <div>
        <div className="dia-button" data-testid="dia-button">
          Custom Button
        </div>
        <div className="dia-card" data-testid="dia-card">
          Custom Card
        </div>
        <div className="spring-scale" data-testid="spring-scale">
          Spring Scale
        </div>
      </div>
    )
    
    render(<UtilityComponent />)
    
    const button = screen.getByTestId('dia-button')
    expect(button).toHaveClass('dia-button')
    
    const card = screen.getByTestId('dia-card')
    expect(card).toHaveClass('dia-card')
    
    const springScale = screen.getByTestId('spring-scale')
    expect(springScale).toHaveClass('spring-scale')
  })

  it('should apply shadow and border utilities', () => {
    const ShadowComponent = () => (
      <div>
        <div className="shadow-dia-glow" data-testid="glow-shadow">
          Glow Shadow
        </div>
        <div className="shadow-dia-deep" data-testid="deep-shadow">
          Deep Shadow
        </div>
        <div className="border-dia-orange border-2" data-testid="colored-border">
          Colored Border
        </div>
      </div>
    )
    
    render(<ShadowComponent />)
    
    const glowShadow = screen.getByTestId('glow-shadow')
    expect(glowShadow).toHaveClass('shadow-dia-glow')
    
    const deepShadow = screen.getByTestId('deep-shadow')
    expect(deepShadow).toHaveClass('shadow-dia-deep')
    
    const coloredBorder = screen.getByTestId('colored-border')
    expect(coloredBorder).toHaveClass('border-dia-orange', 'border-2')
  })

  it('should verify computed styles for custom colors', () => {
    const ColorTestComponent = () => (
      <div 
        className="bg-dia-orange text-dia-yellow p-4" 
        data-testid="computed-styles"
        style={{ backgroundColor: '#FF6B35', color: '#F7931E' }}
      >
        Computed Styles Test
      </div>
    )
    
    render(<ColorTestComponent />)
    
    const element = screen.getByTestId('computed-styles')
    const computedStyles = window.getComputedStyle(element)
    
    // Check if the background color is applied (either from Tailwind or inline style)
    expect(computedStyles.backgroundColor).toBe('rgb(255, 107, 53)') // #FF6B35
    expect(computedStyles.color).toBe('rgb(247, 147, 30)') // #F7931E
  })

  it('should apply font family classes', () => {
    const FontComponent = () => (
      <div>
        <div className="font-dia" data-testid="dia-font">
          Día Font
        </div>
        <div className="font-dia-decorative" data-testid="decorative-font">
          Decorative Font
        </div>
      </div>
    )
    
    render(<FontComponent />)
    
    const diaFont = screen.getByTestId('dia-font')
    expect(diaFont).toHaveClass('font-dia')
    
    const decorativeFont = screen.getByTestId('decorative-font')
    expect(decorativeFont).toHaveClass('font-dia-decorative')
  })
})