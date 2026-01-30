import { useState, useCallback } from 'react';
import { useAudioContext } from '../context/AudioContext';
import { validateAudioFiles, extractAudioMetadata } from '../utils/fileUtils';
import type { Track } from '../types/audio.types';

interface UseFileUploadReturn {
  isProcessing: boolean;
  error: string | null;
  handleFiles: (files: File[]) => Promise<void>;
  clearError: () => void;
}

export function useFileUpload(): UseFileUploadReturn {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addTracks } = useAudioContext();

  const handleFiles = useCallback(async (files: File[]) => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Validate files
      const { valid, invalid } = validateAudioFiles(files);

      if (invalid.length > 0) {
        const invalidNames = invalid.map(f => f.name).join(', ');
        setError(`Invalid audio files: ${invalidNames}`);
      }

      if (valid.length === 0) {
        setIsProcessing(false);
        return;
      }

      // Extract metadata from all valid files
      const trackPromises = valid.map(file => extractAudioMetadata(file));
      const tracks: Track[] = await Promise.all(trackPromises);

      // Add tracks to playlist
      addTracks(tracks);

      setIsProcessing(false);
    } catch (err) {
      console.error('Error processing files:', err);
      setError(err instanceof Error ? err.message : 'Failed to process audio files');
      setIsProcessing(false);
    }
  }, [addTracks]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isProcessing,
    error,
    handleFiles,
    clearError,
  };
}
