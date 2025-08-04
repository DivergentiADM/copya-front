import { create } from 'zustand';
import { ContentIdea } from '../types/content';
import {
  getIdeas,
  updateContentIdea,
  deleteContentIdea, // ✅ faltaba
  duplicateContentIdea, // ✅ faltaba
  generateIdeas
} from '../services/contentApi';


interface ContentStore {
  ideas: ContentIdea[];
  loading: boolean;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  fetchIdeas: (params?: {
    page?: number;
    limit?: number;
    searchTerm?: string;
    startDate?: string;
    endDate?: string;
  }) => Promise<void>;
  addIdea: (topic: string,proveedor: string) => Promise<void>;
  updateIdea: (id: string, updates: Partial<ContentIdea>) => Promise<void>;
  deleteIdea: (id: string) => Promise<void>;
  duplicateIdea: (id: string) => Promise<void>; // ✅ faltaba
}

export const useContentStore = create<ContentStore>((set, get) => ({
  ideas: [],
  loading: false,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },

  fetchIdeas: async (params) => {
    set({ loading: true });
    try {
      const response = await getIdeas(params);
      set({
        ideas: response.ideas,
        pagination: {
          currentPage: response.currentPage,
          totalPages: response.totalPages,
          totalCount: response.totalCount,
          hasNextPage: response.hasNextPage,
          hasPrevPage: response.hasPrevPage,
        },
      });
    } catch (error) {
      console.error('Error fetching content ideas:', error);
    } finally {
      set({ loading: false });
    }
  },

  addIdea: async (topic,provedor) => {
    try {
      const response = await generateIdeas(topic,provedor);
      console.log(response);
      
    } catch (error) {
      console.error('Error creating idea:', error);
    }
  },

  updateIdea: async (id, updates) => {
    try {
      const updatedIdea = await updateContentIdea(id, updates);
      set((state) => ({
        ideas: state.ideas.map((idea) =>
          idea._id === id ? updatedIdea : idea
        ),
      }));
    } catch (error) {
      console.error('Error updating idea:', error);
    }
  },

  deleteIdea: async (id) => {
    try {
      await deleteContentIdea(id);
      set((state) => ({
        ideas: state.ideas.filter((idea) => idea._id !== id),
      }));
    } catch (error) {
      console.error('Error deleting idea:', error);
    }
  },

  duplicateIdea: async (id) => {
    try {
      await duplicateContentIdea(id);
      await get().fetchIdeas(); // ✅ falta el await
    } catch (error) {
      console.error('Error duplicating idea:', error);
    }
  },
}));
