import { LoginCredentials, User } from '../types';
import { ApiResponse } from '@/types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface RequestOptions extends RequestInit {
  token?: string;
  body?: any;
}

async function fetchData<T>(url: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const authToken = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`;
  if (options.token) headers['Authorization'] = `Bearer ${options.token}`;

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    // Intentar parsear JSON (o fallback a {})
    const json = await response.json().catch(() => ({}));

    
    if (!response.ok) {
      return { success: false, message: json.message || response.statusText };
    }
    return {
      success: true,
      message: json.message || 'Operación exitosa',
      data: json.data,
    };
  } catch (error: any) {
    return { success: false, message: error.message || 'Error de red o inesperado' };
  }
}

export const authAPI = {
  setAuthToken: (token: string | null) => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  },
  removeAuthToken: () => localStorage.removeItem('token'),

  // login y register apuntan a /firebase/authenticate
  login: (credentials: LoginCredentials) =>
    fetchData<{ user: User; token: string; expiresIn: string; needsProfileCompletion?: boolean }>(
      '/firebase/authenticate',
      { method: 'POST', body: credentials }
    ),

  register: (userData: Partial<User>) =>
    fetchData<{ user: User; token: string; expiresIn: string; needsProfileCompletion?: boolean }>(
      '/firebase/authenticate',
      { method: 'POST', body: userData }
    ),

  // firebaseLogin hace lo mismo que login/register, pero inyectando idToken
  firebaseLogin: (
    idToken: string,
    userData?: Partial<User>
  ) =>
    fetchData<{ user: User; token: string; expiresIn: string; needsProfileCompletion?: boolean }>(
      '/firebase/authenticate',
      { method: 'POST', body: userData, token: idToken }
    ),
};
