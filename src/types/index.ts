export interface User {
  id: string;
  name: string;
  email: string;
  businessInfo: {
    name: string;
    industry: string;
    description: string;
    bio: string;
    targetAudience: string;
  };
  preferences: {
    publishingDays: string[];
    publishingTime: string;
    contentTypes: string[];
  };
  createdAt: Date;
  updatedAt: Date;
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

export interface ContentIdea {
  id: string;
  userId: string;
  title: string;
  content: string;
  hashtags: string[];
  category: 'educational' | 'promotional' | 'entertainment';
  platforms: string[];
  generatedAt: Date;
  isUsed: boolean;
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
  };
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
  name: string;
  businessInfo: User['businessInfo'];
  preferences: User['preferences'];
}