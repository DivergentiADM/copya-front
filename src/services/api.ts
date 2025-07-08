import axios from 'axios';
import { LoginCredentials, User, SocialAccount, ContentIdea, ScheduledPost } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData: Partial<User>) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (data: any) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },
};

// Social Media API
export const socialAPI = {
  getAccounts: async (): Promise<{ accounts: SocialAccount[] }> => {
    const response = await api.get('/social/accounts');
    return response.data;
  },

  connectAccount: async (platform: string, credentials: any) => {
    const response = await api.post('/social/connect', {
      platform,
      username: credentials.username,
      accessToken: credentials.accessToken || 'demo-token-123',
    });
    return response.data;
  },

  disconnectAccount: async (platform: string) => {
    const response = await api.delete(`/social/disconnect/${platform}`);
    return response.data;
  },

  refreshAccounts: async () => {
    const response = await api.post('/social/refresh');
    return response.data;
  },
};

// Content API
export const contentAPI = {
  generateIdeas: async (): Promise<{ ideas: ContentIdea[] }> => {
    const response = await api.post('/content/generate');
    return response.data;
  },

  getIdeas: async (): Promise<{ ideas: ContentIdea[] }> => {
    const response = await api.get('/content/ideas');
    return response.data;
  },

  publishNow: async (contentId: string, platforms: string[]) => {
    const response = await api.post('/content/publish', {
      contentId,
      platforms,
    });
    return response.data;
  },

  schedulePost: async (contentId: string, scheduledDate: Date, platforms: string[]) => {
    const response = await api.post('/content/schedule', {
      contentId,
      scheduledDate,
      platforms,
    });
    return response.data;
  },

  getScheduledPosts: async (): Promise<{ posts: ScheduledPost[] }> => {
    const response = await api.get('/content/scheduled');
    return response.data;
  },
};

export default api;