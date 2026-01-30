import { motion, AnimatePresence } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext';
import styles from './LoadingIndicator.module.scss';

export function LoadingIndicator() {
  const { state } = useAudioContext();

  return (
    <AnimatePresence>
      {state.isLoading && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.spinner}>
            <motion.div
              className={styles.vinyl}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 1,
                ease: 'linear',
              }}
            >
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" opacity="0.2" />
                <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <circle cx="50" cy="50" r="15" fill="currentColor" opacity="0.4" />
                <circle cx="50" cy="50" r="5" fill="currentColor" />
              </svg>
            </motion.div>
            <p>Loading audio...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
