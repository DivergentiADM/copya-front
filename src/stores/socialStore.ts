import { create } from 'zustand';
import { SocialAccount } from '../types';

interface SocialState {
  accounts: SocialAccount[];
  loading: boolean;
  error: string | null;
  connectAccount: (platform: string, credentials: any) => Promise<void>;
  disconnectAccount: (platform: string) => Promise<void>;
  refreshAccounts: () => Promise<void>;
  clearError: () => void;
}

export const useSocialStore = create<SocialState>((set, get) => ({
  accounts: [],
  loading: false,
  error: null,

  connectAccount: async (platform, credentials) => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newAccount: SocialAccount = {
        id: Date.now().toString(),
        userId: '1',
        platform: platform as SocialAccount['platform'],
        username: credentials.username || `user_${platform}`,
        isConnected: true,
        connectedAt: new Date(),
        lastSync: new Date(),
        followerCount: Math.floor(Math.random() * 10000) + 1000,
        profileImage: `https://ui-avatars.com/api/?name=${platform}&background=random`
      };
      
      const currentAccounts = get().accounts;
      set({ 
        accounts: [...currentAccounts.filter(acc => acc.platform !== platform), newAccount],
        loading: false 
      });
    } catch (error) {
      set({ error: `Failed to connect ${platform} account`, loading: false });
    }
  },

  disconnectAccount: async (platform) => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const currentAccounts = get().accounts;
      set({ 
        accounts: currentAccounts.filter(acc => acc.platform !== platform),
        loading: false 
      });
    } catch (error) {
      set({ error: `Failed to disconnect ${platform} account`, loading: false });
    }
  },

  refreshAccounts: async () => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const currentAccounts = get().accounts;
      const updatedAccounts = currentAccounts.map(account => ({
        ...account,
        lastSync: new Date(),
        followerCount: account.followerCount ? account.followerCount + Math.floor(Math.random() * 100) : undefined
      }));
      
      set({ accounts: updatedAccounts, loading: false });
    } catch (error) {
      set({ error: 'Failed to refresh accounts', loading: false });
    }
  },

  clearError: () => set({ error: null })
}));