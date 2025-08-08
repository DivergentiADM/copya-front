import { useState, useEffect } from 'react';
import { Box } from "@/components/ui/box"; 
import { Text } from "@/components/ui/text"; 
import { Button } from "@/components/ui/button"; 
import  TextField  from "@/components/ui/textfield"; 
import { useUserStore } from '@/stores/userStore';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface ImageData {
  id: string;
  url: string;
  userId: string;
  fechaInicio: string;
  fechaFin: string;
  title: string;
  description: string;
  generatedBy: string;
  prompt: string;
  createdAt: string;
}

const ImagesPage = () => {
  const user = useUserStore((state) => state.user);
  const [images, setImages] = useState<ImageData[]>([]);
  const [filteredImages, setFilteredImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  const [startDate, setStartDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [hasSearched, setHasSearched] = useState(false);
  
  // Función para buscar imágenes
  const handleSearch = async () => {
    if (!user?.id) {
      setError('Debes iniciar sesión para ver las imágenes');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);
      
      // Llamada real a la API
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
      const response = await fetch(
        `${API_BASE_URL}/imagen/${user.id}/${startDate}/${endDate}`,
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
        // Mapear las imágenes a nuestro formato
        const formattedImages: ImageData[] = data.data.images.map((img: any) => ({
          id: img._id || img.id,
          url: img.imageUrl || img.url,
          userId: user.id,
          fechaInicio: startDate,
          fechaFin: endDate,
          title: img.prompt || `Imagen`,
          description: `Generada con ${img.generatedBy || 'IA'}`,
          generatedBy: img.generatedBy || 'unknown',
          prompt: img.prompt || '',
          createdAt: img.createdAt || new Date().toISOString()
        }));
        
        setImages(formattedImages);
        setFilteredImages(formattedImages);
      } else {
        setImages([]);
        setFilteredImages([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido al cargar las imágenes');
      setImages([]);
      setFilteredImages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = images;
    
    // Filtro por búsqueda
    if (searchTerm) {
      result = result.filter(image => 
        image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredImages(result);
  }, [searchTerm, images]);

  const handleRetry = () => {
    handleSearch();
  };

  // Función para crear una nueva imagen
  const handleCreateImage = async (title: string, description: string) => {
    try {
      setLoading(true);
      // En una implementación real, aquí harías la llamada a la API
      const newImage: ImageData = {
        id: Date.now().toString(),
        url: '',
        userId: user?.id || 'current-user',
        fechaInicio: startDate,
        fechaFin: endDate,
        title,
        description,
        generatedBy: 'openai',
        prompt: title,
        createdAt: new Date().toISOString()
      };
      
      setImages(prev => [...prev, newImage]);
      setFilteredImages(prev => [...prev, newImage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido al crear la imagen');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="min-h-screen bg-surface-100 p-4 md:p-8">
      <div className="flex flex-col gap-6 max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-4">
          <Text className="text-3xl font-bold text-text-primary">
            Mis Imágenes Generadas
          </Text>
          
          <div className="flex gap-3 items-center">
            <Dialog>
              <DialogTrigger>
                <Button className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button">
                  Generar Nueva Imagen
                </Button>
              </DialogTrigger>
              
              <DialogContent className="bg-surface-50 rounded-lg p-6 max-w-md">
                <DialogTitle className="text-xl font-semibold text-text-primary mb-4">
                  Generar Nueva Imagen
                </DialogTitle>
                
                <CreateImageForm onCreate={handleCreateImage} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        
        {/* Filtros y búsqueda */}
        <div className="flex flex-col md:flex-row gap-4 bg-surface-50 p-4 rounded-lg shadow-card mb-6 items-end">
          <div className="flex-1 w-full">
            <Text className="text-text-secondary text-sm mb-1">Buscar</Text>
            <TextField.Input 
              placeholder="Buscar por título o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="w-full md:w-auto">
            <Text className="text-text-secondary text-sm mb-1">Fecha Inicio</Text>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <div className="w-full md:w-auto">
            <Text className="text-text-secondary text-sm mb-1">Fecha Fin</Text>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <div className="w-full md:w-auto">
            <Button 
              className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button h-full"
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                  Buscando...
                </div>
              ) : (
                'Buscar'
              )}
            </Button>
          </div>
        </div>
        
        {/* Estado de carga */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mb-4"></div>
            <Text className="text-text-secondary">Buscando imágenes...</Text>
          </div>
        )}
        
        {/* Manejo de errores */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <Text className="text-error-600 font-medium text-lg mb-3">Error</Text>
            <Text className="text-text-secondary mb-4">{error}</Text>
            <Button 
              className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button"
              onClick={handleRetry}
            >
              Reintentar
            </Button>
          </div>
        )}
        
        {/* Mensaje inicial */}
        {!hasSearched && !loading && !error && (
          <div className="flex flex-col items-center justify-center py-16 bg-surface-50 rounded-lg">
            <Text className="text-text-primary text-xl mb-2">Mis Imágenes Generadas</Text>
            <Text className="text-text-secondary max-w-md text-center mb-4">
              Selecciona un rango de fechas y haz clic en "Buscar" para ver tus imágenes generadas con IA.
            </Text>
            <Button 
              className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button"
              onClick={handleSearch}
            >
              Buscar Imágenes
            </Button>
          </div>
        )}
        
        {/* Resultados */}
        {hasSearched && !loading && !error && (
          <>
            <div className="flex justify-between mb-2">
              <Text className="text-text-secondary">
                Mostrando {filteredImages.length} de {images.length} imágenes
              </Text>
            </div>
            
            {filteredImages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-surface-50 rounded-lg">
                <Text className="text-text-primary text-xl mb-2">No se encontraron imágenes</Text>
                <Text className="text-text-secondary max-w-md text-center">
                  No se encontraron imágenes para el período seleccionado. Intenta con otras fechas.
                </Text>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredImages.map((image) => (
                  <div 
                    key={image.id} 
                    className="flex flex-col gap-2 cursor-pointer group"
                    onClick={() => setSelectedImage(image)}
                  >
                    <div className="relative overflow-hidden rounded-lg border border-border-light">
                      <img 
                        src={image.url} 
                        alt={image.title}
                        className="object-cover w-full h-32 transition-transform duration-200 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 text-white font-medium text-sm transition-opacity duration-200">
                          Ver
                        </span>
                      </div>
                    </div>
                    <Text className="text-text-secondary text-xs text-center bg-surface-100 py-1 px-2 rounded">
                      {image.description}
                    </Text>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Modal de detalle de imagen */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-surface-50 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-border-light">
              <Text className="text-text-primary font-medium">
                Imagen generada con {selectedImage.generatedBy}
              </Text>
              <button 
                onClick={() => setSelectedImage(null)}
                className="text-text-tertiary hover:text-text-secondary p-1 rounded-full hover:bg-surface-200"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-4 flex justify-center">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title}
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>
            
            <div className="p-4 border-t border-border-light flex flex-col sm:flex-row gap-3 justify-between items-center">
              <Text className="text-text-secondary text-sm truncate max-w-full">
                {selectedImage.prompt}
              </Text>
              <div className="flex gap-2">
                <button 
                  className="bg-neutral-300 hover:bg-neutral-400 text-text-primary px-4 py-2 rounded-md transition-colors"
                  onClick={() => {
                    // Create a temporary link to download the image
                    const link = document.createElement('a');
                    link.href = selectedImage.url;
                    // Create filename from prompt (sanitize it)
                    const sanitizedPrompt = selectedImage.prompt.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
                    link.download = `imagen_${sanitizedPrompt || 'generated'}.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  Descargar
                </button>
                <Button 
                  className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors"
                  onClick={() => setSelectedImage(null)}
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

// Componente separado para el formulario de creación
interface CreateImageFormProps {
  onCreate: (title: string, description: string) => void;
}

const CreateImageForm = ({ onCreate }: CreateImageFormProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3">
        <label className="text-text-secondary">
          Título
          <TextField.Root className="mt-1">
            <TextField.Input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ingresa un título..." 
              
            />
          </TextField.Root>
        </label>
        
        <label className="text-text-secondary">
          Descripción
          <TextField.Root className="mt-1">
            <TextField.Input 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Agrega una descripción..." 
            />
          </TextField.Root>
        </label>
        
        <div className="flex gap-3 mt-4">
          <button 
            type="button"
            className="bg-neutral-300 hover:bg-neutral-400 text-text-primary px-4 py-2 rounded-md transition-colors"
            onClick={() => {}} // Cerrar diálogo
          >
            Cancelar
          </button>
          <Button 
            type="submit"
            className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors"
          >
            Generar
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ImagesPage;