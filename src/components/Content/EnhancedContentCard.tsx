import React, { useState, ChangeEvent, useRef } from 'react';
import { Calendar, ImagePlus, Upload, Check, Heart, MessageCircle, Send, Download, Edit3, BarChart3, Sparkles, Copy, ExternalLink, Clock } from 'lucide-react';
import type { ContentIdea } from '../../types';

interface EnhancedContentCardProps {
  idea: ContentIdea;
  onGenerateImage: (ideaId: string) => void;
  onDownloadImage: (imageUrl: string, title: string) => void;
  onPublishNow: (ideaId: string) => void;
  onSchedule: (ideaId: string) => void;
  onEdit: (idea: ContentIdea) => void;
  isGeneratingImage: boolean;
}

export const EnhancedContentCard: React.FC<EnhancedContentCardProps> = ({
  idea,
  onGenerateImage,
  onDownloadImage,
  onPublishNow,
  onSchedule,
  onEdit,
  isGeneratingImage
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'platforms' | 'metrics'>('preview');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [copied, setCopied] = useState(false);
  const [showExpirationWarning, setShowExpirationWarning] = useState(false);

  const imageMedia = idea.media?.filter(m => m.type === 'image') || [];
  const hasImages = imageMedia.length > 0;
  const hasTemporaryImage = hasImages && imageMedia.some(img => img.url?.includes('openai.com'));

  const handleGenerateImage = () => {
    onGenerateImage(idea._id);
  };

  const handleDownloadImage = (imageUrl: string, title: string) => {
    onDownloadImage(imageUrl, title);
    setShowExpirationWarning(false);
  };

  const handleImageLoad = () => {
    if (hasTemporaryImage) {
      setShowExpirationWarning(true);
    }
  };
  
  const platforms = ['instagram', 'facebook', 'linkedin'];
  const platformIcons = {
    instagram: '📸',
    facebook: '📘',
    linkedin: '💼'
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPlatformContent = (platform: string) => {
    const platformData = idea.platformContent[platform as keyof typeof idea.platformContent];
    return {
      content: platformData?.optimizedContent || idea.content,
      hashtags: platformData?.hashtags || idea.hashtags,
      mentions: platformData?.mentions || []
    };
  };

  const formatPostText = (platform: string) => {
    const { content, hashtags } = getPlatformContent(platform);
    return `${content}\n\n${hashtags.map(tag => `#${tag}`).join(' ')}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{idea.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">
                {idea.category}
              </span>
              <span>•</span>
              <span>{new Date(idea.createdAt).toLocaleDateString('es-ES')}</span>
              <span>•</span>
              <span className="capitalize">{idea.status}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(idea)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Editar idea"
            >
              <Edit3 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'preview'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Vista Previa
          </button>
          <button
            onClick={() => setActiveTab('platforms')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'platforms'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Plataformas
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'metrics'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Métricas
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === 'preview' && (
          <div className="space-y-4">
            {/* Image Section */}
            {hasImages ? (
              <div className="relative group">
                <img
                  src={imageMedia[0].url}
                  alt={idea.title}
                  className="w-full h-64 object-cover rounded-lg"
                  onLoad={handleImageLoad}
                />
                
                {/* Expiration Warning */}
                {hasTemporaryImage && (
                  <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                    <Clock size={12} />
                    Expira en 1 hora
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => handleDownloadImage(imageMedia[0].url, idea.title)}
                    className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full hover:bg-white transition-all duration-200 flex items-center gap-2 shadow-lg transform scale-95 group-hover:scale-100"
                    title="Descargar imagen"
                  >
                    <Download size={16} className="text-blue-600" />
                    <span className="text-sm font-medium">Descargar</span>
                  </button>
                </div>
                
                {/* Expiration Warning Toast */}
                {showExpirationWarning && (
                  <div className="absolute -bottom-16 left-0 right-0 bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-sm">
                    <div className="flex items-start gap-2">
                      <Clock size={16} className="text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-800">¡Importante!</p>
                        <p className="text-yellow-700 text-xs">
                          Esta imagen expira en 1 hora. ¡Descárgala ahora para no perderla!
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-64 bg-gray-100 rounded-lg flex flex-col items-center justify-center">
                <div className="text-center">
                  <ImagePlus className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm mb-3">Sin imagen generada</p>
                  <button
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage}
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isGeneratingImage ? (
                      <>
                        <Sparkles className="inline w-4 h-4 mr-1 animate-spin" />
                        Generando...
                      </>
                    ) : (
                      <>
                        <ImagePlus className="inline w-4 h-4 mr-1" />
                        Generar Imagen
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">Contenido</h4>
                <button
                  onClick={() => copyToClipboard(formatPostText('instagram'))}
                  className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1"
                >
                  <Copy size={14} />
                  {copied ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{idea.content}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {idea.hashtags.map((tag, index) => (
                  <span key={index} className="text-blue-500 text-xs bg-blue-50 px-2 py-1 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => onPublishNow(idea._id)}
                className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
              >
                Publicar Ahora
              </button>
              <button
                onClick={() => onSchedule(idea._id)}
                className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                <Calendar className="inline w-4 h-4 mr-1" />
                Programar
              </button>
            </div>
          </div>
        )}

        {activeTab === 'platforms' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {platforms.map(platform => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedPlatform === platform
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{platformIcons[platform as keyof typeof platformIcons]}</span>
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Contenido optimizado:</h5>
                <p className="text-sm text-gray-700">
                  {getPlatformContent(selectedPlatform).content}
                </p>
              </div>

              <div>
                <h5 className="font-medium text-gray-900 mb-1">Hashtags:</h5>
                <div className="flex flex-wrap gap-1">
                  {getPlatformContent(selectedPlatform).hashtags.map((tag, index) => (
                    <span key={index} className="text-blue-500 text-xs bg-blue-50 px-2 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {getPlatformContent(selectedPlatform).mentions.length > 0 && (
                <div>
                  <h5 className="font-medium text-gray-900 mb-1">Menciones:</h5>
                  <div className="flex flex-wrap gap-1">
                    {getPlatformContent(selectedPlatform).mentions.map((mention, index) => (
                      <span key={index} className="text-gray-600 text-xs bg-gray-100 px-2 py-1 rounded">
                        @{mention}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Likes</span>
                  <Heart size={16} className="text-red-500" />
                </div>
                <p className="text-lg font-bold text-gray-900">{idea.metrics.likes}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Comentarios</span>
                  <MessageCircle size={16} className="text-blue-500" />
                </div>
                <p className="text-lg font-bold text-gray-900">{idea.metrics.comments}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Shares</span>
                  <Send size={16} className="text-green-500" />
                </div>
                <p className="text-lg font-bold text-gray-900">{idea.metrics.shares}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Alcance</span>
                  <BarChart3 size={16} className="text-purple-500" />
                </div>
                <p className="text-lg font-bold text-gray-900">{idea.metrics.reach}</p>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Engagement</span>
                <Sparkles size={16} className="text-yellow-500" />
              </div>
              <p className="text-lg font-bold text-gray-900">{idea.metrics.engagement}%</p>
            </div>

            <div className="text-xs text-gray-500">
              <p><strong>Modelo IA:</strong> {idea.generationData.aiModel}</p>
              <p><strong>Generado:</strong> {new Date(idea.generationData.generatedAt).toLocaleString('es-ES')}</p>
              {idea.generationData.temperature && (
                <p><strong>Temperatura:</strong> {idea.generationData.temperature}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};