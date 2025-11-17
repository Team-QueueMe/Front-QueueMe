import { IcLeftArrow, IcRightArrow } from '../../../asset/icon';
import styles from './CalendarHeader.module.css';
import { format } from 'date-fns';

export default function CalendarHeader() {
  const date = new Date();
  const month = date.toLocaleString('en-US', { month: 'long' });

  return (
    <header className={styles.header}>
      <IcLeftArrow className={styles.leftArrow} />
      <p className={styles.date}>{format(date, 'MMMM d, yyyy')}</p>
      <IcRightArrow className={styles.rightArrow} />
    </header>
  );
}
