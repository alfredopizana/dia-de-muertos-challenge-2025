// Core types for the Día de Muertos app
// These will be expanded in upcoming tasks

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

// Altar types
export interface Altar {
  id: string;
  name: string;
  elements: PlacedElement[];
  backgroundStyle: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AltarElement {
  id: string;
  type: ElementType;
  name: string;
  defaultSize: Size;
  imageUrl: string;
}

export interface PlacedElement {
  id: string;
  type: ElementType;
  position: Position;
  size: Size;
  rotation: number;
  memoryNodeId?: string;
  customProperties: Record<string, any>;
}

export enum ElementType {
  MARIGOLD = 'marigold',
  CANDLE = 'candle',
  PHOTO = 'photo',
  FOOD = 'food',
  PERSONAL_OBJECT = 'personal_object',
  WATER = 'water',
  SALT = 'salt',
  PAN_DE_MUERTO = 'pan_de_muerto',
  COPAL = 'copal',
  PAPEL_PICADO = 'papel_picado',
}

// Memory types
export interface FamilyTree {
  rootNodes: MemoryNode[];
  relationships: Relationship[];
}

export interface MemoryNode {
  id: string;
  name: string;
  birthDate?: Date;
  deathDate?: Date;
  photos: Photo[];
  memories: Memory[];
  relationships: string[];
  position: TreePosition;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'photo' | 'video' | 'story';
  content: string;
  tags: string[];
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  uploadDate: Date;
}

export interface Relationship {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  type: 'parent' | 'child' | 'spouse' | 'sibling';
}

export interface TreePosition {
  level: number;
  order: number;
}