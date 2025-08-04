export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
}
export interface Reference {
  web: string;
  descripcion: string;
}

export interface BusinessInfo {
  name?: string;
  industry?: string;
  description?: string;
  bio?: string;
  targetAudience?: string;
  website?: string;
  logo?: string | null;
  brandColors: BrandColors;
  referencias: Reference[];
  competenciaDirecta: Reference[];
}

export type PublishingDay =
  | 'lunes'
  | 'martes'
  | 'miercoles'
  | 'jueves'
  | 'viernes'
  | 'sabado'
  | 'domingo';

export type ContentType =
  | 'educativo'
  | 'promocional'
  | 'entretenimiento'
  | 'inspiracional'
  | 'noticias'
  | 'detrás_de_cámaras';

export interface Notifications {
  email: boolean;
  push: boolean;
  sms: boolean;
}

export interface Preferences {
  publishingDays: PublishingDay[];
  publishingTime?: string; // formato "HH:MM"
  timezone: string;
  contentTypes: ContentType[];
  notifications: Notifications;
}

export interface Limits {
  monthlyPosts: number;
  aiGenerations: number;
  socialAccounts: number;
}

export interface Usage {
  currentMonthPosts: number;
  currentMonthGenerations: number;
  lastResetDate: string; // ISO
}

export interface UserProfile {
  _id: string;
  id: string;               // virtual de toJSON
  agenteID: string | null;
  firebaseUid?: string;
  authProvider: 'local' | 'firebase' | 'google' | 'apple';
  googleId?: string;
  appleId?: string;
  needsProfileCompletion: boolean;
  profilePicture?: string | null;

  name: string;
  email: string;
  emailVerified: boolean;

  businessInfo: BusinessInfo;
  preferences: Preferences;

  role: string;
  isActive: boolean;
  plan?: string | null;
  planExpiresAt?: string | null;

  limits: Limits;
  usage: Usage;

  lastLoginAt?: string | null;
  lastActiveAt: string;
  loginCount: number;

  createdAt: string;
  updatedAt: string;

  __v?: number;
}
