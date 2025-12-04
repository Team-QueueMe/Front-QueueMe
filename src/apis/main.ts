import { authAxios } from '../axios';
import type { Status } from '../screen/Main/types';
import type {
  Priority as ApiPriority,
  Category as ApiCategory,
} from '../types';

interface GetTaskResponse {
  id: number;
  name: string;
  description: string;
  priority: ApiPriority;
  category: ApiCategory;
  due_date: string; // YYYY-MM-DD
  status: Status;
  created_at: string; // ISO string
  updated_at: string; // ISO string
}

export interface PatchProgressResponse {
  date: string; // YYYY-MM-DD
  progress_percentage: number;
  tasks: GetTaskResponse[];
}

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
