import React from 'react';
import TodoItem from './components/TodoItem';
import AIReport from './components/AIReport';
import styles from './MainScreen.module.css';

export default function MainScreen() {
  return (
    <div className={styles.wrapper}>
      <AIReport />
      <div className={styles.progressWrapper}>
        <h2 className={styles.progressTitle}>Overall Progress</h2>
        <p className={styles.progressPercentage}>45%</p>
      </div>
      <ul>
        <TodoItem />
      </ul>
    </div>
  );
}
