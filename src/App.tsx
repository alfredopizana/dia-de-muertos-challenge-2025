import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store, initializeStore } from './store/store'
import Navigation from './components/Navigation/Navigation'
import { CulturalBackground } from './components/Decorative/CulturalPatterns'
import { PageTransition, FadeInUp } from './components/Animations'
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary'
import LoadingSpinner from './components/LazyLoad/LoadingSpinner'

// Lazy load main components for better performance
const AltarBuilder = lazy(() => import('./components/AltarBuilder/AltarBuilder'))
const MemoriesTree = lazy(() => import('./components/MemoriesTree/MemoriesTree'))
const TimelineView = lazy(() => import('./components/Timeline/TimelineView'))

function App() {
  useEffect(() => {
    // Initialize store with persisted data on app startup
    initializeStore()
  }, [])

  return (
    <ErrorBoundary>
      <Provider store={store}>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-dia-orange via-dia-pink to-dia-deep-purple relative overflow-hidden">
            <CulturalBackground />
            <div className="relative z-10">
              <FadeInUp>
                <Navigation />
              </FadeInUp>
              <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
                <PageTransition>
                  <Suspense fallback={<LoadingSpinner />}>
                    <Routes>
                      <Route path="/" element={<AltarBuilder />} />
                      <Route path="/altar-builder" element={<AltarBuilder />} />
                      <Route path="/memories-tree" element={<MemoriesTree />} />
                      <Route path="/timeline" element={<TimelineView />} />
                    </Routes>
                  </Suspense>
                </PageTransition>
              </main>
            </div>
          </div>
        </Router>
      </Provider>
    </ErrorBoundary>
  )
}

export default App