import CalendarHeader from './components/CalendarHeader';
import styles from './CalendarScreen.module.css';
import CalendarBody from './components/CalendarBody';
import { useState } from 'react';

export default function CalendarScreen() {
  const date = new Date();
  const [currentDate, setCurrentDate] = useState(date);

  const handlePrevDay = () => {
    setCurrentDate((prev) => {
      const nextDate = new Date(prev);
      nextDate.setDate(prev.getDate() - 1);
      return nextDate;
    });
  };

  const handleNextDay = () => {
    setCurrentDate((prev) => {
      const nextDate = new Date(prev);
      nextDate.setDate(prev.getDate() + 1);
      return nextDate;
    });
  };

  return (
    <div className={styles.container}>
      <CalendarHeader
        date={currentDate}
        onPrevDay={handlePrevDay}
        onNextDay={handleNextDay}
      />
      <CalendarBody />
    </div>
  );
}
