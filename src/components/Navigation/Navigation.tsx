import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AltarIcon, MemoryIcon, TimelineIcon, SkullIcon } from '../Icons/DiaIcons'
import CulturalContext from '../Cultural/CulturalContext'

const Navigation = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showCulturalContext, setShowCulturalContext] = useState(false)

  const navItems = [
    { path: '/altar-builder', label: 'Constructor de Altar', englishLabel: 'Altar Builder', icon: AltarIcon },
    { path: '/memories-tree', label: 'Árbol de Memorias', englishLabel: 'Memories Tree', icon: MemoryIcon },
    { path: '/timeline', label: 'Línea de Tiempo', englishLabel: 'Timeline', icon: TimelineIcon },
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="bg-dia-purple shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-white text-xl sm:text-2xl font-dia font-bold flex items-center space-x-2 hover:text-dia-gold transition-colors duration-200"
            onClick={closeMobileMenu}
          >
            <SkullIcon size={32} className="text-dia-gold animate-glow" />
            <span className="bg-gradient-to-r from-dia-gold to-dia-yellow bg-clip-text text-transparent">
              Día de Muertos
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-white hover:text-dia-yellow transition-all duration-300 flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-dia-pink hover:bg-opacity-20 nav-link spring-scale ${
                    location.pathname === item.path ? 'text-dia-yellow bg-dia-pink bg-opacity-30 active' : ''
                  }`}
                  title={`${item.label} / ${item.englishLabel}`}
                >
                  <IconComponent size={20} className={location.pathname === item.path ? 'text-dia-gold' : ''} />
                  <span className="hidden lg:inline">{item.label}</span>
                  <span className="lg:hidden">{item.englishLabel}</span>
                </Link>
              )
            })}
            
            {/* Cultural Context Button */}
            <button
              onClick={() => setShowCulturalContext(true)}
              className="text-white hover:text-dia-yellow transition-all duration-300 flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-dia-pink hover:bg-opacity-20 nav-link spring-scale"
              title="Información Cultural / Cultural Information"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="hidden lg:inline">Cultura</span>
              <span className="lg:hidden">Info</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-white hover:text-dia-yellow transition-colors duration-200 p-2"
            aria-label="Toggle mobile menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-64 opacity-100 pb-4' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="flex flex-col space-y-2 pt-2 border-t border-dia-gold border-opacity-30">
            {navItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={`text-white hover:text-dia-yellow hover:bg-dia-pink hover:bg-opacity-20 
                             px-4 py-3 rounded-md transition-all duration-300 flex items-center space-x-3 nav-link spring-scale ${
                    location.pathname === item.path 
                      ? 'text-dia-yellow bg-dia-pink bg-opacity-30 active' 
                      : ''
                  }`}
                >
                  <IconComponent size={20} className={location.pathname === item.path ? 'text-dia-gold' : ''} />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="text-xs opacity-75">{item.englishLabel}</span>
                  </div>
                </Link>
              )
            })}
            
            {/* Cultural Context Button - Mobile */}
            <button
              onClick={() => {
                setShowCulturalContext(true)
                closeMobileMenu()
              }}
              className="text-white hover:text-dia-yellow hover:bg-dia-pink hover:bg-opacity-20 
                         px-4 py-3 rounded-md transition-all duration-300 flex items-center space-x-3 nav-link spring-scale"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Información Cultural</span>
                <span className="text-xs opacity-75">Cultural Information</span>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      {/* Cultural Context Modal */}
      <CulturalContext 
        isOpen={showCulturalContext} 
        onClose={() => setShowCulturalContext(false)} 
      />
    </nav>
  )
}

export default Navigation