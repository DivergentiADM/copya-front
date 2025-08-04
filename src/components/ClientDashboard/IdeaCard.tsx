// src/components/Content/ContentCard.tsx
import React from 'react';
import { ContentIdea } from '../../types';
import { 
  CalendarIcon, 
  ClockIcon, 
  SparklesIcon,
  ArrowUpTrayIcon,
  CheckCircleIcon,
  ChatBubbleLeftEllipsisIcon,
  HashtagIcon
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

const PlatformTag = ({ platform }: { platform: string }) => {
  const platformColors: Record<string, string> = {
    instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
    facebook: 'bg-blue-600',
    twitter: 'bg-blue-400',
    linkedin: 'bg-blue-700',
    tiktok: 'bg-black',
  };

  return (
    <span 
      className={`px-2 py-1 text-xs font-medium text-white rounded-full ${platformColors[platform] || 'bg-gray-600'}`}
    >
      {platform.charAt(0).toUpperCase() + platform.slice(1)}
    </span>
  );
};

const CategoryBadge = ({ category }: { category: string }) => {
  const categoryColors: Record<string, string> = {
    inspirational: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800',
    educational: 'bg-blue-100 text-blue-800',
    promotional: 'bg-green-100 text-green-800',
    entertaining: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${categoryColors[category] || 'bg-gray-100 text-gray-800'}`}>
      {category}
    </span>
  );
};

const ContentPreview = ({ content }: { content: string }) => {
  return (
    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
      <div className="flex items-start">
        <ChatBubbleLeftEllipsisIcon className="w-5 h-5 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
        <p className="text-gray-600 text-sm line-clamp-3">
          {content}
        </p>
      </div>
    </div>
  );
};

export const IdeaCard: React.FC<IdeaCardProps> = ({
  idea,
  isSelected,
  isGeneratingImage,
  onSelect,
  onPublishNow,
  onSchedule,
  onGenerateImage
}) => {
  return (
    <div 
      className={`border rounded-xl overflow-hidden transition-all duration-200 bg-white ${
        isSelected 
          ? 'border-indigo-500 ring-2 ring-indigo-500 ring-opacity-30 shadow-lg transform scale-[1.01]' 
          : 'border-gray-200 hover:border-indigo-300 hover:shadow-md'
      }`}
    >
      {/* Encabezado con categoría y selección */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-indigo-50 border-b">
        <div className="flex items-center space-x-2">
          {idea.category && <CategoryBadge category={idea.category} />}
          
          <div className="flex items-center space-x-1">
            {idea.platforms?.map((platform, index) => (
              <PlatformTag key={index} platform={platform} />
            ))}
          </div>
        </div>
        
        <button 
          onClick={onSelect}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            isSelected 
              ? 'bg-indigo-500 border-indigo-500 shadow-md' 
              : 'bg-white border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'
          }`}
          aria-label={isSelected ? "Deseleccionar idea" : "Seleccionar idea"}
        >
          {isSelected && (
            <CheckCircleIcon className="w-4 h-4 text-white" />
          )}
        </button>
      </div>
      
      {/* Contenido principal */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2">
          {idea.title}
        </h3>
        
        {/* Vista previa del contenido */}
        {idea.content && <ContentPreview content={idea.content} />}
        
        {/* Hashtags */}
        <div className="mt-4">
          <div className="flex items-center text-xs text-gray-500 mb-1">
            <HashtagIcon className="w-4 h-4 mr-1" />
            <span>Hashtags recomendados</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {idea.hashtags?.map((tag, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-3 py-1 text-sm font-medium text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Acciones */}
      <div className="px-4 pb-4 grid grid-cols-3 gap-3">
        <button
          onClick={onGenerateImage}
          disabled={isGeneratingImage}
          className={`py-2 px-1 flex flex-col items-center justify-center rounded-lg transition-all ${
            isGeneratingImage
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-b from-gray-50 to-gray-100 text-gray-700 hover:from-indigo-50 hover:to-indigo-100 hover:text-indigo-700 shadow-sm hover:shadow-md'
          }`}
        >
          <SparklesIcon className="w-5 h-5 mb-1" />
          <span className="text-xs">Generar imagen</span>
        </button>
        
       
        
        <button
          onClick={onSchedule}
          className="py-2 px-1 flex flex-col items-center justify-center rounded-lg bg-gradient-to-b from-gray-50 to-gray-100 text-gray-700 hover:from-blue-50 hover:to-blue-100 hover:text-blue-700 shadow-sm hover:shadow-md transition-all"
        >
          <CalendarIcon className="w-5 h-5 mb-1" />
          <span className="text-xs">Programar</span>
        </button>
      </div>
    </div>
  );
};