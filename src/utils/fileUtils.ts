import type { Track } from '../types/audio.types';

const SUPPORTED_AUDIO_TYPES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/ogg',
  'audio/webm',
  'audio/aac',
];

export function isValidAudioFile(file: File): boolean {
  return SUPPORTED_AUDIO_TYPES.includes(file.type) || file.name.match(/\.(mp3|wav|ogg|webm|aac)$/i) !== null;
}

export function validateAudioFiles(files: File[]): { valid: File[]; invalid: File[] } {
  const valid: File[] = [];
  const invalid: File[] = [];

  files.forEach(file => {
    if (isValidAudioFile(file)) {
      valid.push(file);
    } else {
      invalid.push(file);
    }
  });

  return { valid, invalid };
}

export async function extractAudioMetadata(file: File): Promise<Track> {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    const url = URL.createObjectURL(file);
    audio.src = url;

    const timeout = setTimeout(() => {
      audio.src = '';
      reject(new Error('Timeout loading audio metadata'));
    }, 10000); // 10 second timeout

    audio.addEventListener('loadedmetadata', () => {
      clearTimeout(timeout);

      const track: Track = {
        id: crypto.randomUUID(),
        file,
        title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
        duration: audio.duration && isFinite(audio.duration) ? audio.duration : 0,
        url,
      };

      resolve(track);
    });

    audio.addEventListener('error', () => {
      clearTimeout(timeout);
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load audio file: ${file.name}`));
    });
  });
}

export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return '0:00';

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function revokeObjectURLs(tracks: Track[]): void {
  tracks.forEach(track => {
    URL.revokeObjectURL(track.url);
  });
}
