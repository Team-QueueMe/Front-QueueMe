import type { GetTaskResponse } from '../../../apis/main';
import styles from './CalendarBody.module.css';

interface TodoProps {
  todo: GetTaskResponse;
  top: number;
  height: number;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function Todo({ todo, top, height, Icon }: TodoProps) {
  return (
    <article
      key={todo.id}
      className={`${styles.todoCard} ${
        todo.status === 'pending' ? styles.todoOutlined : ''
      }`}
      style={{ top, height }}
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
