import {
  IcCircle,
  IcFilledCircle,
  IcFilledTriangle,
  IcTriangle,
} from '../../../asset/icon';
import { useCallback } from 'react';
import Tag from '../../../components/Tag/Tag';
import { colors } from '../../../styles/colors';
import styles from './TodoItem.module.css';
import type { Category, Priority, Status } from '../types';
import { usePatchProgress } from '../hooks/queries';

interface TodoItemProps {
  id: number;
  name: string;
  due_date: string;
  priority: Priority;
  category: Category;
  status: Status;
}

const PRIORITY_COLOR: Record<Priority, string> = {
  High: colors.red,
  Medium: colors.yellow,
  Low: colors.green,
};

const CATEGORY_COLOR: Record<Category, string> = {
  Meeting: colors['primary-100'],
  Study: colors['green'],
  Event: colors['yellow'],
  ETC: colors['red'],
};

export default function TodoItem({
  id,
  name,
  due_date,
  priority,
  category,
  status,
}: TodoItemProps) {
  const patchProgress = usePatchProgress();

  const handleToggleCompleted = useCallback(() => {
    const next: Status = status === 'complete' ? 'pending' : 'complete';
    patchProgress.mutate({ task_id: id, status: next });
  }, [id, status, patchProgress]);

  const handleTogglePending = useCallback(() => {
    const next: Status = status === 'pending' ? 'complete' : 'pending';
    patchProgress.mutate({ task_id: id, status: next });
  }, [id, status, patchProgress]);

  return (
    <li>
      <div className={styles.wrapper}>
        <div
          className={styles.label}
          style={{ backgroundColor: CATEGORY_COLOR[category] }}
        ></div>
        <div className={styles.iconContainer}>
          {status === 'complete' ? (
            <IcFilledCircle
              className={styles.filledIcon}
              onClick={handleToggleCompleted}
            />
          ) : (
            <IcCircle className={styles.icon} onClick={handleToggleCompleted} />
          )}
          {status === 'pending' ? (
            <IcFilledTriangle
              className={styles.filledIcon}
              onClick={handleTogglePending}
            />
          ) : (
            <IcTriangle className={styles.icon} onClick={handleTogglePending} />
          )}
        </div>
        <div className={styles.infoLayout}>
          <p className={styles.todoTitle}>{name}</p>
          <div className={styles.infoContainer}>
            <Tag color={PRIORITY_COLOR[priority]}>{priority}</Tag>
            <p className={styles.dueDate}>{due_date}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
