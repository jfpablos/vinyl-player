import type { Track } from '../../types/audio.types';
import { formatTime } from '../../utils/audioUtils';
import styles from './PlaylistItem.module.scss';

interface PlaylistItemProps {
  track: Track;
  isActive: boolean;
  isPlaying: boolean;
  onSelect: () => void;
  onRemove: () => void;
}

export function PlaylistItem({
  track,
  isActive,
  isPlaying,
  onSelect,
  onRemove,
}: PlaylistItemProps) {
  return (
    <div
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`${track.title} - ${formatTime(track.duration)}`}
    >
      <div className={styles.playIndicator}>
        {isActive && isPlaying ? (
          <div className={styles.equalizer}>
            <span />
            <span />
            <span />
          </div>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.title}>{track.title}</div>
        <div className={styles.duration}>{formatTime(track.duration)}</div>
      </div>

      <button
        className={styles.removeButton}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        aria-label={`Remove ${track.title}`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}
