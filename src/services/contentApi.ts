// src/api/contentIdeas.ts
import { ContentIdea } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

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
    body: options.body != null ? JSON.stringify(options.body) : undefined,
  });

  if (!response) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || 'Something went wrong');
  }

  if (response.status === 204) {
    // No Content
    return {} as T;
  }

  const responseData = await response.json();
  // Algunas APIs devuelven { data: ... }, otras directamente el objeto
  return (responseData.data ?? responseData) as T;
}

// Genera nuevas ideas de post (IA)
export const generateIdeas = async (topic: string, proveedor:string): Promise<ContentIdea[]> => {
  const response = await fetchData<{ ideas: ContentIdea[] }>('/content/ideas/generate', {
    method: 'POST',
    body: { topic, proveedor },
  });
   return response?.ideas ?? [];
};

// Obtener todas las ideas de contenido con paginación y filtros
export const getIdeas = async (params: {
  page?: number;
  limit?: number;
  searchTerm?: string;
  startDate?: string;
  endDate?: string;

}): Promise<{ ideas: ContentIdea[]; total: number }> => {
  const query = new URLSearchParams();
  if (params.page != null) query.append('page', params.page.toString());
  if (params.limit != null) query.append('limit', params.limit.toString());
  if (params.searchTerm) query.append('search', params.searchTerm);
  if (params.startDate) query.append('startDate', params.startDate);
  if (params.endDate) query.append('endDate', params.endDate);
  
  return fetchData<{ ideas: ContentIdea[]; total: number }>(`/content/ideas?${query.toString()}`);
};



// Actualizar una idea de contenido
export const updateContentIdea = async (id: string, updates: Partial<ContentIdea>): Promise<ContentIdea> => {
  return fetchData<ContentIdea>(`/content/ideas/${id}`, {
    method: 'PUT',
    body: updates,
  });
};

// Eliminar una idea de contenido
export const deleteContentIdea = async (id: string): Promise<{ message: string }> => {
  return fetchData<{ message: string }>(`/content/ideas/${id}`, {
    method: 'DELETE',
  });
};

// Duplicar una idea de contenido
export const duplicateContentIdea = async (id: string, publishAt?: string): Promise<ContentIdea> => {
  return fetchData<ContentIdea>(`/content/ideas/${id}/duplicate`, {
    method: 'POST',
    body: publishAt ? { publishAt } : undefined,
  });
};

// Generar imagen para una idea de contenido
export const generateIdeaImage = async (ideaId: string): Promise<{ url: string }> => {
  return fetchData<{ url: string }>(`/content/ideas/${ideaId}/generate-image`, {
    method: 'POST',
  });
};

// Optimizar idea de contenido para plataforma específica
export const optimizeIdea = async (
  ideaId: string,
  platform: string = 'instagram'
): Promise<{ text: string; hashtags: string[]; callToAction: string }> => {
  return fetchData<{ text: string; hashtags: string[]; callToAction: string }>(
    `/content/ideas/${ideaId}/optimize`,
    {
      method: 'POST',
      body: { platform },
    }
  );
};
