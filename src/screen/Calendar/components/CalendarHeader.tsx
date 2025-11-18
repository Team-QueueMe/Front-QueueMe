import { IcLeftArrow, IcRightArrow } from '../../../asset/icon';
import styles from './CalendarHeader.module.css';
import { format } from 'date-fns';

interface CalendarHeaderProps {
  date: Date;
  onPrevDay?: () => void;
  onNextDay?: () => void;
}

export default function CalendarHeader({
  date,
  onPrevDay,
  onNextDay,
}: CalendarHeaderProps) {
  return (
    <header className={styles.header}>
      <IcLeftArrow className={styles.leftArrow} onClick={onPrevDay} />
      <p className={styles.date}>{format(date, 'MMMM d, yyyy')}</p>
      <IcRightArrow className={styles.rightArrow} onClick={onNextDay} />
    </header>
  );
}
