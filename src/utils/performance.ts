/**
 * Performance optimization utilities
 */

// Debounce function for performance optimization
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: number | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    
    timeout = window.setTimeout(() => {
      func(...args)
    }, wait)
  }
}

// Throttle function for performance optimization
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      window.setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}

// Image lazy loading utility
export function createImageLoader(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

// Preload images for better performance
export async function preloadImages(urls: string[]): Promise<HTMLImageElement[]> {
  const promises = urls.map(url => createImageLoader(url))
  return Promise.all(promises)
}

// Check if user prefers reduced motion
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Optimize bundle size by checking if feature is needed
export function isFeatureEnabled(feature: string): boolean {
  // This could be extended to check environment variables or user preferences
  const enabledFeatures = {
    animations: !prefersReducedMotion(),
    highQualityImages: !(window.navigator as any).connection || 
                      (window.navigator as any).connection?.effectiveType !== 'slow-2g',
    autoSave: true,
    culturalAnimations: true,
  }
  
  return enabledFeatures[feature as keyof typeof enabledFeatures] ?? true
}

// Memory usage monitoring (development only)
export function logMemoryUsage(): void {
  if (process.env.NODE_ENV === 'development' && 'memory' in performance) {
    const memory = (performance as any).memory
    console.log('Memory Usage:', {
      used: `${Math.round(memory.usedJSHeapSize / 1048576)} MB`,
      total: `${Math.round(memory.totalJSHeapSize / 1048576)} MB`,
      limit: `${Math.round(memory.jsHeapSizeLimit / 1048576)} MB`,
    })
  }
}

// Intersection Observer for lazy loading
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
): IntersectionObserver {
  const defaultOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1,
    ...options,
  }
  
  return new IntersectionObserver(callback, defaultOptions)
}

// Bundle size optimization - dynamic imports
export const lazyImports = {
  // Lazy load heavy components
  CSSVerification: () => import('../components/Test/CSSVerification'),
}

// Performance monitoring
export class PerformanceMonitor {
  private static instance: PerformanceMonitor
  private metrics: Map<string, number> = new Map()
  
  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor()
    }
    return PerformanceMonitor.instance
  }
  
  startTiming(label: string): void {
    this.metrics.set(label, performance.now())
  }
  
  endTiming(label: string): number {
    const startTime = this.metrics.get(label)
    if (startTime === undefined) {
      console.warn(`No start time found for ${label}`)
      return 0
    }
    
    const duration = performance.now() - startTime
    this.metrics.delete(label)
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`${label}: ${duration.toFixed(2)}ms`)
    }
    
    return duration
  }
  
  measureAsync<T>(label: string, asyncFn: () => Promise<T>): Promise<T> {
    this.startTiming(label)
    return asyncFn().finally(() => {
      this.endTiming(label)
    })
  }
}