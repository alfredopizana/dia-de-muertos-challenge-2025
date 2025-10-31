import React, { useState, useRef, useEffect } from 'react';

interface HoverEffectProps {
  children: React.ReactNode;
  className?: string;
  effect?: 'lift' | 'glow' | 'scale' | 'tilt' | 'cultural';
}

export const HoverEffect: React.FC<HoverEffectProps> = ({ 
  children, 
  className = '', 
  effect = 'lift' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const effectClasses = {
    lift: 'hover:transform hover:-translate-y-2 hover:shadow-dia-deep transition-all duration-300',
    glow: 'hover:shadow-dia-glow transition-all duration-300',
    scale: 'hover:transform hover:scale-105 transition-all duration-300',
    tilt: 'hover:transform hover:rotate-1 hover:scale-105 transition-all duration-300',
    cultural: 'hover:transform hover:-translate-y-1 hover:shadow-dia-glow hover:border-dia-gold hover:border-2 transition-all duration-300'
  };

  return (
    <div
      className={`${effectClasses[effect]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {effect === 'cultural' && isHovered && (
        <div className="absolute -top-1 -right-1 text-dia-gold text-sm animate-bounce">✨</div>
      )}
    </div>
  );
};

interface RippleEffectProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export const RippleEffect: React.FC<RippleEffectProps> = ({ 
  children, 
  className = '', 
  color = 'rgba(255, 179, 71, 0.6)' 
}) => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const nextRippleId = useRef(0);

  const createRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const newRipple = {
      x,
      y,
      id: nextRippleId.current++
    };

    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  };

  return (
    <div
      className={`relative overflow-hidden cursor-pointer ${className}`}
      onMouseDown={createRipple}
    >
      {children}
      {ripples.map(ripple => (
        <div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
            backgroundColor: color,
          }}
        />
      ))}
    </div>
  );
};

interface FloatingElementProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'normal' | 'strong';
}

export const FloatingElement: React.FC<FloatingElementProps> = ({ 
  children, 
  className = '', 
  intensity = 'normal' 
}) => {
  const intensityClasses = {
    subtle: 'animate-float',
    normal: 'animate-float',
    strong: 'animate-float'
  };

  const intensityStyles = {
    subtle: { animationDuration: '4s' },
    normal: { animationDuration: '3s' },
    strong: { animationDuration: '2s' }
  };

  return (
    <div
      className={`${intensityClasses[intensity]} ${className}`}
      style={intensityStyles[intensity]}
    >
      {children}
    </div>
  );
};

interface ParallaxElementProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export const ParallaxElement: React.FC<ParallaxElementProps> = ({ 
  children, 
  className = '', 
  speed = 0.5 
}) => {
  const [offset, setOffset] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (elementRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -speed;
        setOffset(rate);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div
      ref={elementRef}
      className={`transform transition-transform duration-75 ${className}`}
      style={{ transform: `translateY(${offset}px)` }}
    >
      {children}
    </div>
  );
};

interface StaggeredAnimationProps {
  children: React.ReactNode[];
  className?: string;
  delay?: number;
  animation?: 'fadeInUp' | 'slideInLeft' | 'scaleIn';
}

export const StaggeredAnimation: React.FC<StaggeredAnimationProps> = ({ 
  children, 
  className = '', 
  delay = 100,
  animation = 'fadeInUp'
}) => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(children.length).fill(false));

  useEffect(() => {
    children.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, index * delay);
    });
  }, [children.length, delay]);

  const animationClasses = {
    fadeInUp: (isVisible: boolean) => `transition-all duration-700 ease-out ${
      isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
    }`,
    slideInLeft: (isVisible: boolean) => `transition-all duration-600 ease-out ${
      isVisible ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-8'
    }`,
    scaleIn: (isVisible: boolean) => `transition-all duration-500 ease-out ${
      isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-90'
    }`
  };

  return (
    <div className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className={animationClasses[animation](visibleItems[index])}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export const PulseOnHover: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = '' 
}) => (
  <div className={`hover:animate-pulse transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export const GlowOnHover: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = '' 
}) => (
  <div className={`hover:shadow-dia-glow hover:transform hover:scale-105 transition-all duration-300 ${className}`}>
    {children}
  </div>
);