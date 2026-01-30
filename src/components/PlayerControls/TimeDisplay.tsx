import { formatTime } from '../../utils/audioUtils';
import styles from './PlayerControls.module.scss';

interface TimeDisplayProps {
  currentTime: number;
  duration: number;
}

export function TimeDisplay({ currentTime, duration }: TimeDisplayProps) {
  return (
    <div className={styles.timeDisplay}>
      <span className={styles.current}>{formatTime(currentTime)}</span>
      <span className={styles.separator}>/</span>
      <span className={styles.total}>{formatTime(duration)}</span>
    </div>
  );
}
