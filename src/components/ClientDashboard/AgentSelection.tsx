import React from 'react';
import { useAgentStore } from '../../stores/agentStore';
import AgentCard from './AgentCard';
import { toast } from 'sonner';

interface Agent {
  _id: string;
  id?: string;
  name: string;
  personality: string;
  avatar: string;
  description: string;
  communicationStyle?: {
    personality: string;
  };
}

interface AgentSelectionProps {
  agentes: Agent[];
}

const AgentSelection: React.FC<AgentSelectionProps> = ({ agentes }) => {
  const { 
    selectedAgent, 
    selectAgent 
  } = useAgentStore();


  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Selecciona tu Agente</h2>
        <p className="text-gray-600">
          Elige el agente que mejor represente tu marca y estilo de comunicación
        </p>
      </div>
      
      {selectedAgent && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center">
            <img 
              src={selectedAgent.avatar} 
              alt={selectedAgent.name} 
              className="w-12 h-12 rounded-full mr-3"
            />
            <div>
              <p className="text-sm font-medium text-purple-900">
                Agente seleccionado
              </p>
              <p className="text-sm text-purple-700">
                {selectedAgent.name} - {selectedAgent.communicationStyle?.personality || 'Personalidad definida'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agentes.map((agent) => {
          const agentId = agent._id || agent.id;
          return (
            <AgentCard
              key={agentId}
              agent={agent}
              isSelected={selectedAgent && (selectedAgent._id === agentId || selectedAgent.id === agentId)}
              onSelect={() => {
                selectAgent(agentId);
                toast.success(`Agente "${agent.name}" seleccionado`);
              }}
            />
          );
        })}
      </div>
      
      <div className="flex justify-center pt-4">
        <button
          onClick={() => {
            document.dispatchEvent(new CustomEvent('close-agent-selection'));
          }}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
        >
          Confirmar Selección
        </button>
      </div>
    </div>
  );
};

export default AgentSelection;