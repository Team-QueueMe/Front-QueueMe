import { useQuery } from '@tanstack/react-query';
import { getDailySummary } from '../../../apis/calendar';

export const useGetDailySummary = (target_date: string) => {
  return useQuery({
    queryKey: ['dailySummary', target_date],
    queryFn: () => getDailySummary(target_date),
    enabled: Boolean(target_date),
  });
};
