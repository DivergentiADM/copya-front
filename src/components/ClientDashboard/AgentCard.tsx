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
      className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 transform hover:scale-105 ${
        isSelected 
          ? 'border-primary-500 bg-primary-50 shadow-lg' 
          : 'border-border bg-surface-50 hover:border-primary-300 hover:shadow-md'
      }`}
      onClick={() => onSelect(agent.id || agent._id)}
    >
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
      
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <img 
            src={agent.avatar} 
            alt={agent.name} 
            className="w-20 h-20 rounded-full object-cover border-4 border-surface-50 shadow-lg"
          />
          <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-surface-50 ${
            isSelected ? 'bg-primary-500' : 'bg-neutral-300'
          }`} />
        </div>
      </div>
      
      {/* Agent Info */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-text-primary mb-1">{agent.name}</h3>
        <p className="text-sm text-text-secondary mb-3 leading-relaxed">{agent.description}</p>
        
        {/* Personality tag */}
        <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium">
          {agent.personality}
        </span>
      </div>
      
      {/* Selection hint */}
      <div className="mt-4 text-center">
        <span className={`text-xs font-medium ${
          isSelected ? 'text-primary-600' : 'text-text-tertiary'
        }`}>
          {isSelected ? 'Agente seleccionado' : 'Click para seleccionar'}
        </span>
      </div>
    </div>
  );
};

export default AgentCard;
