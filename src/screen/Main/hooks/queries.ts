import { useMutation, useQuery } from '@tanstack/react-query';

import type { Status } from '../types';
import { getTasks, updateTaskStatus } from '../../../apis/main';

export const useGetTasks = () => {
  return useQuery({
    queryKey: ['getTasks'],
    queryFn: getTasks,
  });
};

export const useUpdateTaskStatus = () => {
  return useMutation({
    mutationFn: ({ task_id, status }: { task_id: number; status: Status }) =>
      updateTaskStatus(task_id, status),
  });
};
