import { IcCalendar, IcPlus } from '../../asset/icon';
import Button from '../Button/Button';
import styles from './AddTaskBottomSheet.module.css';
import { RadioGroup } from '../RadioButton/RadioButton';
import { type FormEvent } from 'react';
import Input from '../Input/Input';
import TextArea from '../TextArea/TextArea';
import { formatDate } from '../../utils/format';
import useAddTaskForm from '../../hooks/useAddTaskForm';
import type { Category, Priority } from '../../types';
import { useAddTask } from '../../hooks/queries';
import { useQueryClient } from '@tanstack/react-query';

interface AddTaskBottomSheetProps {
  onClose?: () => void;
}

export default function AddTaskBottomSheet({
  onClose,
}: AddTaskBottomSheetProps) {
  const {
    fields,
    handleTaskNameChange,
    handleDescriptionChange,
    handlePriorityChange,
    handleCategoryChange,
    handleDueDateChange,
  } = useAddTaskForm();

  const { mutate: addTaskMutation } = useAddTask();
  const queryClient = useQueryClient();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addTaskMutation(
      {
        name: fields.taskName,
        description: fields.description,
        priority: fields.priority,
        category: fields.category,
        due_date: fields.dueDate,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['getTasks'] });
          onClose?.();
        },
      },
    );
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
                  handleTaskNameChange(e.target.value);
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
                  handleDescriptionChange(e.target.value);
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
                  { label: 'Medium', value: 'normal' },
                  { label: 'Low', value: 'low' },
                ]}
                value={fields.priority}
                name="priority"
                onChange={(value) => {
                  handlePriorityChange(value as Priority);
                }}
              />
            </div>
            <div className={styles.fieldLayout}>
              <label htmlFor="category" className={styles.label}>
                Category
              </label>
              <RadioGroup
                options={[
                  { label: 'Meeting', value: 'meeting' },
                  { label: 'Study', value: 'study' },
                  { label: 'Event', value: 'event' },
                  { label: 'ETC', value: 'etc' },
                ]}
                value={fields.category}
                name="category"
                onChange={(value) => {
                  handleCategoryChange(value as Category);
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
                  handleDueDateChange(formatDate(e.target.value))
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
