// AgentsPage.tsx
import AgentsList from '@/components/AgentList';
import { Heading } from '@/components/ui/heading'; // Corregí la importación
import { useEffect, useState } from 'react';
import { Agent } from '@/types/agent';
import { toast } from 'react-hot-toast'; // Asegúrate de tener instalada esta librería
import { Loader2 } from 'lucide-react'; // Icono de carga

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const AgentsPage = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        setLoading(true);
        const authToken = localStorage.getItem('token');
        
        // Mostrar toast de carga
        const loadingToast = toast.loading('Cargando agentes...');
        
        const response = await fetch(`${API_BASE_URL}/agents/all`, {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.success) {
          setAgents(data.data);
          toast.success('Agentes cargados correctamente', { id: loadingToast });
        } else {
          throw new Error('La respuesta del servidor no fue exitosa');
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
        setError(errorMessage);
        toast.error(`Error al cargar agentes: ${errorMessage}`, { id: loadingToast });
      } finally {
        setLoading(false);
      }
    };
    
    fetchAgents();
  }, []);

  // Renderizar estados
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">
          Cargando agentes disponibles...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-red-100 text-red-700 p-4 rounded-lg max-w-md text-center">
          <h3 className="font-bold text-lg mb-2">Error al cargar agentes</h3>
          <p>{error}</p>
          <button 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            onClick={() => window.location.reload()}
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <Heading className="text-header">
          Agentes Disponibles
        </Heading>
        <div className="text-sm text-muted-foreground">
          {agents.length} agentes encontrados
        </div>
      </div>
      <AgentsList agents={agents} />
    </div>
  );
};

export default AgentsPage;s