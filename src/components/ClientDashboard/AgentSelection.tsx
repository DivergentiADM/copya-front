import React, { useEffect } from 'react';
import { useAgentStore } from '../../stores/agentStore';
import AgentCard from './AgentCard';

const AgentSelection: React.FC = () => {
  const { agents, selectedAgent, loading, fetchAgents, selectAgent } = useAgentStore();

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  if (loading) {
    return <div>Loading agents...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          isSelected={selectedAgent?.id === agent.id}
          onSelect={selectAgent}
        />
      ))}
    </div>
  );
};

export default AgentSelection;
