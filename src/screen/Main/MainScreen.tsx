import TodoItem from './components/TodoItem';
import AIReport from './components/AIReport';
import styles from './MainScreen.module.css';
import { DUMMY_TODOS } from '../../constants/dummy';

export default function MainScreen() {
  return (
    <div className={styles.wrapper}>
      <AIReport />
      <div className={styles.progressWrapper}>
        <h2 className={styles.progressTitle}>Overall Progress</h2>
        <p className={styles.progressPercentage}>45%</p>
      </div>
      <h1 className={styles.todoTitle}>Today Task</h1>
      <ul className={styles.todoList}>
        {DUMMY_TODOS.map((todo) => (
          <TodoItem
            key={todo.id}
            todoTitle={todo.todoTitle}
            dueDate={todo.dueDate}
            priority={todo.priority}
            category={todo.category}
          />
        ))}
      </ul>
    </div>
  );
}
