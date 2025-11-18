import styles from './CalendarBody.module.css';
import { TODO_INFOS } from '../../../constants/dummy';
import { formatHour, getTodoPosition } from '../utils/calendar';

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
  );
}
