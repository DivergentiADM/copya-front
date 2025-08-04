import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile } from '../types/user';
import { userApi } from '../services/userApi';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { authAPI } from '../services/authApi';
import { ApiResponse } from '@/types/api';

interface UserState {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  showWelcomeModal: boolean;
  fetchUserProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<ApiResponse<UserProfile>>;
  login: (credentials: { email: string; password: string }) => Promise<ApiResponse<{ user: UserProfile }>>;

  clearError: () => void;
  setToken: (token: string, expiresIn: string) => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => void;
  setShowWelcomeModal: (show: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,
      showWelcomeModal: false,

      fetchUserProfile: async () => {
        set({ loading: true, error: null });
        try {
          const response = await userApi.getProfile();
          if (response.success && response.data) {
            set({ user: response.data.user, loading: false });
          } else {
            set({ loading: false, error: response.message });
          }
        } catch (error: any) {
          const errorMessage = error.message || 'Error inesperado al cargar el perfil';
          set({ error: errorMessage, loading: false });
        }
      },

      updateProfile: async (data) => {
          set({ loading: true, error: null });
          try {
            const response = await userApi.updateProfile(data);

            if (response.success && response.data?.user) {
              set({
                user: response.data.user,
                loading: false,
                showWelcomeModal: data.needsProfileCompletion === false,
              });
            } else {
              set({ error: response.message || 'Error inesperado', loading: false });
            }

            return {
              success: response.success,
              message: response.message,
              data: response.data?.user,
            }; // ✅ Aquí retornas el ApiResponse<User>

          } catch (error: any) {
            const errorMessage = error.message || 'Error de red';
            set({ error: errorMessage, loading: false });
            return {
              success: false,
              message: errorMessage,
            };
          }
        },



      login: async (credentials) => {
        set({ loading: true, error: null });

        const response = await userApi.login(credentials);

        if (response.success && response.data?.user) {
          set({ user: response.data.user, loading: false });
        }
        else {
          set({ loading: false, error: response.message });
        }

        return response;
      },

      clearError: () => set({ error: null }),

      setToken: (token, expiresIn) => {
        set({ token });
        authAPI.setAuthToken(token);
      },

      signInWithGoogle: async () => {
        set({ loading: true, error: null });
        try {
          const result = await signInWithPopup(auth, googleProvider);
          const idToken = await result.user.getIdToken();
          const response = await authAPI.firebaseLogin(idToken);
          get().setToken(response.token, response.expiresIn);
          set({ user: response.user, loading: false });
        } catch (error: any) {
          const errorMessage = error.message || 'Error al iniciar sesión con Google';
          set({ error: errorMessage, loading: false });
        }
      },

      logout: () => {
        set({ user: null, token: null });
        authAPI.removeAuthToken();
      },

      setShowWelcomeModal: (show) => set({ showWelcomeModal: show }),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
