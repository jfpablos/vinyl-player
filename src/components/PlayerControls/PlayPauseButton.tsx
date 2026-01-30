import { useAudioContext } from '../../context/AudioContext';
import styles from './PlayerControls.module.scss';

export function PlayPauseButton() {
  const { state, togglePlay } = useAudioContext();
  const { isPlaying, playlist, currentTrackIndex } = state;

  const hasTrack = playlist.length > 0 && currentTrackIndex >= 0;

  return (
    <button
      className={`${styles.playPauseButton} ${isPlaying ? styles.playing : ''}`}
      onClick={togglePlay}
      disabled={!hasTrack}
      aria-label={isPlaying ? 'Pause' : 'Play'}
    >
      {isPlaying ? (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  );
}
