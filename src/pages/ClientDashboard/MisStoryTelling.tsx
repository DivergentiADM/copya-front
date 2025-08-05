import { useEffect, useState } from 'react';
import {   Button} from '@/components/ui/button'
import { Card} from '@/components/ui/card'
import {TextField} from '@/components/ui/'
import   {Badge} from '@/components/ui/badge'
import   {Text} from '@/components/ui/text'
import {Heading } from '@/components/ui/heading'
import {Box} from '@/components/ui/box'
import { useToast } from '../../components/Toast';
import { VideoStory } from '../../types/storytelling';
import { useUserStore } from '@/stores/userStore';
import { 
  CalendarIcon, 
  VideoIcon, 
  PersonIcon,
  TokensIcon,
  ReloadIcon
} from '@radix-ui/react-icons';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const MisStorytelling: React.FC = () => {
  const [stories, setStories] = useState<VideoStory[]>([]);
  const [filteredStories, setFilteredStories] = useState<VideoStory[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const { showToast, ToastContainer } = useToast();
  const { user: authUser } = useUserStore();
  const authToken = localStorage.getItem('token');
  
  // Fetch storytelling desde API
  const fetchStories = async () => {
    setLoading(true);
    
    if (!authToken) {
      showToast('No se encontró token de autenticación', 'error');
      setLoading(false);
      return;
    }

    try {
      let url = `${API_BASE_URL}/storytelling/storiesByUser/${authUser.id}`;
      
      if (startDate && endDate) {
        url += `/${startDate}/${endDate}`;
      }

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      const result = await response.json();
      
      if (result.success) {
        setStories(result.data);
        setFilteredStories(result.data);
        setTotalCount(result.count);
        showToast('Storytelling cargados correctamente', 'success');
      } else {
        showToast('Error al cargar storytelling', 'error');
      }
    } catch (error) {
      showToast('Error de conexión', 'error');
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filtrar stories por término de búsqueda
  const applySearchFilter = () => {
    if (!searchTerm) {
      setFilteredStories(stories);
    } else {
      const filtered = stories.filter(story => 
        story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (story.content && story.content.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredStories(filtered);
    }
  };

  // Buscar stories con los filtros actuales
  const handleSearchSubmit = () => {
    fetchStories();
  };

  // Actualizar estado de story localmente
  const updateStoryStatus = (storyId: string, status: string) => {
    setStories(prev => prev.map(story => 
      story._id === storyId ? { ...story, status } : story
    ));
  };

  // --- Handlers ---
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStartDate(e.target.value);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEndDate(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
    setFilteredStories(stories);
  };

  const handleGenerateVideo = async (storyId: string) => {
    try {
      updateStoryStatus(storyId, 'processing');
      showToast('Generando video...', 'info');
      
      // Aquí iría la llamada real a la API para generar el video
    } catch (error) {
      showToast('Error al generar el video', 'error');
    }
  };

  const handleDownloadVideo = (videoUrl: string, title: string) => {
    window.open(videoUrl, '_blank');
  };

  const handlePublishNow = (storyId: string) => {
    console.log('Publicando story:', storyId);
    showToast('Publicando story...', 'info');
  };

  const handleSchedule = (storyId: string) => {
    console.log('Programando story:', storyId);
    showToast('Programando publicación...', 'info');
  };

  const handleEdit = (story: VideoStory) => {
    console.log('Editando story:', story._id);
    showToast('Editando story...', 'info');
  };

  const handleDuplicate = async (storyId: string) => {
    try {
      const original = stories.find(s => s._id === storyId);
      if (!original) return;
      
      const duplicated = {
        ...original,
        _id: Math.random().toString(36).substring(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setStories(prev => [duplicated, ...prev]);
      setFilteredStories(prev => [duplicated, ...prev]);
      showToast('Story duplicado con éxito', 'success');
    } catch (error) {
      showToast('Error al duplicar el story', 'error');
    }
  };

  useEffect(() => {
    applySearchFilter();
  }, [searchTerm, stories]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Heading as="h1" size="7" className="text-gray-900">Mis Storytelling</Heading>
          <Text as="p" className="text-gray-600 mt-1">
            Administra y organiza todos tus storytelling generados
          </Text>
        </div>
        <Text as="div" className="text-sm text-gray-500">
          {totalCount} storytelling{totalCount !== 1 ? 's' : ''} guardado{totalCount !== 1 ? 's' : ''}
        </Text>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar
            </label>
            <TextField.Root>
              <TextField.Input
                placeholder="Buscar por título o contenido..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </TextField.Root>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha inicio
            </label>
            <TextField.Root>
              <TextField.Input
                type="date"
                value={startDate}
                onChange={handleStartDateChange}
              />
            </TextField.Root>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha fin
            </label>
            <TextField.Root>
              <TextField.Input
                type="date"
                value={endDate}
                onChange={handleEndDateChange}
              />
            </TextField.Root>
          </div>
          
          <div className="flex items-end space-x-2">
            <Button 
              onClick={handleSearchSubmit}
              disabled={loading}
              className="flex-1"
              color="purple"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <ReloadIcon className="animate-spin mr-2" />
                  Buscando...
                </span>
              ) : 'Buscar'}
            </Button>
            
            <Button 
              onClick={clearFilters}
              variant="soft"
              className="flex-1"
              color="gray"
            >
              Limpiar
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : filteredStories.length === 0 ? (
        <Card className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="w-12 h-12 text-gray-400" />
          </div>
          <Heading as="h3" size="4" className="text-gray-900 mb-2">
            No se encontraron storytelling
          </Heading>
          <Text as="p" className="text-gray-500 mb-6">
            {stories.length === 0 
              ? "Comienza generando storytelling en el generador de videos" 
              : "Intenta ajustar los filtros de búsqueda"}
          </Text>
          <Button
            onClick={handleSearchSubmit}
            color="purple"
          >
            Intentar de nuevo
          </Button>
        </Card>
      ) : (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredStories.map(story => (
              <Card key={story._id} className="p-4">
                <div className="flex justify-between items-start">
                  <Heading as="h3" size="4" className="text-gray-900">
                    {story.title}
                  </Heading>
                  <Badge 
                    color={
                      story.status === 'draft' ? 'yellow' : 
                      story.status === 'published' ? 'green' : 'blue'
                    }
                  >
                    {story.status}
                  </Badge>
                </div>
                
                <Box className="mt-3 text-sm text-gray-600">
                  <div className="flex items-center mb-1">
                    <CalendarIcon className="w-4 h-4 mr-1 text-gray-500" />
                    <Text>{new Date(story.createdAt).toLocaleDateString()}</Text>
                  </div>
                  
                  <div className="flex items-center mb-1">
                    <VideoIcon className="w-4 h-4 mr-1 text-gray-500" />
                    <Text>{story.platform} • {story.format}</Text>
                  </div>
                  
                  <div className="flex items-center">
                    <PersonIcon className="w-4 h-4 mr-1 text-gray-500" />
                    <Text>{story.targetAudience}</Text>
                  </div>
                </Box>
                
                {story.tags && story.tags.length > 0 && (
                  <Box className="mt-4">
                    <div className="flex flex-wrap gap-1">
                      {story.tags.map((tag, index) => (
                        <Badge 
                          key={index} 
                          variant="soft" 
                          color="gray"
                          className="text-gray-800"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Box>
                )}
                
                <div className="mt-4 flex justify-between">
                  <Button 
                    onClick={() => handleGenerateVideo(story._id)}
                    size="1"
                    color="blue"
                  >
                    Generar Video
                  </Button>
                  <Button 
                    onClick={() => handleEdit(story)}
                    variant="soft"
                    size="1"
                    color="gray"
                  >
                    Editar
                  </Button>
                  <Button 
                    onClick={() => handleDuplicate(story._id)}
                    color="purple"
                    size="1"
                  >
                    Duplicar
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};