import React, { useState } from 'react'
import { useDrag } from 'react-dnd'
import { ElementType } from '../../types'
import { PhotoSelector } from './PhotoSelector'
import { PhotoWithMemoryInfo } from '../../services/photoIntegrationService'
import { MarigoldIcon, CandleIcon, CopalIcon, BreadIcon, PanDeMuertoIcon, WaterIcon, SaltIcon, PapelPicadoIcon } from '../Icons/DiaIcons'

interface DraggableElementProps {
  type: ElementType
  name: string
  spanishName: string
  description: string
  culturalSignificance: string
  onPhotoSelect?: () => void
  isMobile?: boolean
}

const DraggableElement: React.FC<DraggableElementProps> = ({ 
  type, 
  name,
  spanishName,
  description,
  culturalSignificance,
  onPhotoSelect,
  isMobile = false
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const [{ isDragging }, drag] = useDrag({
    type: 'ALTAR_ELEMENT',
    item: { type, id: `template-${type}` },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  })

  const getElementColor = () => {
    switch (type) {
      case ElementType.MARIGOLD:
        return 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200'
      case ElementType.CANDLE:
        return 'bg-orange-100 border-orange-300 hover:bg-orange-200'
      case ElementType.PHOTO:
        return 'bg-gray-100 border-gray-300 hover:bg-gray-200'
      case ElementType.FOOD:
        return 'bg-amber-100 border-amber-300 hover:bg-amber-200'
      case ElementType.PERSONAL_OBJECT:
        return 'bg-purple-100 border-purple-300 hover:bg-purple-200'
      case ElementType.WATER:
        return 'bg-blue-100 border-blue-300 hover:bg-blue-200'
      case ElementType.SALT:
        return 'bg-gray-100 border-gray-300 hover:bg-gray-200'
      case ElementType.PAN_DE_MUERTO:
        return 'bg-amber-100 border-amber-300 hover:bg-amber-200'
      case ElementType.COPAL:
        return 'bg-green-100 border-green-300 hover:bg-green-200'
      case ElementType.PAPEL_PICADO:
        return 'bg-pink-100 border-pink-300 hover:bg-pink-200'
      default:
        return 'bg-gray-100 border-gray-300 hover:bg-gray-200'
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    if (type === ElementType.PHOTO && onPhotoSelect) {
      e.preventDefault()
      e.stopPropagation()
      onPhotoSelect()
    }
  }

  return (
    <div className="relative">
      <div
        ref={drag}
        className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 spring-scale interactive-button altar-element ${
          isDragging ? 'opacity-50 scale-95' : 'opacity-100'
        } ${getElementColor()} ${
          isMobile 
            ? 'cursor-pointer active:scale-95 touch-manipulation' 
            : 'cursor-grab active:cursor-grabbing'
        }`}
        onClick={handleClick}
        onMouseEnter={() => !isMobile && setShowTooltip(true)}
        onMouseLeave={() => !isMobile && setShowTooltip(false)}
        style={{ touchAction: 'manipulation' }}
      >
        <div className="text-center">
          <div className={`mb-2 ${isMobile ? 'h-6' : 'h-8'} flex items-center justify-center relative`}>
            {type === ElementType.MARIGOLD && <MarigoldIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.CANDLE && <CandleIcon size={isMobile ? 24 : 32} className="mx-auto candle-flicker" />}
            {type === ElementType.FOOD && <BreadIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.PAN_DE_MUERTO && <PanDeMuertoIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.WATER && <WaterIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.SALT && <SaltIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.COPAL && <CopalIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.PAPEL_PICADO && <PapelPicadoIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.PERSONAL_OBJECT && <CopalIcon size={isMobile ? 24 : 32} className="mx-auto" />}
            {type === ElementType.PHOTO && <span className={`${isMobile ? 'text-2xl' : 'text-3xl'}`}>🖼️</span>}
            
            {/* Cultural info icon */}
            <button
              className="absolute -top-1 -right-1 w-4 h-4 bg-dia-orange text-white rounded-full text-xs flex items-center justify-center hover:bg-dia-yellow transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                setShowTooltip(!showTooltip)
              }}
              title="Significado cultural / Cultural meaning"
            >
              ℹ
            </button>
          </div>
          <div className={`font-medium text-gray-800 ${isMobile ? 'text-xs' : 'text-sm'}`}>
            <div className="font-semibold">{spanishName}</div>
            <div className="text-xs opacity-75">{name}</div>
          </div>
          <div className={`text-gray-600 mt-1 ${isMobile ? 'text-xs' : 'text-xs'}`}>{description}</div>
          {type === ElementType.PHOTO && (
            <div className={`text-blue-600 mt-1 font-medium ${isMobile ? 'text-xs' : 'text-xs'}`}>
              {isMobile ? 'Tap to select from memories' : 'Click to select from memories'}
            </div>
          )}
          {isMobile && type !== ElementType.PHOTO && (
            <div className="text-xs text-gray-500 mt-1">
              Tap to select, then tap altar
            </div>
          )}
        </div>
      </div>
      
      {/* Cultural significance tooltip */}
      {showTooltip && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-dia-purple text-white text-xs rounded-lg p-3 shadow-lg">
          <div className="font-semibold mb-1">Significado Cultural:</div>
          <div>{culturalSignificance}</div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-dia-purple"></div>
        </div>
      )}
    </div>
  )
}

interface ElementPaletteProps {
  onPhotoSelected?: (photo: PhotoWithMemoryInfo) => void
  isMobile?: boolean
}

const ElementPalette: React.FC<ElementPaletteProps> = ({ onPhotoSelected, isMobile = false }) => {
  const [isPhotoSelectorOpen, setIsPhotoSelectorOpen] = useState(false)

  const elements: DraggableElementProps[] = [
    {
      type: ElementType.MARIGOLD,
      name: 'Marigolds',
      spanishName: 'Cempasúchil',
      description: 'Flor de muerto',
      culturalSignificance: 'Su color dorado y aroma intenso guían a las almas hacia el altar. Son el símbolo más reconocido del Día de Muertos.'
    },
    {
      type: ElementType.CANDLE,
      name: 'Candles',
      spanishName: 'Velas',
      description: 'Iluminan el camino',
      culturalSignificance: 'La luz de las velas ilumina el camino de regreso a casa para las almas de los difuntos durante su visita.'
    },
    {
      type: ElementType.WATER,
      name: 'Water',
      spanishName: 'Agua',
      description: 'Para calmar la sed',
      culturalSignificance: 'El agua calma la sed de las almas después de su largo viaje desde el más allá hasta el mundo de los vivos.'
    },
    {
      type: ElementType.SALT,
      name: 'Salt',
      spanishName: 'Sal',
      description: 'Purifica y protege',
      culturalSignificance: 'La sal purifica el alma y la protege de la corrupción durante su estancia en el mundo terrenal.'
    },
    {
      type: ElementType.PAN_DE_MUERTO,
      name: 'Pan de Muerto',
      spanishName: 'Pan de Muerto',
      description: 'Ofrenda tradicional',
      culturalSignificance: 'Pan dulce tradicional con forma que simboliza los huesos y el ciclo de la vida y la muerte.'
    },
    {
      type: ElementType.COPAL,
      name: 'Copal Incense',
      spanishName: 'Copal',
      description: 'Incienso sagrado',
      culturalSignificance: 'Resina sagrada prehispánica que eleva las oraciones y purifica el ambiente para recibir a las almas.'
    },
    {
      type: ElementType.PHOTO,
      name: 'Photos',
      spanishName: 'Fotografías',
      description: 'Recuerdos de seres queridos',
      culturalSignificance: 'Las fotografías ayudan a las almas a reconocer su altar y saber que son recordadas con amor.',
      onPhotoSelect: () => setIsPhotoSelectorOpen(true)
    },
    {
      type: ElementType.FOOD,
      name: 'Favorite Food',
      spanishName: 'Comida Favorita',
      description: 'Platillos preferidos',
      culturalSignificance: 'Se colocan los alimentos que más disfrutaba el difunto en vida para que pueda saborearlos nuevamente.'
    },
    {
      type: ElementType.PAPEL_PICADO,
      name: 'Papel Picado',
      spanishName: 'Papel Picado',
      description: 'Decoración festiva',
      culturalSignificance: 'Papel de colores recortado que representa la alegría de la celebración y la fragilidad de la vida.'
    },
    {
      type: ElementType.PERSONAL_OBJECT,
      name: 'Personal Items',
      spanishName: 'Objetos Personales',
      description: 'Pertenencias queridas',
      culturalSignificance: 'Objetos que pertenecieron al difunto y que lo ayudan a sentirse en casa durante su visita.'
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <h3 className={`font-semibold text-gray-800 mb-4 ${isMobile ? 'text-base' : 'text-lg'}`}>
        Altar Elements
      </h3>
      <div className={`grid gap-3 ${isMobile ? 'grid-cols-2 sm:grid-cols-1' : 'grid-cols-1'}`}>
        {elements.map((element) => (
          <DraggableElement
            key={element.type}
            type={element.type}
            name={element.name}
            spanishName={element.spanishName}
            description={element.description}
            culturalSignificance={element.culturalSignificance}
            onPhotoSelect={element.onPhotoSelect}
            isMobile={isMobile}
          />
        ))}
      </div>
      <div className="mt-4 p-3 bg-dia-orange/10 rounded-lg">
        <p className="text-xs text-gray-600">
          💡 {isMobile 
            ? 'Tap elements, then tap the altar to place them'
            : 'Drag elements onto the altar canvas to build your ofrenda'
          }
        </p>
      </div>

      <PhotoSelector
        isOpen={isPhotoSelectorOpen}
        onClose={() => setIsPhotoSelectorOpen(false)}
        onPhotoSelect={(photo) => {
          if (onPhotoSelected) {
            onPhotoSelected(photo)
          }
          setIsPhotoSelectorOpen(false)
        }}
      />
    </div>
  )
}

export default ElementPalette