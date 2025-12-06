import styles from './CalendarBody.module.css';
import {
  formatHour,
  getTodoPosition,
  TODO_VERTICAL_GAP,
} from '../utils/calendar';
import Todo from './Todo';
import { useGetDailySummary } from '../hooks/queries';
import { CategoryIconMap } from './categoryIconMap';
import { IcProposal } from '../../../asset/icon';

interface CalendarBodyProps {
  date: string;
}

export default function CalendarBody({ date }: CalendarBodyProps) {
  const hours = Array.from({ length: 24 }, (_, idx) => idx);
  const { data: todos } = useGetDailySummary(date);

  // 겹치는 태스크 등록 순서대로 위치 조정
  const topOverrides = (() => {
    const map = new Map<number, number>();
    if (!todos?.tasks) return map;

    let currentBottom = -Infinity;
    for (const t of todos.tasks) {
      const { top, height } = getTodoPosition(t.created_at, t.updated_at);
      const adjustedTop = Math.max(top, currentBottom + TODO_VERTICAL_GAP);
      map.set(t.id, adjustedTop);
      currentBottom = Math.max(currentBottom, adjustedTop + height);
    }
    return map;
  })();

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
        {todos?.tasks.map((todo) => {
          const { top, height } = getTodoPosition(
            todo.created_at,
            todo.updated_at,
          );
          const Icon = CategoryIconMap[todo.category] ?? IcProposal;
          const topWithOffset = topOverrides.get(todo.id) ?? top;

          return (
            <Todo
              key={todo.id}
              top={topWithOffset}
              height={height}
              Icon={Icon}
              todo={todo}
            />
          );
        })}
      </div>
    </div>
  );
}
