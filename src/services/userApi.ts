import { LoginCredentials, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface RequestOptions extends RequestInit {
  token?: string;
  body?: any;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

async function fetchData<T>(url: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  const authToken = localStorage.getItem('token');
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: json.message || response.statusText,
      };
    }

    return {
      success: true,
      message: json.message || 'Operación exitosa',
      data: json.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Error de red o inesperado',
    };
  }
}


export const userApi = {
  getProfile: async () => {
    return fetchData<{ data: { user: User } }>('/user/me');
  },

  updateProfile: async (data: Partial<User>): Promise<ApiResponse<{ user: User }>> => {
  return fetchData<{ user: User }>('/user/me', {
    method: 'PUT',
    body: data,
  });
},
 login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User }>> => {
    return fetchData<{ user: User }>('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  updateUserPreferences: async (preferences: { selectedAgent: string }) => {
    return fetchData<any>('/user/preferences', {
      method: 'PUT',
      body: preferences,
    });
  },
};
