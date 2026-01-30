import { useAudioContext } from '../../context/AudioContext';
import { PlayPauseButton } from './PlayPauseButton';
import { ProgressBar } from './ProgressBar';
import { VolumeControl } from './VolumeControl';
import { TimeDisplay } from './TimeDisplay';
import styles from './PlayerControls.module.scss';

export function PlayerControls() {
  const { state, previousTrack, nextTrack } = useAudioContext();
  const { currentTime, duration, playlist } = state;

  const hasPlaylist = playlist.length > 0;

  return (
    <div className={styles.container}>
      <ProgressBar />

      <div className={styles.controls}>
        <div className={styles.leftSection}>
          <TimeDisplay currentTime={currentTime} duration={duration} />
        </div>

        <div className={styles.centerSection}>
          <button
            className={styles.controlButton}
            onClick={previousTrack}
            disabled={!hasPlaylist}
            aria-label="Previous track"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm12 0l-9 6 9 6V6z" />
            </svg>
          </button>

          <PlayPauseButton />

          <button
            className={styles.controlButton}
            onClick={nextTrack}
            disabled={!hasPlaylist}
            aria-label="Next track"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 6h2v12h-2zM6 18l9-6-9-6v12z" />
            </svg>
          </button>
        </div>

        <div className={styles.rightSection}>
          <VolumeControl />
        </div>
      </div>
    </div>
  );
}
