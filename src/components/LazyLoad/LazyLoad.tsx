import React, { Suspense, ComponentType } from 'react'
import LoadingSpinner from './LoadingSpinner'

interface LazyLoadProps {
  fallback?: React.ReactNode
}

/**
 * Higher-order component for lazy loading with suspense
 */
export function withLazyLoad<P extends object>(
  Component: ComponentType<P>,
  fallback?: React.ReactNode
) {
  return function LazyLoadedComponent(props: P & LazyLoadProps) {
    return (
      <Suspense fallback={fallback || <LoadingSpinner />}>
        <Component {...props} />
      </Suspense>
    )
  }
}

/**
 * Lazy load wrapper component
 */
export function LazyLoad({ 
  children, 
  fallback = <LoadingSpinner /> 
}: { 
  children: React.ReactNode
  fallback?: React.ReactNode 
}) {
  return (
    <Suspense fallback={fallback}>
      {children}
    </Suspense>
  )
}