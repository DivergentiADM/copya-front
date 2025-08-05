import React from 'react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Badge } from '@/components/ui/badge';
import  Avatar from '@/components/ui/avatar';
import { Agent } from '@/types/agent';

interface AgentsListProps {
  agents: Agent[];
}

const AgentsList: React.FC<AgentsListProps> = ({ agents }) => {
  if (!agents.length) {
    return (
      <div className="text-center py-12">
        <Text size="4" weight="medium" className="text-neutral-600">
          No hay agentes disponibles
        </Text>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 py-6">
      {agents.map((agent) => (
        <Card key={agent._id} className="hover:shadow-lg transition-shadow duration-300 p-4">
          <div className="flex flex-col gap-3">
            {/* Encabezado con avatar e info */}
            <div className="flex items-center gap-3">
              <Avatar
                size="md"
                src={agent.avatar}
                fallback={agent.name.charAt(0)}
                shape="circle"
                className="border-2 border-primary-500"
              />
              <div>
                <Heading as="h3"  className="text-header">
                  {agent.name}
                </Heading>
                <Text  className="text-subtext">
                  {agent.agentType}
                </Text>
              </div>
            </div>

            {/* Estado y especialidades */}
            <div className="flex justify-between items-center">
              <Badge 
                variant="default" 
                color={
                  agent.status === 'active' ? 'green' : 
                  agent.status === 'in-development' ? 'yellow' : 'red'
                }
              >
                {agent.status}
              </Badge>
              
              <div className="flex gap-2">
                {agent.professionalProfile.industries?.slice(0, 2).map((industry, index) => (
                  <Badge key={index} variant="outline" className="text-subtext">
                    {industry}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Estilo de comunicación */}
            <Text  className="text-subtext line-clamp-2">
              <span className="font-medium text-header">Estilo:</span> {agent.communicationStyle.personality}
            </Text>

            {/* Habilidades técnicas */}
            {agent.technicalExpertise.tools?.length > 0 && (
              <div>
                <Text  weight="medium" className="text-header mb-1 block">
                  Herramientas:
                </Text>
                <div className="flex flex-wrap gap-2">
                  {agent.technicalExpertise.tools.slice(0, 3).map((tool, index) => (
                    <Badge 
                      key={index} 
                      variant="default" 
                      className="bg-primary-100 text-primary-800"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default AgentsList;