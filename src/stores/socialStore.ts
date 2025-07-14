import { create } from 'zustand';
import { getSocialAccounts, connectSocialAccount, disconnectSocialAccount } from '../services/socialApi';

interface SocialAccount {
  id: string;
  userId: string;
  platform: 'instagram' | 'facebook' | 'linkedin';
  username: string;
  isConnected: boolean;
  connectedAt: Date;
  lastSync: Date;
  followerCount?: number;
  profileImage?: string;
}

interface SocialStore {
  accounts: SocialAccount[];
  loading: boolean;
  refreshAccounts: () => Promise<void>;
  connectAccount: (platform: string, credentials?: any) => Promise<void>;
  disconnectAccount: (platform: string) => Promise<void>;
}

export const useSocialStore = create<SocialStore>((set, get) => ({
  accounts: [],
  loading: false,

  refreshAccounts: async () => {
    set({ loading: true });
    try {
      const data = await getSocialAccounts();
      set({ accounts: data.accounts || [], loading: false });
    } catch (error) {
      console.error('Error al cargar cuentas:', error);
      set({ loading: false });
    }
  },

  connectAccount: async (platform, credentials = {}) => {
    try {
      await connectSocialAccount(platform, credentials);
      await get().refreshAccounts();
    } catch (error) {
      console.error(`Error conectando ${platform}:`, error);
    }
  },

  disconnectAccount: async (platform) => {
    try {
      await disconnectSocialAccount(platform);
      await get().refreshAccounts();
    } catch (error) {
      console.error(`Error desconectando ${platform}:`, error);
    }
  }
}));
