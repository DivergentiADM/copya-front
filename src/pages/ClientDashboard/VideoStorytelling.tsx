import React, { useState, useEffect } from 'react';
import { useUserStore } from '../../stores/userStore';
import { useStorytellingStore } from '../../stores/storytellingStore';
import {  Camera, Lightbulb, Clock, Settings, Download, Video, Music, Palette, Zap } from 'lucide-react';

interface VideoStory {
  platform: string;
  format: string;
  duration: number;
  story: {
    script: {
      title: string;
      hook: string;
      scenes: Array<{
        scene: number;
        duration: number;
        description: string;
        camera: string;
        lighting: string;
        talent: string;
        props: string;
        audio: string;
        text: string;
      }>;
      cta: string;
      hashtags: string[];
    };
    storyboard: Array<{
      scene: number;
      duration: number;
      description: string;
      camera: string;
      lighting: string;
      transition: string;
    }>;
    narrativeArc: string;
  };
  technical: {
    resolution: string;
    aspectRatio: string;
    fps: number;
    codec: string;
    audio: string;
    maxFileSize: string;
  };
  visual: {
    lighting: {
      description: string;
      setup: string;
      colorTemp: string;
      equipment: string;
    };
    settings: {
      colorProfile: string;
      exposure: string;
      composition: string;
    };
  };
  production: {
    shots: number;
    estimatedProductionTime: number;
    equipment: string[];
    tips: string[];
  };
  postProduction: {
    editingStyle: string;
    music: {
      type: string;
      tempo: string;
      mood: string;
    };
    effects: string[];
  };
}

interface VideoFormats {
  formats: Record<string, any>;
  availablePlatforms: string[];
}

interface LightingStyles {
  lightingStyles: Record<string, any>;
  availableStyles: string[];
}

const VideoStorytelling: React.FC = () => {
  const { user } = useUserStore();
  const { 
    loading, 
    setLoading, 
    videoFormats, 
    lightingStyles, 
    generateVideoStory,
    loadVideoFormats,
    loadLightingStyles
  } = useStorytellingStore();
  
  const [step, setStep] = useState(1);
  const [videoStory, setVideoStory] = useState<VideoStory | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    content: '',
    platform: '',
    format: '',
    duration: 30,
    lighting: '',
    style: 'professional',
    targetAudience: '',
    businessContext: {}
  });

  // Set default values after data loads
  useEffect(() => {
    if (videoFormats?.availablePlatforms?.length > 0 && !formData.platform) {
      const defaultPlatform = videoFormats.availablePlatforms.includes('instagram') 
        ? 'instagram' 
        : videoFormats.availablePlatforms[0];
      setFormData(prev => ({ ...prev, platform: defaultPlatform }));
    }
  }, [videoFormats, formData.platform]);

  useEffect(() => {
    if (formData.platform && videoFormats?.formats?.[formData.platform] && !formData.format) {
      const availableFormats = Object.keys(videoFormats.formats[formData.platform]);
      if (availableFormats.length > 0) {
        const defaultFormat = availableFormats.includes('reel') 
          ? 'reel' 
          : availableFormats[0];
        setFormData(prev => ({ ...prev, format: defaultFormat }));
      }
    }
  }, [formData.platform, videoFormats, formData.format]);

  useEffect(() => {
    if (lightingStyles?.availableStyles?.length > 0 && !formData.lighting) {
      const defaultLighting = lightingStyles.availableStyles.includes('natural') 
        ? 'natural' 
        : lightingStyles.availableStyles[0];
      setFormData(prev => ({ ...prev, lighting: defaultLighting }));
    }
  }, [lightingStyles, formData.lighting]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        loadVideoFormats(),
        loadLightingStyles()
      ]);
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateStory = async () => {
    try {
      setLoading(true);
      const videoStory = await generateVideoStory({
        ...formData,
        businessContext: user?.businessInfo || {}
      });
      
      setVideoStory(videoStory);
      setStep(3);
    } catch (error) {
      console.error('Error generating story:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Reset format when platform changes to ensure it's valid
      if (field === 'platform' && value !== prev.platform) {
        const availableFormats = videoFormats?.formats?.[value] 
          ? Object.keys(videoFormats.formats[value]) 
          : [];
        newData.format = availableFormats.length > 0 ? availableFormats[0] : '';
      }
      
      return newData;
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Contenido base para tu video
        </label>
        <textarea
          value={formData.content}
          onChange={(e) => handleInputChange('content', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
          placeholder="Describe tu producto, servicio o mensaje que quieres comunicar en el video..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Plataforma
          </label>
          <select
            value={formData.platform}
            onChange={(e) => handleInputChange('platform', e.target.value)}
            disabled={loading || !videoFormats?.availablePlatforms}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            {loading && !videoFormats?.availablePlatforms ? (
              <option value="">Cargando plataformas...</option>
            ) : (
              videoFormats?.availablePlatforms?.map((platform: string) => (
                <option key={platform} value={platform} className="capitalize">
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Formato
          </label>
          <select
            value={formData.format}
            onChange={(e) => handleInputChange('format', e.target.value)}
            disabled={loading || !formData.platform || !videoFormats?.formats?.[formData.platform]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            {!formData.platform ? (
              <option value="">Selecciona una plataforma primero</option>
            ) : loading && !videoFormats?.formats?.[formData.platform] ? (
              <option value="">Cargando formatos...</option>
            ) : (
              Object.keys(videoFormats.formats[formData.platform] || {}).map(format => (
                <option key={format} value={format} className="capitalize">
                  {format.charAt(0).toUpperCase() + format.slice(1)}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Duración (segundos)
          </label>
          <input
            type="number"
            min="5"
            max="300"
            value={formData.duration}
            onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estilo de Iluminación
          </label>
          <select
            value={formData.lighting}
            onChange={(e) => handleInputChange('lighting', e.target.value)}
            disabled={loading || !lightingStyles?.availableStyles}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            {loading && !lightingStyles?.availableStyles ? (
              <option value="">Cargando estilos...</option>
            ) : (
              lightingStyles?.availableStyles?.map(style => (
                <option key={style} value={style} className="capitalize">
                  {style.charAt(0).toUpperCase() + style.slice(1)}
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estilo Visual
          </label>
          <select
            value={formData.style}
            onChange={(e) => handleInputChange('style', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="professional">Profesional</option>
            <option value="casual">Casual</option>
            <option value="dramatic">Dramático</option>
            <option value="minimal">Minimalista</option>
            <option value="vibrant">Vibrante</option>
            <option value="vintage">Vintage</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Audiencia Objetivo
        </label>
        <input
          type="text"
          value={formData.targetAudience}
          onChange={(e) => handleInputChange('targetAudience', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Ej: Jóvenes emprendedores de 25-35 años"
        />
      </div>

      <button
        onClick={() => setStep(2)}
        disabled={!formData.content.trim()}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        Generar Storytelling
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div className="text-center py-12">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        Generando tu storytelling de video...
      </h3>
      <p className="text-gray-600">
        Estamos creando una narrativa visual completa para tu contenido.
      </p>
      <button
        onClick={handleGenerateStory}
        className="mt-6 bg-blue-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-blue-700"
      >
        Confirmar y Generar
      </button>
    </div>
  );

  const renderStep3 = () => {
    if (!videoStory) return null;

    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {videoStory.story.script.title || 'Video Storytelling Completo'}
              </h2>
              <div className="flex items-center space-x-4 text-sm opacity-90">
                <span className="flex items-center">
                  <Video className="w-4 h-4 mr-1" />
                  {videoStory.platform} {videoStory.format}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {videoStory.duration}s
                </span>
                <span className="flex items-center">
                  <Camera className="w-4 h-4 mr-1" />
                  {videoStory.technical.resolution}
                </span>
              </div>
            </div>
            <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-colors">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Script Summary */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2 text-blue-500" />
            Guion de la Historia
          </h3>
          <p className="text-gray-700 mb-4 font-medium text-lg">{videoStory.story.script.hook}</p>
          
          <div className="space-y-4">
            {videoStory.story.script.scenes.map((scene, index) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-blue-900">Escena {scene.scene}</h4>
                  <span className="text-sm text-blue-600">{scene.duration}s</span>
                </div>
                <p className="text-sm text-blue-800 mb-2">{scene.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="font-medium text-blue-700">Cámara:</span>
                    <span className="ml-2 text-blue-600">{scene.camera}</span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-700">Iluminación:</span>
                    <span className="ml-2 text-blue-600">{scene.lighting}</span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-700">Talento:</span>
                    <span className="ml-2 text-blue-600">{scene.talent}</span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-700">Audio:</span>
                    <span className="ml-2 text-blue-600">{scene.audio}</span>
                  </div>
                </div>
                {scene.text && (
                  <div className="mt-2">
                    <span className="font-medium text-blue-700">Texto:</span>
                    <span className="ml-2 text-blue-600">{scene.text}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Call to Action</h4>
            <p className="text-green-700">{videoStory.story.script.cta}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {videoStory.story.script.hashtags.map((tag, idx) => (
                <span key={idx} className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Storyboard */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
            Storyboard Visual
          </h3>
          <div className="space-y-4">
            {videoStory.story.storyboard.map((scene, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                  {scene.scene}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Escena {scene.scene}</h4>
                    <span className="text-sm text-gray-500">{scene.duration}s</span>
                  </div>
                  <p className="text-gray-700 mb-2">{scene.description}</p>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      {scene.camera}
                    </span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                      {scene.lighting}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                      {scene.transition}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Settings className="w-5 h-5 mr-2 text-gray-600" />
              Especificaciones Técnicas
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Resolución:</span>
                <span className="font-medium">{videoStory.technical.resolution}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Aspect Ratio:</span>
                <span className="font-medium">{videoStory.technical.aspectRatio}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frame Rate:</span>
                <span className="font-medium">{videoStory.technical.fps} FPS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Codec:</span>
                <span className="font-medium">{videoStory.technical.codec}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Audio:</span>
                <span className="font-medium">{videoStory.technical.audio}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
              Guía de Iluminación
            </h3>
            <div className="space-y-3">
              <div>
                <span className="text-gray-600">Estilo:</span>
                <p className="font-medium">{videoStory.visual.lighting.description}</p>
              </div>
              <div>
                <span className="text-gray-600">Setup:</span>
                <p className="text-sm">{videoStory.visual.lighting.setup}</p>
              </div>
              <div>
                <span className="text-gray-600">Temperatura:</span>
                <p className="font-medium">{videoStory.visual.lighting.colorTemp}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Equipment List */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-orange-500" />
            Equipamiento Necesario
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videoStory.production.equipment.map((item, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Production Tips */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Music className="w-5 h-5 mr-2 text-green-500" />
            Consejos de Producción
          </h3>
          <div className="space-y-2">
            {videoStory.production.tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Post-Production */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Palette className="w-5 h-5 mr-2 text-purple-500" />
            Post-Producción
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Estilo de Edición</h4>
              <p className="text-sm text-gray-600">{videoStory.postProduction.editingStyle}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Música Recomendada</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Tipo:</strong> {videoStory.postProduction.music.type}</p>
                <p><strong>Tempo:</strong> {videoStory.postProduction.music.tempo}</p>
                <p><strong>Mood:</strong> {videoStory.postProduction.music.mood}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between">
          <button
            onClick={() => {
              setStep(1);
              setVideoStory(null);
            }}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Crear Nuevo Video
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Guardar Plan de Producción
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Creador de Guíones con Storytelling
          </h1>
          <p className="text-gray-600">
            Crea historias visuales impactantes para tus redes sociales con guías técnicas completas
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= i
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {i}
                </div>
                {i < 3 && (
                  <div
                    className={`w-24 h-1 ${
                      step > i ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span>Configuración</span>
            <span>Generación</span>
            <span>Resultado</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border p-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </div>
      </div>
    </div>
  );
};

export default VideoStorytelling;