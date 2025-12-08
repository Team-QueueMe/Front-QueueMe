import TodoItem from './components/TodoItem';
import AIReport from './components/AIReport';
import styles from './MainScreen.module.css';
import { useGetSummary, useGetTasks } from './hooks/queries';
import { CategoryMap, PriorityMap } from './types';

export default function MainScreen() {
  const { data: tasks, isLoading: isLoadingTasks } = useGetTasks();
  const { data: summary } = useGetSummary();

  return (
    <div className={styles.wrapper}>
      <AIReport tasks={tasks ?? []} />
      <div className={styles.progressWrapper}>
        <h2 className={styles.progressTitle}>Overall Progress</h2>
        <p className={styles.progressPercentage}>
          {summary?.progress_percentage ?? 0}%
        </p>
      </div>
      <h1 className={styles.todoTitle}>Today Task</h1>
      <ul className={styles.todoList}>
        {isLoadingTasks ? (
          <div className={styles.loading}>Loading...</div>
        ) : (
          tasks?.map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              name={todo.name}
              due_date={todo.due_date}
              priority={PriorityMap[todo.priority]}
              category={CategoryMap[todo.category]}
              status={todo.status}
            />
          ))
        )}
      </ul>
    </div>
  );
}
