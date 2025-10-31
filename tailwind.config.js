/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dia-orange': '#FF6B35',
        'dia-yellow': '#F7931E',
        'dia-purple': '#8E44AD',
        'dia-pink': '#E91E63',
        'dia-green': '#27AE60',
        'dia-red': '#DC2626',
        'dia-gold': '#D4AF37',
        'dia-cream': '#FEF7CD',
        'dia-brown': '#8B4513',
        'dia-deep-purple': '#4C1D95',
        'dia-coral': '#FF7F7F',
        'dia-marigold': '#FFB347',
        'dia-candle': '#FFF8DC',
        'dia-shadow': 'rgba(0, 0, 0, 0.3)',
      },
      fontFamily: {
        'dia': ['Georgia', 'serif'],
        'dia-decorative': ['Brush Script MT', 'cursive'],
      },
      backgroundImage: {
        'papel-picado': 'linear-gradient(45deg, #FF6B35 25%, transparent 25%), linear-gradient(-45deg, #F7931E 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #E91E63 75%), linear-gradient(-45deg, transparent 75%, #8E44AD 75%)',
        'marigold-pattern': 'radial-gradient(circle at 20% 50%, #FFB347 20%, transparent 21%), radial-gradient(circle at 40% 40%, #F7931E 20%, transparent 21%), radial-gradient(circle at 60% 60%, #FF6B35 20%, transparent 21%), radial-gradient(circle at 80% 50%, #FFB347 20%, transparent 21%)',
        'altar-cloth': 'repeating-linear-gradient(90deg, #8E44AD 0px, #8E44AD 2px, #E91E63 2px, #E91E63 4px)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'flicker': 'flicker 1.5s ease-in-out infinite alternate',
        'papel-wave': 'papel-wave 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #FFB347, 0 0 10px #FFB347, 0 0 15px #FFB347' },
          '100%': { boxShadow: '0 0 10px #FFB347, 0 0 20px #FFB347, 0 0 30px #FFB347' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'papel-wave': {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      boxShadow: {
        'dia-glow': '0 0 20px rgba(255, 179, 71, 0.5)',
        'dia-deep': '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}