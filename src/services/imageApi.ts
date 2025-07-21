import { api } from './api';

export interface ImageGenerationResponse {
  success: boolean;
  message: string;
  data: {
    imageUrl: string;
    generationTime: number;
    estimatedDownloadTime: {
      seconds: number;
      message: string;
    };
    revisedPrompt?: string;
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
  async generateImage(contentId: string): Promise<ImageGenerationResponse> {
    const response = await api.post(`/images/generate/${contentId}`);
    return response.data;
  },

  async getImageStatus(contentId: string): Promise<ImageStatusResponse> {
    const response = await api.get(`/images/status/${contentId}`);
    return response.data;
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