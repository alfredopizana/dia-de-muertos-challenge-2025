import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { PhotoIntegrationService } from '../services/photoIntegrationService';
import { MemoryNode } from '../types';

/**
 * Hook to automatically synchronize altar photos when memory data changes
 */
export const usePhotoSynchronization = () => {
  const memoryNodes = useSelector((state: RootState) => state.memory.familyTree.rootNodes);
  const currentAltar = useSelector((state: RootState) => state.altar.currentAltar);
  
  // Keep track of previous memory nodes to detect changes
  const previousMemoryNodesRef = useRef<MemoryNode[]>([]);
  const previousAltarRef = useRef(currentAltar);

  useEffect(() => {
    // Skip if no current altar
    if (!currentAltar) {
      previousMemoryNodesRef.current = memoryNodes;
      previousAltarRef.current = currentAltar;
      return;
    }

    const previousMemoryNodes = previousMemoryNodesRef.current;
    const previousAltar = previousAltarRef.current;

    // Check if this is the first run or if altar changed
    if (previousMemoryNodes.length === 0 || previousAltar?.id !== currentAltar.id) {
      previousMemoryNodesRef.current = memoryNodes;
      previousAltarRef.current = currentAltar;
      return;
    }

    // Detect changes in memory nodes
    const changedNodes: string[] = [];
    const deletedNodes: string[] = [];

    // Check for deleted nodes
    previousMemoryNodes.forEach(prevNode => {
      const currentNode = memoryNodes.find(node => node.id === prevNode.id);
      if (!currentNode) {
        deletedNodes.push(prevNode.id);
      }
    });

    // Check for changed nodes (photos added, removed, or modified)
    memoryNodes.forEach(currentNode => {
      const prevNode = previousMemoryNodes.find(node => node.id === currentNode.id);
      
      if (!prevNode) {
        // New node - no sync needed as no existing links
        return;
      }

      // Check if photos have changed
      const photosChanged = 
        currentNode.photos.length !== prevNode.photos.length ||
        currentNode.photos.some(photo => {
          const prevPhoto = prevNode.photos.find(p => p.id === photo.id);
          return !prevPhoto || 
                 prevPhoto.url !== photo.url || 
                 prevPhoto.caption !== photo.caption;
        });

      if (photosChanged) {
        changedNodes.push(currentNode.id);
      }
    });

    // Perform synchronization for changed nodes
    if (changedNodes.length > 0 || deletedNodes.length > 0) {
      console.log('Photo synchronization triggered:', { changedNodes, deletedNodes });

      // Handle deleted nodes
      deletedNodes.forEach(nodeId => {
        const cleanedCount = PhotoIntegrationService.handleMemoryNodeDeletion(nodeId);
        if (cleanedCount > 0) {
          console.log(`Cleaned up ${cleanedCount} altar elements for deleted memory node ${nodeId}`);
        }
      });

      // Synchronize changed nodes
      changedNodes.forEach(nodeId => {
        const hasUpdates = PhotoIntegrationService.synchronizeAltarPhotos(nodeId);
        if (hasUpdates) {
          console.log(`Synchronized altar photos for memory node ${nodeId}`);
        }
      });
    }

    // Update refs for next comparison
    previousMemoryNodesRef.current = memoryNodes;
    previousAltarRef.current = currentAltar;

  }, [memoryNodes, currentAltar]);

  // Return synchronization utilities
  return {
    performFullSync: () => PhotoIntegrationService.performFullSynchronization(),
    getSyncStatus: () => PhotoIntegrationService.getSynchronizationStatus(),
    validateLinks: () => PhotoIntegrationService.validatePhotoLinks(),
  };
};