// utils/api.ts

import { producttype } from "@/types/common.type";
// utils/api.ts
import axios from 'axios';
import { getToken, setToken, removeToken } from './auth';
import { refreshToken } from './refreshToken';


const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchProducts(): Promise<producttype[]> {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
  }
  const response = await fetch(`${API_URL}/products/`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  const products = await response.json();
  return products.map((p: any) => ({
    ...p,
    id: p.productId
  }));
}

export async function fetchProductById(id: string): Promise<producttype> {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
  }
  const response = await fetch(`${API_URL}/products/?id=${id}`, { cache: 'no-store' });
  const product = await response.json();
  return {
    ...product,
    id: product.productId
  };
}

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const newToken = await refreshToken();
      if (newToken) {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axios(originalRequest);
      }
    }
    removeToken();
    return Promise.reject(error);
  }
);

export default api;
