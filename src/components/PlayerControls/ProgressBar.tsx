import { useState, useRef, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { useAudioContext } from '../../context/AudioContext';
import styles from './ProgressBar.module.scss';

export function ProgressBar() {
  const { state, seek } = useAudioContext();
  const { currentTime, duration } = state;
  const [isDragging, setIsDragging] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const getTimeFromPosition = (clientX: number): number => {
    if (!progressRef.current) return 0;

    const bounds = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
    return percent * duration;
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    const newTime = getTimeFromPosition(e.clientX);
    seek(newTime);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const time = getTimeFromPosition(e.clientX);
    setHoverTime(time);
  };

  const handleMouseLeave = () => {
    setHoverTime(null);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalMouseMove = (e: globalThis.MouseEvent) => {
      const newTime = getTimeFromPosition(e.clientX);
      seek(newTime);
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('mouseup', handleGlobalMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, duration, seek]);

  return (
    <div
      ref={progressRef}
      className={`${styles.progressBar} ${isDragging ? styles.dragging : ''}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={duration}
      aria-valuenow={currentTime}
    >
      <div className={styles.track}>
        <div className={styles.progress} style={{ width: `${progress}%` }}>
          <div className={styles.handle} />
        </div>
      </div>

      {hoverTime !== null && !isDragging && (
        <div
          className={styles.tooltip}
          style={{
            left: `${(hoverTime / duration) * 100}%`,
          }}
        >
          {formatTime(hoverTime)}
        </div>
      )}
    </div>
  );
}

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
