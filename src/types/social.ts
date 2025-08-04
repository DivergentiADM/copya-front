export interface SocialAccount {
  _id: string;
  userId: string;
  platform: 'instagram' | 'facebook' | 'linkedin';
  username: string;
  platformUserId: string;
  isConnected: boolean;
  connectedAt: string;
  lastSync: string;
  platformData?: {
    profilePicture?: string;
    followerCount?: number;
    accountType?: string;
    permissions?: string[];
  };
  publishingSettings?: {
    enabled: boolean;
    preferredTimes?: string[];
    hashtagStrategy?: 'minimal' | 'moderate' | 'extensive';
  };
  createdAt: string;
  updatedAt: string;
}