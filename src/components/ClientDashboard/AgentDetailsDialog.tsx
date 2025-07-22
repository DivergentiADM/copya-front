import React from 'react';
import { Agent } from '../../types';
import { X, Sparkles, MessageSquare, Target, Palette } from 'lucide-react';

interface AgentDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  agents: Agent[];
  selectedAgent: Agent | null;
  onSelectAgent: (agentId: string) => void;
  loading?: boolean;
}

const AgentDetailsDialog: React.FC<AgentDetailsDialogProps> = ({
  isOpen,
  onClose,
  agents,
  selectedAgent,
  onSelectAgent,
  loading
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Seleccionar Agente</h2>
            <p className="text-sm text-gray-600 mt-1">
              Elige el agente que mejor represente tu marca y estilo de comunicación
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Selected Agent Preview */}
        {selectedAgent && (
          <div className="bg-purple-50 p-6 border-b border-purple-100">
            <div className="flex items-center">
              <img
                src={selectedAgent.avatar}
                alt={selectedAgent.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-lg"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-purple-900">{selectedAgent.name}</h3>
                <p className="text-sm text-purple-700">{selectedAgent.personality}</p>
                <p className="text-xs text-purple-600 mt-1">Agente actualmente seleccionado</p>
              </div>
            </div>
          </div>
        )}

        {/* Agents Grid */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : agents.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No hay agentes disponibles</h3>
              <p className="text-gray-500">Contacta al administrador para crear agentes para tu cuenta.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                    selectedAgent?.id === agent.id
                      ? 'border-purple-500 bg-purple-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }`}
                  onClick={() => onSelectAgent(agent.id)}
                >
                  {/* Selection indicator */}
                  {selectedAgent?.id === agent.id && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}

                  {/* Avatar and Basic Info */}
                  <div className="flex items-start space-x-4">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{agent.name}</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        <Sparkles className="w-3 h-3 mr-1" />
                        {agent.personality}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mt-4 leading-relaxed">{agent.description}</p>

                  {/* Features */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-gray-500">
                      <Target className="w-4 h-4 mr-2 text-purple-500" />
                      <span>Especializado en contenido para redes sociales</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Palette className="w-4 h-4 mr-2 text-purple-500" />
                      <span>Adaptable al tono de tu marca</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <MessageSquare className="w-4 h-4 mr-2 text-purple-500" />
                      <span>Optimización automática por plataforma</span>
                    </div>
                  </div>

                  {/* Selection Hint */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className={`text-xs font-medium ${
                      selectedAgent?.id === agent.id ? 'text-purple-600' : 'text-gray-400'
                    }`}>
                      {selectedAgent?.id === agent.id ? 'Agente seleccionado' : 'Click para seleccionar'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Confirmar selección
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDetailsDialog;