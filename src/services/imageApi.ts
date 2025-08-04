import { ContentIdea } from '../types';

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

export interface ImageGenerationResponse {
  success: boolean;
  message: string;
  data: {
    idea: ContentIdea;
  };
}

export interface ImageStatusResponse {
  success: boolean;
  data: {
    hasGeneratedImage: boolean;
    imageData: any;
    expirationWarning: string | null;
  };
}

export const imageApi = {
  async generateImage(contentId: string): Promise<ContentIdea> {
    const response = await fetchData<ImageGenerationResponse>(`/images/generate/${contentId}`, {
      method: 'POST',
    });
    return response.data.idea;
  },

  async getImageStatus(contentId: string): Promise<ImageStatusResponse> {
    return fetchData<ImageStatusResponse>(`/images/status/${contentId}`);
  },

  async downloadImage(imageUrl: string, filename: string): Promise<void> {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading image:', error);
      throw new Error('Failed to download image');
    }
  }
};