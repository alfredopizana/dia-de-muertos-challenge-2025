/**
 * Performance testing utilities for responsive design
 */

export interface PerformanceMetrics {
  renderTime: number
  memoryUsage?: number
  componentCount?: number
}

export const measureRenderPerformance = (renderFn: () => void): PerformanceMetrics => {
  const startTime = performance.now()
  const startMemory = (performance as any).memory?.usedJSHeapSize || 0
  
  renderFn()
  
  const endTime = performance.now()
  const endMemory = (performance as any).memory?.usedJSHeapSize || 0
  
  return {
    renderTime: endTime - startTime,
    memoryUsage: endMemory - startMemory,
  }
}

export const simulateSlowDevice = () => {
  // Simulate slower device by adding artificial delay
  const originalRAF = window.requestAnimationFrame
  window.requestAnimationFrame = (callback) => {
    return originalRAF(() => {
      setTimeout(callback, 16) // Simulate 60fps -> 30fps
    })
  }
  
  return () => {
    window.requestAnimationFrame = originalRAF
  }
}

export const mockViewportSizes = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
  largeDesktop: { width: 1920, height: 1080 }
}

export const setMockViewport = (size: keyof typeof mockViewportSizes) => {
  const { width, height } = mockViewportSizes[size]
  
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  })
  
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height,
  })
  
  // Trigger resize event
  window.dispatchEvent(new Event('resize'))
}

export const mockTouchDevice = () => {
  Object.defineProperty(window, 'ontouchstart', {
    value: {},
    writable: true
  })
  
  Object.defineProperty(navigator, 'maxTouchPoints', {
    value: 5,
    writable: true
  })
}

export const resetTouchDevice = () => {
  Object.defineProperty(window, 'ontouchstart', {
    value: null,
    writable: true
  })
  
  Object.defineProperty(navigator, 'maxTouchPoints', {
    value: 0,
    writable: true
  })
}