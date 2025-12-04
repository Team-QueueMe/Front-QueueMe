import { authAxios } from '../axios';
import type { Category, Priority } from '../types';

export interface AddTaskRequest {
  name: string;
  description: string;
  priority: Priority;
  category: Category;
  due_date: string;
}

export const addTask = async (task: AddTaskRequest) => {
  const response = await authAxios.post('/api/tasks', task);
  return response.data;
};
