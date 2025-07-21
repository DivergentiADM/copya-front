// src/components/Content/ContentCard.tsx
import React, { ChangeEvent, useRef, useState, useEffect } from 'react';
import { Calendar, ImagePlus, Upload, Check, Bookmark, Heart, MessageCircle, Send, Bookmark as SaveIcon, MoreHorizontal, ChevronLeft, ChevronRight, Edit, Save, RefreshCcw } from 'lucide-react';
import type { ContentIdea } from '../../types';

interface ContentCardProps {
  idea: ContentIdea;
  isSelected: boolean;
  isGeneratingImage: boolean;
  onSelect: () => void;
  onPublishNow: () => void;
  onSchedule: () => void;
  onGenerateImage: () => void;
  onImageUpload: (file: File) => void;
  onUpdateContent: (newContent: string) => void;
  onRegenerate: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  idea,
  isSelected,
  isGeneratingImage,
  onSelect,
  onPublishNow,
  onSchedule,
  onGenerateImage,
  onImageUpload,
  onUpdateContent,
  onRegenerate
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(idea.content);

  useEffect(() => {
    setEditedContent(idea.content);
  }, [idea.content]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const imageMedia = idea.media?.filter(m => m.type === 'image') || [];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imageMedia.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + imageMedia.length) % imageMedia.length);
  };

  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden border-2 transition-all duration-300 ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-gray-300'}`}>
      <div className="p-4 flex items-start">
        <button
          onClick={onSelect}
          className={`mt-1 flex items-center justify-center h-6 w-6 rounded-full border-2 ${isSelected ? 'bg-blue-500 border-blue-500 text-white' : 'border-gray-300 text-transparent'}`}>
          {isSelected && <Check size={16} />}
        </button>
        
        <div className="ml-4 flex-1">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-gray-900">{idea.title}</h3>
            {idea.isSaved && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                <Bookmark size={14} className="mr-1" />
                Guardada
              </span>
            )}
          </div>
          
          <div className="w-full max-w-[300px] mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-[2.5rem] h-[550px] shadow-xl flex flex-col">
            <div className="w-full rounded-[2rem] overflow-hidden bg-white flex flex-col h-full">
              <div className="p-2 flex items-center justify-between border-b flex-shrink-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                  <div className="ml-2">
                    <div className="text-sm font-semibold">{idea.userId.businessInfo.name ? idea.userId.businessInfo.name : 'Usuario desconocido'}</div>
                  </div>
                </div>
                <MoreHorizontal size={20} />
              </div>

              <div className="flex-grow overflow-y-auto">
                <div className="bg-gray-100 w-full aspect-square flex items-center justify-center flex-shrink-0 relative">
                  {imageMedia.length > 0 ? (
                    <>
                      <img
                        src={imageMedia[currentImageIndex].url}
                        alt={idea.title}
                        className="w-full h-full object-cover"
                      />
                      {imageMedia.length > 1 && (
                        <>
                          <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-1">
                            <ChevronLeft size={20} />
                          </button>
                          <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-1">
                            <ChevronRight size={20} />
                          </button>
                          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                            {imageMedia.map((_, index) => (
                              <div key={index} className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-gray-400'}`}></div>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="text-center p-4 text-gray-500">
                      <ImagePlus className="h-12 w-12 mx-auto mb-2" />
                      <p className="text-sm">Sin imagen</p>
                    </div>
                  )}
                </div>

                <div className="p-3 flex justify-between flex-shrink-0">
                  <div className="flex space-x-4">
                    <Heart size={24} className="text-gray-900" />
                    <MessageCircle size={24} className="text-gray-900" />
                    <Send size={24} className="text-gray-900" />
                  </div>
                  <SaveIcon size={24} className="text-gray-900" />
                </div>

                <div className="px-3 pb-3">
                  {isEditing ? (
                    <textarea
                      value={editedContent}
                      onChange={(e) => setEditedContent(e.target.value)}
                      className="w-full h-40 p-2 border rounded"
                    />
                  ) : (
                    <div className="text-sm">
                      <span className="font-semibold mr-1">{idea.userId.businessInfo.name}</span>
                      {idea.content}
                    </div>
                  )}
                  {/* Hashtags - Versión mejorada */}
                      <div className="bg-white px-3 pb-3">
                        <div className="text-sm text-blue-500 flex flex-wrap gap-1 max-w-full overflow-hidden">
                          {idea.hashtags.map((tag, index) => (
                            <span key={index} className="inline-block truncate max-w-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
            
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {isEditing ? (
              <button
                onClick={() => {
                  onUpdateContent(editedContent);
                  setIsEditing(false);
                }}
                className="flex items-center text-sm bg-green-500 text-white px-3 py-1.5 rounded hover:bg-green-600 transition-colors"
              >
                <Save size={16} className="mr-1" />
                Guardar
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center text-sm bg-blue-500 text-white px-3 py-1.5 rounded hover:bg-blue-600 transition-colors"
              >
                <Edit size={16} className="mr-1" />
                Editar
              </button>
            )}
            <button
              onClick={onGenerateImage}
              disabled={isGeneratingImage}
              className={`flex items-center text-sm px-3 py-1.5 rounded transition-colors ${
                isGeneratingImage 
                  ? 'bg-gray-100 text-gray-500' 
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}>
              <ImagePlus size={16} className="mr-1" />
              {isGeneratingImage ? 'Generando...' : 'Generar Imagen'}
            </button>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-200 transition-colors">
              <Upload size={16} className="mr-1" />
              Subir Imagen
            </button>
            <button
              onClick={onRegenerate}
              className="flex items-center text-sm bg-blue-100 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-200 transition-colors"
            >
              <RefreshCcw size={16} className="mr-1" />
              Regenerar
            </button>
          </div>
          
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              onClick={onPublishNow}
              className="flex items-center bg-gradient-to-r from-pink-500 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-pink-600 hover:to-orange-600 transition-colors">
              <span>Publicar Ahora</span>
            </button>
            <button
              onClick={onSchedule}
              className="flex items-center bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">
              <Calendar size={16} className="mr-1" />
              <span>Programar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};