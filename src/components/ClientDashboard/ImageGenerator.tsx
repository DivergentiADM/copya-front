import { useUserStore } from '@/stores/userStore';
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';

interface ImageGeneratorProps {
  userId: string;
  onImageGenerated?: (imageUrl: string) => void;
}

interface AspectRatio {
  value: string;
  label: string;
  icon: string;
}

const ASPECT_RATIOS: AspectRatio[] = [
  { value: '1:1', label: 'Cuadrado', icon: '□' },
  { value: '16:9', label: 'Horizontal', icon: '▭' },
  { value: '9:16', label: 'Vertical', icon: '▯' },
  { value: '3:4', label: 'Foto', icon: '▬' }
];

const PROVIDERS = [
  { value: 'gemini', label: 'Google Gemini', color: 'bg-blue-500' },
  { value: 'openai', label: 'OpenAI DALL-E', color: 'bg-green-500' }
];

export const ImageGenerator: React.FC<ImageGeneratorProps> = ({ 
   onImageGenerated 
}) => {
  const user = useUserStore((state) => state.user);
  const [topic, setTopic] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [provider, setProvider] = useState<'gemini' | 'openai'>('gemini');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [credits, setCredits] = useState<{total: number, used: number, remaining: number} | null>(null);
  
  // Forzar relación de aspecto 1:1 cuando se selecciona OpenAI
  useEffect(() => {
    if (provider === 'openai' && aspectRatio !== '1:1') {
      setAspectRatio('1:1');
    }
  }, [provider, aspectRatio]);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Por favor ingresa un tema para la imagen');
      return;
    }

    // Verificar si el usuario tiene suficientes créditos antes de generar
    if (user && user.plan) {
      // En un entorno real, verificaríamos los créditos reales del usuario
      // Por ahora, simulamos la verificación
      console.log('Verificando créditos del usuario...');
    }

    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const { ImageService } = await import('../../services/imageService');
      const data = await ImageService.generateImage({
        provider,
        topic: topic.trim(),
        aspectRatio,
        userId: user.id
      });

      setGeneratedImage(data.imageUrl);
      onImageGenerated?.(data.imageUrl);
      
      // Actualizar información de créditos si está disponible
      if (data.credits) {
        setCredits(data.credits);
        toast.success(`Imagen generada exitosamente. Créditos restantes: ${data.credits.remaining}`);
      } else {
        toast.success('Imagen generada exitosamente');
      }
    } catch (err: any) {
      console.error('Error generando imagen:', err);
      const errorMessage = err.message || 'Error desconocido al generar la imagen';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (url: string) => {
    try {
      const link = document.createElement('a');
      link.href = url;
      link.download = `imagen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Imagen descargada');
    } catch (err) {
      console.error('Error al descargar imagen:', err);
      toast.error('Error al descargar la imagen');
    }
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('URL copiada al portapapeles');
    } catch (err) {
      console.error('Error al copiar URL:', err);
      toast.error('Error al copiar la URL');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
     
      {/* Información de créditos */}
      {credits && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm text-blue-800">Créditos disponibles:</span>
            <span className="font-semibold text-blue-800">{credits.remaining} / {credits.total}</span>
          </div>
          <div className="mt-1 w-full bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${(credits.used / credits.total) * 100}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {/* Formulario */}
      <div className="space-y-4">
        {/* Tema */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ¿Qué imagen deseas crear?
          </label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Ej: Un gato astronauta en el espacio"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        {/* Proveedor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Proveedor de IA
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PROVIDERS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setProvider(p.value as 'gemini' | 'openai')}
                className={`px-4 py-2 rounded-md text-white font-medium transition-colors ${
                  provider === p.value 
                    ? p.color 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Aspect Ratio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Proporción de imagen
          </label>
          <div className="grid grid-cols-4 gap-2">
            {ASPECT_RATIOS.map((ratio) => {
              const isDisabled = provider === 'openai' && ratio.value !== '1:1';
              return (
                <button
                  key={ratio.value}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setAspectRatio(ratio.value)}
                  className={`px-3 py-2 rounded-md border-2 transition-colors ${
                    aspectRatio === ratio.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  } ${
                    isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-lg">{ratio.icon}</span>
                    <span className="text-xs mt-1">{ratio.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
          
          {/* Mensaje informativo */}
          {provider === 'openai' && (
            <p className="mt-2 text-sm text-gray-500">
              OpenAI DALL-E solo admite imágenes cuadradas (1:1).
            </p>
          )}
        </div>

        {/* Botón Generar */}
        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Generando... (2 créditos)
            </div>
          ) : (
            'Generar Imagen (2 créditos)'
          )}
        </button>

        {/* Error */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Vista Previa */}
      {generatedImage && (
        <div className="mt-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Imagen Generada</h3>
          
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <img
              src={generatedImage}
              alt={topic}
              className="w-full h-auto"
              style={{ aspectRatio: aspectRatio.replace(':', '/') }}
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleDownload(generatedImage)}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Descargar
            </button>
            <button
              onClick={() => handleCopy(generatedImage)}
              className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition-colors"
            >
              Copiar URL
            </button>
          </div>
        </div>
      )}
    </div>
  );
};