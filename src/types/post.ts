export interface Post {
  _id: string;
  userId: string;
  contentId: string;
  platforms: {
    platform: 'instagram' | 'facebook' | 'linkedin';
    accountId: string;
    status: 'scheduled' | 'publishing' | 'published' | 'failed' | 'cancelled';
    publishedAt?: string;
    platformPostId?: string;
    error?: {
      message: string;
      code: string;
    };
  }[];
  scheduledDate: string;
  timezone: string;
  status: 'scheduled' | 'publishing' | 'published' | 'partially_published' | 'failed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  content: {
    text: string;
    mediaUrls: string[];
  };
}