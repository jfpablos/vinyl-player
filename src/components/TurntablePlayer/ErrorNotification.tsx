import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext';
import styles from './ErrorNotification.module.scss';

export function ErrorNotification() {
  const { state, dispatch } = useAudioContext();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (state.error) {
      setIsVisible(true);

      // Auto-dismiss after 5 seconds
      const timeout = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          dispatch({ type: 'SET_ERROR', payload: null });
        }, 300);
      }, 5000);

      return () => clearTimeout(timeout);
    }
  }, [state.error, dispatch]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      dispatch({ type: 'SET_ERROR', payload: null });
    }, 300);
  };

  return (
    <AnimatePresence>
      {state.error && isVisible && (
        <motion.div
          className={styles.notification}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.3 }}
          role="alert"
          aria-live="assertive"
        >
          <div className={styles.content}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{state.error}</span>
          </div>
          <button onClick={handleDismiss} aria-label="Dismiss error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
