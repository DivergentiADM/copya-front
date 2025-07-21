import React from 'react';
import { Agent } from '../../types';

interface AgentCardProps {
  agent: Agent;
  isSelected: boolean;
  onSelect: (agentId: string) => void;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, isSelected, onSelect }) => {
  return (
    <div
      className={`p-4 border rounded-lg cursor-pointer ${isSelected ? 'border-blue-500' : 'border-gray-300'}`}
      onClick={() => onSelect(agent.id)}
    >
      <img src={agent.avatar} alt={agent.name} className="w-16 h-16 rounded-full mx-auto" />
      <h3 className="text-lg font-semibold text-center mt-2">{agent.name}</h3>
      <p className="text-sm text-gray-600 text-center">{agent.description}</p>
    </div>
  );
};

export default AgentCard;
