import { Agent } from '../types/agent';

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


export const getAgents = async (): Promise<Agent[]> => {
  return fetchData<Agent[]>('/agents');
};

export const getAgent = async (id: string): Promise<Agent> => {
  return fetchData<Agent>(`/agents/${id}`);
};

export const createAgent = async (agent: Partial<Agent>): Promise<Agent> => {
  return fetchData<Agent>('/agents', {
    method: 'POST',
    body: agent,
  });
};

export const updateAgent = async (id: string, agent: Partial<Agent>): Promise<Agent> => {
  return fetchData<Agent>(`/agents/${id}`, {
    method: 'PUT',
    body: agent,
  });
};

export const deleteAgent = async (id: string): Promise<void> => {
  await fetchData<void>(`/agents/${id}`, {
    method: 'DELETE',
  });
};