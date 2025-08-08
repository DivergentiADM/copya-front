import { useState, useEffect } from 'react';
import { Box } from "@/components/ui/box"; 
import { Text } from "@/components/ui/text"; 
import { Button } from "@/components/ui/button"; 
import { Select, SelectItem } from "@/components/ui/select"; 
import  TextField  from "@/components/ui/textfield"; 
import { Dialog,DialogTrigger,DialogContent,DialogTitle,DialogClose } from '@/components/ui/dialog';
import ImageComponent from '@/components/ClientDashboard/ImagesComponent';

interface ImageData {
  id: string;
  userId: string;
  fechaInicio: string;
  fechaFin: string;
  title: string;
  description: string;
}

const ImagesPage = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [filteredImages, setFilteredImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOption, setFilterOption] = useState('all');
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  
  // Obtener imágenes desde la API
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Llamada real a la API
        const response = await fetch('/api/images');
        
        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        setImages(data);
        setFilteredImages(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido al cargar las imágenes');
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  useEffect(() => {
    let result = images;
    
    // Filtro por búsqueda
    if (searchTerm) {
      result = result.filter(image => 
        image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.userId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtro por opción seleccionada
    if (filterOption !== 'all') {
      result = result.filter(image => image.userId === filterOption);
    }
    
    setFilteredImages(result);
  }, [searchTerm, filterOption, images]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Volver a cargar las imágenes
    fetchImages();
  };

  // Refactorizamos la función fetchImages para reutilizarla en handleRetry
  const fetchImages = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/images');
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setImages(data);
      setFilteredImages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido al cargar las imágenes');
    } finally {
      setLoading(false);
    }
  };

  const handleImageClick = (image: ImageData) => {
    setSelectedImage(image);
  };

  // Función para crear una nueva imagen
  const handleCreateImage = async (title: string, description: string) => {
    try {
      setLoading(true);
      const response = await fetch('/api/images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      });

      if (!response.ok) {
        throw new Error('Error al crear la imagen');
      }

      const newImage = await response.json();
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
            Galería de Imágenes
          </Text>
          
          <div className="flex gap-3 items-center">
            <Dialog>
              <DialogTrigger>
                <Button className="bg-primary-500 hover:bg-primary-600 text-surface-50 px-4 py-2 rounded-md transition-colors shadow-button">
                  Nueva Imagen
                </Button>
              </DialogTrigger>
              
              <DialogContent className="bg-surface-50 rounded-lg p-6 max-w-md">
                <DialogTitle className="text-xl font-semibold text-text-primary mb-4">
                  Crear Nueva Imagen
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
            placeholder="Buscar por título, descripción o usuario..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          </div>
          
          <div className="w-full md:w-auto">
            <Text className="text-text-secondary text-sm mb-1">Filtrar por usuario</Text>
            <Select 
              value={filterOption} 
              onValueChange={setFilterOption}
              placeholder="Selecciona un usuario"
            >
              <SelectItem value="all">Todos los usuarios</SelectItem>
              {/* Opciones dinámicas basadas en los datos reales */}
              {Array.from(new Set(images.map(img => img.userId))).map(userId => (
                <SelectItem key={userId} value={userId}>
                  Usuario {userId}
                </SelectItem>
              ))}
            </Select>
          </div>
        </div>
        
        {/* Estado de carga */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mb-4"></div>
            <Text className="text-text-secondary">Cargando imágenes...</Text>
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
        
        {/* Resultados */}
        {!loading && !error && (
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
                  Intenta ajustando tus filtros o términos de búsqueda
                </Text>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredImages.map((image) => (
                  <Box 
                    key={image.id} 
                    className="bg-surface-50 rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-shadow cursor-pointer border border-border-light"
                    onClick={() => handleImageClick(image)}
                  >
                    <div className="p-4 border-b border-border-light">
                      <Text className="font-medium text-text-primary truncate">{image.title}</Text>
                      <Text className="text-text-tertiary text-sm mt-1">Usuario: {image.userId}</Text>
                    </div>
                    
                    <div className="p-4">
                      <ImageComponent 
                        userId={image.userId}
                        fechaInicio={image.fechaInicio}
                        fechaFin={image.fechaFin}
                      />
                      
                      <Text className="text-text-secondary text-sm mt-3 line-clamp-2">
                        {image.description}
                      </Text>
                      
                      <div className="flex justify-between mt-4">
                        <Text className="text-text-tertiary text-xs">
                          {image.fechaInicio} - {image.fechaFin}
                        </Text>
                        <Button variant="ghost" className="text-primary-600 hover:text-primary-700 text-sm">
                          Ver detalles
                        </Button>
                      </div>
                    </div>
                  </Box>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Modal de detalle de imagen */}
      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="bg-surface-50 rounded-lg p-6 max-w-4xl">
            <div className="flex justify-between items-start">
              <DialogTitle className="text-2xl font-bold text-text-primary mb-2">
                {selectedImage.title}
              </DialogTitle>
              <DialogClose>
                <Button variant="default" className="text-text-tertiary hover:text-text-secondary">
                  ✕
                </Button>
              </DialogClose>
            </div>
            
            <Text className="text-text-secondary mb-1">Usuario: {selectedImage.userId}</Text>
            <Text className="text-text-tertiary text-sm mb-6">
              {selectedImage.fechaInicio} - {selectedImage.fechaFin}
            </Text>
            
            <div className="flex flex-col md:flex-row gap-6 mb-6">
              <div className="flex-1">
                <ImageComponent 
                  userId={selectedImage.userId}
                  fechaInicio={selectedImage.fechaInicio}
                  fechaFin={selectedImage.fechaFin}
                />
              </div>
              
              <div className="flex-1">
                <Text className="text-text-primary font-medium mb-2">Descripción</Text>
                <Text className="text-text-secondary">{selectedImage.description}</Text>
                
                <div className="mt-6 p-4 bg-surface-100 rounded-lg">
                  <Text className="text-text-primary font-medium mb-3">Detalles Técnicos</Text>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Text className="text-text-tertiary text-sm">ID de Imagen</Text>
                      <Text className="text-text-secondary">{selectedImage.id}</Text>
                    </div>
                    <div>
                      <Text className="text-text-tertiary text-sm">Formato</Text>
                      <Text className="text-text-secondary">PNG</Text>
                    </div>
                    <div>
                      <Text className="text-text-tertiary text-sm">Tamaño</Text>
                      <Text className="text-text-secondary">1280 × 720 px</Text>
                    </div>
                    <div>
                      <Text className="text-text-tertiary text-sm">Fecha de creación</Text>
                      <Text className="text-text-secondary">
                        {new Date().toLocaleDateString()}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 justify-end mt-4">
              <Button variant="default" className="text-text-primary hover:bg-surface-200">
                Descargar
              </Button>
              <Button className="bg-primary-500 hover:bg-primary-600 text-surface-50">
                Compartir
              </Button>
            </div>
          </DialogContent>
        </Dialog>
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
          <DialogClose>
            <Button 
              type="button"
              className="bg-neutral-300 hover:bg-neutral-400 text-text-primary px-4 py-2 rounded-md transition-colors"
            >
              Cancelar
            </Button>
          </DialogClose>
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