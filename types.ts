export interface CaptionRequest {
  platform: string;
  contentType: string;
  tone: string;
  targetAudience: string;
  goal: string;
  productName: string;
  keyMessage: string;
  uniqueAngle: string;
  callToAction: string;
  length: string;
  useEmojis: boolean;
  includeQuestions: boolean;
  hashtagStrategy: string;
}

export interface GeneratedContent {
  caption: string;
  hashtags: string[];
}

export enum ToneType {
  EXCITING = 'Exciting and Urgent',
  PROFESSIONAL = 'Professional',
  CASUAL = 'Casual and Friendly',
  INSPIRATIONAL = 'Inspirational',
  HUMOROUS = 'Humorous',
  EDUCATIONAL = 'Educational'
}

export enum PlatformType {
  INSTAGRAM = 'Instagram',
  LINKEDIN = 'LinkedIn',
  TWITTER = 'Twitter / X',
  FACEBOOK = 'Facebook',
  TIKTOK = 'TikTok'
}