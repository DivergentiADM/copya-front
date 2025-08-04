import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/authApi';
import { LoginCredentials } from '../types';
import {  UserProfile } from '../types/user';
import type { ApiResponse } from '@/types/api';
import { auth, googleProvider } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  getAuth,
} from "firebase/auth";
import { useUserStore } from './userStore';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  success: string | null;

  login: (
    credentials: LoginCredentials
  ) => Promise<ApiResponse<{ user: UserProfile; token: string; expiresIn: string; needsProfileCompletion?: boolean }>>;

  register: (
    userData: Partial<UserProfile>
  ) => Promise<ApiResponse<{ user: UserProfile; token: string; expiresIn: string; needsProfileCompletion?: boolean }>>;

  signInWithGoogle: () => Promise<ApiResponse<{ user: UserProfile; token: string; expiresIn: string; needsProfileCompletion?: boolean }>>;

  logout: () => void;
  clearError: () => void;
}

const handleAuthSuccess = async (token: string, needsProfileCompletion?: boolean) => {
  localStorage.setItem('token', token);
  authAPI.setAuthToken(token);
  useUserStore.getState().fetchUserProfile();
  if (needsProfileCompletion) {
    window.location.href = '/welcome';
  }
};

const handleAuthError = (error: any, set: any) => {
  console.error("Authentication error:", error);
  const errorMessage = error.response?.data?.message || error.message || 'An unknown error occurred';
  set({ error: errorMessage, loading: false });
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
      success: null,

      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const userCredential = await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
          const idToken = await userCredential.user.getIdToken();

          const response = await authAPI.firebaseLogin(idToken, { email: credentials.email });
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Error al autenticar con el servidor');
          }

          const { token, needsProfileCompletion } = response.data;
          await handleAuthSuccess(token, needsProfileCompletion);
          set({ token, isAuthenticated: true, loading: false });

          return response;  // <— aquí devolvemos el ApiResponse

        } catch (error: any) {
          handleAuthError(error, set);
          return { success: false, message: error.message } as ApiResponse<any>;
        }
      },

      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, userData.email!, userData.password!);
          const idToken = await userCredential.user.getIdToken();
          const response = await authAPI.firebaseLogin(idToken, userData);

          if (!response.success || !response.data) {
            throw new Error(response.message || 'Error al registrar usuario');
          }

          const { token, needsProfileCompletion } = response.data;
          await handleAuthSuccess(token, needsProfileCompletion);
          set({ token, isAuthenticated: true, loading: false });

          return response;

        } catch (error: any) {
          handleAuthError(error, set);
          return { success: false, message: error.message } as ApiResponse<any>;
        }
      },

      signInWithGoogle: async () => {
        set({ loading: true, error: null });
        try {
          const userCredential = await signInWithPopup(auth, googleProvider);
          const idToken = await userCredential.user.getIdToken();
          const userDataFromGoogle: Partial<UserProfile> = {
            name: userCredential.user.displayName || undefined,
            email: userCredential.user.email || undefined,
            profilePicture: userCredential.user.photoURL || undefined,
          };

          const response = await authAPI.firebaseLogin(idToken, userDataFromGoogle);
          if (!response.success || !response.data) {
            throw new Error(response.message || 'Error al iniciar con Google');
          }

          const { token, needsProfileCompletion } = response.data;
          await handleAuthSuccess(token, needsProfileCompletion);
          set({ token, isAuthenticated: true, loading: false });

          return response;

        } catch (error: any) {
          handleAuthError(error, set);
          return { success: false, message: error.message } as ApiResponse<any>;
        }
      },

      logout: () => {
        set({ loading: true });
        signOut(getAuth())
          .catch(err => console.error("Error signing out:", err))
          .finally(() => {
            localStorage.removeItem('token');
            authAPI.setAuthToken(null);
            useUserStore.setState({ user: null });
            set({ token: null, isAuthenticated: false, loading: false });
          });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
