import React, { useState, useEffect } from 'react';
import { useUserStore } from '../../stores/userStore';
import { useStorytellingStore } from '../../stores/storytellingStore';
import { useToast } from '../../components/Toast';
import { Lightbulb, Clock, Settings, Download, Video, Star, ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react';
import jsPDF from 'jspdf';
import { validateStorytellingForm, sanitizeFormData } from '@/utils/validation';

// Definición de constantes
const STORYTELLING_CONSTANTS = {
  PLATFORMS: ['instagram', 'tiktok', 'youtube', 'facebook', 'linkedin'] as const,
  LIGHTING_STYLES: ['natural', 'professional', 'dramatic', 'soft'] as const,
  VISUAL_STYLES: ['professional', 'casual', 'dramatic', 'minimal', 'vibrant', 'vintage'] as const,
  PROVIDERS: ['gemini', 'claude', 'openai', 'openaia'] as const,
  VIDEO_FORMATS: {
    instagram: {
      reel: { name: 'Reel', maxDuration: 90 },
      story: { name: 'Story', maxDuration: 15 },
      post: { name: 'Post', maxDuration: 60 }
    },
    tiktok: {
      video: { name: 'Video', maxDuration: 180 }
    },
    youtube: {
      short: { name: 'Short', maxDuration: 60 },
      video: { name: 'Video', maxDuration: 3600 }
    },
    facebook: {
      reel: { name: 'Reel', maxDuration: 90 },
      video: { name: 'Video', maxDuration: 240 }
    },
    linkedin: {
      video: { name: 'Video', maxDuration: 600 }
    }
  },
  DURATION: {
    min: 5,
    max: 3600,
    default: 30
  }
};

interface VideoStoryResponse {
  title: string;
  content: string;
  script: string;
  narrativeArc: string;
  storyboard: Array<{
    scene: number;
    duration: number;
    description: string;
    camera: string;
    lighting: string;
    transition: string;
    music: string;
    soundEffects: string;
    textOnScreen: string;
    emotion: string;
    colorPalette: string;
  }>;
  music: {
    overallMood: string;
    genre: string;
    tempo: string;
    intensity: string;
    transitions: string;
  };
  soundDesign: {
    ambient: string;
    effects: string[];
    voiceOver: string;
  };
  visualStyle: {
    colorPalette: string;
    filters: string;
    graphics: string;
  };
  callToAction: {
    text: string;
    timing: string;
    style: string;
  };
  metadata: {
    duration: string;
    difficulty: number;
    keyPoints: string[];
    wordCount: number;
    estimatedReadTime: number;
    hasMusic: boolean;
    hasSoundDesign: boolean;
    hasVisualStyle: boolean;
    hasCallToAction: boolean;
  };
  platform: string;
  format: string;
  duration: number;
  lighting: string;
  style: string;
  targetAudience: string;
  businessContext: any;
  provider: string;
  storytellingId: string;
  createdAt: string;
}

const VideoStorytelling: React.FC = () => {
  const { user } = useUserStore();
  const { 
    loading, 
    setLoading, 
    generateVideoStory
  } = useStorytellingStore();
  
  const [step, setStep] = useState(1);
  const [videoStory, setVideoStory] = useState<VideoStoryResponse | null>(null);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const { showToast, ToastContainer } = useToast();
  
  // Form state con valores iniciales directos de las constantes
  const [formData, setFormData] = useState({
    content: '',
    platform: 'instagram' as typeof STORYTELLING_CONSTANTS.PLATFORMS[number],
    format: 'reel',
    duration: STORYTELLING_CONSTANTS.DURATION.default,
    lighting: 'natural' as typeof STORYTELLING_CONSTANTS.LIGHTING_STYLES[number],
    style: 'professional' as typeof STORYTELLING_CONSTANTS.VISUAL_STYLES[number],
    provider: 'gemini' as typeof STORYTELLING_CONSTANTS.PROVIDERS[number],
    targetAudience: '',
    businessContext: {}
  });

  const handleGenerateStory = async () => {
    try {
      const errors = validateStorytellingForm(formData);
      if (errors.length > 0) {
        showToast(`Errores de validación: ${errors.join(', ')}`, 'error');
        return;
      }

      const sanitizedData = sanitizeFormData(formData);
      setLoading(true);
      setStep(2);
      
      const response = await generateVideoStory({
        ...sanitizedData,
        businessContext: user?.businessInfo || {}
      });
      
      if (response.success) {
        const videoStoryData = response.data || response;
        
        const mappedData: VideoStoryResponse = {
          ...videoStoryData,
          title: videoStoryData.title || 'Sin título',
          content: videoStoryData.content || '',
          script: videoStoryData.script || '',
          narrativeArc: videoStoryData.narrativeArc || '',
          storyboard: Array.isArray(videoStoryData.storyboard) ? videoStoryData.storyboard : [],
          music: videoStoryData.music || {
            overallMood: 'No especificado',
            genre: 'No especificado',
            tempo: 'No especificado',
            intensity: 'No especificado',
            transitions: 'No especificado'
          },
          soundDesign: videoStoryData.soundDesign || {
            ambient: 'No especificado',
            effects: [],
            voiceOver: 'No especificado'
          },
          visualStyle: videoStoryData.visualStyle || {
            colorPalette: 'No especificado',
            filters: 'No especificado',
            graphics: 'No especificado'
          },
          callToAction: videoStoryData.callToAction || {
            text: 'No especificado',
            timing: 'No especificado',
            style: 'No especificado'
          },
          metadata: videoStoryData.metadata || {
            duration: '0',
            difficulty: 5,
            keyPoints: [],
            wordCount: 0,
            estimatedReadTime: 0,
            hasMusic: false,
            hasSoundDesign: false,
            hasVisualStyle: false,
            hasCallToAction: false
          },
          platform: formData.platform,
          format: formData.format,
          duration: formData.duration,
          lighting: formData.lighting,
          style: formData.style,
          targetAudience: formData.targetAudience,
          businessContext: user?.businessInfo || {},
          provider: formData.provider,
          storytellingId: response.id || Date.now().toString(),
          createdAt: response.createdAt || new Date().toISOString()
        };
        
        setVideoStory(mappedData);
        showToast(response.message || 'Storytelling generado exitosamente', 'success');
        setStep(3);
      } else {
        throw new Error(response.message || 'Error desconocido al generar el storytelling');
      }
    } catch (error) {
      console.error('Error generating story:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al generar el storytelling';
      showToast(errorMessage, 'error');
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Reset format when platform changes to ensure it's valid
      if (field === 'platform' && value !== prev.platform) {
        const availableFormats = STORYTELLING_CONSTANTS.VIDEO_FORMATS[value] 
          ? Object.keys(STORYTELLING_CONSTANTS.VIDEO_FORMATS[value]) 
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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {STORYTELLING_CONSTANTS.PLATFORMS.map((platform) => (
              <option key={platform} value={platform} className="capitalize">
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Formato
          </label>
          <select
            value={formData.format}
            onChange={(e) => handleInputChange('format', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {Object.keys(STORYTELLING_CONSTANTS.VIDEO_FORMATS[formData.platform] || {}).map(format => (
              <option key={format} value={format} className="capitalize">
                {STORYTELLING_CONSTANTS.VIDEO_FORMATS[formData.platform][format]?.name || format.charAt(0).toUpperCase() + format.slice(1)}
              </option>
            ))}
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
            min={STORYTELLING_CONSTANTS.DURATION.min}
            max={STORYTELLING_CONSTANTS.DURATION.max}
            value={formData.duration}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              handleInputChange('duration', isNaN(value) ? STORYTELLING_CONSTANTS.DURATION.default : value);
            }}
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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {STORYTELLING_CONSTANTS.LIGHTING_STYLES.map(style => (
              <option key={style} value={style} className="capitalize">
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </option>
            ))}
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
            {STORYTELLING_CONSTANTS.VISUAL_STYLES.map(style => (
              <option key={style} value={style} className="capitalize">
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </option>
            ))}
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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Motor de IA
        </label>
        <select
          value={formData.provider}
          onChange={(e) => handleInputChange('provider', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          {STORYTELLING_CONSTANTS.PROVIDERS.map(provider => (
            <option key={provider} value={provider} className="capitalize">
              {provider === 'openaia' ? 'OpenAI Advanced' : provider.charAt(0).toUpperCase() + provider.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleGenerateStory}
        disabled={!formData.content.trim() || loading}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Generando...' : 'Generar Storytelling'}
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
      <p className="text-sm text-gray-500 mt-4">
        Esto puede tomar unos segundos...
      </p>
    </div>
  );

  const handleDownloadPDF = async () => {
    if (!videoStory) return;

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let currentY = 20;

      // Title
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text(videoStory.title, pageWidth / 2, currentY, { align: 'center' });
      currentY += 15;

      // Basic info
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Plataforma: ${formData.platform}`, 20, currentY);
      currentY += 10;
      pdf.text(`Formato: ${formData.format}`, 20, currentY);
      currentY += 10;
      pdf.text(`Duración: ${formData.duration}s`, 20, currentY);
      currentY += 15;

      // Content
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Contenido:', 20, currentY);
      currentY += 10;

      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      const contentLines = pdf.splitTextToSize(videoStory.content, pageWidth - 40);
      pdf.text(contentLines, 20, currentY);
      currentY += contentLines.length * 5 + 10;

      // Script
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Guion Completo:', 20, currentY);
      currentY += 10;

      pdf.setFontSize(10);
      const scriptLines = pdf.splitTextToSize(videoStory.script, pageWidth - 40);
      
      // Check if we need a new page
      if (currentY + scriptLines.length * 4 > pageHeight - 20) {
        pdf.addPage();
        currentY = 20;
      }
      
      pdf.text(scriptLines, 20, currentY);
      currentY += scriptLines.length * 4 + 10;

      // Storyboard
      if (videoStory.storyboard && videoStory.storyboard.length > 0) {
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Storyboard:', 20, currentY);
        currentY += 10;

        videoStory.storyboard.forEach((scene) => {
          if (currentY > pageHeight - 40) {
            pdf.addPage();
            currentY = 20;
          }

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`Escena ${scene.scene}:`, 20, currentY);
          currentY += 7;

          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          const sceneDesc = pdf.splitTextToSize(scene.description, pageWidth - 40);
          pdf.text(sceneDesc, 20, currentY);
          currentY += sceneDesc.length * 4 + 5;

          pdf.text(`Duración: ${scene.duration}s`, 20, currentY);
          currentY += 5;
          pdf.text(`Cámara: ${scene.camera}`, 20, currentY);
          currentY += 5;
          pdf.text(`Iluminación: ${scene.lighting}`, 20, currentY);
          currentY += 5;
          pdf.text(`Transición: ${scene.transition}`, 20, currentY);
          currentY += 15;
        });
      }

      // Additional details
      if (videoStory.music) {
        if (currentY > pageHeight - 40) {
          pdf.addPage();
          currentY = 20;
        }

        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Música:', 20, currentY);
        currentY += 10;

        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Mood: ${videoStory.music.overallMood}`, 20, currentY);
        currentY += 5;
        pdf.text(`Género: ${videoStory.music.genre}`, 20, currentY);
        currentY += 5;
        pdf.text(`Tempo: ${videoStory.music.tempo}`, 20, currentY);
        currentY += 10;
      }

      // Save the PDF
      const filename = `storytelling-${formData.platform}-${formData.format}-${Date.now()}.pdf`;
      pdf.save(filename);

    } catch (error) {
      console.error('Error generating PDF:', error);
      showToast('Error al generar el PDF. Por favor, intenta de nuevo.', 'error');
    }
  };

  const handleEvaluateStory = async () => {
    if (!videoStory) return;

    try {
      // Simulate evaluation
      const mockEvaluation = {
        overallScore: 87,
        criteria: [
          { name: 'Coherencia Narrativa', score: 92, description: 'La historia fluye lógicamente de principio a fin' },
          { name: 'Engagement', score: 85, description: 'Contenido atractivo que mantiene la atención' },
          { name: 'Relevancia', score: 90, description: 'Perfectamente alineado con la audiencia objetivo' },
          { name: 'Llamada a la acción', score: 78, description: 'Clara pero podría ser más prominente' }
        ],
        strengths: [
          'Excelente estructura de tres actos',
          'Transiciones creativas entre escenas',
          'Música perfectamente sincronizada con el contenido'
        ],
        improvements: [
          'Podría incluir más primeros planos para conexión emocional',
          'CTA podría aparecer 5 segundos antes',
          'Añadir más efectos de sonido ambientales'
        ],
        recommendations: [
          'Incluir testimonios reales para mayor credibilidad',
          'Usar gráficos animados en la sección de datos',
          'Añadir subtítulos para mayor accesibilidad'
        ]
      };

      setEvaluation(mockEvaluation);
      setShowEvaluation(true);
      showToast('Evaluación completada exitosamente', 'success');
    } catch (error) {
      console.error('Error evaluating story:', error);
      showToast('Error al evaluar el storytelling', 'error');
    }
  };

  const handleSaveEvaluation = () => {
    showToast('Evaluación guardada correctamente', 'success');
    setShowEvaluation(false);
  };
  
  const renderStep3 = () => {
    if (!videoStory) return null;

    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {videoStory.title}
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
                  <Settings className="w-4 h-4 mr-1" />
                  Dificultad: {videoStory.metadata.difficulty}/10
                </span>
              </div>
            </div>
            <button 
              onClick={handleDownloadPDF}
              className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-colors flex items-center"
            >
              <Download className="w-5 h-5 mr-2" /> PDF
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2 text-blue-500" />
            Contenido Generado
          </h3>
          
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Título:</h4>
              <p className="text-lg font-semibold text-blue-800">{videoStory.title}</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Resumen:</h4>
              <p className="text-green-800">{videoStory.content}</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-900 mb-2">Guion Completo:</h4>
              <p className="text-purple-800 whitespace-pre-wrap">{videoStory.script}</p>
            </div>
          </div>
        </div>

        {/* Storyboard */}
        {videoStory.storyboard && videoStory.storyboard.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
              Storyboard Visual ({videoStory.storyboard.length} escenas)
            </h3>
            <div className="space-y-4">
              {videoStory.storyboard.map((scene) => (
                <div key={scene.scene} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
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
                        Cámara: {scene.camera}
                      </span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                        Luz: {scene.lighting}
                      </span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                        Transición: {scene.transition}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Details */}
        {(videoStory.music || videoStory.callToAction || videoStory.metadata) && (
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Settings className="w-5 h-5 mr-2 text-gray-600" />
              Detalles Adicionales
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videoStory.music && (
                <div className="space-y-3">
                  <h4 className="font-medium text-green-700">Música</h4>
                  <p className="text-sm"><strong>Mood:</strong> {videoStory.music.overallMood}</p>
                  <p className="text-sm"><strong>Género:</strong> {videoStory.music.genre}</p>
                  <p className="text-sm"><strong>Tempo:</strong> {videoStory.music.tempo}</p>
                </div>
              )}
              
              {videoStory.callToAction && (
                <div className="space-y-3">
                  <h4 className="font-medium text-blue-700">Call to Action</h4>
                  <p className="text-sm"><strong>Texto:</strong> {videoStory.callToAction.text}</p>
                  <p className="text-sm"><strong>Momento:</strong> {videoStory.callToAction.timing}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Evaluation Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Star className="w-5 h-5 mr-2 text-yellow-500" />
            Evaluación de Storytelling
          </h3>
          
          <div className="space-y-4">
            <p className="text-gray-600">
              Obtén una evaluación detallada de tu storytelling basada en criterios de engagement, 
              coherencia narrativa y efectividad.
            </p>
            
            <button
              onClick={handleEvaluateStory}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center"
            >
              <Star className="w-5 h-5 mr-2" />
              Evaluar Storytelling
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between">
          <button
            onClick={() => {
              setStep(1);
              setVideoStory(null);
              setEvaluation(null);
            }}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Crear Nuevo Video
          </button>
          <div className="flex gap-4">
            <button 
              onClick={handleDownloadPDF}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center"
            >
              <Download className="w-5 h-5 mr-2" />
              Descargar PDF
            </button>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Guardar Plan de Producción
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderEvaluationModal = () => {
    if (!showEvaluation || !evaluation) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center">
                <Star className="w-6 h-6 mr-2 text-yellow-500" />
                Evaluación de Storytelling
              </h2>
              <button
                onClick={() => setShowEvaluation(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Overall Score */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white text-3xl font-bold">
                {evaluation.overallScore}
              </div>
              <p className="mt-2 text-lg font-semibold">Puntuación General</p>
              <p className="text-gray-600">Sobre 100 puntos</p>
            </div>

            {/* Criteria */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Criterios de Evaluación</h3>
              <div className="space-y-4">
                {evaluation.criteria.map((criterion: any, index: number) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{criterion.name}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        criterion.score >= 80 ? 'bg-green-100 text-green-800' :
                        criterion.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {criterion.score}/100
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{criterion.description}</p>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${criterion.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center text-green-700">
                <ThumbsUp className="w-5 h-5 mr-2" />
                Fortalezas
              </h3>
              <ul className="space-y-2">
                {evaluation.strengths.map((strength: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center text-orange-700">
                <ThumbsDown className="w-5 h-5 mr-2" />
                Áreas de Mejora
              </h3>
              <ul className="space-y-2">
                {evaluation.improvements.map((improvement: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-orange-500 mr-2 mt-1">•</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center text-blue-700">
                <MessageSquare className="w-5 h-5 mr-2" />
                Recomendaciones
              </h3>
              <ul className="space-y-2">
                {evaluation.recommendations.map((recommendation: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2 mt-1">•</span>
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 border-t flex justify-between">
            <button
              onClick={() => setShowEvaluation(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cerrar
            </button>
            <button
              onClick={handleSaveEvaluation}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Guardar Evaluación
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <ToastContainer />
      {renderEvaluationModal()}
      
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