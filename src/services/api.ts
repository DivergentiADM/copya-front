import { LoginCredentials, User, SocialAccount, ContentIdea, ScheduledPost } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
  token?: string;
  body?: any; // Allow any type for body
}

let authToken: string | null = localStorage.getItem('token');

async function fetchData<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
}

// Auth API
export const authAPI = {
  setAuthToken: (token: string | null) => {
    authToken = token;
  },

  firebaseLogin: async (idToken: string, userData?: Partial<User>) => {
    return fetchData<{ user: User; token: string; expiresIn: string }>('/auth/firebase-login', {
      method: 'POST',
      token: idToken, // Pass idToken directly as a special option
      body: userData, // Pass additional user data in the body
    });
  },

  login: async (credentials: LoginCredentials) => {
    return fetchData<{ user: User; token: string; expiresIn: string }>('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  register: async (userData: Partial<User>) => {
    return fetchData<{ user: User; token: string; expiresIn: string }>('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  getProfile: async () => {
    return fetchData<{ user: User }>('/auth/profile');
  },

  updateProfile: async (userId: string, data: any) => {
    return fetchData<{ user: User }>(`/auth/profile/${userId}`, {
      method: 'PUT',
      body: data,
    });
  },
};

// Social Media API
export const socialAPI = {
  getAccounts: async (): Promise<{ accounts: SocialAccount[] }> => {
    return fetchData<{ accounts: SocialAccount[] }>('/social/accounts');
  },

  connectAccount: async (platform: string, credentials: any) => {
    return fetchData<{ message: string }>('/social/connect', {
      method: 'POST',
      body: { platform, username: credentials.username, accessToken: credentials.accessToken || 'demo-token-123' },
    });
  },

  disconnectAccount: async (platform: string) => {
    return fetchData<{ message: string }>(`/social/disconnect/${platform}`, {
      method: 'DELETE',
    });
  },

  refreshAccounts: async () => {
    return fetchData<{ message: string }>('/social/refresh', {
      method: 'POST',
    });
  },
};

// Content API
export const contentAPI = {
  generateIdeas: async (): Promise<{ ideas: ContentIdea[] }> => {
    return fetchData<{ ideas: ContentIdea[] }>('/content/generate', {
      method: 'POST',
    });
  },

  getIdeas: async (): Promise<{ ideas: ContentIdea[] }> => {
    return fetchData<{ ideas: ContentIdea[] }>('/content/ideas');
  },

  publishNow: async (contentId: string, platforms: string[]) => {
    return fetchData<{ message: string }>('/content/publish', {
      method: 'POST',
      body: { contentId, platforms },
    });
  },

  schedulePost: async (contentId: string, scheduledDate: Date, platforms: string[]) => {
    return fetchData<{ message: string }>('/content/schedule', {
      method: 'POST',
      body: { contentId, scheduledDate, platforms },
    });
  },

  getScheduledPosts: async (): Promise<{ posts: ScheduledPost[] }> => {
    return fetchData<{ posts: ScheduledPost[] }>('/content/scheduled');
  },
};

// No default export needed as all APIs are named exports
