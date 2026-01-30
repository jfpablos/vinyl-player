import { TurntableBase } from './TurntableBase';
import { VinylRecord } from './VinylRecord';
import { ToneArm } from './ToneArm';
import styles from './Turntable.module.scss';

export function Turntable() {
  return (
    <div className={styles.turntable}>
      <TurntableBase />
      <div className={styles.platter}>
        <VinylRecord />
      </div>
      <ToneArm />
    </div>
  );
}
