import { LoginCredentials, User, SocialAccount, ContentIdea, ScheduledPost } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface RequestOptions extends RequestInit {
  token?: string;
  body?: any; 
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
 const data = await response.json();
  
  
  return data;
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
  generateIdeas: async (topic: string): Promise<{ ideas: ContentIdea[] }> => {
    return fetchData<{ ideas: ContentIdea[] }>('/content/generate', {
      method: 'POST',
      body: { topic } // <-- Enviamos el tema
    });
  },

  generateImage: async (ideaId: string): Promise<{ idea: ContentIdea }> => {
    return fetchData<{ idea: ContentIdea }>(`/content/ideas/${ideaId}/generate-image`, {
      method: 'POST',
    });
  },

  getIdeas: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
    category?: string;
  }): Promise<{
    ideas: ContentIdea[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalCount: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
      limit: number;
    };
  }> => {
  const queryParams = new URLSearchParams();
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      // Se mantiene tu lógica, que es correcta
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });
  }
  
  const url = `/content/ideas${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  
  // --- INICIO DE LA CORRECCIÓN ---

  // 1. Esperamos a que la promesa de fetchData se resuelva
  const response = await fetchData(url); 

  // 2. Verificamos si la respuesta fue exitosa y contiene la propiedad 'data'
  if (response && response.success && response.data) {
    // 3. Devolvemos únicamente la propiedad 'data', que coincide con el tipo de retorno de la función
    return response.data;
  } else {
    // 4. En caso de error, lanzamos una excepción o devolvemos un estado vacío
    // Esto previene errores en los componentes que esperan 'ideas' y 'pagination'
    console.error("Error al obtener las ideas o la respuesta no tiene el formato esperado:", response);
    return {
      ideas: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalCount: 0,
        hasNextPage: false,
        hasPrevPage: false,
        limit: params?.limit || 10
      }
    };
  }
  // --- FIN DE LA CORRECCIÓN ---
},

  publishNow: async (contentId: string, platforms: string[]) => {
    return fetchData<{ message: string }>('/content/ideas/publish', {
      method: 'POST',
      body: { contentId, platforms }
    });
  },

  schedulePost: async (contentId: string, scheduledDate: Date, platforms: string[]) => {
    return fetchData<{ message: string }>('/content/ideas/schedule', {
      method: 'POST',
      body: { contentId, scheduledDate, platforms }
    });
  },

  getScheduledPosts: async (): Promise<{ posts: ScheduledPost[] }> => {
    return fetchData<{ posts: ScheduledPost[] }>('/content/ideas/scheduled');
  },

  regenerateIdea: async (ideaId: string): Promise<{ idea: ContentIdea }> => {
    return fetchData<{ idea: ContentIdea }>(`/content/ideas/${ideaId}/regenerate`, {
      method: 'POST',
    });
  },
  saveSelectedIdeas: async (ideaIds: string[]): Promise<{ message: string }> => {
    return fetchData<{ message: string }>('/content/ideas/save', {
      method: 'POST',
      body: { ideaIds }
    });
  },
  updateIdea: async (ideaId: string, data: Partial<ContentIdea>): Promise<{ idea: ContentIdea }> => {
    return fetchData<{ idea: ContentIdea }>(`/content/ideas/${ideaId}`, {
      method: 'PUT',
      body: data,
    });
  },
  uploadCustomImage: async (ideaId: string, formData: FormData): Promise<{ idea: ContentIdea;  }> => {
 
 
    const result = await fetchData<{ idea: ContentIdea }>(`/content/ideas/${ideaId}/upload-image`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${authToken}`,
        // No Content-Type header needed for FormData
      },
    });

    return { idea: result.idea };
  }
};

// Agent API
export const agentAPI = {
  getAgents: async () => {
    return fetchData<any[]>('/agents');
  },

  updateUserPreferences: async (preferences: { selectedAgent: string }) => {
    return fetchData<any>('/user/preferences', {
      method: 'PUT',
      body: preferences,
    });
  },
};

// Storytelling API
export const storytellingAPI = {
  generateVideoStory: async (params: {
    content: string;
    platform: string;
    format: string;
    duration: number;
    lighting: string;
    style: string;
    targetAudience?: string;
    businessContext?: any;
  }) => {
    return fetchData<{ videoStory: any; storytellingId: string }>('/storytelling/generate-video', {
      method: 'POST',
      body: params,
    });
  },

  getVideoFormats: async () => {
    return fetchData<{ formats: any; availablePlatforms: string[] }>('/storytelling/formats');
  },

  getLightingStyles: async () => {
    return fetchData<{ lightingStyles: any; availableStyles: string[] }>('/storytelling/lighting');
  },

  getCameraMovements: async () => {
    return fetchData<{ cameraMovements: any; availableMovements: string[] }>('/storytelling/camera-movements');
  },

  estimateProduction: async (params: {
    storyboard: any[];
    lighting: string;
    style: string;
  }) => {
    return fetchData<{ estimation: any }>('/storytelling/estimate-production', {
      method: 'POST',
      body: params,
    });
  },
};

// Default export for backward compatibility
const api = {
  auth: authAPI,
  social: socialAPI,
  content: contentAPI,
  agent: agentAPI,
  storytelling: storytellingAPI,
  get: (url: string) => fetchData(url),
  post: (url: string, data?: any) => fetchData(url, { method: 'POST', body: data }),
  put: (url: string, data?: any) => fetchData(url, { method: 'PUT', body: data }),
  delete: (url: string) => fetchData(url, { method: 'DELETE' }),
};

export default api;

