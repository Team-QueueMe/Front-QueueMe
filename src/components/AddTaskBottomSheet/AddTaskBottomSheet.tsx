import { IcCalendar, IcPlus } from '../../asset/icon';
import Button from '../Button/Button';
import styles from './AddTaskBottomSheet.module.css';
import { RadioGroup } from '../RadioButton/RadioButton';
import { useState, type FormEvent } from 'react';
import Input from '../Input/Input';
import TextArea from '../TextArea/TextArea';
import { formatDate } from '../../utils/format';

type Priority = 'urgent' | 'high' | 'medium' | 'low';
type Category = 'work' | 'study' | 'event' | 'etc';

interface Fields {
  taskName: string;
  description: string;
  priority: Priority;
  category: Category;
  dueDate: string;
}

interface AddTaskBottomSheetProps {
  onSubmit: () => void;
  onClose?: () => void;
}

export default function AddTaskBottomSheet({
  onSubmit,
  onClose,
}: AddTaskBottomSheetProps) {
  const [fields, setFields] = useState<Fields>({
    taskName: '',
    description: '',
    priority: 'urgent',
    category: 'work',
    dueDate: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
    onClose?.();
  };

  return (
    <div className={styles.background} onClick={onClose}>
      <div className={styles.wrapper}>
        <hr className={styles.divider} />
        <form
          className={styles.container}
          onSubmit={handleSubmit}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.container}>
            <div className={styles.fieldLayout}>
              <label htmlFor="task-name" className={styles.label}>
                Task Name
              </label>
              <Input
                type="text"
                id="task-name"
                value={fields.taskName}
                placeholder="일정 이름을 입력해주세요"
                onChange={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  setFields({ ...fields, taskName: e.target.value });
                }}
              />
            </div>
            <div className={styles.fieldLayout}>
              <label htmlFor="description" className={styles.label}>
                Description
              </label>
              <TextArea
                id="description"
                value={fields.description}
                placeholder="설명을 입력해주세요"
                onChange={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  setFields({ ...fields, description: e.target.value });
                }}
              />
            </div>
            <div className={styles.fieldLayout}>
              <label htmlFor="priority" className={styles.label}>
                Task Priority
              </label>
              <RadioGroup
                options={[
                  { label: 'Urgent', value: 'urgent' },
                  { label: 'High', value: 'high' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'Low', value: 'low' },
                ]}
                value={fields.priority}
                name="priority"
                onChange={(value) => {
                  setFields({ ...fields, priority: value as Priority });
                }}
              />
            </div>
            <div className={styles.fieldLayout}>
              <label htmlFor="category" className={styles.label}>
                Category
              </label>
              <RadioGroup
                options={[
                  { label: 'Work', value: 'work' },
                  { label: 'Study', value: 'study' },
                  { label: 'Event', value: 'event' },
                  { label: 'ETC', value: 'etc' },
                ]}
                value={fields.category}
                name="category"
                onChange={(value) => {
                  setFields({ ...fields, category: value as Category });
                }}
              />
            </div>
            <div className={styles.fieldLayout}>
              <label htmlFor="due-date" className={styles.label}>
                Due Date
              </label>
              <Input
                type="text"
                placeholder="YYYY-MM-DD"
                value={fields.dueDate}
                className={styles.dueDateInput}
                onChange={(e) =>
                  setFields({
                    ...fields,
                    dueDate: formatDate(e.target.value),
                  })
                }
                rightIcon={<IcCalendar width={20} height={20} />}
              />
            </div>
          </div>
          <Button type="submit" className={styles.createTaskButton}>
            <IcPlus /> Create Task
          </Button>
        </form>
      </div>
    </div>
  );
}
