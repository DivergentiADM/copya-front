import React, { useEffect } from 'react';
import { useAgentStore } from '../../stores/agentStore';
import AgentCard from './AgentCard';

const AgentSelection: React.FC = () => {
  const { agents, selectedAgent, loading, fetchAgents, selectAgent } = useAgentStore();

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (agents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No hay agentes disponibles</h3>
        <p className="text-gray-500">Contacta al administrador para crear agentes para tu cuenta.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Selecciona tu Agente</h2>
        <p className="text-gray-600">Elige el agente que mejor represente tu marca y estilo de comunicación</p>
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
              <p className="text-sm font-medium text-purple-900">Agente seleccionado</p>
              <p className="text-sm text-purple-700">{selectedAgent.name} - {selectedAgent.personality}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            isSelected={selectedAgent?.id === agent.id}
            onSelect={selectAgent}
          />
        ))}
      </div>
    </div>
  );
};

export default AgentSelection;
