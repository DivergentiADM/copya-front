export interface Agent {
  _id: string;
  name: string;
  version: string;
  status: 'active' | 'inactive' | 'in-development';
  agentType: 'Real Estate' | 'Personal Branding' | 'E-commerce' | 'Advertising' | 'Generic';
  professionalProfile: {
    experience: string;
    industries: string[];
    achievements: string[];
    company: string;
    role: string;
    followers: string;
    location: string;
    background: string;
  };
  communicationStyle: {
    personality: string;
    tone: string;
    linguisticPatterns: string[];
    narrativeStructure: string;
    contentStructure: string;
    signaturePhrases: string[];
    ctas: string[];
  };
  technicalExpertise: {
    methodologies: string[];
    tools: string[];
    frameworks: string[];
  };
  contentPatterns: {
    distribution: {
      category: string;
      percentage: number;
    }[];
    formats: string[];
    temperature: number;
    style: string;
  };
  promptInfo: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}