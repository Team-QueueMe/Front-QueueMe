import { useMutation, useQuery } from '@tanstack/react-query';
import { getTasks, updateTaskStatus } from '../apis';
import type { Status } from '../types';

export const useGetTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });
};

export const useUpdateTaskStatus = () => {
  return useMutation({
    mutationFn: ({ task_id, status }: { task_id: number; status: Status }) =>
      updateTaskStatus(task_id, status),
  });
};
