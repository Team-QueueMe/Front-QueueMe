import React from 'react';
import Tag from '../../../components/Tag/Tag';
import { colors } from '../../../styles/color';
import styles from './TodoItem.module.css';

export default function TodoItem() {
  return (
    <li>
      <h1 className={styles.title}>Today Task</h1>
      <div className={styles.wrapper}>
        <div className={styles.label} />
        {/* <checkbox /> */}
        <div className={styles.infoLayout}>
          <p className={styles.todoTitle}>클라우드 시스템 과제</p>
          <div className={styles.infoContainer}>
            <Tag color={colors.red}>High</Tag>
            <p className={styles.dueDate}>Due Today</p>
          </div>
        </div>
      </div>
    </li>
  );
}
