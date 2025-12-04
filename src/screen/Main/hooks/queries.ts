import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Status } from '../types';
import {
  getRecommendation,
  getSummary,
  getTasks,
  patchProgress,
} from '../../../apis/main';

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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['summary'] });
    },
  });
};

export const useGetSummary = () => {
  return useQuery({
    queryKey: ['summary'],
    queryFn: getSummary,
  });
};

export const useGetRecommendation = () => {
  return useQuery({
    queryKey: ['recommendation'],
    queryFn: getRecommendation,
  });
};
