import { MemoryNode, Memory, Photo, FamilyTree } from '../types'

export const mockPhoto: Photo = {
  id: 'photo-1',
  url: 'https://example.com/photo.jpg',
  caption: 'A beautiful memory',
  uploadDate: new Date('2023-01-01'),
}

export const mockMemory: Memory = {
  id: 'memory-1',
  title: 'Birthday Celebration',
  description: 'A wonderful birthday party with family',
  date: new Date('2022-05-15'),
  type: 'story',
  content: 'We had such a great time celebrating...',
  tags: ['birthday', 'family'],
}

export const mockMemoryNode: MemoryNode = {
  id: 'node-1',
  name: 'Abuela María',
  birthDate: new Date('1930-03-15'),
  deathDate: new Date('2020-11-02'),
  photos: [mockPhoto],
  memories: [mockMemory],
  relationships: [],
  position: {
    level: 0,
    order: 0,
  },
}

export const mockMemoryNodeWithoutPhoto: MemoryNode = {
  id: 'node-2',
  name: 'Abuelo José',
  birthDate: new Date('1925-07-20'),
  deathDate: new Date('2018-10-15'),
  photos: [],
  memories: [],
  relationships: [],
  position: {
    level: 0,
    order: 1,
  },
}

export const mockFamilyTree: FamilyTree = {
  rootNodes: [mockMemoryNode, mockMemoryNodeWithoutPhoto],
  relationships: [],
}

export const emptyFamilyTree: FamilyTree = {
  rootNodes: [],
  relationships: [],
}