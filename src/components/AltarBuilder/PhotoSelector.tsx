import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { PhotoIntegrationService, PhotoWithMemoryInfo } from '../../services/photoIntegrationService';


interface PhotoSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoSelect: (photo: PhotoWithMemoryInfo) => void;
  selectedMemoryNodes?: string[];
}

export const PhotoSelector: React.FC<PhotoSelectorProps> = ({
  isOpen,
  onClose,
  onPhotoSelect,
  selectedMemoryNodes
}) => {
  const [availablePhotos, setAvailablePhotos] = useState<PhotoWithMemoryInfo[]>([]);
  const [selectedNodeFilter, setSelectedNodeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const memoryNodes = useSelector((state: RootState) => state.memory.familyTree.rootNodes);

  useEffect(() => {
    if (isOpen) {
      const photos = selectedMemoryNodes 
        ? PhotoIntegrationService.getPhotosFromNodes(selectedMemoryNodes)
        : PhotoIntegrationService.getAvailablePhotos();
      setAvailablePhotos(photos);
    }
  }, [isOpen, selectedMemoryNodes]);

  const filteredPhotos = availablePhotos.filter(photo => {
    const matchesNode = selectedNodeFilter === 'all' || photo.memoryNodeId === selectedNodeFilter;
    const matchesSearch = searchTerm === '' || 
      photo.caption?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.memoryNodeName.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesNode && matchesSearch;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-orange-800">Select Photo from Memories</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Family Member
            </label>
            <select
              value={selectedNodeFilter}
              onChange={(e) => setSelectedNodeFilter(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Family Members</option>
              {memoryNodes.map(node => (
                <option key={node.id} value={node.id}>
                  {node.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Photos
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by caption or name..."
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Photo Grid */}
        <div className="flex-1 overflow-y-auto">
          {filteredPhotos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No photos available</p>
              <p className="text-sm mt-2">
                Add photos to family members in the Memories Tree to see them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredPhotos.map(photo => (
                <div
                  key={`${photo.memoryNodeId}-${photo.id}`}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onPhotoSelect(photo)}
                >
                  <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    <img
                      src={photo.url}
                      alt={photo.caption || 'Memory photo'}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder-photo.svg';
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-medium text-sm text-orange-800 mb-1">
                      {photo.memoryNodeName}
                    </p>
                    {photo.caption && (
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {photo.caption}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(photo.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              {filteredPhotos.length} photo{filteredPhotos.length !== 1 ? 's' : ''} available
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};