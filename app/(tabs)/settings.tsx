import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import {
  Shield,
  Bell,
  Palette,
  Users,
  Download,
  Settings as SettingsIcon,
  Moon,
  Sun,
  Vibrate,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface SettingsData {
  darkMode: boolean;
  notifications: boolean;
  hapticFeedback: boolean;
  dataSharing: boolean;
  emergencyContacts: number;
  encryptionEnabled: boolean;
}

export default function Settings() {
  const [settings, setSettings] = useState<SettingsData>({
    darkMode: true,
    notifications: true,
    hapticFeedback: true,
    dataSharing: false,
    emergencyContacts: 2,
    encryptionEnabled: true,
  });

  const handleCardPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const toggleSetting = (key: keyof SettingsData) => {
    if (settings.hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const settingsItems = [
    {
      title: 'Dark Mode',
      description: 'Toggle between light and dark themes',
      icon: settings.darkMode ? Moon : Sun,
      value: settings.darkMode,
      key: 'darkMode' as keyof SettingsData,
      color: '#8B5CF6',
    },
    {
      title: 'Notifications',
      description: 'Wellness reminders and alerts',
      icon: Bell,
      value: settings.notifications,
      key: 'notifications' as keyof SettingsData,
      color: '#F59E0B',
    },
    {
      title: 'Haptic Feedback',
      description: 'Vibration for interactions',
      icon: Vibrate,
      value: settings.hapticFeedback,
      key: 'hapticFeedback' as keyof SettingsData,
      color: '#EF4444',
    },
    {
      title: 'Data Sharing',
      description: 'Share anonymized wellness data',
      icon: Users,
      value: settings.dataSharing,
      key: 'dataSharing' as keyof SettingsData,
      color: '#10B981',
    },
  ];

  return (
    <LinearGradient
      colors={['#0F172A', '#1E293B']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Settings</Text>
            <Text style={styles.subtitle}>Personalize your experience</Text>
          </View>

          {/* Privacy & Security Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
            
            {/* Data Encryption Status */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.encryptionCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardHeader}>
                    <Shield size={24} color="#10B981" strokeWidth={2} />
                    <Text style={styles.cardTitle}>Data Encryption</Text>
                  </View>
                  <View style={styles.encryptionStatus}>
                    <Text style={styles.encryptionText}>
                      {settings.encryptionEnabled ? 'Active' : 'Inactive'}
                    </Text>
                    <View
                      style={[
                        styles.encryptionIndicator,
                        {
                          backgroundColor: settings.encryptionEnabled
                            ? '#10B981'
                            : '#EF4444',
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.encryptionDescription}>
                    Your data is encrypted end-to-end for maximum privacy
                  </Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            {/* Emergency Contacts */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.contactsCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={[
                    'rgba(239, 68, 68, 0.1)',
                    'rgba(220, 38, 38, 0.1)',
                  ]}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardHeader}>
                    <Users size={24} color="#EF4444" strokeWidth={2} />
                    <Text style={styles.cardTitle}>Emergency Contacts</Text>
                  </View>
                  <Text style={styles.contactsCount}>
                    {settings.emergencyContacts} contacts configured
                  </Text>
                  <Text style={styles.contactsDescription}>
                    People to notify during critical wellness events
                  </Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* App Preferences */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Preferences</Text>
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={handleCardPress}
                style={styles.settingCard}
              >
                <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                  <LinearGradient
                    colors={[item.color + '1A', item.color + '0A']}
                    style={styles.settingGradient}
                  >
                    <View style={styles.settingHeader}>
                      <item.icon
                        size={20}
                        color={item.color}
                        strokeWidth={2}
                      />
                      <View style={styles.settingText}>
                        <Text style={styles.settingTitle}>{item.title}</Text>
                        <Text style={styles.settingDescription}>
                          {item.description}
                        </Text>
                      </View>
                      <Switch
                        value={item.value}
                        onValueChange={() => toggleSetting(item.key)}
                        trackColor={{
                          false: 'rgba(255, 255, 255, 0.2)',
                          true: item.color,
                        }}
                        thumbColor="#FFFFFF"
                      />
                    </View>
                  </LinearGradient>
                </BlurView>
              </TouchableOpacity>
            ))}
          </View>

          {/* Data Export */}
          <TouchableOpacity onPress={handleCardPress} style={styles.exportCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(245, 158, 11, 0.1)', 'rgba(217, 119, 6, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Download size={24} color="#F59E0B" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Export Data</Text>
                </View>
                <Text style={styles.exportDescription}>
                  Download your wellness data in various formats for personal
                  analysis or backup purposes.
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* App Version */}
          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>ActiMind v2.1.0</Text>
            <Text style={styles.versionSubtext}>Built with ❤️ for your wellness</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  encryptionCard: {
    marginBottom: 12,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardBlur: {
    borderRadius: 20,
  },
  cardGradient: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 12,
  },
  encryptionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  encryptionText: {
    fontSize: 18,
    color: '#10B981',
    fontWeight: '700',
    marginRight: 8,
  },
  encryptionIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  encryptionDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  contactsCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  contactsCount: {
    fontSize: 20,
    color: '#EF4444',
    fontWeight: '700',
    marginBottom: 8,
  },
  contactsDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  settingCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingGradient: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#94A3B8',
  },
  exportCard: {
    marginBottom: 30,
    borderRadius: 20,
    overflow: 'hidden',
  },
  exportDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  versionContainer: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  versionText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  versionSubtext: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
  },
});