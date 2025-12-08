import type { GetTaskResponse } from '../../../apis/main';
import { MIN_TODO_HEIGHT } from '../../../constants';
import styles from './CalendarBody.module.css';

interface TodoProps {
  todo: GetTaskResponse;
  top: number;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function Todo({ todo, top, Icon }: TodoProps) {
  return (
    <article
      key={todo.id}
      className={`${styles.todoCard} ${
        todo.status === 'pending' ? styles.todoOutlined : ''
      }`}
      style={{ top, height: MIN_TODO_HEIGHT }}
    >
      <Icon className={styles.icon} />
      <div>
        <p className={styles.title}>{todo.name}</p>
        <span className={styles.description}>
          {todo.description ?? `${todo.created_at} - ${todo.updated_at}`}
        </span>
      </div>
    </article>
  );
}
