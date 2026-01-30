import { useAudioContext } from '../../context/AudioContext';
import { FileUploader } from './FileUploader';
import { PlaylistItem } from './PlaylistItem';
import styles from './Playlist.module.scss';

export function Playlist() {
  const { state, selectTrack, removeTrack } = useAudioContext();
  const { playlist, currentTrackIndex, isPlaying } = state;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Playlist</h2>
        {playlist.length > 0 && (
          <span className={styles.count}>{playlist.length} track{playlist.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      <FileUploader />

      {playlist.length === 0 ? (
        <div className={styles.empty}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 18V5l12-2v13M9 18c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3zm12 0c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"
            />
          </svg>
          <p>No tracks in playlist</p>
          <p className={styles.hint}>Upload some audio files to get started</p>
        </div>
      ) : (
        <div className={styles.list}>
          {playlist.map((track, index) => (
            <PlaylistItem
              key={track.id}
              track={track}
              isActive={index === currentTrackIndex}
              isPlaying={isPlaying}
              onSelect={() => selectTrack(index)}
              onRemove={() => removeTrack(track.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
