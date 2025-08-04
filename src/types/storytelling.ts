
export interface VideoStory {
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
