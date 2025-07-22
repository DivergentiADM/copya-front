import { create } from 'zustand';
import { ContentIdea, ScheduledPost } from '../types';
import { contentAPI } from '../services/api';

interface ContentState {
  ideas: ContentIdea[];
  scheduledPosts: ScheduledPost[];
  loading: boolean;
  error: string | null;
  generateIdeas: () => Promise<void>;
  fetchIdeas: () => Promise<void>;
  selectIdea: (id: string) => void;
  publishNow: (id: string, platforms: string[]) => Promise<void>;
  schedulePost: (id: string, date: Date, platforms: string[]) => Promise<void>;
  fetchScheduledPosts: () => Promise<void>;
  clearError: () => void;
}


export const useContentStore = create<ContentState>((set, get) => ({
  ideas: [],
  scheduledPosts: [],
  loading: false,
  error: null,

  generateIdeas: async () => {
    set({ loading: true, error: null });
    try {
      const response = await contentAPI.generateIdeas('');
      set({ ideas: response.ideas, loading: false });
    } catch (error) {
      set({ error: 'Failed to generate content ideas', loading: false });
    }
  },

  fetchIdeas: async () => {
    set({ loading: true, error: null });
    try {
      const response = await contentAPI.getIdeas();
      set({ ideas: response.ideas, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch content ideas', loading: false });
    }
  },

  selectIdea: (id) => {
    const currentIdeas = get().ideas;
    const updatedIdeas = currentIdeas.map(idea => 
      idea._id === id ? { ...idea, isUsed: true } : idea
    );
    set({ ideas: updatedIdeas });
  },

  fetchScheduledPosts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await contentAPI.getScheduledPosts();
      set({ scheduledPosts: response.posts, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch scheduled posts', loading: false });
    }
  },

  publishNow: async (id, platforms) => {
    set({ loading: true, error: null });
    try {
      await contentAPI.publishNow(id, platforms);
      
      // Refresh data after publishing
      await get().fetchIdeas();
      await get().fetchScheduledPosts();
      set({ loading: false });
      
      // Mark idea as used
      get().selectIdea(id);
    } catch (error) {
      set({ error: 'Failed to publish content', loading: false });
    }
  },

  schedulePost: async (id, date, platforms) => {
    set({ loading: true, error: null });
    try {
      await contentAPI.schedulePost(id, date, platforms);
      
      // Refresh data after scheduling
      await get().fetchIdeas();
      await get().fetchScheduledPosts();
      set({ loading: false });
      
      // Mark idea as used
      get().selectIdea(id);
    } catch (error) {
      set({ error: 'Failed to schedule post', loading: false });
    }
  },

  clearError: () => set({ error: null })
}));