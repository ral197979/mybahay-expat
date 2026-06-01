import axios from 'axios';
import { env } from './env';

export const coreApi = axios.create({
  baseURL: env.publicCoreApiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    ...(env.publicApiKey ? { 'X-API-Key': env.publicApiKey } : {}),
  },
});

coreApi.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.message ?? err.message ?? 'Unknown error';
    return Promise.reject(new Error(message));
  }
);
