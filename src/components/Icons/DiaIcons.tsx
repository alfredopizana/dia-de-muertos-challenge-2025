import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const MarigoldIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="12" cy="12" r="10" fill="#FFB347" stroke="#F7931E" strokeWidth="2"/>
    <circle cx="12" cy="12" r="6" fill="#FF6B35"/>
    <path d="M12 6 L14 10 L18 8 L16 12 L20 14 L16 16 L18 20 L14 18 L12 22 L10 18 L6 20 L8 16 L4 14 L8 12 L6 8 L10 10 Z" fill="#FFB347"/>
    <circle cx="12" cy="12" r="3" fill="#F7931E"/>
  </svg>
);

export const CandleIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="10" y="8" width="4" height="14" fill="#FFF8DC" stroke="#D4AF37" strokeWidth="1"/>
    <ellipse cx="12" cy="6" rx="2" ry="3" fill="#FF6B35"/>
    <path d="M12 3 Q11 4 12 5 Q13 4 12 3" fill="#F7931E"/>
    <rect x="8" y="20" width="8" height="2" fill="#8B4513"/>
  </svg>
);

export const SkullIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M12 2C8 2 5 5 5 9C5 11 5.5 12.5 6.5 13.5L6 16C6 17 7 18 8 18H16C17 18 18 17 18 16L17.5 13.5C18.5 12.5 19 11 19 9C19 5 16 2 12 2Z" fill="white" stroke="#8B4513" strokeWidth="1"/>
    <circle cx="9" cy="9" r="1.5" fill="black"/>
    <circle cx="15" cy="9" r="1.5" fill="black"/>
    <path d="M12 11 L12 13" stroke="black" strokeWidth="1"/>
    <path d="M10 15 Q12 17 14 15" stroke="black" strokeWidth="1" fill="none"/>
    <circle cx="8" cy="12" r="0.5" fill="#E91E63"/>
    <circle cx="16" cy="12" r="0.5" fill="#E91E63"/>
    <circle cx="12" cy="14" r="0.5" fill="#F7931E"/>
  </svg>
);

export const PapelPicadoIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M2 4 L22 4 L22 6 L2 6 Z" fill="#8B4513"/>
    <rect x="3" y="6" width="4" height="6" fill="#FF6B35"/>
    <rect x="8" y="6" width="4" height="6" fill="#F7931E"/>
    <rect x="13" y="6" width="4" height="6" fill="#E91E63"/>
    <rect x="18" y="6" width="3" height="6" fill="#8E44AD"/>
    <path d="M3 12 L5 16 L7 12" fill="#FF6B35"/>
    <path d="M8 12 L10 16 L12 12" fill="#F7931E"/>
    <path d="M13 12 L15 16 L17 12" fill="#E91E63"/>
    <path d="M18 12 L19.5 16 L21 12" fill="#8E44AD"/>
  </svg>
);

export const CopalIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <ellipse cx="12" cy="18" rx="6" ry="3" fill="#8B4513"/>
    <path d="M8 15 Q10 12 12 15 Q14 12 16 15" stroke="#666" strokeWidth="1" fill="none"/>
    <path d="M9 10 Q11 8 10 6" stroke="#999" strokeWidth="1" fill="none"/>
    <path d="M12 9 Q14 7 13 5" stroke="#999" strokeWidth="1" fill="none"/>
    <path d="M15 11 Q17 9 16 7" stroke="#999" strokeWidth="1" fill="none"/>
    <circle cx="12" cy="16" r="2" fill="#666"/>
  </svg>
);

export const BreadIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <ellipse cx="12" cy="16" rx="8" ry="4" fill="#D2691E"/>
    <ellipse cx="12" cy="14" rx="7" ry="3" fill="#F4A460"/>
    <circle cx="9" cy="13" r="1" fill="#8B4513"/>
    <circle cx="15" cy="13" r="1" fill="#8B4513"/>
    <circle cx="12" cy="15" r="1" fill="#8B4513"/>
    <path d="M8 10 Q12 8 16 10" stroke="#D2691E" strokeWidth="2" fill="none"/>
  </svg>
);

export const PanDeMuertoIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Main bread body */}
    <ellipse cx="12" cy="16" rx="8" ry="4" fill="#D2691E"/>
    <ellipse cx="12" cy="14" rx="7" ry="3" fill="#F4A460"/>
    
    {/* Cross decoration on top */}
    <rect x="11" y="10" width="2" height="6" fill="#D2691E" rx="1"/>
    <rect x="8" y="12" width="8" height="2" fill="#D2691E" rx="1"/>
    
    {/* Bone decorations */}
    <ellipse cx="8" cy="11" rx="1.5" ry="0.8" fill="#D2691E"/>
    <ellipse cx="16" cy="11" rx="1.5" ry="0.8" fill="#D2691E"/>
    <ellipse cx="8" cy="17" rx="1.5" ry="0.8" fill="#D2691E"/>
    <ellipse cx="16" cy="17" rx="1.5" ry="0.8" fill="#D2691E"/>
    
    {/* Sesame seeds */}
    <circle cx="10" cy="13" r="0.5" fill="#8B4513"/>
    <circle cx="14" cy="13" r="0.5" fill="#8B4513"/>
    <circle cx="12" cy="15" r="0.5" fill="#8B4513"/>
  </svg>
);

export const WaterIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Glass/bowl */}
    <path d="M6 10 L6 18 Q6 20 8 20 L16 20 Q18 20 18 18 L18 10" stroke="#4A90E2" strokeWidth="2" fill="none"/>
    <ellipse cx="12" cy="10" rx="6" ry="2" fill="#87CEEB" stroke="#4A90E2" strokeWidth="1"/>
    
    {/* Water surface */}
    <ellipse cx="12" cy="10" rx="5" ry="1.5" fill="#B0E0E6"/>
    
    {/* Water ripples */}
    <ellipse cx="12" cy="14" rx="4" ry="1" fill="#87CEEB" opacity="0.6"/>
    <ellipse cx="12" cy="16" rx="3" ry="0.8" fill="#87CEEB" opacity="0.4"/>
    
    {/* Droplets */}
    <path d="M10 6 Q10 4 12 4 Q14 4 14 6 Q14 8 12 8 Q10 8 10 6" fill="#4A90E2"/>
  </svg>
);

export const SaltIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Bowl */}
    <ellipse cx="12" cy="18" rx="8" ry="3" fill="#F5F5F5" stroke="#D3D3D3" strokeWidth="1"/>
    <ellipse cx="12" cy="16" rx="7" ry="2" fill="white"/>
    
    {/* Salt crystals */}
    <rect x="10" y="15" width="1" height="1" fill="#E8E8E8" transform="rotate(45 10.5 15.5)"/>
    <rect x="13" y="15" width="1" height="1" fill="#E8E8E8" transform="rotate(30 13.5 15.5)"/>
    <rect x="11.5" y="16.5" width="1" height="1" fill="#E8E8E8" transform="rotate(60 12 17)"/>
    <rect x="14" y="16" width="1" height="1" fill="#E8E8E8" transform="rotate(15 14.5 16.5)"/>
    <rect x="9" y="16" width="1" height="1" fill="#E8E8E8" transform="rotate(75 9.5 16.5)"/>
    
    {/* Salt pile effect */}
    <path d="M8 16 Q12 12 16 16" stroke="#F0F0F0" strokeWidth="1" fill="none"/>
  </svg>
);

export const FlowerPetalIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M12 12 Q8 8 6 12 Q8 16 12 12" fill="#E91E63"/>
    <path d="M12 12 Q16 8 18 12 Q16 16 12 12" fill="#FF6B35"/>
    <path d="M12 12 Q8 16 12 18 Q16 16 12 12" fill="#F7931E"/>
    <path d="M12 12 Q8 8 12 6 Q16 8 12 12" fill="#8E44AD"/>
    <circle cx="12" cy="12" r="2" fill="#FFB347"/>
  </svg>
);

export const AltarIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="2" y="18" width="20" height="4" fill="#8B4513"/>
    <rect x="4" y="14" width="16" height="4" fill="#D2691E"/>
    <rect x="6" y="10" width="12" height="4" fill="#F4A460"/>
    <rect x="3" y="17" width="18" height="1" fill="#8E44AD"/>
    <rect x="5" y="13" width="14" height="1" fill="#E91E63"/>
    <rect x="7" y="9" width="10" height="1" fill="#FF6B35"/>
  </svg>
);

export const MemoryIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="4" y="4" width="16" height="12" fill="white" stroke="#8B4513" strokeWidth="2"/>
    <rect x="6" y="6" width="12" height="8" fill="#FEF7CD"/>
    <circle cx="9" cy="9" r="1.5" fill="#FFB347"/>
    <path d="M12 8 L15 11 L12 14 L9 11 Z" fill="#E91E63"/>
    <rect x="2" y="18" width="20" height="2" fill="#8B4513"/>
  </svg>
);

export const TimelineIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <line x1="12" y1="2" x2="12" y2="22" stroke="#8E44AD" strokeWidth="2"/>
    <circle cx="12" cy="6" r="3" fill="#FF6B35"/>
    <circle cx="12" cy="12" r="3" fill="#F7931E"/>
    <circle cx="12" cy="18" r="3" fill="#E91E63"/>
    <rect x="16" y="4" width="6" height="4" fill="#FEF7CD" stroke="#8B4513"/>
    <rect x="16" y="10" width="6" height="4" fill="#FEF7CD" stroke="#8B4513"/>
    <rect x="16" y="16" width="6" height="4" fill="#FEF7CD" stroke="#8B4513"/>
  </svg>
);