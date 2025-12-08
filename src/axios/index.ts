import axios from 'axios';
import { isCommunityPath } from '../constants/port';

const defaultAxios = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const authAxios = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

//route에 따라 적절한 baseURL 제공하기
authAxios.interceptors.request.use((config) => {
  const url = config.url ?? '';
  const isCommunityPage = isCommunityPath.some((route) =>
    url.startsWith(route),
  );

  config.baseURL = isCommunityPage
    ? import.meta.env.VITE_COMMUNITY_BASE_URL
    : import.meta.env.VITE_BASE_URL;
  return config;
});

//accessToken 넣어주기
authAxios.interceptors.request.use(
  (config) => {
    const accessToken =
      localStorage.getItem('accessToken') || import.meta.env.VITE_MASTER_TOKEN;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    if (error.response && error.response.status === 400) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export { defaultAxios, authAxios };
