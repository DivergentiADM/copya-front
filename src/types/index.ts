export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'user' | 'admin';
  businessInfo: {
    name: string;
    industry: string;
    website:string;
    description: string;
    bio: string;
    targetAudience: string;
  };
  profilePicture:string,
  preferences: {
    publishingDays: string[];
    publishingTime: string;
    contentTypes: string[];
  };
  createdAt: Date;
  updatedAt: Date;
  needsProfileCompletion?: boolean;
}

export interface SocialAccount {
  id: string;
  userId: string;
  platform: 'instagram' | 'facebook' | 'linkedin';
  username: string;
  isConnected: boolean;
  connectedAt: Date;
  lastSync: Date;
  followerCount?: number;
  profileImage?: string;
}

export interface SocialStore {
  accounts: SocialAccount[];
  loading: boolean;
  refreshAccounts: () => Promise<void>;
  connectAccount: (platform: string, credentials?: any) => Promise<void>;
  disconnectAccount: (platform: string) => Promise<void>;
}

export interface MediaItem {
  type: 'image' | 'video';
  url: string;
}

export interface PlatformContent {
  instagram: {
    hashtags: string[];
    mentions: string[];
    optimizedContent?: string;
  };
  facebook: {
    hashtags: string[];
    mentions: string[];
    optimizedContent?: string;
  };
  linkedin: {
    hashtags: string[];
    mentions: string[];
    optimizedContent?: string;
  };
}

export interface GenerationData {
  aiModel: string;
  temperature: number;
  generatedAt: string;
  prompt?: string;
}

export interface Metrics {
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  engagement: number;
}

export interface ContentIdea {
  _id: string;
  userId: {
    businessInfo: {
      brandColors: {
        accent: string;
        primary: string;
        secondary: string;
      };
      name: string;
      industry: string;
      description: string;
      bio: string;
      targetAudience: string;
      website: string;
      logo: string | null;
    };
    _id: string;
    name: string;
    id: string;
  };
  title: string;
  content: string;
  hashtags: string[];
  category: string;
  platforms: string[];
  status: string;
  isUsed: boolean;
  media: MediaItem[];
  platformContent: PlatformContent;
  generationData: GenerationData;
  metrics: Metrics;
  createdAt: string;
  updatedAt: string;
  __v: number;
  imageUrl?: string;
  isSaved?: boolean;
}

export interface ScheduledPost {
  id: string;
  userId: string;
  contentId: string;
  platforms: string[];
  scheduledDate: Date;
  status: 'scheduled' | 'published' | 'failed';
  publishedAt?: Date;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ProfileData {
  id?: string; // Add id as an optional field
  name: string;
  email?: string;
  profilePicture?: string;
  businessInfo: User['businessInfo'];
  preferences: User['preferences'];
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  personality: string;
  avatar: string;
}


