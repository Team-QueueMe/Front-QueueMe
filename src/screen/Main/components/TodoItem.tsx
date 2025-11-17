import {
  IcCircle,
  IcFilledCircle,
  IcFilledTriangle,
  IcTriangle,
} from '../../../asset/icon';
import { useState } from 'react';
import Tag from '../../../components/Tag/Tag';
import { colors } from '../../../styles/colors';
import styles from './TodoItem.module.css';
import type { Category, Priority } from '../types';

interface TodoItemProps {
  todoTitle: string;
  dueDate: string;
  priority: Priority;
  category: Category;
}

const PRIORITY_COLOR: Record<Priority, string> = {
  High: colors.red,
  Medium: colors.yellow,
  Low: colors.green,
};

const CATEGORY_COLOR: Record<Category, string> = {
  Work: colors['primary-100'],
  Study: colors['green'],
  Event: colors['yellow'],
  ETC: colors['red'],
};

type Status = 'none' | 'completed' | 'pending';

export default function TodoItem({
  todoTitle,
  dueDate,
  priority,
  category,
}: TodoItemProps) {
  const [status, setStatus] = useState<Status>('none');

  const handleToggleCompleted = () => {
    setStatus((prev) => (prev === 'completed' ? 'none' : 'completed'));
  };

  const handleTogglePending = () => {
    setStatus((prev) => (prev === 'pending' ? 'none' : 'pending'));
  };

  return (
    <li>
      <div className={styles.wrapper}>
        <div
          className={styles.label}
          style={{ backgroundColor: CATEGORY_COLOR[category] }}
        ></div>
        <div className={styles.iconContainer}>
          {status === 'completed' ? (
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
          <p className={styles.todoTitle}>{todoTitle}</p>
          <div className={styles.infoContainer}>
            <Tag color={PRIORITY_COLOR[priority]}>{priority}</Tag>
            <p className={styles.dueDate}>{dueDate}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
