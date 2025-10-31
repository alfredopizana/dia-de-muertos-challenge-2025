import React from 'react'

/**
 * Component to visually verify CSS and Tailwind styles are loading correctly
 * This can be temporarily added to the app for visual verification
 */
const CSSVerification: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-dia font-bold text-dia-purple text-center mb-8">
        CSS & Tailwind Verification
      </h1>

      {/* Custom Colors Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Custom Día de Muertos Colors</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-dia-orange text-white p-4 rounded text-center">
            dia-orange
          </div>
          <div className="bg-dia-yellow text-white p-4 rounded text-center">
            dia-yellow
          </div>
          <div className="bg-dia-purple text-white p-4 rounded text-center">
            dia-purple
          </div>
          <div className="bg-dia-pink text-white p-4 rounded text-center">
            dia-pink
          </div>
          <div className="bg-dia-gold text-white p-4 rounded text-center">
            dia-gold
          </div>
        </div>
      </section>

      {/* Animations Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Custom Animations</h2>
        <div className="flex flex-wrap gap-4">
          <div className="bg-dia-orange text-white p-4 rounded animate-float">
            Float Animation
          </div>
          <div className="bg-dia-yellow text-white p-4 rounded animate-glow">
            Glow Animation
          </div>
          <div className="bg-dia-pink text-white p-4 rounded animate-pulse">
            Pulse Animation
          </div>
        </div>
      </section>

      {/* Custom Components Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Custom Component Styles</h2>
        <div className="space-y-4">
          <button className="dia-button text-white px-6 py-3 rounded-lg">
            Día Button
          </button>
          <div className="dia-card p-4 rounded-lg">
            Día Card with custom styling
          </div>
          <div className="spring-scale bg-dia-cream p-4 rounded-lg cursor-pointer">
            Spring Scale (hover me)
          </div>
        </div>
      </section>

      {/* Responsive Design Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Responsive Design</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-dia-orange text-white p-4 rounded text-center">
            Responsive 1
          </div>
          <div className="bg-dia-yellow text-white p-4 rounded text-center">
            Responsive 2
          </div>
          <div className="bg-dia-pink text-white p-4 rounded text-center">
            Responsive 3
          </div>
        </div>
      </section>

      {/* Typography Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Typography</h2>
        <div className="space-y-2">
          <p className="font-dia text-lg">Font Día (Georgia serif)</p>
          <p className="font-dia-decorative text-lg">Font Día Decorative (Brush Script)</p>
          <p className="text-dia-orange font-bold">Colored text in dia-orange</p>
          <p className="text-dia-purple font-medium">Colored text in dia-purple</p>
        </div>
      </section>

      {/* Shadows and Effects Test */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-dia-purple">Shadows and Effects</h2>
        <div className="flex flex-wrap gap-4">
          <div className="bg-dia-cream p-4 rounded shadow-dia-glow">
            Glow Shadow
          </div>
          <div className="bg-dia-cream p-4 rounded shadow-dia-deep">
            Deep Shadow
          </div>
          <div className="bg-dia-cream p-4 rounded border-2 border-dia-orange">
            Colored Border
          </div>
        </div>
      </section>

      {/* Status Indicator */}
      <section className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
        <strong>✅ CSS Verification Complete!</strong>
        <p>If you can see all the colors, animations, and styles above, Tailwind CSS is working correctly.</p>
      </section>
    </div>
  )
}

export default CSSVerification