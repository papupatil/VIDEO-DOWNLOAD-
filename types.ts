export enum SupportedPlatform {
  YouTube = 'YouTube',
  Instagram = 'Instagram',
  Facebook = 'Facebook',
  Twitter = 'X (Twitter)',
  TikTok = 'TikTok',
  Vimeo = 'Vimeo',
  Unknown = 'Unknown'
}

export type LanguageCode = 'en' | 'hi' | 'gu' | 'es';

export interface LanguageDefinition {
  code: LanguageCode;
  name: string;
  nativeName: string;
}

export interface Dictionary {
  heroTitle: string;
  heroSubtitle: string;
  inputPlaceholder: string;
  pasteButton: string;
  downloadButton: string;
  detecting: string;
  analyzing: string;
  successTitle: string;
  videoQuality: string;
  audioOnly: string;
  download: string;
  errorInvalid: string;
  errorPrivate: string;
  footerRights: string;
  selectLanguage: string;
  // Monetization keys
  goPremium: string;
  premiumBadge: string;
  pricingTitle: string;
  planFree: string;
  planPremium: string;
  featureNoAds: string;
  feature4k: string;
  featureUnlimited: string;
  featureDailyLimit: string;
  upgradeBtn: string;
  locked: string;
  adLoading: string;
  dailyLimitReached: string;
}

export interface VideoMetadata {
  title: string;
  description: string;
  platform: SupportedPlatform;
  thumbnailUrl?: string;
  duration?: string;
  author?: string;
}

export interface DownloadOption {
  quality: string;
  size: string;
  format: string;
  isAudio?: boolean;
  badge?: string;
  isLocked?: boolean; // New property for premium locking
}