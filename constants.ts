import { CaptionRequest, PlatformType, ToneType } from './types';

export const INITIAL_FORM_STATE: CaptionRequest = {
  platform: PlatformType.INSTAGRAM,
  contentType: 'Product Launch',
  tone: ToneType.EXCITING,
  targetAudience: 'Young professionals 25-35',
  goal: 'Conversions',
  productName: 'New fitness tracking app',
  keyMessage: 'Track your workouts with AI',
  uniqueAngle: 'First app with real-time form correction',
  callToAction: 'Download now with 50% launch discount',
  length: 'Medium',
  useEmojis: true,
  includeQuestions: true,
  hashtagStrategy: 'Mixed',
};

export const LENGTH_OPTIONS = ['Short', 'Medium', 'Long'];
export const HASHTAG_STRATEGIES = ['Niche only', 'Broad only', 'Mixed', 'None'];
