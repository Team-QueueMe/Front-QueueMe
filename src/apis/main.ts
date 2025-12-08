import { authAxios } from '../axios';
import type { Status } from '../screen/Main/types';
import type {
  Priority as ApiPriority,
  Category as ApiCategory,
} from '../types';

export interface GetTaskResponse {
  id: number;
  name: string;
  description: string;
  priority: ApiPriority;
  category: ApiCategory;
  due_date: string; // YYYY-MM-DD
  status: Status;
  display_order: number;
  created_at: string; // ISO string
  updated_at: string; // ISO string
}

export interface PatchProgressResponse {
  date: string; // YYYY-MM-DD
  progress_percentage: number;
  tasks: GetTaskResponse[];
}

export interface GetRecommendationResponse {
  date: string;
  message: string;
  recommended_tasks: GetTaskResponse[];
}

export interface PostRecommendationResponse {
  date: string;
  message: string;
  recommended_tasks: GetTaskResponse[];
}

export interface AcceptRecommendationResponse {
  date: string;
  progress_percentage: number;
  tasks: GetTaskResponse[];
}

// 오늘 task 조회
export const getTasks = async (): Promise<GetTaskResponse[]> => {
  const response = await authAxios.get('/api/tasks', {
    params: {
      skip: 0,
      limit: 100,
    },
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.data;
};

// 진행도 patch
export const patchProgress = async (
  task_id: number,
  status: Status,
): Promise<PatchProgressResponse> => {
  const response = await authAxios.patch(`/api/tasks/${task_id}/progress`, {
    status,
  });
  return response.data;
};

export const getSummary = async () => {
  const response = await authAxios.get('/api/daily/summary');
  return response.data;
};

export const getRecommendation =
  async (): Promise<GetRecommendationResponse> => {
    const response = await authAxios.get('/api/schedule/recommendation');
    return response.data;
  };

export const postRecommendation =
  async (): Promise<PostRecommendationResponse> => {
    const response = await authAxios.post('/api/schedule/recommendation');
    return response.data;
  };

export const acceptRecommendation = async (
  ordered_task_ids: number[],
): Promise<AcceptRecommendationResponse> => {
  const response = await authAxios.post('/api/schedule/accept', {
    ordered_task_ids,
  });
  return response.data;
};
