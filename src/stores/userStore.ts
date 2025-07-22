import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LoginCredentials, ProfileData } from '../types';
import { authAPI } from '../services/api';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: Partial<User>) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => void;
  updateProfile: (data: ProfileData) => Promise<void>;
  clearError: () => void;
}

const handleAuthSuccess = async (idToken: string, set: any, userData?: Partial<User>) => {
  console.log('🔑 Firebase login with token:', idToken.substring(0, 20) + '...');
  try {
    const response = await authAPI.firebaseLogin(idToken, userData);
    console.log('📥 Response from backend:', response);
    console.log(response);
    
    const { user, token, needsProfileCompletion } = response;
    
    localStorage.setItem('token', token);
    authAPI.setAuthToken(token);
    console.log('✅ User logged in:', { ...user, needsProfileCompletion });
    set({ user: { ...user, needsProfileCompletion, role: user.role || 'user' }, loading: false, error: null });
  } catch (error) {
    console.error('❌ Login error:', error);
    throw error;
  }
};

const handleAuthError = (error: any, set: any) => {
  console.error("Authentication error:", error);
  const errorMessage = error.response?.data?.message || error.message || 'An unknown error occurred';
  set({ error: errorMessage, loading: false });
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: false,
      error: null,

      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const auth = getAuth();
          const userCredential = await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
          const idToken = await userCredential.user.getIdToken();
          await handleAuthSuccess(idToken, set);
        } catch (error) {
          handleAuthError(error, set);
        }
      },

      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          const auth = getAuth();
          const userCredential = await createUserWithEmailAndPassword(auth, userData.email!, userData.password!);
          const idToken = await userCredential.user.getIdToken();
          await handleAuthSuccess(idToken, set, userData);
        } catch (error) {
          handleAuthError(error, set);
        }
      },

      signInWithGoogle: async () => {
        set({ loading: true, error: null });
        try {
          const auth = getAuth();
          const provider = new GoogleAuthProvider();
          const userCredential = await signInWithPopup(auth, provider);
          const idToken = await userCredential.user.getIdToken();
          
          const userDataFromGoogle: Partial<User> = {
            name: userCredential.user.displayName || undefined,
            email: userCredential.user.email || undefined,
            profilePicture: userCredential.user.photoURL || undefined,
            // You might want to add default businessInfo/preferences here if they are required for initial setup
          };

          await handleAuthSuccess(idToken, set, userDataFromGoogle);
        } catch (error) {
          handleAuthError(error, set);
        }
      },

      logout: async () => {
        set({ loading: true });
        try {
          const auth = getAuth();
          await signOut(auth);
        } catch (error) {
          console.error("Error signing out from Firebase:", error);
        } finally {
          localStorage.removeItem('token');
          set({ user: null, error: null, loading: false });
        }
      },

      updateProfile: async (data) => {
        set({ loading: true, error: null });
        try {
          if (!get().user?.id) {
            throw new Error("User ID not available for profile update.");
          }
          const response = await authAPI.updateProfile(get().user.id, data);
          set({ user: response.data.user, loading: false });
        } catch (error) {
          handleAuthError(error, set);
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