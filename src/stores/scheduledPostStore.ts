import { create } from 'zustand';
import { Post } from '../types/post';
import {
  getScheduledPosts,
  createScheduledPost,
  updateScheduledPost,
  deleteScheduledPost,
} from '../services/scheduledPostApi';

interface ScheduledPostStore {
  posts: Post[];
  loading: boolean;
  fetchScheduledPosts: () => Promise<void>;
  addPost: (post: Partial<Post>) => Promise<void>;
  updatePost: (id: string, updates: Partial<Post>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
}

export const useScheduledPostStore = create<ScheduledPostStore>((set, get) => ({
  posts: [],
  loading: false,

  fetchScheduledPosts: async () => {
    set({ loading: true });
    try {
      const posts = await getScheduledPosts();
      set({ posts, loading: false });
    } catch (error) {
      console.error('Error fetching scheduled posts:', error);
      set({ loading: false });
    }
  },

  addPost: async (post) => {
    try {
      await createScheduledPost(post);
      await get().fetchScheduledPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  },

  updatePost: async (id, updates) => {
    try {
      const updatedPost = await updateScheduledPost(id, updates);
      set((state) => ({
        posts: state.posts.map((post) => (post._id === id ? updatedPost : post)),
      }));
    } catch (error) {
      console.error('Error updating post:', error);
    }
  },

  deletePost: async (id) => {
    try {
      await deleteScheduledPost(id);
      set((state) => ({ posts: state.posts.filter((post) => post._id !== id) }));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  },
}));
