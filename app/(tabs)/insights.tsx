import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import {
  BarChart3,
  Brain,
  Download,
  Lightbulb
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface InsightData {
  mlConfidence: number;
  weeklyTrend: string;
  patterns: {
    title: string;
    description: string;
    impact: 'positive' | 'negative' | 'neutral';
  }[];
  predictions: {
    type: string;
    probability: number;
    timeframe: string;
  }[];
}

const sampleData: InsightData = {
  mlConfidence: 89,
  weeklyTrend: 'improving',
  patterns: [
    {
      title: 'Morning Focus Peak',
      description: 'You show highest productivity between 9-11 AM',
      impact: 'positive',
    },
    {
      title: 'Evening Doomscrolling',
      description: 'Increased social media usage after 8 PM',
      impact: 'negative',
    },
    {
      title: 'Workout Correlation',
      description: 'Better mood on days with physical activity',
      impact: 'positive',
    },
  ],
  predictions: [
    {
      type: 'High Risk Period',
      probability: 78,
      timeframe: 'Next 2 hours',
    },
    {
      type: 'Stress Peak',
      probability: 65,
      timeframe: 'Tomorrow 3-5 PM',
    },
    {
      type: 'Recovery Window',
      probability: 92,
      timeframe: 'Weekend',
    },
  ],
};

export default function Insights() {
  const [selectedTab, setSelectedTab] = useState('patterns');

  const handleCardPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive':
        return '#10B981';
      case 'negative':
        return '#EF4444';
      default:
        return '#94A3B8';
    }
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
            <Text style={styles.title}>AI Insights</Text>
            <Text style={styles.subtitle}>Predictive wellness analytics</Text>
          </View>

          {/* ML Confidence */}
          <TouchableOpacity onPress={handleCardPress} style={styles.confidenceCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <Brain size={24} color="#10B981" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Model Confidence</Text>
                </View>
                <Text style={styles.confidenceValue}>
                  {sampleData.mlConfidence}%
                </Text>
                <Text style={styles.confidenceDescription}>
                  AI model accuracy for your behavioral predictions
                </Text>
              </LinearGradient>
            </BlurView>
          </TouchableOpacity>

          {/* Tab Navigation */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              onPress={() => setSelectedTab('patterns')}
              style={[
                styles.tab,
                selectedTab === 'patterns' && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'patterns' && styles.activeTabText,
                ]}
              >
                Patterns
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedTab('predictions')}
              style={[
                styles.tab,
                selectedTab === 'predictions' && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'predictions' && styles.activeTabText,
                ]}
              >
                Predictions
              </Text>
            </TouchableOpacity>
          </View>

          {/* Content based on selected tab */}
          {selectedTab === 'patterns' ? (
            <View style={styles.patternsContainer}>
              {sampleData.patterns.map((pattern, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={handleCardPress}
                  style={styles.patternCard}
                >
                  <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                    <LinearGradient
                      colors={[
                        getImpactColor(pattern.impact) + '1A',
                        getImpactColor(pattern.impact) + '0A',
                      ]}
                      style={styles.patternGradient}
                    >
                      <View style={styles.patternHeader}>
                        <Lightbulb
                          size={20}
                          color={getImpactColor(pattern.impact)}
                          strokeWidth={2}
                        />
                        <Text style={styles.patternTitle}>{pattern.title}</Text>
                      </View>
                      <Text style={styles.patternDescription}>
                        {pattern.description}
                      </Text>
                    </LinearGradient>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.predictionsContainer}>
              {sampleData.predictions.map((prediction, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={handleCardPress}
                  style={styles.predictionCard}
                >
                  <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                    <LinearGradient
                      colors={[
                        'rgba(139, 92, 246, 0.1)',
                        'rgba(124, 58, 237, 0.1)',
                      ]}
                      style={styles.predictionGradient}
                    >
                      <View style={styles.predictionHeader}>
                        <Text style={styles.predictionType}>
                          {prediction.type}
                        </Text>
                        <Text style={styles.predictionProbability}>
                          {prediction.probability}%
                        </Text>
                      </View>
                      <Text style={styles.predictionTimeframe}>
                        {prediction.timeframe}
                      </Text>
                      <View style={styles.probabilityBar}>
                        <View
                          style={[
                            styles.probabilityFill,
                            { width: `${prediction.probability}%` },
                          ]}
                        />
                      </View>
                    </LinearGradient>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Weekly Report */}
          <TouchableOpacity onPress={handleCardPress} style={styles.reportCard}>
            <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
              <LinearGradient
                colors={['rgba(245, 158, 11, 0.1)', 'rgba(217, 119, 6, 0.1)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardHeader}>
                  <BarChart3 size={24} color="#F59E0B" strokeWidth={2} />
                  <Text style={styles.cardTitle}>Weekly Report</Text>
                  <Download size={20} color="#F59E0B" strokeWidth={2} />
                </View>
                <Text style={styles.reportDescription}>
                  Your wellness trends are {sampleData.weeklyTrend}. Tap to
                  download detailed analytics.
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
  confidenceCard: {
    marginBottom: 30,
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
    flex: 1,
  },
  confidenceValue: {
    fontSize: 48,
    color: '#10B981',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  confidenceDescription: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  tabText: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#10B981',
  },
  patternsContainer: {
    marginBottom: 20,
  },
  patternCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  patternGradient: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  patternHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  patternTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 12,
  },
  patternDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  predictionsContainer: {
    marginBottom: 20,
  },
  predictionCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  predictionGradient: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  predictionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  predictionType: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  predictionProbability: {
    fontSize: 16,
    color: '#8B5CF6',
    fontWeight: '700',
  },
  predictionTimeframe: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 12,
  },
  probabilityBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  probabilityFill: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 3,
  },
  reportCard: {
    marginBottom: 100,
    borderRadius: 20,
    overflow: 'hidden',
  },
  reportDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
});