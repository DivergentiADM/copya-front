import { STORYTELLING_CONSTANTS } from '@/types/constants';

export const validateStorytellingForm = (formData: any) => {
  const errors: string[] = [];

  try {
    // Validar plataforma
    if (formData.platform && !STORYTELLING_CONSTANTS.PLATFORMS.includes(formData.platform)) {
      errors.push('Plataforma inválida');
    }

    // Validar formato según plataforma
    if (formData.platform && formData.format) {
      const platformFormats = Object.keys(STORYTELLING_CONSTANTS.VIDEO_FORMATS[formData.platform as keyof typeof STORYTELLING_CONSTANTS.VIDEO_FORMATS] || {});
      if (!platformFormats.includes(formData.format)) {
        errors.push('Formato no válido para la plataforma seleccionada');
      }
    }

    // Validar estilos de iluminación
    if (formData.lighting && !STORYTELLING_CONSTANTS.LIGHTING_STYLES.includes(formData.lighting)) {
      errors.push('Estilo de iluminación inválido');
    }

    // Validar estilo visual
    if (formData.style && !STORYTELLING_CONSTANTS.VISUAL_STYLES.includes(formData.style)) {
      errors.push('Estilo visual inválido');
    }

    // Validar provider
    if (formData.provider && !STORYTELLING_CONSTANTS.PROVIDERS.includes(formData.provider)) {
      errors.push('Proveedor de IA inválido');
    }

    // Validar duración
    const duration = parseInt(formData.duration);
    if (isNaN(duration) || duration < STORYTELLING_CONSTANTS.DURATION.min || duration > STORYTELLING_CONSTANTS.DURATION.max) {
      errors.push(`Duración debe estar entre ${STORYTELLING_CONSTANTS.DURATION.min} y ${STORYTELLING_CONSTANTS.DURATION.max} segundos`);
    }
  } catch (error) {
    console.error('Error en validación:', error);
    errors.push('Error de validación en el formulario');
  }

  return errors;
};

export const sanitizeFormData = (formData: any) => {
  try {
    return {
      ...formData,
      platform: STORYTELLING_CONSTANTS.PLATFORMS.includes(formData.platform) ? formData.platform : STORYTELLING_CONSTANTS.PLATFORMS[0],
      lighting: STORYTELLING_CONSTANTS.LIGHTING_STYLES.includes(formData.lighting) ? formData.lighting : 'natural',
      style: STORYTELLING_CONSTANTS.VISUAL_STYLES.includes(formData.style) ? formData.style : 'professional',
      provider: STORYTELLING_CONSTANTS.PROVIDERS.includes(formData.provider) ? formData.provider : 'gemini',
      duration: Math.max(
        STORYTELLING_CONSTANTS.DURATION.min,
        Math.min(STORYTELLING_CONSTANTS.DURATION.max, parseInt(formData.duration) || STORYTELLING_CONSTANTS.DURATION.default)
      )
    };
  } catch (error) {
    console.error('Error en sanitización:', error);
    return {
      ...formData,
      platform: STORYTELLING_CONSTANTS.PLATFORMS[0],
      lighting: 'natural',
      style: 'professional',
      provider: 'gemini',
      duration: STORYTELLING_CONSTANTS.DURATION.default
    };
  }
};