import React from 'react';

interface PatternProps {
  className?: string;
}

export const PapelPicadoPattern: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
    <div className="absolute top-0 left-0 w-full h-8 bg-papel-picado opacity-20 animate-papel-wave"></div>
    <div className="absolute top-8 left-0 w-full h-2 bg-gradient-to-r from-dia-orange via-dia-yellow to-dia-pink opacity-30"></div>
  </div>
);

export const MarigoldBorder: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    <div className="absolute top-0 left-0 w-full h-4 bg-marigold-pattern opacity-25"></div>
    <div className="absolute bottom-0 left-0 w-full h-4 bg-marigold-pattern opacity-25"></div>
    <div className="absolute top-0 left-0 w-4 h-full bg-marigold-pattern opacity-25"></div>
    <div className="absolute top-0 right-0 w-4 h-full bg-marigold-pattern opacity-25"></div>
  </div>
);

export const AltarClothPattern: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`w-full h-8 bg-altar-cloth opacity-60 ${className}`}></div>
);

export const FloatingMarigolds: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
    <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-dia-marigold rounded-full opacity-30 animate-float" style={{ animationDelay: '0s' }}></div>
    <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-dia-yellow rounded-full opacity-25 animate-float" style={{ animationDelay: '1s' }}></div>
    <div className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-dia-orange rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
    <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-dia-marigold rounded-full opacity-35 animate-float" style={{ animationDelay: '0.5s' }}></div>
  </div>
);

export const CandleGlow: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    <div className="absolute top-4 right-4 w-8 h-8 bg-dia-candle rounded-full opacity-40 animate-glow"></div>
    <div className="absolute bottom-4 left-4 w-6 h-6 bg-dia-candle rounded-full opacity-30 animate-glow" style={{ animationDelay: '1s' }}></div>
  </div>
);

export const CalaveraPattern: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 overflow-hidden pointer-events-none opacity-10 ${className}`}>
    {/* Traditional Calavera SVGs instead of generic skull emojis */}
    <svg className="absolute top-8 left-8 w-12 h-12 text-white transform rotate-12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8 2 5 5 5 9C5 11 5.5 12.5 6.5 13.5L6 16C6 17 7 18 8 18H16C17 18 18 17 18 16L17.5 13.5C18.5 12.5 19 11 19 9C19 5 16 2 12 2Z"/>
      <circle cx="9" cy="9" r="1.5"/>
      <circle cx="15" cy="9" r="1.5"/>
      <path d="M12 11 L12 13" stroke="currentColor" strokeWidth="1"/>
      <path d="M10 15 Q12 17 14 15" stroke="currentColor" strokeWidth="1" fill="none"/>
      <circle cx="8" cy="12" r="0.5" fill="#E91E63"/>
      <circle cx="16" cy="12" r="0.5" fill="#E91E63"/>
      <circle cx="12" cy="14" r="0.5" fill="#F7931E"/>
    </svg>
    
    <svg className="absolute bottom-8 right-8 w-10 h-10 text-white transform -rotate-12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8 2 5 5 5 9C5 11 5.5 12.5 6.5 13.5L6 16C6 17 7 18 8 18H16C17 18 18 17 18 16L17.5 13.5C18.5 12.5 19 11 19 9C19 5 16 2 12 2Z"/>
      <circle cx="9" cy="9" r="1.5"/>
      <circle cx="15" cy="9" r="1.5"/>
      <path d="M12 11 L12 13" stroke="currentColor" strokeWidth="1"/>
      <path d="M10 15 Q12 17 14 15" stroke="currentColor" strokeWidth="1" fill="none"/>
      <circle cx="8" cy="12" r="0.5" fill="#8E44AD"/>
      <circle cx="16" cy="12" r="0.5" fill="#8E44AD"/>
      <circle cx="12" cy="14" r="0.5" fill="#FF6B35"/>
    </svg>
    
    <svg className="absolute top-1/2 left-1/4 w-8 h-8 text-white transform rotate-45" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8 2 5 5 5 9C5 11 5.5 12.5 6.5 13.5L6 16C6 17 7 18 8 18H16C17 18 18 17 18 16L17.5 13.5C18.5 12.5 19 11 19 9C19 5 16 2 12 2Z"/>
      <circle cx="9" cy="9" r="1.5"/>
      <circle cx="15" cy="9" r="1.5"/>
      <path d="M12 11 L12 13" stroke="currentColor" strokeWidth="1"/>
      <path d="M10 15 Q12 17 14 15" stroke="currentColor" strokeWidth="1" fill="none"/>
      <circle cx="8" cy="12" r="0.5" fill="#F7931E"/>
      <circle cx="16" cy="12" r="0.5" fill="#F7931E"/>
      <circle cx="12" cy="14" r="0.5" fill="#E91E63"/>
    </svg>
  </div>
);

export const CulturalBackground: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 ${className}`}>
    <PapelPicadoPattern />
    <FloatingMarigolds />
    <CandleGlow />
  </div>
);

export const AltarDecorations: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`relative ${className}`}>
    <AltarClothPattern className="mb-4" />
    <MarigoldBorder />
    <div className="absolute top-2 left-2 text-dia-gold text-sm opacity-70">✨</div>
    <div className="absolute top-2 right-2 text-dia-gold text-sm opacity-70">✨</div>
    <div className="absolute bottom-2 left-2 text-dia-gold text-sm opacity-70">✨</div>
    <div className="absolute bottom-2 right-2 text-dia-gold text-sm opacity-70">✨</div>
  </div>
);

export const MemoryTreeDecorations: React.FC<PatternProps> = ({ className = '' }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    <div className="absolute top-4 left-4 text-dia-pink text-lg opacity-50 animate-float">🌸</div>
    <div className="absolute top-8 right-8 text-dia-marigold text-xl opacity-60 animate-float" style={{ animationDelay: '1s' }}>🌼</div>
    <div className="absolute bottom-12 left-12 text-dia-coral text-lg opacity-45 animate-float" style={{ animationDelay: '2s' }}>🌺</div>
    <div className="absolute bottom-8 right-12 text-dia-yellow text-lg opacity-55 animate-float" style={{ animationDelay: '0.5s' }}>🌻</div>
  </div>
);