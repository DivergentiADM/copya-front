import { create } from 'zustand';
import { agentAPI } from '../services/api';
import { Agent } from '../types';

interface AgentStore {
  agents: Agent[];
  selectedAgent: Agent | null;
  loading: boolean;
  fetchAgents: () => Promise<void>;
  selectAgent: (agentId: string) => Promise<void>;
}

export const useAgentStore = create<AgentStore>((set) => ({
  agents: [],
  selectedAgent: null,
  loading: false,
  fetchAgents: async () => {
    set({ loading: true });
    try {
      const response = await agentAPI.getAgents();
      set({ agents: response.data || [] });
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      set({ loading: false });
    }
  },
  selectAgent: async (agentId: string) => {
    set({ loading: true });
    try {
      await agentAPI.updateUserPreferences({ selectedAgent: agentId });
      // Optimistically update the selected agent in the store
      set((state) => ({
        selectedAgent: state.agents.find((agent) => agent.id === agentId) || null,
      }));
    } catch (error) {
      console.error('Error selecting agent:', error);
    } finally {
      set({ loading: false });
    }
  },
}));
