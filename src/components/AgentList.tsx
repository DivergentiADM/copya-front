import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Badge } from '@/components/ui/badge';
import Avatar from '@/components/ui/avatar';
import { Agent } from '@/types/agent';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArrowRight, Info, X } from 'lucide-react';

interface AgentsListProps {
  agents: Agent[];
}

const AgentsList: React.FC<AgentsListProps> = ({ agents }) => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openAgentDialog = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedAgent(null);
  };

  if (!agents.length) {
    return (
      <div className="text-center py-12">
        <Text  weight="medium" className="text-text-secondary">
          No hay agentes disponibles
        </Text>
      </div>
    );
  }

  return (
    <>
      {/* Grid de tarjetas - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:gap-6 py-6">
        {agents.map((agent) => (
          <Card 
            key={agent._id} 
            className="hover:shadow-lg transition-shadow duration-300 p-4 h-full flex flex-col cursor-pointer group"
            onClick={() => openAgentDialog(agent)}
          >
            <div className="flex flex-col gap-3 h-full">
              {/* Encabezado con avatar e info */}
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <Avatar
                    size="lg"
                    src={agent.avatar}
                    fallback={agent.name.charAt(0)}
                    shape="circle"
                    className="border-2 border-primary-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Heading as="h3" className="text-lg font-bold text-text-primary truncate">
                    {agent.name}
                  </Heading>
                  <Text className="text-sm text-text-secondary truncate">
                    {agent.agentType}
                  </Text>
                </div>
              </div>

              {/* Estado y especialidades */}
              <div className="flex justify-between items-center mt-2">
                <Badge 
                  className={
                    agent.status === 'active' ? 'bg-success-100 text-success-800' : 
                    agent.status === 'in-development' ? 'bg-warning-100 text-warning-800' : 'bg-error-100 text-error-800'
                  }
                >
                  {agent.status}
                </Badge>
                
                <div className="flex gap-1 ">
                  {agent.professionalProfile.industries?.slice(0, 2).map((industry, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="text-xs text-text-secondary truncate max-w-[80px]"
                      title={industry}
                    >
                      {industry}
                    </Badge>
                  ))}
                  {agent.professionalProfile.industries?.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{agent.professionalProfile.industries.length - 2}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Breve descripción */}
              <Text className="text-text-secondary text-sm line-clamp-3 mt-2 flex-grow">
                {agent.promptInfo || agent.communicationStyle.personality}
              </Text>

              {/* Botón para más detalles */}
              <div className="mt-3 flex justify-end">
                <Button 
                  variant="link" 
                  size="sm" 
                  className="text-primary-600 p-0 group-hover:text-primary-800 transition-colors"
                >
                  Ver detalles <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Diálogo para detalles del agente - Responsive */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {selectedAgent && (
          <DialogContent className="max-w-4xl max-h-[90vh] bg-surface-100 overflow-y-auto sm:rounded-lg">
            <DialogHeader className="border-b pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-4">
                  <Avatar
                    size="xl"
                    src={selectedAgent.avatar}
                    fallback={selectedAgent.name.charAt(0)}
                    shape="circle"
                    className="border-2 border-primary-500 flex-shrink-0"
                  />
                  <div>
                    <DialogTitle className="text-2xl font-bold text-text-primary">
                      {selectedAgent.name}
                    </DialogTitle>
                    <Text className="text-text-secondary text-lg">
                      {selectedAgent.agentType}
                    </Text>
                    <Badge 
                      className={`mt-2 ${
                        selectedAgent.status === 'active' ? 'bg-success-100 text-success-800' : 
                        selectedAgent.status === 'in-development' ? 'bg-warning-100 text-warning-800' : 'bg-error-100 text-error-800'
                      }`}
                    >
                      {selectedAgent.status}
                    </Badge>
                  </div>
                </div>
                <button 
                  onClick={closeDialog}
                  className="rounded-full p-1 hover:bg-surface-200 focus:outline-none"
                >
              
                </button>
              </div>
            </DialogHeader>

            <div className="mt-6 space-y-6">
              {/* Información profesional */}
              <div>
                <Heading as="h4" className="text-lg font-semibold text-text-primary mb-2 flex items-center">
                  <Info className="mr-2 h-5 w-5 text-primary-600" />
                  Perfil Profesional
                </Heading>
                <div className="bg-surface-100 rounded-lg p-4">
                  <Text className="text-text-secondary mb-3">
                    <span className="font-medium text-text-primary">Experiencia:</span> {selectedAgent.professionalProfile.experience}
                  </Text>
                  
                  <div className="mt-3">
                    <Text className="font-medium text-text-primary mb-1">Industrias:</Text>
                    <div className="flex flex-wrap gap-2">
                      {selectedAgent.professionalProfile.industries?.map((industry, index) => (
                        <Badge key={index} variant="outline" className="text-text-secondary">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {selectedAgent.professionalProfile.achievements?.length > 0 && (
                    <div className="mt-3">
                      <Text className="font-medium text-text-primary mb-1">Logros:</Text>
                      <ul className="list-disc pl-5 text-text-secondary space-y-1">
                        {selectedAgent.professionalProfile.achievements?.map((achievement, index) => (
                          <li key={index}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Estilo de comunicación */}
              <div>
                <Heading as="h4" className="text-lg font-semibold text-text-primary mb-2 flex items-center">
                  <Info className="mr-2 h-5 w-5 text-primary-600" />
                  Estilo de Comunicación
                </Heading>
                <div className="bg-surface-100 rounded-lg p-4">
                  <Text className="text-text-secondary">
                    {selectedAgent.communicationStyle.personality}
                  </Text>
                  
                  {selectedAgent.communicationStyle.signaturePhrases?.length > 0 && (
                    <div className="mt-3">
                      <Text className="font-medium text-text-primary mb-1">Frases características:</Text>
                      <div className="flex flex-wrap gap-2">
                        {selectedAgent.communicationStyle.signaturePhrases?.slice(0, 5).map((phrase, index) => (
                          <Badge key={index} variant="outline" className="bg-primary-50 text-primary-800">
                            {phrase}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Habilidades técnicas */}
              {(selectedAgent.technicalExpertise.tools?.length > 0 || selectedAgent.technicalExpertise.methodologies?.length > 0) && (
                <div>
                  <Heading as="h4" className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Info className="mr-2 h-5 w-5 text-primary-600" />
                    Habilidades Técnicas
                  </Heading>
                  <div className="bg-gray-50 rounded-lg p-4">
                    {selectedAgent.technicalExpertise.tools?.length > 0 && (
                      <div className="mb-3">
                        <Text className="font-medium text-gray-900 mb-1">Herramientas:</Text>
                        <div className="flex flex-wrap gap-2">
                          {selectedAgent.technicalExpertise.tools.map((tool, index) => (
                            <Badge 
                              key={index} 
                              className="bg-primary-100 text-primary-800"
                            >
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {selectedAgent.technicalExpertise.methodologies?.length > 0 && (
                      <div>
                        <Text className="font-medium text-gray-900 mb-1">Metodologías:</Text>
                        <div className="flex flex-wrap gap-2">
                          {selectedAgent.technicalExpertise.methodologies?.map((method, index) => (
                            <Badge 
                              key={index} 
                              variant="outline" 
                              className="bg-purple-50 text-purple-800"
                            >
                              {method}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex justify-end mt-4">
                <Button onClick={closeDialog}>Cerrar</Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};

export default AgentsList;