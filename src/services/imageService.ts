export interface GenerateImageRequest {
  provider: 'gemini' | 'openai';
  userId: string;
  topic: string;
  aspectRatio: string;
  tags?: string[];
}

export interface GenerateImageResponse {
  message: string;
  imageId: string;
  imageUrl: string;
  topic: string;
  aspectRatio: string;
}

export class ImageService {
  private static API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

  static async generateImage(request: GenerateImageRequest): Promise<GenerateImageResponse> {
    const response = await fetch(`${this.API_BASE}/imagen/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Error al generar imagen');
    }

    return response.json();
  }

  static async getUserImages(userId: string) {
    const response = await fetch(`${this.API_BASE}/api/imagen/user/${userId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!response.ok) {
      throw new Error('Error al obtener imágenes');
    }

    return response.json();
  }

  static async deleteImage(imageId: string) {
    const response = await fetch(`${this.API_BASE}/api/imagen/${imageId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!response.ok) {
      throw new Error('Error al eliminar imagen');
    }

    return response.json();
  }
}