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

  return response.json();
}

export const storytellingAPI = {
  generateVideoStory: async (params: any) => {
    return fetchData<any>('/storytelling/generate', {
      method: 'POST',
      body: params,
    });
  },

  updateStory: async (id: string, updates: any) => {
    return fetchData<any>(`/storytelling/stories/${id}`, {
      method: 'PUT',
      body: updates,
    });
  },
  deleteStory: async (id: string) => {
    return fetchData<any>(`/storytelling/stories/${id}`, {
      method: 'DELETE',
    });
  },
};