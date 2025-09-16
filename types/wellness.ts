export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  darkMode: boolean;
  notifications: boolean;
  hapticFeedback: boolean;
  interventionThreshold: number;
  privacyLevel: 'basic' | 'enhanced' | 'maximum';
}

export interface WellnessMetrics {
  mindState: number; // 0-100
  hrv: number; // Heart Rate Variability in ms
  stressLevel: number; // 0-100
  energyLevel: number; // 0-100
  focusLevel: number; // 0-100
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  wellnessScore: number; // 0-100
}

export interface BehaviorData {
  screenTime: number; // minutes
  appSwitches: number;
  scrollVelocity: number; // pixels per second
  touchPressure: number; // 0-100
  notificationResponse: number; // seconds
  doomScrollingDuration: number; // minutes
}

export interface AppUsage {
  category: string;
  appName: string;
  duration: number; // minutes
  switches: number;
  lastUsed: Date;
}

export interface Intervention {
  id: string;
  type: 'breathing' | 'mindfulness' | 'physical' | 'social' | 'break';
  title: string;
  description: string;
  duration: number; // minutes
  effectiveness: number; // 0-100
  completed: boolean;
  timestamp: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  progress: number;
  total: number;
  reward: string;
  icon: string;
  color: string;
  startDate: Date;
  endDate: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface WellnessReport {
  period: 'daily' | 'weekly' | 'monthly';
  startDate: Date;
  endDate: Date;
  metrics: WellnessMetrics;
  insights: string[];
  recommendations: string[];
  trends: {
    [key: string]: number[];
  };
}

export interface MLPrediction {
  type: 'risk' | 'mood' | 'energy' | 'focus';
  value: number;
  confidence: number; // 0-100
  timeframe: string;
  factors: string[];
}