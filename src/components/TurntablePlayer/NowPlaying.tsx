import { useAudioContext } from '../../context/AudioContext';
import { formatTime } from '../../utils/audioUtils';
import styles from './NowPlaying.module.scss';

export function NowPlaying() {
  const { state } = useAudioContext();
  const { playlist, currentTrackIndex, isPlaying } = state;

  const currentTrack = playlist[currentTrackIndex];

  if (!currentTrack) {
    return (
      <div className={styles.nowPlaying}>
        <div className={styles.noTrack}>
          <p>No track playing</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.nowPlaying}>
      <div className={styles.indicator}>
        {isPlaying ? (
          <div className={styles.playingIndicator}>
            <span />
            <span />
            <span />
          </div>
        ) : (
          <div className={styles.pausedIndicator}>⏸</div>
        )}
      </div>
      <div className={styles.trackInfo}>
        <div className={styles.title}>{currentTrack.title}</div>
        <div className={styles.duration}>{formatTime(currentTrack.duration)}</div>
      </div>
    </div>
  );
}
