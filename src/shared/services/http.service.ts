import axios from 'axios';
import { CONSTANT, ROUTES } from '@/shared/utils/constant';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
console.log(baseUrl);

type headerType = { [key: string]: string };
const defaultHeaders = { 'Content-Type': 'application/json' };

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: defaultHeaders,
});

const getAccessToken = (): string | null => {
  try {
    return localStorage.getItem(CONSTANT.ACCESS_TOKEN);
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
};

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = getAccessToken();
    if (accessToken) {
      config.headers.authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    console.log('response:', response);
    return response?.data;
  },
  (error) => {
    console.error('Response interceptor error:', error);
    
    if (error?.response?.status === 401) {
      localStorage.clear();
      window.location.replace(ROUTES.login);
    }
    
    const errorMessage = error?.response?.data || error?.message || 'An error occurred';
    return Promise.reject(errorMessage);
  }
);

export const httpServices = {
  getData: async (reqUrl: string, params = {}) => {
    try {
      const response = await axiosInstance.get(reqUrl, { params });
      return response;
    } catch (error) {
      throw error;
    }
  },
  
  postData: async (reqUrl: string, data = {}, headers?: headerType) => {
    try {
      const response = await axiosInstance.post(reqUrl, data, { 
        headers: { ...defaultHeaders, ...headers } 
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
  
  putData: async (reqUrl: string, data = {}, headers?: headerType) => {
    try {
      const response = await axiosInstance.put(reqUrl, data, { 
        headers: { ...defaultHeaders, ...headers } 
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
  
  deleteData: async (reqUrl: string, params = {}) => {
    try {
      const response = await axiosInstance.delete(reqUrl, { params });
      return response;
    } catch (error) {
      throw error;
    }
  },
};