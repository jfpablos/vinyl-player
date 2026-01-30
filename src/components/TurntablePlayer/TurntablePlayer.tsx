import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { Turntable } from '../Turntable/Turntable';
import { PlayerControls } from '../PlayerControls/PlayerControls';
import { Playlist } from '../Playlist/Playlist';
import { NowPlaying } from './NowPlaying';
import styles from './TurntablePlayer.module.scss';

export function TurntablePlayer() {
  // Initialize audio player
  useAudioPlayer();

  return (
    <div className={styles.container}>
      <div className={styles.turntableSection}>
        <Turntable />
        <div className={styles.controls}>
          <NowPlaying />
          <PlayerControls />
        </div>
      </div>

      <div className={styles.playlistSection}>
        <Playlist />
      </div>
    </div>
  );
}
