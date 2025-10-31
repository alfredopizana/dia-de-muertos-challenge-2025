import React, { useState, useEffect } from 'react';
import { usePhotoSynchronization } from '../../hooks/usePhotoSynchronization';

interface PhotoSyncIndicatorProps {
  className?: string;
}

export const PhotoSyncIndicator: React.FC<PhotoSyncIndicatorProps> = ({ className = '' }) => {
  const { getSyncStatus, performFullSync } = usePhotoSynchronization();
  const [syncStatus, setSyncStatus] = useState(getSyncStatus());
  const [isPerformingSync, setIsPerformingSync] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Update sync status periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setSyncStatus(getSyncStatus());
    }, 2000);

    return () => clearInterval(interval);
  }, [getSyncStatus]);

  const handleFullSync = async () => {
    setIsPerformingSync(true);
    try {
      const result = performFullSync();
      console.log('Full synchronization completed:', result);
      setSyncStatus(getSyncStatus());
    } catch (error) {
      console.error('Synchronization failed:', error);
    } finally {
      setIsPerformingSync(false);
    }
  };

  // Don't show indicator if no linked photos
  if (syncStatus.totalLinked === 0) {
    return null;
  }

  const getStatusColor = () => {
    if (syncStatus.broken > 0) return 'text-red-600';
    if (syncStatus.needsSync > 0) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusIcon = () => {
    if (isPerformingSync) return '🔄';
    if (syncStatus.broken > 0) return '⚠️';
    if (syncStatus.needsSync > 0) return '🔄';
    return '✅';
  };

  const getStatusText = () => {
    if (isPerformingSync) return 'Syncing...';
    if (syncStatus.broken > 0) return `${syncStatus.broken} broken link${syncStatus.broken > 1 ? 's' : ''}`;
    if (syncStatus.needsSync > 0) return `${syncStatus.needsSync} need${syncStatus.needsSync > 1 ? '' : 's'} sync`;
    return 'All photos synced';
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${getStatusColor()} hover:bg-gray-100`}
        disabled={isPerformingSync}
      >
        <span className="animate-pulse">{getStatusIcon()}</span>
        <span>{getStatusText()}</span>
        <span className="text-xs text-gray-500">({syncStatus.totalLinked})</span>
      </button>

      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 min-w-64 z-10">
          <h4 className="font-medium text-gray-800 mb-3">Photo Sync Status</h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Total linked photos:</span>
              <span className="font-medium">{syncStatus.totalLinked}</span>
            </div>
            <div className="flex justify-between">
              <span>Synchronized:</span>
              <span className="font-medium text-green-600">{syncStatus.synchronized}</span>
            </div>
            {syncStatus.needsSync > 0 && (
              <div className="flex justify-between">
                <span>Need sync:</span>
                <span className="font-medium text-yellow-600">{syncStatus.needsSync}</span>
              </div>
            )}
            {syncStatus.broken > 0 && (
              <div className="flex justify-between">
                <span>Broken links:</span>
                <span className="font-medium text-red-600">{syncStatus.broken}</span>
              </div>
            )}
          </div>

          {(syncStatus.needsSync > 0 || syncStatus.broken > 0) && (
            <div className="mt-4 pt-3 border-t border-gray-200">
              <button
                onClick={handleFullSync}
                disabled={isPerformingSync}
                className="w-full px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
              >
                {isPerformingSync ? 'Syncing...' : 'Fix All Issues'}
              </button>
            </div>
          )}

          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Photos automatically sync when memories are updated. 
              Broken links occur when photos are deleted from memory nodes.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};