import type { TodoInfo } from '../../../constants/dummy';
import styles from './CalendarBody.module.css';

interface TodoProps {
  todo: TodoInfo;
  top: number;
  height: number;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function Todo({ todo, top, height, Icon }: TodoProps) {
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
}
