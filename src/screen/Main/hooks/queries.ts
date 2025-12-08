import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Status } from '../types';
import {
  acceptRecommendation,
  getRecommendation,
  getSummary,
  getTasks,
  patchProgress,
  postRecommendation,
} from '../../../apis/main';

export const useGetTasks = () => {
  return useQuery({
    queryKey: ['getTasks'],
    queryFn: getTasks,
    select: (data) =>
      [...data].sort(
        (a, b) =>
          (a.display_order ?? Number.MAX_SAFE_INTEGER) -
          (b.display_order ?? Number.MAX_SAFE_INTEGER),
      ),
  });
};

export const usePatchProgress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ task_id, status }: { task_id: number; status: Status }) =>
      patchProgress(task_id, status),

    onMutate: async ({ task_id, status }) => {
      await queryClient.cancelQueries({ queryKey: ['getTasks'] });
      const previousTasks =
        (queryClient.getQueryData(['getTasks']) as Array<
          { id: number; status: Status } & Record<string, unknown>
        >) ?? [];
      const nextTasks = previousTasks.map((t) =>
        t.id === task_id ? { ...t, status } : t,
      );
      queryClient.setQueryData(['getTasks'], nextTasks);
      return { previousTasks };
    },

    onError: (_err, _vars, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(['getTasks'], context.previousTasks);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['getTasks'] });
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
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled: false,
  });
};

export const usePostRecommendation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRecommendation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommendation'] });
    },
  });
};

export const useAcceptRecommendation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acceptRecommendation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommendation'] });
      queryClient.invalidateQueries({ queryKey: ['getTasks'] });
    },
  });
};
