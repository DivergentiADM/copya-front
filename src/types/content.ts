export interface ContentIdea {
  _id: string;
  userId: string;
  title: string;
  content: string;
  hashtags: string[];
  category: 'educational' | 'promotional' | 'entertainment' | 'inspirational' | 'news' | 'behind-the-scenes' | 'user-generated';
  platforms: ('instagram' | 'facebook' | 'linkedin')[];
  status: 'draft' | 'approved' | 'scheduled' | 'published' | 'archived';
  isUsed: boolean;
  media: {
    type: 'image' | 'video' | 'gif';
    url: string;
    filename?: string;
  }[];
  metrics: {
    likes: number;
    comments: number;
    shares: number;
    reach: number;
    engagement: number;
  };
  generationData?: {
    aiModel: 'openai' | 'gemini' | 'claude' | 'manual';
    prompt?: string;
  };
  scheduledFor?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}