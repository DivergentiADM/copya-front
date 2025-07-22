import React from 'react';
import { Agent } from '../../types';

interface SidebarAgentCardProps {
  agent: Agent | null;
  onOpenDialog: () => void;
  loading?: boolean;
}

const SidebarAgentCard: React.FC<SidebarAgentCardProps> = ({ agent, onOpenDialog, loading }) => {
  if (loading) {
    return (
      <div className="p-4 border-b border-gray-200">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="p-4 border-b border-gray-200">
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <p className="text-sm text-gray-500 mb-2">No hay agente seleccionado</p>
          <button
            onClick={onOpenDialog}
            className="text-xs text-purple-600 hover:text-purple-700 font-medium"
          >
            Seleccionar agente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={onOpenDialog}
    >
      <div className="flex items-center">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-purple-200"
        />
        <div className="ml-3 flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{agent.name}</p>
          <p className="text-xs text-gray-500 truncate">{agent.personality}</p>
          <p className="text-xs text-purple-600 font-medium mt-1">Cambiar agente →</p>
        </div>
      </div>
    </div>
  );
};

export default SidebarAgentCard;