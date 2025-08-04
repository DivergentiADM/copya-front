import { useEffect, useState } from 'react';
import { useToast } from '../../components/Toast';
import  {VideoStory}  from '../../types/storytelling';

export const MisStorytelling: React.FC = () => {
  const [stories, setStories] = useState<VideoStory[]>([]);
  const [filteredStories, setFilteredStories] = useState<VideoStory[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const { showToast, ToastContainer } = useToast();

  // Obtener datos de autenticación
  const getAuthData = () => {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    return { token, userId };
  };

  // Fetch storytelling desde API
  const fetchStories = async () => {
    setLoading(true);
    const { token, userId } = getAuthData();
    
    if (!token || !userId) {
      showToast('No se encontró token de autenticación', 'error');
      setLoading(false);
      return;
    }

    try {
      // Construir URL con el formato especificado
      let url = `/storytelling/storiesByUser/${userId}`;
      
      // Agregar fechas solo si ambas están presentes
      if (startDate && endDate) {
        url += `/${startDate}/${endDate}`;
      }

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`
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

  const handleEdit = (story: Storytelling) => {
    console.log('Editando story:', story._id);
    showToast('Editando story...', 'info');
  };

  const handleDuplicate = async (storyId: string) => {
    try {
      // Clonar el story localmente
      const original = stories.find(s => s._id === storyId);
      if (!original) return;
      
      const duplicated = {
        ...original,
        _id: Math.random().toString(36).substring(2, 9), // ID temporal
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

  // Aplicar filtro de búsqueda cuando cambia el término o los stories
  useEffect(() => {
    applySearchFilter();
  }, [searchTerm, stories]);

  // Componente para mostrar cada storytelling
  const StorytellingCard: React.FC<{ story: Storytelling }> = ({ story }) => {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900">{story.title}</h3>
          <span className={`px-2 py-1 text-xs rounded-full ${
            story.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
            story.status === 'published' ? 'bg-green-100 text-green-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {story.status}
          </span>
        </div>
        
        <div className="mt-3 text-sm text-gray-600">
          <div className="flex items-center mb-1">
            <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{new Date(story.createdAt).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center mb-1">
            <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>{story.platform} • {story.format}</span>
          </div>
          
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>{story.targetAudience}</span>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex flex-wrap gap-1">
            {story.tags?.map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-4 flex justify-between">
          <button 
            onClick={() => handleGenerateVideo(story._id)}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Generar Video
          </button>
          <button 
            onClick={() => handleEdit(story)}
            className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Editar
          </button>
          <button 
            onClick={() => handleDuplicate(story._id)}
            className="px-3 py-1 text-sm bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            Duplicar
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Storytelling</h1>
          <p className="text-gray-600 mt-1">Administra y organiza todos tus storytelling generados</p>
        </div>
        <div className="text-sm text-gray-500">
          {totalCount} storytelling{totalCount !== 1 ? 's' : ''} guardado{totalCount !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar
            </label>
            <input
              type="text"
              placeholder="Buscar por título o contenido..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha inicio
            </label>
            <input
              type="date"
              value={startDate}
              onChange={handleStartDateChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha fin
            </label>
            <input
              type="date"
              value={endDate}
              onChange={handleEndDateChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex items-end space-x-2">
            <button
              onClick={handleSearchSubmit}
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Buscando...
                </span>
              ) : 'Buscar'}
            </button>
            <button
              onClick={clearFilters}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : filteredStories.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron storytelling</h3>
          <p className="text-gray-500 mb-6">
            {stories.length === 0 
              ? "Comienza generando storytelling en el generador de videos" 
              : "Intenta ajustar los filtros de búsqueda"}
          </p>
          <button
            onClick={handleSearchSubmit}
            className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            Intentar de nuevo
          </button>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredStories.map(story => (
              <StorytellingCard key={story._id} story={story} />
            ))}
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};