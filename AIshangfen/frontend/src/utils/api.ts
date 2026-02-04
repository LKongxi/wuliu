import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-storage');
    if (token) {
      try {
        const authData = JSON.parse(token);
        if (authData.state?.token) {
          config.headers.Authorization = `Bearer ${authData.state.token}`;
        }
      } catch (e) {
        console.error('Failed to parse auth token', e);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 未授权，清除登录状态
      localStorage.removeItem('auth-storage');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 模拟API函数（开发阶段使用本地存储）
export const mockApi = {
  // 用户相关
  login: async (phone: string, password: string) => {
    // 模拟登录
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      user: {
        id: '1',
        username: '用户' + phone.slice(-4),
        phone,
        vipLevel: 0,
        createdAt: new Date().toISOString(),
      },
      token: 'mock-token-' + Date.now(),
    };
  },
  
  register: async (phone: string, password: string, username: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      user: {
        id: Date.now().toString(),
        username,
        phone,
        vipLevel: 0,
        createdAt: new Date().toISOString(),
      },
      token: 'mock-token-' + Date.now(),
    };
  },
};
