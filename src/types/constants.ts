export const STORYTELLING_CONSTANTS = {
  PLATFORMS: ['instagram', 'tiktok', 'youtube', 'facebook', 'linkedin'] as const,
  
  LIGHTING_STYLES: ['natural', 'professional', 'dramatic', 'soft'] as const,
  
  VISUAL_STYLES: ['professional', 'casual', 'dramatic', 'minimal', 'vibrant', 'vintage'] as const,
  
  PROVIDERS: ['gemini', 'claude', 'openai', 'openaia'] as const,
  
  STATUS: ['draft', 'in_progress', 'completed', 'archived'] as const,
  
  DURATION: {
    min: 5,
    max: 3600,
    default: 30
  },
  
  VIDEO_FORMATS: {
    instagram: {
      reel: { name: 'Reel', maxDuration: 90, aspectRatio: '9:16' },
      story: { name: 'Story', maxDuration: 15, aspectRatio: '9:16' },
      post: { name: 'Post', maxDuration: 60, aspectRatio: '1:1' }
    },
    tiktok: {
      video: { name: 'Video', maxDuration: 180, aspectRatio: '9:16' }
    },
    youtube: {
      short: { name: 'Short', maxDuration: 60, aspectRatio: '9:16' },
      video: { name: 'Video', maxDuration: 3600, aspectRatio: '16:9' }
    },
    facebook: {
      reel: { name: 'Reel', maxDuration: 90, aspectRatio: '9:16' },
      video: { name: 'Video', maxDuration: 240, aspectRatio: '16:9' }
    },
    linkedin: {
      video: { name: 'Video', maxDuration: 600, aspectRatio: '1:1' }
    }
  }
};

export type Platform = typeof STORYTELLING_CONSTANTS.PLATFORMS[number];
export type LightingStyle = typeof STORYTELLING_CONSTANTS.LIGHTING_STYLES[number];
export type VisualStyle = typeof STORYTELLING_CONSTANTS.VISUAL_STYLES[number];
export type Provider = typeof STORYTELLING_CONSTANTS.PROVIDERS[number];
export type StoryStatus = typeof STORYTELLING_CONSTANTS.STATUS[number];