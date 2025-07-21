// src/components/Content/ContentCard.tsx
import React from 'react';
import { ContentIdea } from '../../types';
import { 
  CalendarIcon, 
  ClockIcon, 
  PhotoIcon, 
  CheckCircleIcon,
  ArrowUpTrayIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

interface IdeaCardProps {
  idea: ContentIdea;
  isSelected: boolean;
  isGeneratingImage: boolean;
  onSelect: () => void;
  onPublishNow: () => void;
  onSchedule: () => void;
  onGenerateImage: () => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({
  idea,
  isSelected,
  isGeneratingImage,
  onSelect,
  onPublishNow,
  onSchedule,
  onGenerateImage
}) => {
  const statusColors = {
    draft: 'bg-yellow-100 text-yellow-800',
    published: 'bg-green-100 text-green-800',
    scheduled: 'bg-blue-100 text-blue-800',
    archived: 'bg-gray-100 text-gray-800'
  };

  return (
    <div 
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
        isSelected 
          ? 'border-indigo-500 ring-2 ring-indigo-500 ring-opacity-30 shadow-lg' 
          : 'border-gray-200 hover:border-indigo-300 hover:shadow-md'
      }`}
    >
      {/* Encabezado con estado y selección */}
      <div className="flex items-center justify-between p-4 bg-gray-50 border-b">
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[idea.status]}`}>
          {idea.status === 'draft' && 'Borrador'}
          {idea.status === 'published' && 'Publicado'}
          {idea.status === 'scheduled' && 'Programado'}
          {idea.status === 'archived' && 'Archivado'}
        </span>
        
        <button 
          onClick={onSelect}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected 
              ? 'bg-indigo-500 border-indigo-500' 
              : 'bg-white border-gray-300 hover:border-indigo-400'
          }`}
        >
          {isSelected && (
            <CheckCircleIcon className="w-4 h-4 text-white" />
          )}
        </button>
      </div>
      
      {/* Imagen */}
      <div className="relative aspect-video bg-gray-100">
        {idea.imageUrl ? (
          <img 
            src={idea.imageUrl} 
            alt={`Visual para ${idea.title}`} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 text-gray-400">
            <PhotoIcon className="w-12 h-12 mb-2" />
            <p className="text-sm">Sin imagen</p>
          </div>
        )}
        
        {/* Overlay para generación de imagen */}
        {isGeneratingImage && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white mb-2"></div>
              <span className="text-white text-sm">Generando imagen...</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Contenido */}
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{idea.title}</h3>
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">{idea.description}</p>
          </div>
          
          <div className="flex flex-col items-end">
            <span className="text-xs text-gray-500 flex items-center">
              <ClockIcon className="w-3 h-3 mr-1" />
              {idea.estimatedTime} min
            </span>
          </div>
        </div>
        
        {/* Hashtags */}
        <div className="mt-3 flex flex-wrap gap-1">
          {idea.hashtags?.slice(0, 4).map((tag, index) => (
            <span 
              key={index} 
              className="inline-flex items-center px-2 py-1 text-xs font-medium text-indigo-700 bg-indigo-100 rounded-full"
            >
              #{tag}
            </span>
          ))}
          {idea.hashtags && idea.hashtags.length > 4 && (
            <span className="text-xs text-gray-500">
              +{idea.hashtags.length - 4} más
            </span>
          )}
        </div>
      </div>
      
      {/* Acciones */}
      <div className="px-4 pb-4 grid grid-cols-3 gap-2">
        <button
          onClick={onGenerateImage}
          disabled={isGeneratingImage}
          className={`py-2 text-xs flex flex-col items-center justify-center rounded-lg transition-colors ${
            isGeneratingImage
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-50 hover:bg-indigo-50 text-gray-700 hover:text-indigo-700'
          }`}
        >
          <SparklesIcon className="w-5 h-5 mb-1" />
          <span>Imagen</span>
        </button>
        
        <button
          onClick={onPublishNow}
          className="py-2 text-xs flex flex-col items-center justify-center rounded-lg bg-gray-50 hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors"
        >
          <ArrowUpTrayIcon className="w-5 h-5 mb-1" />
          <span>Publicar</span>
        </button>
        
        <button
          onClick={onSchedule}
          className="py-2 text-xs flex flex-col items-center justify-center rounded-lg bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 transition-colors"
        >
          <CalendarIcon className="w-5 h-5 mb-1" />
          <span>Programar</span>
        </button>
      </div>
    </div>
  );
};