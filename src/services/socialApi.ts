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
    credentials: 'include',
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

export const getSocialAccounts = async () => {
  return fetchData<any>('/social/accounts');
};

export const initiateSocialConnection = async (platform: string) => {
  return fetchData<any>(`/social/connect/${platform}/initiate`);
};

export const connectSocialAccount = async (platform: string, credentials: any = {}) => {
  return fetchData<any>(`/social/connect/${platform}`, {
    method: 'POST',
    body: credentials,
  });
};

export const disconnectSocialAccount = async (platform: string) => {
  return fetchData<any>(`/social/disconnect/${platform}`, {
    method: 'DELETE',
  });
};