import React, { useState, useEffect } from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';

interface ImageData {
  id: string;
  url: string;
  createdAt: string;
  generatedBy: string; // Provider information
  prompt: string;
}

interface ImageComponentProps {
  userId: string;
  fechaInicio: string; // Formato esperado: YYYY-MM-DD
  fechaFin: string;   // Formato esperado: YYYY-MM-DD
}

const ImageComponent: React.FC<ImageComponentProps> = ({ 
  userId, 
  fechaInicio, 
  fechaFin 
}) => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Usar la URL base de la API desde las variables de entorno
        const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
        
        const response = await fetch(
          `${API_BASE_URL}/imagen/${userId}/${fechaInicio}/${fechaFin}`,
          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.success && data.data && data.data.images) {
          // Mapear las imágenes a un formato más usable
          const formattedImages = data.data.images.map((img: any) => ({
            id: img._id || img.id,
            url: img.imageUrl || img.url,
            createdAt: img.createdAt,
            generatedBy: img.generatedBy || 'unknown',
            prompt: img.prompt || ''
          }));
          setImages(formattedImages);
        } else {
          throw new Error('No se encontraron imágenes');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (userId && fechaInicio && fechaFin) {
      fetchImages();
    }
  }, [userId, fechaInicio, fechaFin]);

  const handleRetry = () => {
    setImages([]);
    setError(null);
    setLoading(true);
  };

  const handleImageClick = (image: ImageData) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleDownload = (imageUrl: string, prompt: string) => {
    // Create a temporary link to download the image
    const link = document.createElement('a');
    link.href = imageUrl;
    // Create filename from prompt (sanitize it)
    const sanitizedPrompt = prompt.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    link.download = `imagen_${sanitizedPrompt || 'generated'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!userId || !fechaInicio || !fechaFin) {
    return (
      <Box className="border border-neutral-300 rounded-lg p-4 bg-surface-50 shadow-card">
        <div className="py-4 text-center">
          <Text className="text-text-secondary">
            Proporcione un usuario y rango de fechas válidos
          </Text>
        </div>
      </Box>
    );
  }

  return (
    <Box className="border border-neutral-300 rounded-lg p-4 bg-surface-50 shadow-card">
      <div className="flex flex-col gap-4">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        )}

        {error && (
          <div className="flex flex-col gap-3 items-center py-4">
            <Text className="text-error-600 font-medium">
              Error al cargar las imágenes
            </Text>
            <Text className="text-text-secondary text-sm">{error}</Text>
            <Button 
              className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button mt-2"
              onClick={handleRetry}
            >
              Reintentar
            </Button>
          </div>
        )}

        {!loading && images.length > 0 && (
          <div className="flex flex-col gap-4">
            <Text className="text-text-primary font-medium">
              Imágenes generadas ({fechaInicio} - {fechaFin})
            </Text>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {images.map((image) => (
                <div 
                  key={image.id} 
                  className="flex flex-col gap-2 cursor-pointer group"
                  onClick={() => handleImageClick(image)}
                >
                  <div className="relative overflow-hidden rounded-lg border border-border-light">
                    <img 
                      src={image.url} 
                      alt={`Imagen generada con ${image.generatedBy}`}
                      className="object-cover w-full h-32 transition-transform duration-200 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 text-white font-medium text-sm transition-opacity duration-200">
                        Ver
                      </span>
                    </div>
                  </div>
                  <Text className="text-text-secondary text-xs text-center bg-surface-100 py-1 px-2 rounded">
                    {image.generatedBy}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && images.length === 0 && !error && (
          <div className="py-8 text-center">
            <Text className="text-text-secondary">
              No se encontraron imágenes para el período seleccionado
            </Text>
          </div>
        )}
      </div>

      {/* Modal for full image view */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-surface-50 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-border-light">
              <Text className="text-text-primary font-medium">
                Imagen generada con {selectedImage.generatedBy}
              </Text>
              <button 
                onClick={handleCloseModal}
                className="text-text-tertiary hover:text-text-secondary p-1 rounded-full hover:bg-surface-200"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-4 flex justify-center">
              <img 
                src={selectedImage.url} 
                alt={`Imagen generada con ${selectedImage.generatedBy}`}
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>
            
            <div className="p-4 border-t border-border-light flex flex-col sm:flex-row gap-3 justify-between items-center">
              <Text className="text-text-secondary text-sm truncate max-w-full">
                {selectedImage.prompt}
              </Text>
              <div className="flex gap-2">
                <Button 
                  className="bg-neutral-300 hover:bg-neutral-400 text-text-primary px-4 py-2 rounded-md transition-colors"
                  onClick={() => handleDownload(selectedImage.url, selectedImage.prompt)}
                >
                  Descargar
                </Button>
                <Button 
                  className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors"
                  onClick={handleCloseModal}
                >
                  Cerrar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Box>
  );
};

export default ImageComponent;