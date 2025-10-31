import React, { useState } from 'react';
import { SkullIcon, MarigoldIcon, CandleIcon } from '../Icons/DiaIcons';

interface CulturalContextProps {
  isOpen: boolean;
  onClose: () => void;
}

const CulturalContext: React.FC<CulturalContextProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'tradition' | 'altar' | 'respect'>('tradition');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-dia-purple text-white p-6 rounded-t-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <SkullIcon size={32} className="text-dia-gold" />
              <div>
                <h2 className="text-2xl font-dia font-bold">¿Qué es el Día de Muertos?</h2>
                <p className="text-dia-gold opacity-90">What is Day of the Dead?</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors p-1"
              aria-label="Cerrar información cultural"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'tradition', label: 'La Tradición', english: 'The Tradition' },
              { id: 'altar', label: 'El Altar', english: 'The Altar' },
              { id: 'respect', label: 'Respeto Cultural', english: 'Cultural Respect' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-dia-orange text-dia-orange'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center">
                  <span>{tab.label}</span>
                  <span className="text-xs opacity-75">{tab.english}</span>
                </div>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'tradition' && (
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MarigoldIcon size={48} className="text-dia-orange flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-dia-purple mb-3">
                    Una Celebración de la Vida / A Celebration of Life
                  </h3>
                  <p className="text-gray-700 mb-4">
                    El Día de Muertos es una tradición mexicana ancestral que honra y celebra la vida de nuestros seres queridos que han fallecido. 
                    No es una celebración triste, sino una fiesta llena de amor, recuerdos y conexión espiritual.
                  </p>
                  <p className="text-gray-600 text-sm italic">
                    Day of the Dead is an ancestral Mexican tradition that honors and celebrates the lives of our beloved deceased. 
                    It's not a sad celebration, but a festival full of love, memories, and spiritual connection.
                  </p>
                </div>
              </div>

              <div className="bg-dia-cream rounded-lg p-4">
                <h4 className="font-semibold text-dia-purple mb-2">Fechas Importantes / Important Dates</h4>
                <ul className="space-y-2 text-sm">
                  <li><strong>1 de Noviembre:</strong> Día de los Angelitos (niños fallecidos) / Day of the Little Angels (deceased children)</li>
                  <li><strong>2 de Noviembre:</strong> Día de los Muertos (adultos fallecidos) / Day of the Dead (deceased adults)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-dia-purple mb-3">Raíces Culturales / Cultural Roots</h4>
                <p className="text-gray-700 text-sm">
                  Esta tradición combina creencias prehispánicas de culturas como los aztecas, mayas y purépechas con elementos del catolicismo español. 
                  Se cree que durante estos días, las almas de los difuntos regresan del más allá para visitar a sus familias.
                </p>
                <p className="text-gray-600 text-xs italic mt-2">
                  This tradition combines pre-Hispanic beliefs from cultures like the Aztecs, Mayans, and Purépechas with elements of Spanish Catholicism. 
                  It's believed that during these days, the souls of the deceased return from beyond to visit their families.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'altar' && (
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CandleIcon size={48} className="text-dia-orange flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-bold text-dia-purple mb-3">
                    Elementos Tradicionales del Altar / Traditional Altar Elements
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Cada elemento del altar tiene un significado especial y ayuda a guiar a las almas en su viaje de regreso.
                  </p>
                  <p className="text-gray-600 text-sm italic">
                    Each altar element has special meaning and helps guide souls on their journey back.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    name: 'Cempasúchil (Flor de Muerto)',
                    english: 'Marigolds (Flower of the Dead)',
                    meaning: 'Su color y aroma guían a las almas hacia el altar',
                    englishMeaning: 'Their color and scent guide souls to the altar'
                  },
                  {
                    name: 'Velas y Veladoras',
                    english: 'Candles',
                    meaning: 'Iluminan el camino de regreso a casa',
                    englishMeaning: 'Light the path back home'
                  },
                  {
                    name: 'Agua',
                    english: 'Water',
                    meaning: 'Para calmar la sed del largo viaje',
                    englishMeaning: 'To quench thirst from the long journey'
                  },
                  {
                    name: 'Sal',
                    english: 'Salt',
                    meaning: 'Purifica y protege el alma',
                    englishMeaning: 'Purifies and protects the soul'
                  },
                  {
                    name: 'Pan de Muerto',
                    english: 'Bread of the Dead',
                    meaning: 'Ofrenda tradicional con forma simbólica',
                    englishMeaning: 'Traditional offering with symbolic shape'
                  },
                  {
                    name: 'Copal e Incienso',
                    english: 'Copal and Incense',
                    meaning: 'Eleva las oraciones y purifica el ambiente',
                    englishMeaning: 'Elevates prayers and purifies the environment'
                  },
                  {
                    name: 'Fotografías',
                    english: 'Photographs',
                    meaning: 'Recuerdan y honran a los seres queridos',
                    englishMeaning: 'Remember and honor loved ones'
                  },
                  {
                    name: 'Comida Favorita',
                    english: 'Favorite Foods',
                    meaning: 'Los platillos que más disfrutaban en vida',
                    englishMeaning: 'The dishes they most enjoyed in life'
                  }
                ].map((element, index) => (
                  <div key={index} className="bg-white border border-dia-orange rounded-lg p-4">
                    <h5 className="font-semibold text-dia-purple">{element.name}</h5>
                    <p className="text-xs text-gray-500 mb-2">{element.english}</p>
                    <p className="text-sm text-gray-700">{element.meaning}</p>
                    <p className="text-xs text-gray-500 italic">{element.englishMeaning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'respect' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-dia-purple mb-3">
                  Participación Respetuosa / Respectful Participation
                </h3>
                <p className="text-gray-700 mb-4">
                  El Día de Muertos es una tradición sagrada. Si no eres de origen mexicano, puedes participar de manera respetuosa siguiendo estas pautas.
                </p>
                <p className="text-gray-600 text-sm italic">
                  Day of the Dead is a sacred tradition. If you're not of Mexican origin, you can participate respectfully by following these guidelines.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-green-50 border-l-4 border-green-400 p-4">
                  <h4 className="font-semibold text-green-800 mb-2">✅ Hazlo / Do This</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Aprende sobre el significado cultural y espiritual</li>
                    <li>• Learn about the cultural and spiritual meaning</li>
                    <li>• Honra a tus propios seres queridos fallecidos</li>
                    <li>• Honor your own deceased loved ones</li>
                    <li>• Respeta la solemnidad y el amor detrás de la tradición</li>
                    <li>• Respect the solemnity and love behind the tradition</li>
                  </ul>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <h4 className="font-semibold text-red-800 mb-2">❌ Evita / Avoid This</h4>
                  <ul className="text-sm text-red-700 space-y-1">
                    <li>• No lo trates como Halloween o algo "espeluznante"</li>
                    <li>• Don't treat it like Halloween or something "spooky"</li>
                    <li>• No uses disfraces o decoraciones irreverentes</li>
                    <li>• Don't use costumes or irreverent decorations</li>
                    <li>• No comercialices o trivialices la tradición</li>
                    <li>• Don't commercialize or trivialize the tradition</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">💡 Recuerda / Remember</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Es una celebración de la vida, no de la muerte</li>
                    <li>• It's a celebration of life, not death</li>
                    <li>• Cada familia tiene sus propias tradiciones</li>
                    <li>• Each family has their own traditions</li>
                    <li>• La privacidad y el consentimiento son importantes</li>
                    <li>• Privacy and consent are important</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 rounded-b-lg">
          <p className="text-xs text-gray-500 text-center">
            Esta aplicación fue creada con respeto y admiración por la rica tradición mexicana del Día de Muertos. 
            <br />
            This application was created with respect and admiration for the rich Mexican tradition of Day of the Dead.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CulturalContext;