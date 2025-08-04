export interface BusinessInfo {
  bio: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  description: string;
  industry: string;
  logo: string | null;
  name: string;
  targetAudience: string;
  website: string;
}

export interface Preferences {
  notifications: {
    email: boolean;
    push: boolean;
  };
  selectedAgent: string | null;
  timezone: string;
  language: string;
  publishingDays: string[];
}

export interface Limits {
  monthlyPosts: number;
  aiGenerations: number;
  socialAccounts: number;
}

export interface Usage {
  currentMonthPosts: number;
  currentMonthGenerations: number;
  lastResetDate: string;
}

export interface UserProfile {
  _id: string;
  agenteID: string;
  authProvider: string;
  businessInfo: BusinessInfo;
  createdAt: string;
  email: string;
  emailVerified: boolean;
  firebaseUid: string;
  id: string;
  isActive: boolean;
  lastActiveAt: string;
  lastLoginAt: string;
  limits: Limits;
  loginCount: number;
  name: string;
  needsProfileCompletion: boolean;
  plan: string;
  planExpiresAt: string;
  preferences: Preferences;
  profilePicture: string;
  role: string;
  twoFactorEnabled: boolean;
  updatedAt: string;
  usage: Usage;
  __v: number;
}