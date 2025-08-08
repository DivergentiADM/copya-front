import { useUserStore } from '@/stores/userStore';
import React, { useState, useEffect, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';
import { SparklesIcon } from '@heroicons/react/24/outline';

interface ImageGeneratorProps {
  onImageGenerated?: (imageUrl: string) => void;
  topic?: string;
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

export const ImageGeneratorDialog: React.FC<ImageGeneratorProps> = ({ 
  onImageGenerated,
  topic
}) => {
  const user = useUserStore((state) => state.user);
  const [open, setOpen] = useState(false);
  const [topicValue, setTopicValue] = useState(topic || '');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [provider, setProvider] = useState<'gemini' | 'openai'>('gemini');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(15);
  const id = user.id;
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Limpiar temporizador al desmontar
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Forzar relación 1:1 para OpenAI
  useEffect(() => {
    if (provider === 'openai' && aspectRatio !== '1:1') {
      setAspectRatio('1:1');
    }
  }, [provider, aspectRatio]);

  const startTimer = () => {
    setTimeLeft(15);
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
  };

  const handleGenerate = async () => {
    if (!topicValue.trim()) {
      setError('Por favor ingresa un tema para la imagen');
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImage(null);
    startTimer();

    try {
      const { ImageService } = await import('../../services/imageService');
      const data = await ImageService.generateImage({
        provider,
        topic: topicValue.trim(),
        aspectRatio,
        userId: id
      });

      if (timerRef.current) clearInterval(timerRef.current);
      setGeneratedImage(data.imageUrl);
      onImageGenerated?.(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      if (timerRef.current) clearInterval(timerRef.current);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `imagen-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (err) {
      console.error('Error al copiar URL:', err);
    }
  };

  const resetDialog = () => {
    setTopicValue(topic || '');
    setAspectRatio('1:1');
    setProvider('gemini');
    setGeneratedImage(null);
    setError(null);
    setLoading(false);
    setTimeLeft(15);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => {
      if (!isOpen) resetDialog();
      setOpen(isOpen);
    }}>
      {/* Botón Trigger - Integrado en tu sección de acciones */}
      <Dialog.Trigger asChild>
        <button
          className={`py-2 px-1 flex flex-col items-center justify-center rounded-lg transition-all ${
            loading
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-b from-gray-50 to-gray-100 text-gray-700 hover:from-indigo-50 hover:to-indigo-100 hover:text-indigo-700 shadow-sm hover:shadow-md'
          }`}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-400 mb-1"></div>
              <span className="text-xs">Generando ({timeLeft}s)</span>
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mb-1" />
              <span className="text-xs">Generar imagen</span>
            </>
          )}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-2xl max-h-[85vh] bg-white rounded-lg shadow-lg z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-xl font-bold text-gray-900">
                Generador de Imágenes
              </Dialog.Title>
              <Dialog.Close asChild>
                <button className="text-gray-500 hover:text-gray-700 rounded-full" aria-label="Cerrar">
                  <Cross2Icon className="w-6 h-6" />
                </button>
              </Dialog.Close>
            </div>

            {/* Formulario */}
            <div className="space-y-4">
              {/* Tema */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ¿Qué imagen deseas crear?
                </label>
                <textarea
                  value={topicValue}
                  onChange={(e) => setTopicValue(e.target.value)}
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
                        provider === p.value ? p.color : 'bg-gray-300 hover:bg-gray-400'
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
                        } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex flex-col items-center">
                          <span className="text-lg">{ratio.icon}</span>
                          <span className="text-xs mt-1">{ratio.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                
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
                    Generando... ({timeLeft}s)
                  </div>
                ) : (
                  'Generar Imagen'
                )}
              </button>

              {/* Manejo de errores */}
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
                    alt={topicValue}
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
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};