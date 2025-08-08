import React, { useState, useEffect } from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';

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
  const [images, setImages] = useState<Array<{url: string, createdAt: string}>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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
            url: img.imageUrl || img.url,
            createdAt: img.createdAt,
            id: img._id || img.id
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((image, index) => (
                <div key={image.id || index} className="flex flex-col gap-2">
                  <img 
                    src={image.url} 
                    alt={`Imagen generada ${index + 1}`}
                    className="rounded-lg object-cover w-full h-48 border border-border-light"
                  />
                  <Text className="text-text-secondary text-xs text-center">
                    {new Date(image.createdAt).toLocaleDateString()}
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
    </Box>
  );
};

export default ImageComponent;