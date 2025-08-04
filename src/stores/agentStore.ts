import { create } from 'zustand';
import { getAgents, updateAgent } from '../services/agentApi';
import { Agent } from '../types/agent';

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
      const agents = await getAgents();
      set({ agents });
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      set({ loading: false });
    }
  },
  selectAgent: async (agentId: string) => {
    set({ loading: true });
    try {
      // This should be a call to update the user's selected agent
      // For now, we'll just update the state
      set((state) => ({
        selectedAgent: state.agents.find((agent) => agent._id === agentId) || null,
      }));
    } catch (error) {
      console.error('Error selecting agent:', error);
    } finally {
      set({ loading: false });
    }
  },
}));
