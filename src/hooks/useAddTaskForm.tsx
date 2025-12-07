import { useCallback, useState } from 'react';

type Priority = 'urgent' | 'high' | 'normal' | 'low';
type Category = 'meeting' | 'study' | 'event' | 'etc';

interface Fields {
  taskName: string;
  description: string;
  priority: Priority;
  category: Category;
  dueDate: string;
}

export default function useAddTaskForm() {
  const [fields, setFields] = useState<Fields>({
    taskName: '',
    description: '',
    priority: 'urgent',
    category: 'meeting',
    dueDate: '',
  });

  const handleTaskNameChange = useCallback(
    (value: string) => {
      setFields({ ...fields, taskName: value });
    },
    [fields],
  );

  const handleDescriptionChange = useCallback(
    (value: string) => {
      setFields({ ...fields, description: value });
    },
    [fields],
  );

  const handlePriorityChange = useCallback(
    (value: Priority) => {
      setFields({ ...fields, priority: value });
    },
    [fields],
  );

  const handleCategoryChange = useCallback(
    (value: Category) => {
      setFields({ ...fields, category: value });
    },
    [fields],
  );

  const handleDueDateChange = useCallback(
    (value: string) => {
      setFields({ ...fields, dueDate: value });
    },
    [fields],
  );

  return {
    fields,
    setFields,
    handleTaskNameChange,
    handleDescriptionChange,
    handlePriorityChange,
    handleCategoryChange,
    handleDueDateChange,
  };
}
