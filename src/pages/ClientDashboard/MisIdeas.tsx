import { useEffect, useState } from 'react';
import { EnhancedContentCard } from '../../components/Content/EnhancedContentCard';
import { useToast } from '../../components/Toast';
import type { ContentIdea } from '../../types/content';
import { useUserStore } from '@/stores/userStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const MisIdeas: React.FC = () => {
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [filteredIdeas, setFilteredIdeas] = useState<ContentIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const { showToast, ToastContainer } = useToast();

  const { user: authUser } = useUserStore();
  const authToken = localStorage.getItem('token');
  const id = authUser.id

  console.log(authUser,authToken);
  

  // Fetch ideas desde API con el formato correcto
  const fetchIdeas = async () => {
    setLoading(true);
  
    
    if (!authToken || !id) {
      showToast('No se encontró token de autenticación', 'error');
      setLoading(false);
      return;
    }

    try {
      // Construir URL con el formato especificado
      let url = `${API_BASE_URL}/content/ideas/${id}`;
      
      // Agregar fechas solo si ambas están presentes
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
        setIdeas(result.data);
        setFilteredIdeas(result.data);
        setTotalCount(result.count);
        showToast('Ideas cargadas correctamente', 'success');
      } else {
        showToast('Error al cargar ideas', 'error');
      }
    } catch (error) {
      showToast('Error de conexión', 'error');
      console.error('Error fetching ideas:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filtrar ideas por término de búsqueda
  const applySearchFilter = () => {
    if (!searchTerm) {
      setFilteredIdeas(ideas);
    } else {
      const filtered = ideas.filter(idea => 
        idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredIdeas(filtered);
    }
  };

  // Buscar ideas con los filtros actuales
  const handleSearchSubmit = () => {
    fetchIdeas();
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
    setFilteredIdeas(ideas);
  };

  const handleGenerateImage = async (ideaId: string) => {
    try {
      showToast('Generando imagen...', 'info');
      
      // Aquí iría la llamada real a la API para generar imagen
    } catch (error) {
      showToast('Error al generar la imagen', 'error');
    }
  };

  const handleDownloadImage = (imageUrl: string, title: string) => {
    window.open(imageUrl, '_blank');
  };

  const handlePublishNow = (ideaId: string) => {
    console.log('Publicando idea:', ideaId);
    showToast('Publicando idea...', 'info');
  };

  const handleSchedule = (ideaId: string) => {
    console.log('Programando idea:', ideaId);
    showToast('Programando publicación...', 'info');
  };

  const handleEdit = (idea: ContentIdea) => {
    console.log('Editando idea:', idea._id);
    showToast('Editando idea...', 'info');
  };

  const handleDuplicate = async (ideaId: string) => {
    try {
      // Clonar la idea localmente
      const original = ideas.find(i => i._id === ideaId);
      if (!original) return;
      
      const duplicated = {
        ...original,
        _id: Math.random().toString(36).substring(2, 9), // ID temporal
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setIdeas(prev => [duplicated, ...prev]);
      setFilteredIdeas(prev => [duplicated, ...prev]);
      showToast('Idea duplicada con éxito', 'success');
    } catch (error) {
      showToast('Error al duplicar la idea', 'error');
    }
  };

  // Aplicar filtro de búsqueda cuando cambia el término o las ideas
  useEffect(() => {
    applySearchFilter();
  }, [searchTerm, ideas]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Ideas de Contenido</h1>
          <p className="text-gray-600 mt-1">Administra y organiza todas tus ideas de contenido generadas</p>
        </div>
        <div className="text-sm text-gray-500">
          {totalCount} idea{totalCount !== 1 ? 's' : ''} guardada{totalCount !== 1 ? 's' : ''}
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
      ) : filteredIdeas.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron ideas</h3>
          <p className="text-gray-500 mb-6">
            {ideas.length === 0 
              ? "Comienza generando contenido en el generador de ideas" 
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
            {filteredIdeas.map(idea => (
              <EnhancedContentCard
                key={idea._id}
                idea={idea}
                onGenerateImage={handleGenerateImage}
                onDownloadImage={handleDownloadImage}
                onPublishNow={handlePublishNow}
                onSchedule={handleSchedule}
                onEdit={handleEdit}
                onDuplicate={handleDuplicate}
                isGeneratingImage={false}
              />
            ))}
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};