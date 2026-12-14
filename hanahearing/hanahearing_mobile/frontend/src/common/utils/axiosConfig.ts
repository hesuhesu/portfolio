import axios, { type AxiosInstance } from 'axios';
import { getActiveAccessToken } from '@/common/utils/deviceStore';

const BASE_URL = import.meta.env.VITE_SERVER_URL_MOBILE;

const baseApi: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.request.use((config) => {
  const token = getActiveAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const method = config.method?.toLowerCase();
  if (method === 'get' || method === 'head') {
    config.params = {
      ...(config.params ?? {}),
      _t: Date.now(),
    };
  }

  return config;
});
export { baseApi, BASE_URL };
