import { authAxios } from '../axios';

interface PostData {
  message: string;
}

export const getCommunity = async ({ pageParam = 0 }) => {
  const limit = 10;
  const result = await authAxios.get(
    `/api/community/posts?skip=${pageParam}&limit=${limit}`,
  );
  return {
    items: result.data,
    nextSkip: result.data.length === limit ? pageParam + limit : null,
  };
};
export const postCommunity = async (postData: PostData) => {
  const result = await authAxios.post('/api/community/posts', postData);
  return result.data;
};
