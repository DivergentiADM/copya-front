import React, { useState, useEffect } from 'react';
import { Sparkles,  ImagePlus, Smartphone, Copy, Download } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { useUserStore } from '../../stores/userStore';
import { useAgentStore } from '../../stores/agentStore';
import AgentSelection from '../../components/ClientDashboard/AgentSelection';
import { ContentIdea } from '../../types/content';
import { generateIdeas, generateIdeaImage } from '../../services/contentApi';
import { IdeaCard } from '@/components/ClientDashboard/IdeaCard';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const ContentGenerator: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const { selectedAgent } = useAgentStore();
  
  // Estados locales para manejar las ideas y loading
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<ContentIdea | null>(null);
  const [imageLoading, setImageLoading] = useState<{ [key: string]: boolean }>({});
  const [copied, setCopied] = useState<boolean>(false);
  const [downloadingImage, setDownloadingImage] = useState<boolean>(false);
  const [showAgentSelection, setShowAgentSelection] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const authToken = localStorage.getItem('token');
  const { user: authUser } = useUserStore();
  const id = authUser.id;
  const [agents, setAgents] = useState<any[]>([]);
  const [loadingAgents, setLoadingAgents] = useState(true);

  // Efecto para cargar agentes del usuario
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        setLoadingAgents(true);
        const url = `${API_BASE_URL}/agents/${id}`;
        console.log('Fetching from URL:', url);
        
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        console.log('Response data:', data);
        const loadedAgents = data.data || [];
        console.log('Setting agents:', loadedAgents);
        setAgents(loadedAgents);
        
        // Also update the agent store
        useAgentStore.setState({ agents: loadedAgents });
        
        // Auto-select agent 687ef255e84bb0747617f4c4 if available
        const defaultAgent = loadedAgents.find(
          (agent: any) => agent._id === '687ef255e84bb0747617f4c4' || agent.id === '687ef255e84bb0747617f4c4'
        );
        console.log('Found default agent:', defaultAgent);
        if (defaultAgent && !selectedAgent) {
          console.log('Setting default agent directly:', defaultAgent);
          // Set the selected agent directly without using the store's selectAgent
          useAgentStore.setState({ selectedAgent: defaultAgent });
        } else if (!defaultAgent) {
          console.log('Agent 687ef255e84bb0747617f4c4 not found in loaded agents');
          console.log('Available agents:', loadedAgents.map((a: any) => a._id || a.id));
        }
      } catch (error) {
        console.error("Error fetching agents:", error);
        toast.error("Error al cargar agentes");
      } finally {
        setLoadingAgents(false);
      }
    };

    console.log('Triggering fetchAgents, id:', id);
    if (id) fetchAgents();
  }, [id, authToken, selectedAgent]);

  // Handle close agent selection modal
  React.useEffect(() => {
    const handleCloseModal = () => {
      setShowAgentSelection(false);
    };

    document.addEventListener('close-agent-selection', handleCloseModal);
    return () => {
      document.removeEventListener('close-agent-selection', handleCloseModal);
    };
  }, []);

  // Ensure agent 687ef255e84bb0747617f4c4 is always visible by default
  React.useEffect(() => {
    console.log('Agents loaded:', agents);
    console.log('Selected agent:', selectedAgent);
    console.log('Loading agents:', loadingAgents);
    
    if (agents.length > 0) {
      const defaultAgent = agents.find(
        (agent: any) => agent._id === '687ef255e84bb0747617f4c4' || agent.id === '687ef255e84bb0747617f4c4'
      );
      console.log('Default agent found:', defaultAgent);
      if (defaultAgent && !selectedAgent) {
        console.log('Setting default agent:', defaultAgent);
        useAgentStore.getState().selectAgent(defaultAgent._id || defaultAgent.id);
      }
    }
  }, [agents, selectedAgent]);

  // Formik configuration
  const formik = useFormik({
    initialValues: {
      topic: '',
      provider: 'openai',
    },
    validationSchema: Yup.object({
      topic: Yup.string()
        .required('Por favor, ingresa un tema.')
        .min(3, 'El tema debe tener al menos 3 caracteres'),
    }),
    onSubmit: async (values) => {
      await handleGenerate(false, values);
    },
  });

  useEffect(() => {
    if (ideas.length > 0 && !selectedIdea) {
      setSelectedIdea(ideas[0]);
    }
  }, [ideas, selectedIdea]);

  const handleGenerate = async (isRegenerating: boolean, values: { topic: string; provider: string }) => {
    setIsGenerating(true);
    setLoading(true);
    
    if (!isRegenerating) {
      setIdeas([]);
      setSelectedIdea(null);
    }

    try {
      const ideasArray = await generateIdeas(values.topic.trim(), values.provider);
      
      if (isRegenerating) {
        setIdeas(prev => [...prev, ...ideasArray]);
      } else {
        setIdeas(ideasArray);
      }

      toast.success(isRegenerating 
        ? '¡Ideas regeneradas con éxito!' 
        : '¡Ideas generadas con éxito!');
      
    } catch (err: any) {
      console.error('Error generating ideas:', err);
      const errorMessage = err.response?.data?.message 
        || 'Error al generar ideas. Intenta nuevamente.';
      toast.error(errorMessage);
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };


  const updateIdeaWithImage = async (ideaId: string, imageUrl: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/content/content/${ideaId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          imageUrl: imageUrl
        })
      });

      if (!response.ok) {
        throw new Error('Error al actualizar la idea');
      }

      const updatedIdea = await response.json();
      console.log('Idea actualizada en el backend:', updatedIdea);
      return updatedIdea;
    } catch (error) {
      console.error('Error actualizando idea:', error);
      toast.error('Error al guardar la imagen en la idea');
    }
  };

  const handleImageGenerated = async (ideaId: string, imageUrl: string) => {
    console.log('Generando imagen para idea:', ideaId, 'URL:', imageUrl);
    
    // Actualizar primero en el backend
    const updatedIdea = await updateIdeaWithImage(ideaId, imageUrl);
    
    if (updatedIdea) {
      // Actualizar en el estado local
      setIdeas(prevIdeas => 
        prevIdeas.map(idea => 
          idea._id === ideaId 
            ? { 
                ...idea, 
                imageUrl: imageUrl
              }
            : idea
        )
      );
      
      // Si la idea seleccionada es la misma, actualizarla también
      if (selectedIdea && selectedIdea._id === ideaId) {
        setSelectedIdea(prevSelected => 
          prevSelected ? {
            ...prevSelected,
            imageUrl: imageUrl
          } : null
        );
      }
      
      toast.success('Imagen guardada en la idea');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Texto copiado al portapapeles!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadImage = async (imageUrl?: string, ideaTitle?: string) => {
    if (!imageUrl) return;
    
    setDownloadingImage(true);
    
    try {
      const safeTitle = ideaTitle ? ideaTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'content';
      const filename = `${safeTitle}-${Date.now()}.jpg`;
      
      let response;
      try {
        response = await fetch(imageUrl, {
          mode: 'cors',
          credentials: 'omit'
        });
      } catch (directError) {
        console.log('Direct fetch failed, trying with proxy...');
      }
      
      if (!response || !response.ok) {
        const proxyServices = [
          `https://api.allorigins.win/raw?url=${encodeURIComponent(imageUrl)}`,
          `https://corsproxy.io/?${encodeURIComponent(imageUrl)}`,
          `https://cors-anywhere.herokuapp.com/${imageUrl}`
        ];
        
        for (const proxyUrl of proxyServices) {
          try {
            response = await fetch(proxyUrl);
            if (response.ok) break;
          } catch (proxyError) {
            console.log(`Proxy ${proxyUrl} failed, trying next...`);
            continue;
          }
        }
      }
      
      if (!response || !response.ok) {
        throw new Error('Unable to download image from any source');
      }
      
      const blob = await response.blob();
      
      if (!blob.type.startsWith('image/')) {
        throw new Error('Downloaded file is not an image');
      }
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('Imagen descargada con éxito!');
    } catch (err) {
      console.error('Error downloading image:', err);
      
      const userConfirmed = window.confirm(
        'No se pudo descargar la imagen automáticamente. Esto puede deberse a restricciones de seguridad.\n\n' +
        '¿Quieres abrirla en una nueva pestaña para descargarla manualmente?'
      );
      
      if (userConfirmed) {
        window.open(imageUrl, '_blank', 'noopener,noreferrer');
      }
    } finally {
      setDownloadingImage(false);
    }
  };

  const formatInstagramPost = (idea: ContentIdea) => {
    return `${idea.content}\n\n${idea.hashtags.map(tag => `#${tag}`).join(' ')}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Crear Contenido</h1>
        <p className="text-gray-600 mt-1">Genera ideas de contenido para Instagram con IA</p>
      </div>

      {/* Formik Form */}
      <form onSubmit={formik.handleSubmit}>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tema para el Contenido</h2>
          <div className="space-y-3">
            <textarea
              id="topic"
              name="topic"
              value={formik.values.topic}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Describe el tema para tus publicaciones de Instagram..."
              className={`w-full h-auto p-4 border ${
                formik.touched.topic && formik.errors.topic 
                  ? 'border-red-500' 
                  : 'border-gray-300'
              } rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 min-h-[100px]`}
              disabled={loading || isGenerating}
            />
            
            {formik.touched.topic && formik.errors.topic && (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.topic}
              </div>
            )}
            
            {/* Provider Selector */}
            <div className="flex flex-col gap-1">
              <label htmlFor="provider" className="text-sm font-medium text-gray-700">
                Proveedor de IA
              </label>
              <select
                id="provider"
                name="provider"
                value={formik.values.provider}
                onChange={formik.handleChange}
                className="w-full max-w-xs p-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                disabled={isGenerating}
              >
                <option value="openai">OpenAI (GPT)</option>
                <option value="gemini">Gemini (Google)</option>
              </select>
              <p className="text-xs text-gray-500">
                Selecciona el modelo de IA que prefieras
              </p>
            </div>
            
            <p className="text-sm text-gray-500">
              Ejemplo: "Consejos de marketing digital para pequeñas empresas", 
              "Tendencias de moda verano 2024", etc.
            </p>
            
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isGenerating || !formik.values.topic.trim()}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
              >
                <Sparkles className={`h-5 w-5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Generando...' : 'Generar Ideas'}</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Loading State */}
      {(loading || isGenerating) && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Sparkles className="h-8 w-8 text-white animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {loading ? 'Generando contenido...' : 'Regenerando ideas...'}
          </h3>
          <p className="text-gray-600">Estamos creando contenido único para Instagram</p>
        </div>
      )}

      {/* Main Content Layout */}
      {!loading && !isGenerating && ideas.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Ideas */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Ideas Generadas</h3>
            <div className="space-y-4">
              {ideas.map((idea) => (
                <IdeaCard
                  key={idea._id}
                  idea={idea}
                  isSelected={selectedIdea?._id === idea._id}
                  isGeneratingImage={imageLoading[idea._id]}
                  onSelect={() => setSelectedIdea(idea)}
                  onPublishNow={() => console.log('Publicar ahora')}
                  onSchedule={() => console.log('Programar')}
                  onImageGenerated={(imageUrl, ideaId) => handleImageGenerated(ideaId || idea._id, imageUrl)}
                />
              ))}
            </div>
          </div>

          {/* Right Panel - iPhone Preview */}
          <div className="space-y-4 h-auto">
            <h3 className="text-xl font-bold text-gray-90 " >Vista Previa</h3>
            <div className="flex justify-center">
              <div className="bg-gray-800 border-[14px] border-gray-800 rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                <div className="bg-white rounded-[2rem] h-full w-full overflow-hidden">
                  {/* iPhone Header */}
                  <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                      <div>
                        <div className="text-sm font-semibold">{user?.businessInfo?.name || 'Tu Negocio'}</div>
                        <div className="text-xs text-gray-500">Sponsored</div>
                      </div>
                    </div>
                    <Smartphone className="w-5 h-5 text-gray-400" />
                  </div>

                  {/* Image Section */}
                  <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    {selectedIdea?.imageUrl ? (
                      <img 
                        src={selectedIdea.imageUrl}
                        alt="Generated content" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center text-gray-400">
                        <ImagePlus className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-sm">Sin imagen</p>
                      </div>
                    )}
                  </div>

                  {/* Content Section */}
                  <div className="p-4 h-auto">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex space-x-4">
                        <span className="text-gray-900">❤️</span>
                        <span className="text-gray-900">💬</span>
                        <span className="text-gray-900">📤</span>
                      </div>
                      <span className="text-gray-900">🔖</span>
                    </div>
                    
                    <div className="text-sm h-auto">
                      <span className="font-semibold">{user?.businessInfo?.name || 'Tu Negocio'}</span>
                      <p className="text-gray-900 mt-1 whitespace-pre-line h-auto">
                        {selectedIdea?.content || 'Selecciona una idea para ver el contenido'}
                      </p>
                      {selectedIdea?.hashtags && (
                        <p className="text-blue-500 mt-2 text-xs h-auto">
                          {selectedIdea.hashtags.map(tag => `#${tag}`).join(' ')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            {selectedIdea && (
              <div className="bg-white p-4 rounded-xl shadow-md space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-gray-900">Acciones</h4>
                  <button
                    onClick={() => copyToClipboard(formatInstagramPost(selectedIdea))}
                    className="flex items-center space-x-1 text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-200 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copiado!' : 'Copiar texto'}</span>
                  </button>
                </div>
                
               
                
                {selectedIdea.imageUrl && (
                  <button
                    onClick={() => handleDownloadImage(selectedIdea.imageUrl, selectedIdea.title)}
                    disabled={downloadingImage}
                    className="w-full flex items-center justify-center space-x-2 bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className={`w-4 h-4 ${downloadingImage ? 'animate-bounce' : ''}`} />
                    <span>{downloadingImage ? 'Descargando...' : 'Descargar Imagen'}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !isGenerating && ideas.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-12 w-12 text-gray-400" />
          </div>
        
          <p className="text-gray-500 mb-6">
            Ingresa un tema y genera ideas para Instagram
          </p>
          
        </div>
      )}
    
      {/* Agente de Contenido - Siempre visible */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Agente de Contenido</h2>
            {selectedAgent ? (
              <div className="flex items-center space-x-3">
                <img 
                  src={selectedAgent.avatar} 
                  alt={selectedAgent.name} 
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{selectedAgent.name}</p>
                  {selectedAgent.communicationStyle?.personality && (
                    <p className="text-xs text-gray-600">{selectedAgent.communicationStyle.personality}</p>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">
                {loadingAgents ? 'Cargando agente predeterminado...' : 'Cargando agente...'}
              </p>
            )}
          </div>
          
          {loadingAgents ? (
            <div className="flex items-center">
              <svg className="animate-spin h-5 w-5 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : (
            <button
              onClick={() => setShowAgentSelection(true)}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors disabled:opacity-50"
              disabled={agents.length === 0}
            >
              Cambiar Agente
            </button>
          )}
        </div>
      </div>

      {/* Agent Selection Modal */}
      {showAgentSelection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Cambiar Agente</h2>
                <button
                  onClick={() => setShowAgentSelection(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              {agents && agents.length > 0 ? (
                <AgentSelection agentes={agents} />
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No tienes agentes disponibles</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};