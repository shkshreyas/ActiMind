import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Activity,
  Bell,
  Gauge,
  Hand,
  PieChart
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface MonitoringData {
  scrollVelocity: number;
  touchPressure: number;
  appUsage: {
    category: string;
    percentage: number;
    color: string;
  }[];
  notificationResponse: number;
  behaviorScore: number;
}

const sampleData: MonitoringData = {
  scrollVelocity: 65,
  touchPressure: 78,
  appUsage: [
    { category: 'Social', percentage: 45, color: '#EF4444' },
    { category: 'Productivity', percentage: 25, color: '#10B981' },
    { category: 'Entertainment', percentage: 20, color: '#F59E0B' },
    { category: 'News', percentage: 10, color: '#8B5CF6' },
  ],
  notificationResponse: 2.3,
  behaviorScore: 72,
};

export default function Monitoring() {
  const [gaugeAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(gaugeAnimation, {
      toValue: sampleData.scrollVelocity / 100,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, []);

  const handleCardPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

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
            <Text style={styles.title}>Real-time Monitoring</Text>
            <Text style={styles.subtitle}>Live behavioral tracking</Text>
          </View>

          {/* Scroll Velocity Meter */}
          <TouchableOpacity
            onPress={handleCardPress}
            style={styles.velocityCard}
          >
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(239, 68, 68, 0.1)', 'rgba(220, 38, 38, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Gauge size={24} color="#EF4444" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Scroll Velocity</Text>
                </View>
                <View style={styles.speedometer}>
                  <Animated.View
                    style={[
                      styles.speedometerNeedle,
                      {
                        transform: [
                          {
                            rotate: gaugeAnimation.interpolate({
                              inputRange: [0, 1],
                              outputRange: ['-90deg', '90deg'],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                  <Text style={styles.velocityValue}>
                    {sampleData.scrollVelocity} px/s
                  </Text>
                </View>
                <Text style={styles.velocityStatus}>
                  {sampleData.scrollVelocity > 50 ? 'Fast Scrolling' : 'Normal'}
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Monitoring Grid */}
          <View style={styles.monitoringGrid}>
            {/* Touch Pressure */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.monitorCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={[
                    'rgba(245, 158, 11, 0.1)',
                    'rgba(217, 119, 6, 0.1)',
                  ]}
                  style={styles.monitorCardGradient}
                >
                  <Hand size={20} color="#F59E0B" strokeWidth={2} />
                  <Text style={styles.monitorValue}>
                    {sampleData.touchPressure}%
                  </Text>
                  <Text style={styles.monitorLabel}>Touch Pressure</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            {/* Notification Response */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.monitorCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={[
                    'rgba(139, 92, 246, 0.1)',
                    'rgba(124, 58, 237, 0.1)',
                  ]}
                  style={styles.monitorCardGradient}
                >
                  <Bell size={20} color="#8B5CF6" strokeWidth={2} />
                  <Text style={styles.monitorValue}>
                    {sampleData.notificationResponse}s
                  </Text>
                  <Text style={styles.monitorLabel}>Response Time</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* App Usage Chart */}
          <TouchableOpacity onPress={handleCardPress} style={styles.usageCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <PieChart size={24} color="#10B981" strokeWidth={2} />
                  <Text style={styles.cardTitle}>App Category Usage</Text>
                </View>
                <View style={styles.usageChart}>
                  {sampleData.appUsage.map((item, index) => (
                    <View key={index} style={styles.usageItem}>
                      <View
                        style={[
                          styles.usageColor,
                          { backgroundColor: item.color },
                        ]}
                      />
                      <Text style={styles.usageCategory}>{item.category}</Text>
                      <Text style={styles.usagePercentage}>
                        {item.percentage}%
                      </Text>
                    </View>
                  ))}
                </View>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Behavior Score */}
          <TouchableOpacity onPress={handleCardPress} style={styles.scoreCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Activity size={24} color="#10B981" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Behavior Score</Text>
                </View>
                <Text style={styles.scoreValue}>
                  {sampleData.behaviorScore}/100
                </Text>
                <View style={styles.scoreBar}>
                  <View
                    style={[
                      styles.scoreProgress,
                      { width: `${sampleData.behaviorScore}%` },
                    ]}
                  />
                </View>
                <Text style={styles.scoreDescription}>
                  Your digital behavior is improving. Keep up the mindful usage!
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>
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
  velocityCard: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardBlur: {
    borderRadius: 20,
  },
  cardGradient: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 12,
  },
  speedometer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  speedometerNeedle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#EF4444',
    marginBottom: 16,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  velocityValue: {
    fontSize: 24,
    color: '#EF4444',
    fontWeight: '700',
  },
  velocityStatus: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  monitoringGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  monitorCard: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  monitorCardGradient: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  monitorValue: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  monitorLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    textAlign: 'center',
  },
  usageCard: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  usageChart: {
    marginTop: 16,
  },
  usageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  usageColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  usageCategory: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  usagePercentage: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
  },
  scoreCard: {
    marginBottom: 100,
    borderRadius: 20,
    overflow: 'hidden',
  },
  scoreValue: {
    fontSize: 36,
    color: '#10B981',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
  },
  scoreBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    marginBottom: 16,
    overflow: 'hidden',
  },
  scoreProgress: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  scoreDescription: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
});