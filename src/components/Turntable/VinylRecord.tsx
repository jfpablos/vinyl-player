import { motion } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext';
import styles from './VinylRecord.module.scss';

export function VinylRecord() {
  const { state } = useAudioContext();
  const { isPlaying } = state;

  return (
    <motion.div
      className={styles.vinyl}
      animate={{ rotate: isPlaying ? 360 : 0 }}
      transition={{
        rotate: {
          repeat: isPlaying ? Infinity : 0,
          duration: 2,
          ease: 'linear',
        },
      }}
    >
      <div className={styles.grooves}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className={styles.groove}
            style={{
              width: `${100 - i * 3}%`,
              height: `${100 - i * 3}%`,
            }}
          />
        ))}
      </div>
      <div className={styles.label}>
        <div className={styles.labelText}>
          <div className={styles.labelTitle}>VINYL</div>
          <div className={styles.labelSubtitle}>33⅓ RPM</div>
        </div>
      </div>
      <div className={styles.centerHole} />
    </motion.div>
  );
}
