import React, { useEffect, useState } from 'react';
import { EnhancedContentCard } from '../../components/Content/EnhancedContentCard';
import { contentAPI } from '../../services/api';
import { useToast } from '../../components/Toast';
import type { ContentIdea } from '../../types';

export const MisIdeas: React.FC = () => {
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [imageLoading, setImageLoading] = useState<{ [key: string]: boolean }>({});
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [hasNextPage, setHasNextPage] = useState<boolean>(false);
  const [hasPrevPage, setHasPrevPage] = useState<boolean>(false);
  const [downloadingImage, setDownloadingImage] = useState<{ [key: string]: boolean }>({});
  const { showToast, ToastContainer } = useToast();
  console.log(ideas);

  useEffect(() => {
    console.log('🔄 MisIdeas useEffect triggered');
    fetchIdeas();
  }, [currentPage, searchTerm, startDate, endDate]);

  const processIdeas = (ideasToProcess: ContentIdea[]): ContentIdea[] => {
    return ideasToProcess.map(idea => {
      const lastImage = idea.media?.filter(m => m.type === 'image').pop();
      return {
        ...idea,
        imageUrl: lastImage?.url || idea.imageUrl || ''
      };
    });
  };

  const fetchIdeas = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 9,
        search: searchTerm,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      };
      
      console.log('🔍 Fetching ideas with params:', params);
      const response = await contentAPI.getIdeas(params);
      console.log('📥 Response from backend:', response);
      console.log('📝 Ideas received:', response.ideas);
      
      setIdeas(processIdeas(response.ideas || []));
      setTotalPages(response.pagination.totalPages);
      setTotalCount(response.pagination.totalCount);
      setHasNextPage(response.pagination.hasNextPage);
      setHasPrevPage(response.pagination.hasPrevPage);
    } catch (err) {
      console.error('❌ Error fetching ideas:', err);
      // Si hay error, mostrar ideas vacías
      setIdeas([]);
      setTotalPages(1);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  // Función temporal para verificar si hay ideas sin filtros
  const fetchAllIdeas = async () => {
    console.log('🎯 Fetching ALL ideas without filters');
    try {
      const response = await contentAPI.getIdeas({ limit: 50 });
      console.log('🔍 ALL Ideas:', response.ideas);
      console.log('📊 Count:', response.ideas?.length);
    } catch (error) {
      console.error('❌ Error fetching all ideas:', error);
    }
  };

  // Agregar botón temporal para verificar
  const handleDebug = () => {
    console.log('🐛 Debug: Current ideas state:', ideas);
    console.log('🐛 Debug: Current filters:', { searchTerm, startDate, endDate });
    fetchAllIdeas();
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStartDate(e.target.value);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEndDate(e.target.value);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
  };

  const handleGenerateImage = async (ideaId: string) => {
    setImageLoading(prev => ({ ...prev, [ideaId]: true }));
    try {
      await contentAPI.generateImage(ideaId);
      await fetchIdeas();
      showToast('¡Imagen generada con éxito! Recuerda que las imágenes son temporales y debes descargarlas antes de que expiren', 'success');
    } catch (error) {
      console.error('Error generating image:', error);
      showToast('Error al generar la imagen. Por favor, intenta de nuevo.', 'error');
    } finally {
      setImageLoading(prev => ({ ...prev, [ideaId]: false }));
    }
  };

  const handleDownloadImage = async (imageUrl: string, title: string) => {
    if (!imageUrl) return;
    
    const imageKey = imageUrl + title;
    setDownloadingImage(prev => ({ ...prev, [imageKey]: true }));
    
    try {
      // Create a safe filename from the idea title
      const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const filename = `${safeTitle}-${Date.now()}.jpg`;
      
      // Try multiple download strategies
      let response;
      
      // 1. Try direct fetch
      try {
        response = await fetch(imageUrl, {
          mode: 'cors',
          credentials: 'omit'
        });
      } catch (directError) {
        console.log('Direct fetch failed, trying with proxy...');
      }
      
      // 2. Try proxy services
      if (!response || !response.ok) {
        const proxyServices = [
          `https://api.allorigins.win/raw?url=${encodeURIComponent(imageUrl)}`,
          `https://corsproxy.io/?${encodeURIComponent(imageUrl)}`
        ];
        
        for (const proxyUrl of proxyServices) {
          try {
            response = await fetch(proxyUrl);
            if (response.ok) break;
          } catch (proxyError) {
            console.log(`Proxy failed, trying next...`);
            continue;
          }
        }
      }
      
      if (!response || !response.ok) {
        throw new Error('Unable to download image from any source');
      }
      
      const blob = await response.blob();
      
      if (!blob.type.startsWith('image/')) {
        throw new Error('Downloaded file is not an image');
      }
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
    } catch (err) {
      console.error('Error downloading image:', err);
      
      const userConfirmed = window.confirm(
        'No se pudo descargar la imagen automáticamente. ¿Quieres abrirla en una nueva pestaña para descargarla manualmente?'
      );
      
      if (userConfirmed) {
        window.open(imageUrl, '_blank', 'noopener,noreferrer');
      }
    } finally {
      setDownloadingImage(prev => ({ ...prev, [imageKey]: false }));
    }
  };

  const handlePublishNow = async (ideaId: string) => {
    console.log('Publishing idea:', ideaId);
    // TODO: Implement publish functionality
  };

  const handleSchedule = async (ideaId: string) => {
    console.log('Scheduling idea:', ideaId);
    // TODO: Implement schedule functionality
  };

  const handleEdit = async (idea: ContentIdea) => {
    console.log('Editing idea:', idea._id);
    // TODO: Implement edit functionality
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-700">
          Mostrando {(currentPage - 1) * 10 + 1} - {Math.min(currentPage * 10, totalCount)} de {totalCount} resultados
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={!hasPrevPage}
            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          {[...Array(totalPages)].map((_, index) => {
            const page = index + 1;
            if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === page
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              );
            } else if (page === currentPage - 2 || page === currentPage + 2) {
              return <span key={page} className="px-3 py-2 text-sm text-gray-500">...</span>;
            }
            return null;
          })}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={!hasNextPage}
            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>
      </div>
    );
  };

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

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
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
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : ideas.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No tienes ideas guardadas</h3>
          <p className="text-gray-500 mb-6">
            {ideas.length === 0 ? "Comienza generando contenido en el generador de ideas" : "Intenta ajustar los filtros"}
          </p>
          <button 
            onClick={handleDebug}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Verificar ideas disponibles
          </button>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {ideas.map(idea => (
              <EnhancedContentCard
                key={idea._id}
                idea={idea}
                onGenerateImage={handleGenerateImage}
                onDownloadImage={handleDownloadImage}
                onPublishNow={handlePublishNow}
                onSchedule={handleSchedule}
                onEdit={handleEdit}
                isGeneratingImage={imageLoading[idea._id] || false}
              />
            ))}
          </div>
          {renderPagination()}
        </div>
      )}
      <ToastContainer />
    </div>
  );
};