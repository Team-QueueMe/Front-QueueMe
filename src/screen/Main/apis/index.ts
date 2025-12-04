import { authAxios } from '../../../axios';
import type { Status } from '../types';
import type {
  Priority as ApiPriority,
  Category as ApiCategory,
} from '../../../types';

interface TaskResponse {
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

interface TaskRequest {
  name: string;
  description: string;
  priority: ApiPriority;
  category: ApiCategory;
  due_date: string;
}

export const getTasks = async (): Promise<TaskResponse[]> => {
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

export const addTask = async (task: TaskRequest): Promise<TaskResponse> => {
  const response = await authAxios.post('/api/tasks', task);
  return response.data;
};

export const updateTaskStatus = async (
  task_id: number,
  status: Status,
): Promise<TaskResponse> => {
  const response = await authAxios.patch(`/api/tasks/${task_id}/progress`, {
    status,
  });
  return response.data;
};
