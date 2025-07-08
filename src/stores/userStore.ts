import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LoginCredentials, ProfileData } from '../types';

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (data: ProfileData) => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: false,
      error: null,

      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          // Mock login - in real app, this would call your auth API
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const mockUser: User = {
            id: '1',
            name: 'John Doe',
            email: credentials.email,
            businessInfo: {
              name: 'Digital Marketing Agency',
              industry: 'Marketing',
              description: 'We help businesses grow their online presence',
              bio: 'Expert digital marketing solutions for modern businesses',
              targetAudience: 'Small to medium businesses'
            },
            preferences: {
              publishingDays: ['Monday', 'Wednesday', 'Friday'],
              publishingTime: '09:00',
              contentTypes: ['educational', 'promotional']
            },
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          set({ user: mockUser, loading: false });
        } catch (error) {
          set({ error: 'Login failed', loading: false });
        }
      },

      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const newUser: User = {
            id: Date.now().toString(),
            name: userData.name || '',
            email: userData.email || '',
            businessInfo: userData.businessInfo || {
              name: '',
              industry: '',
              description: '',
              bio: '',
              targetAudience: ''
            },
            preferences: userData.preferences || {
              publishingDays: [],
              publishingTime: '09:00',
              contentTypes: []
            },
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          set({ user: newUser, loading: false });
        } catch (error) {
          set({ error: 'Registration failed', loading: false });
        }
      },

      logout: () => {
        set({ user: null, error: null });
      },

      updateProfile: async (data) => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const currentUser = get().user;
          if (currentUser) {
            const updatedUser: User = {
              ...currentUser,
              ...data,
              updatedAt: new Date()
            };
            set({ user: updatedUser, loading: false });
          }
        } catch (error) {
          set({ error: 'Profile update failed', loading: false });
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ user: state.user })
    }
  )
);