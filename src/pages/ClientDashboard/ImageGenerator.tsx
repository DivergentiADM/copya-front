import React, { useState, useEffect } from 'react';
import { Image, Download, RefreshCw, Copy } from 'react-feather';
import { useUserStore } from '../../stores/userStore';
import { useContentStore } from '../../stores/contentStore';
import { imageApi } from '../../services/imageApi';
import { toast } from 'react-hot-toast';

interface GeneratedImage {
  url: string;
  prompt: string;
  alt: string;
  createdAt: string;
}

interface ContentIdea {
  id: string;
  title: string;
  content: string;
  platforms: string[];
  imageUrl?: string;
  updatedAt?: string;
}

export const ImageGenerator: React.FC = () => {
  const { } = useUserStore();
  const { ideas } = useContentStore();
  const [selectedIdea, setSelectedIdea] = useState<string>('');
  const [generating, setGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);

  const handleGenerateImage = async () => {
    if (!selectedIdea) {
      toast.error('Por favor selecciona una idea de contenido');
      return;
    }

    setGenerating(true);
    try {
      const response = await imageApi.generateImage(selectedIdea);
      
      if (response.success) {
        setGeneratedImage({
          url: response.data.imageUrl,
          prompt: response.data.revisedPrompt || '',
          alt: 'Imagen generada con IA',
          createdAt: new Date().toISOString()
        });
        toast.success('¡Imagen generada exitosamente!');
        fetchIdeas(); // Refresh ideas to get updated image
      } else {
        toast.error(response.message || 'Error al generar la imagen');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Error al conectar con el servidor');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'contenido-generado.jpg';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading image:', error);
      toast.error('Error al descargar la imagen');
    }
  };

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    toast.success('Prompt copiado al portapapeles');
  };

  const getIdeaWithImage = (idea: ContentIdea) => {
    return idea.imageUrl ? {
      url: idea.imageUrl,
      prompt: '',
      alt: 'Imagen generada para ' + idea.title,
      createdAt: idea.updatedAt || new Date().toISOString()
    } : undefined;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Image className="h-8 w-8 text-purple-600 mr-2" />
            <h1 className="text-3xl font-bold text-gray-900">Generador de Imágenes con IA</h1>
          </div>
          <p className="text-lg text-gray-600">
            Crea imágenes personalizadas para tus ideas de contenido usando inteligencia artificial
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Selector de contenido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Selecciona una idea</h2>
              <div className="space-y-3">
                {ideas.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    No tienes ideas de contenido aún. Crea una en el generador de contenido.
                  </p>
                ) : (
                  ideas.map((idea: any) => (
                    <div
                      key={idea.id}
                      onClick={() => setSelectedIdea(idea.id)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedIdea === idea._id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <h3 className="font-medium text-gray-900">{idea.title}</h3>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {idea.content.substring(0, 100)}...
                      </p>
                      <div className="flex items-center mt-2">
                        <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                          {idea.platforms.join(', ')}
                        </span>
                        {getIdeaWithImage(idea) && (
                          <span className="ml-2 text-xs text-green-600 flex items-center">
                            <Image className="w-3 h-3 mr-1" />
                            Imagen generada
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Generador y visualización */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Generar Imagen</h2>
                <button
                  onClick={handleGenerateImage}
                  disabled={!selectedIdea || generating}
                  className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {generating ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Image className="w-4 h-4 mr-2" />
                  )}
                  {generating ? 'Generando...' : 'Generar Imagen'}
                </button>
              </div>

              {generatedImage ? (
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Imagen Generada</h3>
                    <img
                      src={generatedImage.url}
                      alt={generatedImage.alt}
                      className="w-full rounded-lg shadow-md"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDownloadImage(generatedImage.url)}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Descargar
                    </button>
                    <button
                      onClick={() => handleCopyPrompt(generatedImage.prompt)}
                      className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copiar Prompt
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Image className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {selectedIdea ? 'Listo para generar' : 'Selecciona una idea'}
                  </h3>
                  <p className="text-gray-600">
                    {selectedIdea
                      ? 'Haz clic en "Generar Imagen" para crear una imagen personalizada para tu contenido'
                      : 'Elige una idea de contenido de la lista para generar una imagen'}
                  </p>
                </div>
              )}
            </div>

            {/* Historial de imágenes generadas */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Imágenes Generadas</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {ideas
                  .filter((idea: ContentIdea) => getIdeaWithImage(idea))
                  .map((idea: ContentIdea) => (
                    <div key={idea._id} className="border rounded-lg p-2">
                      <img
                        src={getIdeaWithImage(idea)?.url}
                        alt={idea.title}
                        className="w-full h-32 object-cover rounded"
                      />
                      <p className="text-sm font-medium mt-2 line-clamp-1">{idea.title}</p>
                      <p className="text-xs text-gray-600">{idea.platforms.join(', ')}</p>
                    </div>
                  ))}
                {ideas.filter((idea: ContentIdea) => getIdeaWithImage(idea)).length === 0 && (
                  <div className="col-span-full text-center py-8">
                    <p className="text-gray-500">Aún no has generado imágenes</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};