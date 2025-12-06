import { authAxios } from '../axios';
import type { GetTaskResponse } from './main';

interface GetDailySummaryResponse {
  date: string;
  progress_percentage: number;
  tasks: GetTaskResponse[];
}

export const getDailySummary = async (
  target_date: string,
): Promise<GetDailySummaryResponse> => {
  const response = await authAxios.get(`/api/daily/summary/${target_date}`);
  return response.data;
};
