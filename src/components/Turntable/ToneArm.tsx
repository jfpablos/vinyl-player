import { motion } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext';
import styles from './ToneArm.module.scss';

export function ToneArm() {
  const { state } = useAudioContext();
  const { isPlaying } = state;

  return (
    <motion.div
      className={styles.toneArmContainer}
      animate={{
        rotate: isPlaying ? -25 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 15,
        mass: 0.5,
      }}
    >
      <div className={styles.pivot}>
        <div className={styles.pivotTop} />
      </div>
      <div className={styles.arm}>
        <div className={styles.armBody} />
        <div className={styles.headshell}>
          <div className={styles.cartridge} />
          <div className={styles.needle} />
        </div>
      </div>
    </motion.div>
  );
}
