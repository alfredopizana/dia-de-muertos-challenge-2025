import React from 'react';
import { MarigoldIcon, CandleIcon, SkullIcon } from '../Icons/DiaIcons';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 animate-spin">
          <MarigoldIcon size={size === 'sm' ? 16 : size === 'md' ? 32 : 48} className="text-dia-marigold" />
        </div>
        <div className="absolute inset-0 animate-pulse">
          <div className={`${sizeClasses[size]} bg-dia-gold rounded-full opacity-20`}></div>
        </div>
      </div>
    </div>
  );
};

export const CulturalLoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', className = '' }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <div className="animate-spin">
          <SkullIcon size={size === 'sm' ? 24 : size === 'md' ? 48 : 64} className="text-dia-gold" />
        </div>
        <div className="absolute inset-0 animate-ping">
          <div className="w-full h-full bg-dia-gold rounded-full opacity-20"></div>
        </div>
      </div>
    </div>
  );
};

export const PulsingDots: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex space-x-2 ${className}`}>
    <div className="w-3 h-3 bg-dia-orange rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
    <div className="w-3 h-3 bg-dia-yellow rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
    <div className="w-3 h-3 bg-dia-pink rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
  </div>
);

export const ProgressBar: React.FC<{ 
  progress: number; 
  className?: string; 
  showPercentage?: boolean;
}> = ({ progress, className = '', showPercentage = false }) => (
  <div className={`w-full ${className}`}>
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm font-medium text-dia-purple">Loading...</span>
      {showPercentage && (
        <span className="text-sm text-dia-gold">{Math.round(progress)}%</span>
      )}
    </div>
    <div className="w-full bg-dia-cream rounded-full h-2 overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-dia-orange via-dia-yellow to-dia-pink transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      ></div>
    </div>
  </div>
);

export const FloatingCandles: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
    <div className="absolute top-1/4 left-1/4 animate-float" style={{ animationDelay: '0s' }}>
      <CandleIcon size={16} className="text-dia-candle opacity-30" />
    </div>
    <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: '1s' }}>
      <CandleIcon size={20} className="text-dia-candle opacity-25" />
    </div>
    <div className="absolute bottom-1/4 left-1/3 animate-float" style={{ animationDelay: '2s' }}>
      <CandleIcon size={14} className="text-dia-candle opacity-35" />
    </div>
    <div className="absolute bottom-1/3 right-1/3 animate-float" style={{ animationDelay: '0.5s' }}>
      <CandleIcon size={18} className="text-dia-candle opacity-20" />
    </div>
  </div>
);

export const LoadingCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`bg-white rounded-lg shadow-dia-deep p-6 relative overflow-hidden ${className}`}>
    <FloatingCandles />
    <div className="relative z-10 text-center">
      <CulturalLoadingSpinner size="lg" className="mb-4" />
      <h3 className="text-lg font-dia font-semibold text-dia-purple mb-2">
        Cargando...
      </h3>
      <p className="text-gray-600 text-sm">
        Preparando tu experiencia cultural
      </p>
      <PulsingDots className="mt-4 justify-center" />
    </div>
  </div>
);

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`bg-white rounded-lg shadow-lg p-6 animate-pulse ${className}`}>
    <div className="flex items-center space-x-4 mb-4">
      <div className="w-12 h-12 bg-dia-cream rounded-full"></div>
      <div className="flex-1">
        <div className="h-4 bg-dia-cream rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-dia-cream rounded w-1/2"></div>
      </div>
    </div>
    <div className="space-y-3">
      <div className="h-3 bg-dia-cream rounded"></div>
      <div className="h-3 bg-dia-cream rounded w-5/6"></div>
      <div className="h-3 bg-dia-cream rounded w-4/6"></div>
    </div>
  </div>
);