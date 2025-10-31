import { Photo, MemoryNode, PlacedElement } from '../types';
import { store } from '../store/store';
import { updateElement } from '../store/slices/altarSlice';

export interface PhotoWithMemoryInfo extends Photo {
  memoryNodeId: string;
  memoryNodeName: string;
}

export interface PhotoSelectionOptions {
  includeMemoryInfo?: boolean;
  filterByNodeIds?: string[];
}

/**
 * Service for managing photo integration between Altar Builder and Memories Tree
 */
export class PhotoIntegrationService {
  /**
   * Fetch all available photos from memory nodes
   */
  static getAvailablePhotos(options: PhotoSelectionOptions = {}): PhotoWithMemoryInfo[] {
    const state = store.getState();
    const memoryNodes = state.memory.familyTree.rootNodes;
    
    let availablePhotos: PhotoWithMemoryInfo[] = [];
    
    memoryNodes.forEach(node => {
      // Filter by specific node IDs if provided
      if (options.filterByNodeIds && !options.filterByNodeIds.includes(node.id)) {
        return;
      }
      
      node.photos.forEach(photo => {
        availablePhotos.push({
          ...photo,
          memoryNodeId: node.id,
          memoryNodeName: node.name,
        });
      });
    });
    
    return availablePhotos;
  }

  /**
   * Get photos from specific memory nodes
   */
  static getPhotosFromNodes(nodeIds: string[]): PhotoWithMemoryInfo[] {
    return this.getAvailablePhotos({ filterByNodeIds: nodeIds });
  }

  /**
   * Get all photos from a single memory node
   */
  static getPhotosFromNode(nodeId: string): PhotoWithMemoryInfo[] {
    return this.getAvailablePhotos({ filterByNodeIds: [nodeId] });
  }

  /**
   * Link a photo to an altar element
   */
  static linkPhotoToAltarElement(
    photoId: string, 
    memoryNodeId: string, 
    elementId: string
  ): boolean {
    const state = store.getState();
    const currentAltar = state.altar.currentAltar;
    
    if (!currentAltar) {
      console.error('No current altar to link photo to');
      return false;
    }

    const element = currentAltar.elements.find(el => el.id === elementId);
    if (!element) {
      console.error('Element not found in current altar');
      return false;
    }

    // Verify the photo exists in the memory node
    const memoryNode = state.memory.familyTree.rootNodes.find(node => node.id === memoryNodeId);
    if (!memoryNode) {
      console.error('Memory node not found');
      return false;
    }

    const photo = memoryNode.photos.find(p => p.id === photoId);
    if (!photo) {
      console.error('Photo not found in memory node');
      return false;
    }

    // Update the element with memory node connection
    const updatedElement: PlacedElement = {
      ...element,
      memoryNodeId: memoryNodeId,
      customProperties: {
        ...element.customProperties,
        photoId: photoId,
        photoUrl: photo.url,
        photoCaption: photo.caption,
      }
    };

    store.dispatch(updateElement(updatedElement));
    return true;
  }

  /**
   * Remove photo link from an altar element
   */
  static unlinkPhotoFromAltarElement(elementId: string): boolean {
    const state = store.getState();
    const currentAltar = state.altar.currentAltar;
    
    if (!currentAltar) {
      console.error('No current altar to unlink photo from');
      return false;
    }

    const element = currentAltar.elements.find(el => el.id === elementId);
    if (!element) {
      console.error('Element not found in current altar');
      return false;
    }

    // Remove memory node connection and photo properties
    const updatedElement: PlacedElement = {
      ...element,
      memoryNodeId: undefined,
      customProperties: {
        ...element.customProperties,
        photoId: undefined,
        photoUrl: undefined,
        photoCaption: undefined,
      }
    };

    store.dispatch(updateElement(updatedElement));
    return true;
  }

  /**
   * Get memory node information for a linked photo
   */
  static getMemoryNodeForPhoto(photoId: string): MemoryNode | null {
    const state = store.getState();
    const memoryNodes = state.memory.familyTree.rootNodes;
    
    for (const node of memoryNodes) {
      const photo = node.photos.find(p => p.id === photoId);
      if (photo) {
        return node;
      }
    }
    
    return null;
  }

  /**
   * Get all altar elements that are linked to a specific memory node
   */
  static getAltarElementsLinkedToNode(nodeId: string): PlacedElement[] {
    const state = store.getState();
    const currentAltar = state.altar.currentAltar;
    
    if (!currentAltar) {
      return [];
    }

    return currentAltar.elements.filter(element => element.memoryNodeId === nodeId);
  }

  /**
   * Get all altar elements that use photos from memory nodes
   */
  static getAllLinkedAltarElements(): PlacedElement[] {
    const state = store.getState();
    const currentAltar = state.altar.currentAltar;
    
    if (!currentAltar) {
      return [];
    }

    return currentAltar.elements.filter(element => element.memoryNodeId);
  }

  /**
   * Validate that all linked photos still exist in their memory nodes
   */
  static validatePhotoLinks(): { valid: PlacedElement[]; invalid: PlacedElement[] } {
    const linkedElements = this.getAllLinkedAltarElements();
    const valid: PlacedElement[] = [];
    const invalid: PlacedElement[] = [];

    linkedElements.forEach(element => {
      if (!element.memoryNodeId || !element.customProperties?.photoId) {
        invalid.push(element);
        return;
      }

      const memoryNode = this.getMemoryNodeForPhoto(element.customProperties.photoId);
      if (memoryNode && memoryNode.id === element.memoryNodeId) {
        valid.push(element);
      } else {
        invalid.push(element);
      }
    });

    return { valid, invalid };
  }

  /**
   * Synchronize altar photos when memory node photos are updated
   */
  static synchronizeAltarPhotos(memoryNodeId: string): boolean {
    const state = store.getState();
    const currentAltar = state.altar.currentAltar;
    
    if (!currentAltar) {
      return false;
    }

    const memoryNode = state.memory.familyTree.rootNodes.find(node => node.id === memoryNodeId);
    if (!memoryNode) {
      console.warn('Memory node not found for synchronization');
      return false;
    }

    // Find all altar elements linked to this memory node
    const linkedElements = currentAltar.elements.filter(element => element.memoryNodeId === memoryNodeId);
    
    let hasUpdates = false;
    
    linkedElements.forEach(element => {
      const photoId = element.customProperties?.photoId;
      if (!photoId) return;

      // Find the current photo in the memory node
      const currentPhoto = memoryNode.photos.find(p => p.id === photoId);
      
      if (currentPhoto) {
        // Update element if photo properties have changed
        const needsUpdate = 
          element.customProperties.photoUrl !== currentPhoto.url ||
          element.customProperties.photoCaption !== currentPhoto.caption;

        if (needsUpdate) {
          const updatedElement: PlacedElement = {
            ...element,
            customProperties: {
              ...element.customProperties,
              photoUrl: currentPhoto.url,
              photoCaption: currentPhoto.caption,
            }
          };

          store.dispatch(updateElement(updatedElement));
          hasUpdates = true;
        }
      } else {
        // Photo was deleted from memory node - mark element for cleanup
        console.warn(`Photo ${photoId} no longer exists in memory node ${memoryNodeId}`);
        this.unlinkPhotoFromAltarElement(element.id);
        hasUpdates = true;
      }
    });

    return hasUpdates;
  }

  /**
   * Handle memory node deletion by cleaning up linked altar elements
   */
  static handleMemoryNodeDeletion(memoryNodeId: string): number {
    const linkedElements = this.getAltarElementsLinkedToNode(memoryNodeId);
    
    linkedElements.forEach(element => {
      this.unlinkPhotoFromAltarElement(element.id);
    });

    return linkedElements.length;
  }

  /**
   * Get synchronization status for all linked photos
   */
  static getSynchronizationStatus(): {
    totalLinked: number;
    synchronized: number;
    needsSync: number;
    broken: number;
  } {
    const { valid, invalid } = this.validatePhotoLinks();
    const state = store.getState();
    
    let needsSync = 0;
    
    // Check if valid links need synchronization
    valid.forEach(element => {
      if (!element.memoryNodeId || !element.customProperties?.photoId) return;
      
      const memoryNode = state.memory.familyTree.rootNodes.find(node => node.id === element.memoryNodeId);
      if (!memoryNode) return;
      
      const photo = memoryNode.photos.find(p => p.id === element.customProperties.photoId);
      if (!photo) return;
      
      // Check if element properties are out of sync with photo
      if (element.customProperties.photoUrl !== photo.url ||
          element.customProperties.photoCaption !== photo.caption) {
        needsSync++;
      }
    });

    return {
      totalLinked: valid.length + invalid.length,
      synchronized: valid.length - needsSync,
      needsSync,
      broken: invalid.length
    };
  }

  /**
   * Perform full synchronization of all linked photos
   */
  static performFullSynchronization(): {
    updated: number;
    removed: number;
    errors: string[];
  } {
    const state = store.getState();
    const memoryNodes = state.memory.familyTree.rootNodes;
    
    let updated = 0;
    let removed = 0;
    const errors: string[] = [];

    try {
      // Synchronize each memory node
      memoryNodes.forEach(node => {
        const hasUpdates = this.synchronizeAltarPhotos(node.id);
        if (hasUpdates) {
          updated++;
        }
      });

      // Clean up broken links
      const { invalid } = this.validatePhotoLinks();
      invalid.forEach(element => {
        this.unlinkPhotoFromAltarElement(element.id);
        removed++;
      });

    } catch (error) {
      errors.push(`Synchronization error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return { updated, removed, errors };
  }
}