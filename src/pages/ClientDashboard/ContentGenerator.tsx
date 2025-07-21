import React, { useEffect, useState } from 'react';
import { Sparkles, RefreshCw, ImagePlus, Smartphone, Check, Copy, Download } from 'lucide-react';
import { contentAPI } from '../../services/api';
import { useUserStore } from '../../stores/userStore';
import { useAgentStore } from '../../stores/agentStore';
import AgentSelection from '../../components/ClientDashboard/AgentSelection';
import type { ContentIdea } from '../../types';

interface GeneratedIdea {
  _id: string;
  title: string;
  content: string;
  hashtags: string[];
  imageUrl?: string;
  isGeneratingImage?: boolean;
}

export const ContentGenerator: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const { selectedAgent } = useAgentStore();
  const [ideas, setIdeas] = useState<GeneratedIdea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [regenerating, setRegenerating] = useState<boolean>(false);
  const [topic, setTopic] = useState<string>('');
  const [topicError, setTopicError] = useState<string>('');
  const [selectedIdea, setSelectedIdea] = useState<GeneratedIdea | null>(null);
  const [imageLoading, setImageLoading] = useState<{ [key: string]: boolean }>({});
  const [copied, setCopied] = useState<boolean>(false);
  const [downloadingImage, setDownloadingImage] = useState<boolean>(false);
  const [showAgentSelection, setShowAgentSelection] = useState<boolean>(false);

  const validateTopic = () => {
    if (!topic.trim()) {
      setTopicError('Por favor, ingresa un tema.');
      return false;
    }
    setTopicError('');
    return true;
  };

  const handleGenerate = async () => {
    if (!validateTopic()) return;
    
    setLoading(true);
    try {
      const response = await contentAPI.generateIdeas(topic.trim());
      const processedIdeas = (Array.isArray(response) ? response : response.ideas || []).map((idea: any, index: number) => ({
        _id: idea._id || idea.id || `idea-${Date.now()}-${index}`,
        title: idea.title || `Idea de Contenido ${index + 1}`,
        content: idea.content || idea.text || '',
        hashtags: idea.hashtags || [],
        imageUrl: idea.imageUrl || idea.media?.find((m: any) => m.type === 'image')?.url || ''
      }));
      setIdeas(processedIdeas);
      if (processedIdeas.length > 0) {
        setSelectedIdea(processedIdeas[0]);
      }
    } catch (err) {
      console.error('Error generating ideas:', err);
      setTopicError('Error al generar ideas. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerateAll = async () => {
    if (!validateTopic()) return;
    
    setRegenerating(true);
    try {
      const response = await contentAPI.generateIdeas(topic.trim());
      const processedIdeas = (Array.isArray(response) ? response : response.ideas || []).map((idea: any, index: number) => ({
        _id: idea._id || idea.id || `idea-${Date.now()}-${index}`,
        title: idea.title || `Idea de Contenido ${index + 1}`,
        content: idea.content || idea.text || '',
        hashtags: idea.hashtags || [],
        imageUrl: idea.imageUrl || idea.media?.find((m: any) => m.type === 'image')?.url || ''
      }));
      setIdeas(processedIdeas);
      if (processedIdeas.length > 0) {
        setSelectedIdea(processedIdeas[0]);
      }
    } catch (err) {
      console.error('Error regenerating ideas:', err);
      setTopicError('Error al regenerar ideas. Intenta nuevamente.');
    } finally {
      setRegenerating(false);
    }
  };

  const handleGenerateImage = async (ideaId: string) => {
    setImageLoading(prev => ({ ...prev, [ideaId]: true }));
    try {
      const response = await contentAPI.generateImage(ideaId);
      const imageUrl = response.imageUrl || response.idea?.media?.find((m: any) => m.type === 'image')?.url || '';
      
      setIdeas(prev => prev.map(idea => 
        idea._id === ideaId 
          ? { ...idea, imageUrl }
          : idea
      ));
      
      if (selectedIdea && selectedIdea._id === ideaId) {
        setSelectedIdea(prev => prev ? { ...prev, imageUrl } : null);
      }
    } catch (err) {
      console.error('Error generating image:', err);
    } finally {
      setImageLoading(prev => ({ ...prev, [ideaId]: false }));
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadImage = async (imageUrl?: string, ideaTitle?: string) => {
    if (!imageUrl) return;
    
    setDownloadingImage(true);
    
    try {
      // Create a safe filename from the idea title
      const safeTitle = ideaTitle ? ideaTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'content';
      const filename = `${safeTitle}-${Date.now()}.jpg`;
      
      // First, try direct fetch (works for same-origin or CORS-enabled images)
      let response;
      try {
        response = await fetch(imageUrl, {
          mode: 'cors',
          credentials: 'omit'
        });
      } catch (directError) {
        console.log('Direct fetch failed, trying with proxy...');
      }
      
      // If direct fetch fails, try proxy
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
      
      // Verify it's actually an image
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
      
    } catch (err) {
      console.error('Error downloading image:', err);
      
      // Enhanced fallback: show user-friendly error and provide options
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

  const formatInstagramPost = (idea: GeneratedIdea) => {
    return `${idea.content}\n\n${idea.hashtags.map(tag => `#${tag}`).join(' ')}`;
  };
  

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Crear Contenido</h1>
        <p className="text-gray-600 mt-1">Genera ideas de contenido para Instagram con IA</p>
      </div>

      {/* Topic Input */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Tema para el Contenido</h2>
        <div className="space-y-3">
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Describe el tema para tus publicaciones de Instagram..."
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 min-h-[100px]"
            disabled={loading || regenerating}
          />
          
          {topicError && (
            <p className="text-red-500 text-sm mt-1">{topicError}</p>
          )}
          
          <p className="text-sm text-gray-500">
            Ejemplo: "Consejos de marketing digital para pequeñas empresas", 
            "Tendencias de moda verano 2024", etc.
          </p>
          
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              disabled={loading || regenerating || !topic.trim()}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
            >
              <Sparkles className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Generando...' : 'Generar Ideas'}</span>
            </button>
            
            {ideas.length > 0 && (
              <button
                onClick={handleRegenerateAll}
                disabled={regenerating || !topic.trim()}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
              >
                <RefreshCw className={`h-5 w-5 ${regenerating ? 'animate-spin' : ''}`} />
                <span>{regenerating ? 'Regenerando...' : 'Regenerar Todas'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {(loading || regenerating) && (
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
      {!loading && !regenerating && ideas.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Ideas */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Ideas Generadas</h3>
            <div className="space-y-4">
              {ideas.map((idea, index) => (
                <div
                  key={idea._id}
                  className={`bg-white p-4 rounded-xl shadow-md border-2 cursor-pointer transition-all ${
                    selectedIdea?._id === idea._id 
                      ? 'border-purple-500 shadow-lg' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedIdea(idea)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2 py-1 rounded-full">
                        #{index + 1}
                      </span>
                      <h4 className="font-semibold text-gray-900 text-sm">{idea.title}</h4>
                    </div>
                    {selectedIdea?._id === idea._id && (
                      <Check className="w-5 h-5 text-purple-500" />
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">{idea.content}</p>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">
                      {idea.hashtags.length} hashtags
                    </span>
                    {idea.imageUrl && (
                      <span className="text-xs text-green-600 font-medium">✓ Imagen generada</span>
                    )}
                  </div>
                  
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGenerateImage(idea._id);
                      }}
                      disabled={imageLoading[idea._id]}
                      className="flex items-center space-x-1 text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full hover:bg-purple-200 transition-colors disabled:opacity-50"
                    >
                      <ImagePlus className="w-3 h-3" />
                      <span>{imageLoading[idea._id] ? 'Generando...' : 'Crear imagen'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel - iPhone Preview */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Vista Previa</h3>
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
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex space-x-4">
                        <span className="text-gray-900">❤️</span>
                        <span className="text-gray-900">💬</span>
                        <span className="text-gray-900">📤</span>
                      </div>
                      <span className="text-gray-900">🔖</span>
                    </div>
                    
                    <div className="text-sm">
                      <span className="font-semibold">{user?.businessInfo?.name || 'Tu Negocio'}</span>
                      <p className="text-gray-900 mt-1 whitespace-pre-line">
                        {selectedIdea?.content || 'Selecciona una idea para ver el contenido'}
                      </p>
                      {selectedIdea?.hashtags && (
                        <p className="text-blue-500 mt-2 text-xs">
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
                
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                    Guardar Idea
                  </button>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                    Programar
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
      {!loading && !regenerating && ideas.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No hay ideas de contenido aún
          </h3>
          <p className="text-gray-500 mb-6">
            Ingresa un tema y genera ideas para Instagram
          </p>
          <button
            onClick={handleGenerate}
            disabled={!topic.trim()}
            className={`bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 ${!topic.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Generar Ideas
          </button>
        </div>
      )}
    {/* Agent Selection */}
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Agente de Contenido</h2>
          <p className="text-sm text-gray-600">
            {selectedAgent 
              ? `Usando: ${selectedAgent.name} (${selectedAgent.personality})`
              : 'Selecciona un agente para personalizar tu contenido'
            }
          </p>
        </div>
        <button
          onClick={() => setShowAgentSelection(true)}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors"
        >
          {selectedAgent ? 'Cambiar Agente' : 'Seleccionar Agente'}
        </button>
      </div>
    </div>

      {/* Agent Selection Modal */}
      {showAgentSelection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Selecciona tu Agente</h2>
                <button
                  onClick={() => setShowAgentSelection(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <AgentSelection />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};