import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export const HapticPatterns = {
  light: Haptics.ImpactFeedbackStyle.Light,
  medium: Haptics.ImpactFeedbackStyle.Medium,
  heavy: Haptics.ImpactFeedbackStyle.Heavy,
  soft: Haptics.ImpactFeedbackStyle.Soft,
  rigid: Haptics.ImpactFeedbackStyle.Rigid,
  success: Haptics.NotificationFeedbackType.Success,
  warning: Haptics.NotificationFeedbackType.Warning,
  error: Haptics.NotificationFeedbackType.Error,
  selection: Haptics.SelectionFeedbackType,
};

export class HapticManager {
  private static isEnabled: boolean = true;

  static setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  static async impact(style: Haptics.ImpactFeedbackStyle = HapticPatterns.medium) {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await Haptics.impactAsync(style);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }
  }

  static async notification(type: Haptics.NotificationFeedbackType) {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await Haptics.notificationAsync(type);
    } catch (error) {
      console.warn('Haptic notification failed:', error);
    }
  }

  static async selection() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await Haptics.selectionAsync();
    } catch (error) {
      console.warn('Haptic selection failed:', error);
    }
  }

  // Custom patterns for specific wellness actions
  static async breathingPattern() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await this.impact(HapticPatterns.soft);
      setTimeout(() => this.impact(HapticPatterns.light), 2000);
    } catch (error) {
      console.warn('Breathing haptic pattern failed:', error);
    }
  }

  static async achievementUnlocked() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await this.notification(HapticPatterns.success);
      setTimeout(() => this.impact(HapticPatterns.heavy), 100);
    } catch (error) {
      console.warn('Achievement haptic pattern failed:', error);
    }
  }

  static async interventionAlert() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await this.notification(HapticPatterns.warning);
      setTimeout(() => this.impact(HapticPatterns.medium), 200);
      setTimeout(() => this.impact(HapticPatterns.medium), 400);
    } catch (error) {
      console.warn('Intervention haptic pattern failed:', error);
    }
  }

  static async wellnessGoalReached() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await this.impact(HapticPatterns.rigid);
      setTimeout(() => this.notification(HapticPatterns.success), 100);
      setTimeout(() => this.impact(HapticPatterns.heavy), 300);
    } catch (error) {
      console.warn('Wellness goal haptic pattern failed:', error);
    }
  }

  static async mindfulnessSession() {
    if (!this.isEnabled || Platform.OS === 'web') return;
    
    try {
      await this.impact(HapticPatterns.soft);
    } catch (error) {
      console.warn('Mindfulness haptic pattern failed:', error);
    }
  }
}

export default HapticManager;