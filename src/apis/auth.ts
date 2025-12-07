import { defaultAxios, authAxios } from '../axios';

export const login = async () => {
  window.location.href = `${import.meta.env.VITE_BASE_URL}/api/login/google`;
};
export const getLoginInfo = async (gOAuth: string) => {
  return await defaultAxios.get(`/api/google-auth?code=${gOAuth}`);
};
export const logout = async () => {
  const result = await authAxios.post('api/logout');
  localStorage.clear();
  return result;
};
export const getUser = async () => {
  const result = await authAxios.get('api/user');
  return result.data;
};
