import CalendarHeader from './components/CalendarHeader';
import styles from './CalendarScreen.module.css';
import CalendarBody from './components/CalendarBody';

export default function CalendarScreen() {
  return (
    <div className={styles.container}>
      <CalendarHeader />
      <CalendarBody />
    </div>
  );
}
