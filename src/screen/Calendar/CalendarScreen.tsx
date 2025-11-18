import CalendarHeader from './components/CalendarHeader';
import styles from './CalendarScreen.module.css';
import { TODO_INFOS } from '../../constants/dummy';
import { formatHour, getTodoPosition } from './utils/calendar';

const START_HOUR = 0;
const END_HOUR = 23;

export default function CalendarScreen() {
  const hours = Array.from(
    { length: END_HOUR - START_HOUR + 1 },
    (_, i) => START_HOUR + i,
  );

  return (
    <div className={styles.container}>
      <CalendarHeader />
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
              <article
                key={todo.id}
                className={`${styles.todoCard} ${
                  todo.outlined ? styles.todoOutlined : ''
                }`}
                style={{ top, height }}
              >
                <Icon className={styles.icon} />
                <div>
                  <p className={styles.title}>{todo.title}</p>
                  <span className={styles.description}>
                    {todo.note ?? `${todo.start} - ${todo.end}`}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
