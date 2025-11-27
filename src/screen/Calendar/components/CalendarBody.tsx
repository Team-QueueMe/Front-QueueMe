import styles from './CalendarBody.module.css';
import { TODO_INFOS } from '../../../constants/dummy';
import { formatHour, getTodoPosition } from '../utils/calendar';
import Todo from './Todo';

export default function CalendarBody() {
  const hours = Array.from({ length: 24 }, (_, idx) => idx);

  return (
    <div className={styles.body}>
      <div className={styles.timeColumn}>
        {hours.map((h) => (
          <div key={h} className={styles.timeLabel}>
            <span className={styles.timeLabelText}>{formatHour(h)}</span>
          </div>
        ))}
      </div>
      <div className={styles.grid}>
        {TODO_INFOS.map((todo) => {
          const { top, height } = getTodoPosition(todo.start, todo.end);
          const Icon = todo.icon;

          return (
            <Todo
              key={todo.id}
              top={top}
              height={height}
              Icon={Icon}
              todo={todo}
            />
          );
        })}
      </div>
    </div>
  );
}
