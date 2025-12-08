import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCommunity } from '../../../apis/community';

export const usePostCommunity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => postCommunity({ message }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['community'] });
    },
  });
};
