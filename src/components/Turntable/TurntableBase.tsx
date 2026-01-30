import styles from './TurntableBase.module.scss';

export function TurntableBase() {
  return (
    <div className={styles.base}>
      <div className={styles.woodGrain} />
      <div className={styles.innerBase} />
    </div>
  );
}
