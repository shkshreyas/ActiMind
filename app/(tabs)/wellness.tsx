import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import {
    Dumbbell,
    Flame,
    Moon,
    Target,
    Users,
    Wind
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

interface InterventionData {
  breathingExercises: number;
  physicalActivity: number;
  socialConnections: number;
  mindfulnessMinutes: number;
  streak: number;
  challenges: Array<{
    title: string;
    progress: number;
    total: number;
    icon: any;
    color: string;
  }>;
}

const sampleData: InterventionData = {
  breathingExercises: 3,
  physicalActivity: 45,
  socialConnections: 2,
  mindfulnessMinutes: 15,
  streak: 7,
  challenges: [
    {
      title: 'Digital Detox',
      progress: 4,
      total: 7,
      icon: Target,
      color: '#10B981',
    },
    {
      title: 'Mindful Mornings',
      progress: 6,
      total: 10,
      icon: Moon,
      color: '#8B5CF6',
    },
    {
      title: 'Active Breaks',
      progress: 8,
      total: 12,
      icon: Dumbbell,
      color: '#F59E0B',
    },
  ],
};

export default function Wellness() {
  const [breathingAnimation] = useState(new Animated.Value(1));
  const [streakAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    // Breathing animation
    const breathingLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(breathingAnimation, {
          toValue: 1.2,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(breathingAnimation, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    breathingLoop.start();

    // Streak fire animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(streakAnimation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(streakAnimation, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    return () => breathingLoop.stop();
  }, []);

  const handleCardPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const startBreathingExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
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
            <Text style={styles.title}>Wellness Center</Text>
            <Text style={styles.subtitle}>Your path to digital balance</Text>
          </View>

          {/* Breathing Exercise */}
          <TouchableOpacity
            onPress={startBreathingExercise}
            style={styles.breathingCard}
          >
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Wind size={24} color="#10B981" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Breathing Exercise</Text>
                </View>
                <Animated.View
                  style={[
                    styles.breathingCircle,
                    { transform: [{ scale: breathingAnimation }] },
                  ]}
                >
                  <Text style={styles.breathingText}>Breathe</Text>
                </Animated.View>
                <Text style={styles.breathingInstructions}>
                  Tap to start a 2-minute guided breathing session
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Today's Activities */}
          <View style={styles.activitiesGrid}>
            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.activityCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={[
                    'rgba(245, 158, 11, 0.1)',
                    'rgba(217, 119, 6, 0.1)',
                  ]}
                  style={styles.activityCardGradient}
                >
                  <Dumbbell size={20} color="#F59E0B" strokeWidth={2} />
                  <Text style={styles.activityValue}>
                    {sampleData.physicalActivity} min
                  </Text>
                  <Text style={styles.activityLabel}>Physical Activity</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCardPress}
              style={styles.activityCard}
            >
              <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                <LinearGradient
                  colors={[
                    'rgba(139, 92, 246, 0.1)',
                    'rgba(124, 58, 237, 0.1)',
                  ]}
                  style={styles.activityCardGradient}
                >
                  <Users size={20} color="#8B5CF6" strokeWidth={2} />
                  <Text style={styles.activityValue}>
                    {sampleData.socialConnections}
                  </Text>
                  <Text style={styles.activityLabel}>Social Connections</Text>
                </LinearGradient>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* Wellness Streak */}
          <TouchableOpacity onPress={handleCardPress} style={styles.streakCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(239, 68, 68, 0.1)', 'rgba(220, 38, 38, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Animated.View
                    style={{
                      opacity: streakAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1],
                      }),
                    }}
                  >
                    <Flame size={24} color="#EF4444" strokeWidth={2} />
                  </Animated.View>
                  <Text style={styles.cardTitle}>Wellness Streak</Text>
                </View>
                <Text style={styles.streakValue}>{sampleData.streak} days</Text>
                <Text style={styles.streakDescription}>
                  You're on fire! Keep maintaining healthy digital habits.
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Challenges */}
          <View style={styles.challengesSection}>
            <Text style={styles.sectionTitle}>Active Challenges</Text>
            {sampleData.challenges.map((challenge, index) => (
              <TouchableOpacity
                key={index}
                onPress={handleCardPress}
                style={styles.challengeCard}
              >
                <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                  <LinearGradient
                    colors={[
                      challenge.color + '1A',
                      challenge.color + '0A',
                    ]}
                    style={styles.challengeGradient}
                  >
                    <View style={styles.challengeHeader}>
                      <challenge.icon
                        size={20}
                        color={challenge.color}
                        strokeWidth={2}
                      />
                      <Text style={styles.challengeTitle}>
                        {challenge.title}
                      </Text>
                      <Text style={styles.challengeProgress}>
                        {challenge.progress}/{challenge.total}
                      </Text>
                    </View>
                    <View style={styles.challengeProgressBar}>
                      <View
                        style={[
                          styles.challengeProgressFill,
                          {
                            width: `${
                              (challenge.progress / challenge.total) * 100
                            }%`,
                            backgroundColor: challenge.color,
                          },
                        ]}
                      />
                    </View>
                  </LinearGradient>
                </BlurView>
              </TouchableOpacity>
            ))}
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
  breathingCard: {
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
  breathingCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#10B981',
  },
  breathingText: {
    fontSize: 18,
    color: '#10B981',
    fontWeight: '600',
  },
  breathingInstructions: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  activitiesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  activityCard: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  activityCardGradient: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  activityValue: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  activityLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    textAlign: 'center',
  },
  streakCard: {
    marginBottom: 30,
    borderRadius: 20,
    overflow: 'hidden',
  },
  streakValue: {
    fontSize: 36,
    color: '#EF4444',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  streakDescription: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  challengesSection: {
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  challengeCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  challengeGradient: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  challengeTitle: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 12,
  },
  challengeProgress: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
  },
  challengeProgressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  challengeProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
});