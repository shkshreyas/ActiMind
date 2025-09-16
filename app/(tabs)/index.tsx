import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import {
  Heart,
  Zap,
  Shield,
  TrendingUp,
  Clock,
  Smartphone,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface WellnessData {
  mindState: number;
  hrv: number;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  screenTime: string;
  appSwitches: number;
  interventionRate: number;
  wellnessScore: number;
}

const sampleData: WellnessData = {
  mindState: 78,
  hrv: 42,
  riskLevel: 'Low',
  screenTime: '4h 23m',
  appSwitches: 89,
  interventionRate: 85,
  wellnessScore: 82,
};

export default function Dashboard() {
  const [animatedValue] = useState(new Animated.Value(0));
  const [pulseAnimation] = useState(new Animated.Value(1));

  useEffect(() => {
    // Start pulse animation for HRV
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();

    return () => pulseLoop.stop();
  }, []);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low':
        return ['#10B981', '#059669'];
      case 'Moderate':
        return ['#F59E0B', '#D97706'];
      case 'High':
        return ['#EF4444', '#DC2626'];
      case 'Critical':
        return ['#DC2626', '#991B1B'];
      default:
        return ['#10B981', '#059669'];
    }
  };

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
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>Sarah</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>

          {/* Mind State Indicator */}
          <TouchableOpacity
            onPress={handleCardPress}
            style={styles.mindStateCard}
          >
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <Text style={styles.cardTitle}>Mind State</Text>
                <View style={styles.mindStateIndicator}>
                  <View style={styles.circularProgress}>
                    <Text style={styles.mindStateValue}>
                      {sampleData.mindState}%
                    </Text>
                    <Text style={styles.mindStateLabel}>Balanced</Text>
                  </View>
                </View>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            {/* HRV Card */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.statCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={['rgba(239, 68, 68, 0.1)', 'rgba(220, 38, 38, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <Animated.View
                    style={[
                      styles.iconContainer,
                      { transform: [{ scale: pulseAnimation }] },
                    ]}
                  >
                    <Heart size={24} color="#EF4444" strokeWidth={2} />
                  </Animated.View>
                  <Text style={styles.statValue}>{sampleData.hrv} ms</Text>
                  <Text style={styles.statLabel}>HRV</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            {/* Risk Level Card */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.statCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={getRiskColor(sampleData.riskLevel).map(
                    (color) => color + '1A'
                  )}
                  style={styles.statCardGradient}
                >
                  <View style={styles.iconContainer}>
                    <Shield
                      size={24}
                      color={getRiskColor(sampleData.riskLevel)[0]}
                      strokeWidth={2}
                    />
                  </View>
                  <Text style={styles.statValue}>{sampleData.riskLevel}</Text>
                  <Text style={styles.statLabel}>Risk Level</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            {/* Screen Time Card */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.statCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={['rgba(245, 158, 11, 0.1)', 'rgba(217, 119, 6, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <View style={styles.iconContainer}>
                    <Clock size={24} color="#F59E0B" strokeWidth={2} />
                  </View>
                  <Text style={styles.statValue}>{sampleData.screenTime}</Text>
                  <Text style={styles.statLabel}>Screen Time</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            {/* App Switches Card */}
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.statCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={['rgba(139, 92, 246, 0.1)', 'rgba(124, 58, 237, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <View style={styles.iconContainer}>
                    <Smartphone size={24} color="#8B5CF6" strokeWidth={2} />
                  </View>
                  <Text style={styles.statValue}>{sampleData.appSwitches}</Text>
                  <Text style={styles.statLabel}>App Switches</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* Wellness Score */}
          <TouchableOpacity onPress={handleCardPress} style={styles.wellnessCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.wellnessHeader}>
                  <Zap size={24} color="#10B981" strokeWidth={2} />
                  <Text style={styles.wellnessTitle}>Wellness Score</Text>
                </View>
                <Text style={styles.wellnessValue}>
                  {sampleData.wellnessScore}/100
                </Text>
                <Text style={styles.wellnessSubtext}>
                  Great job! You're maintaining excellent digital wellness habits.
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
  greeting: {
    fontSize: 16,
    color: '#94A3B8',
    fontWeight: '500',
  },
  userName: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '700',
    marginTop: 4,
  },
  date: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  mindStateCard: {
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
  cardTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  mindStateIndicator: {
    alignItems: 'center',
  },
  circularProgress: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  mindStateValue: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  mindStateLabel: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statCardGradient: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconContainer: {
    marginBottom: 12,
  },
  statValue: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  wellnessCard: {
    marginBottom: 100,
    borderRadius: 20,
    overflow: 'hidden',
  },
  wellnessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  wellnessTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 12,
  },
  wellnessValue: {
    fontSize: 36,
    color: '#10B981',
    fontWeight: '800',
    marginBottom: 8,
  },
  wellnessSubtext: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
});