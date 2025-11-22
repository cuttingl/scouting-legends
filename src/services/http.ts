import axios, { AxiosInstance } from 'axios';
import {ENV} from '../env/env';

export const http: any = axios.create({
  baseURL: ENV.VITE_API_BASE || 'https://example.com',
  timeout: 10000,
});

console.log('HTTP Client Base URL:', http.defaults.baseURL);

http.interceptors.request.use(
  (config: any) => config,
  (error: any) => Promise.reject(error)
);

http.interceptors.response.use(
  (response: any) => response,
  (error: any) => Promise.reject(error)
);
