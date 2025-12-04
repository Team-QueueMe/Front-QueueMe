import { useMutation } from '@tanstack/react-query';

import { addTask, type AddTaskRequest } from '../apis/addTask';

export const useAddTask = () => {
  return useMutation({
    mutationFn: (task: AddTaskRequest) => addTask(task),
  });
};
