import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { storytellingAPI } from '../services/storytellingApi';

interface StorytellingState {
  stories: any[];
  currentStory: any | null;
  loading: boolean;
  error: string | null;
  videoFormats: any | null;
  lightingStyles: any | null;
  cameraMovements: any | null;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // API calls
  generateVideoStory: (params: any) => Promise<any>;
  loadVideoFormats: () => Promise<void>;
  loadLightingStyles: () => Promise<void>;
  loadCameraMovements: () => Promise<void>;
  loadUserStories: () => Promise<void>;
  saveStory: (story: any) => Promise<void>;
  updateStory: (id: string, updates: any) => Promise<void>;
  deleteStory: (id: string) => Promise<void>;
  
  // Local state
  setCurrentStory: (story: any | null) => void;
  clearError: () => void;
}

export const useStorytellingStore = create<StorytellingState>()(
  persist(
    (set, get) => ({
      stories: [],
      currentStory: null,
      loading: false,
      error: null,
      videoFormats: null,
      lightingStyles: null,
      cameraMovements: null,

      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      setCurrentStory: (story) => set({ currentStory: story }),
      clearError: () => set({ error: null }),

      generateVideoStory: async (params) => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.generateVideoStory(params);
                
          const newStory = {
            ...response,
            id: response.data.id,
            createdAt: new Date(),
            status: 'draft'
          };
          
          set((state) => ({
            stories: [newStory, ...state.stories],
            currentStory: newStory,
            loading: false
          }));
          
          return newStory;
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Error al generar el storytelling';
          set({ error: errorMessage, loading: false });
          throw error;
        }
      },

      loadVideoFormats: async () => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.getVideoFormats();
          set({ videoFormats: response.data, loading: false });
        } catch (error) {
          set({ error: 'Error al cargar formatos de video', loading: false });
        }
      },

      loadLightingStyles: async () => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.getLightingStyles();
          set({ lightingStyles: response.data, loading: false });
        } catch (error) {
          set({ error: 'Error al cargar estilos de iluminación', loading: false });
        }
      },

      loadCameraMovements: async () => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.getCameraMovements();
          set({ cameraMovements: response, loading: false });
        } catch (error) {
          set({ error: 'Error al cargar movimientos de cámara', loading: false });
        }
      },

      loadUserStories: async () => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.getUserStories();
          set({ stories: response.data.stories, loading: false });
        } catch (error) {
          set({ error: 'Error al cargar historias del usuario', loading: false });
        }
      },

      saveStory: async (story) => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.saveStory(story);
          set((state) => ({
            stories: [response.data.story, ...state.stories],
            loading: false
          }));
        } catch (error) {
          set({ error: 'Error al guardar la historia', loading: false });
        }
      },

      updateStory: async (id, updates) => {
        set({ loading: true, error: null });
        try {
          const response = await storytellingAPI.updateStory(id, updates);
          set((state) => ({
            stories: state.stories.map(story =>
              story.id === id ? response.data.story : story
            ),
            loading: false
          }));
        } catch (error) {
          set({ error: 'Error al actualizar la historia', loading: false });
        }
      },

      deleteStory: async (id) => {
        set({ loading: true, error: null });
        try {
          await storytellingAPI.deleteStory(id);
          set((state) => ({
            stories: state.stories.filter(story => story.id !== id),
            loading: false
          }));
        } catch (error) {
          set({ error: 'Error al eliminar la historia', loading: false });
        }
      }
    }),
    {
      name: 'storytelling-storage',
      partialize: (state) => ({
        stories: state.stories,
        videoFormats: state.videoFormats,
        lightingStyles: state.lightingStyles,
        cameraMovements: state.cameraMovements
      })
    }
  )
);