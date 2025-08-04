// src/services/scheduledPostService.ts
import { Post } from '../types/post';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface RequestOptions extends RequestInit {
  body?: any;
}

async function fetchData<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const authToken = localStorage.getItem('token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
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

  if (response.status === 204) {
    return {} as T;
  }

  const responseData = await response.json();

  return responseData.data;
}



const BASE_ENDPOINT = `/posts/scheduled`;

export const getScheduledPosts = async (): Promise<Post[]> => {
  return fetchData<Post[]>(BASE_ENDPOINT);
};

export const createScheduledPost = async (post: Partial<Post>): Promise<Post> => {
  return fetchData<Post>(BASE_ENDPOINT, {
    method: 'POST',
    body: post,
  });
};

export const updateScheduledPost = async (id: string, updates: Partial<Post>): Promise<Post> => {
  return fetchData<Post>(`${BASE_ENDPOINT}/${id}`, {
    method: 'PUT',
    body: updates,
  });
};

export const deleteScheduledPost = async (id: string): Promise<void> => {
  await fetchData<void>(`${BASE_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });
};
