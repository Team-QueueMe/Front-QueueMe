import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Status } from '../types';
import { getTasks, patchProgress } from '../../../apis/main';
import type { PatchProgressResponse } from '../../../apis/main';

export const useGetTasks = () => {
  return useQuery({
    queryKey: ['getTasks'],
    queryFn: getTasks,
  });
};

export const usePatchProgress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ task_id, status }: { task_id: number; status: Status }) =>
      patchProgress(task_id, status),
    onSuccess: (data) => {
      queryClient.setQueryData(['getTasks'], data.tasks);
      queryClient.setQueryData(['progress'], data);
    },
  });
};

export const useProgress = () => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ['progress'],
    queryFn: () =>
      (queryClient.getQueryData(['progress']) as
        | PatchProgressResponse
        | undefined) ?? undefined,
  });
};
