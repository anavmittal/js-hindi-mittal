import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

interface PricingScreenProps {
  navigation: any;
}

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  color: string;
  features: string[];
  popular?: boolean;
  description: string;
}

const PricingScreen: React.FC<PricingScreenProps> = ({ navigation }) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('premium');

  const pricingPlans: PricingPlan[] = [
    {
      id: 'basic',
      name: 'Basic',
      price: '₹20',
      period: '/month',
      color: colors.basicPlan,
      description: 'Essential emergency protection',
      features: [
        'Triple-tap SOS activation',
        'Location sharing',
        'Emergency message to contacts',
        'Basic phone call feature',
        'Up to 3 trusted contacts',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹40',
      period: '/month',
      color: colors.premiumPlan,
      description: 'Advanced voice-activated safety',
      popular: true,
      features: [
        'Everything in Basic',
        'Custom voice trigger',
        'Voice command activation',
        'Advanced location tracking',
        'Up to 5 trusted contacts',
        'Priority emergency response',
      ],
    },
    {
      id: 'family',
      name: 'Family Pack',
      price: '₹50',
      period: '/month',
      color: colors.familyPlan,
      description: 'Complete family protection',
      features: [
        'Everything in Premium',
        'Multiple device support',
        'Family member monitoring',
        'Shared emergency contacts',
        'Group safety notifications',
        'Advanced analytics',
      ],
    },
  ];

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = () => {
    const selectedPlanData = pricingPlans.find(plan => plan.id === selectedPlan);
    
    Alert.alert(
      'Start Free Trial',
      `Start your 14-day free trial of ${selectedPlanData?.name} plan?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start Trial',
          onPress: () => {
            // Here you would implement actual subscription logic
            Alert.alert(
              'Trial Started!',
              'Your 14-day free trial has begun. You can cancel anytime.',
              [
                {
                  text: 'Continue',
                  onPress: () => navigation.navigate('Home'),
                },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={globalStyles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Choose Your Plan</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>Stay Protected</Text>
            <Text style={styles.heroSubtitle}>
              Choose the perfect safety plan for you and your loved ones
            </Text>
            
            {/* Free Trial Badge */}
            <View style={styles.trialBadge}>
              <Text style={styles.trialBadgeText}>🎉 14-Day Free Trial</Text>
            </View>
          </View>

          {/* Pricing Cards */}
          <View style={styles.pricingContainer}>
            {pricingPlans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.pricingCard,
                  selectedPlan === plan.id && styles.selectedCard,
                  plan.popular && styles.popularCard,
                ]}
                onPress={() => handleSelectPlan(plan.id)}
                activeOpacity={0.8}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularBadgeText}>Most Popular</Text>
                  </View>
                )}

                <View style={styles.cardHeader}>
                  <View style={[styles.planIcon, { backgroundColor: plan.color }]}>
                    <Text style={styles.planIconText}>
                      {plan.name === 'Basic' ? '🛡️' : 
                       plan.name === 'Premium' ? '🎙️' : '👨‍👩‍👧‍👦'}
                    </Text>
                  </View>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>{plan.name}</Text>
                    <Text style={styles.planDescription}>{plan.description}</Text>
                  </View>
                  {selectedPlan === plan.id && (
                    <View style={styles.selectedIndicator}>
                      <Text style={styles.selectedIndicatorText}>✓</Text>
                    </View>
                  )}
                </View>

                <View style={styles.priceSection}>
                  <Text style={styles.price}>{plan.price}</Text>
                  <Text style={styles.period}>{plan.period}</Text>
                </View>

                <View style={styles.featuresSection}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.featureItem}>
                      <Text style={styles.featureCheck}>✓</Text>
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Comparison Section */}
          <View style={styles.comparisonSection}>
            <Text style={styles.comparisonTitle}>Plan Comparison</Text>
            <View style={styles.comparisonTable}>
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonFeature}>Tap Activation</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
              </View>
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonFeature}>Voice Trigger</Text>
                <Text style={styles.comparisonCross}>✗</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
              </View>
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonFeature}>Family Features</Text>
                <Text style={styles.comparisonCross}>✗</Text>
                <Text style={styles.comparisonCross}>✗</Text>
                <Text style={styles.comparisonCheck}>✓</Text>
              </View>
            </View>
          </View>

          {/* Guarantee Section */}
          <View style={styles.guaranteeSection}>
            <Text style={styles.guaranteeIcon}>🔒</Text>
            <Text style={styles.guaranteeTitle}>100% Satisfaction Guarantee</Text>
            <Text style={styles.guaranteeText}>
              Cancel anytime during your free trial. No hidden fees, no commitments.
            </Text>
          </View>
        </ScrollView>

        {/* Subscribe Button */}
        <View style={styles.subscribeContainer}>
          <TouchableOpacity 
            style={styles.subscribeButton}
            onPress={handleSubscribe}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              style={styles.subscribeGradient}
            >
              <Text style={styles.subscribeButtonText}>
                Start Free Trial
              </Text>
              <Text style={styles.subscribeSubText}>
                Then {pricingPlans.find(p => p.id === selectedPlan)?.price}/month
              </Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <Text style={styles.subscribeDisclaimer}>
            Free for 14 days, then auto-renews. Cancel anytime.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  backButtonText: {
    fontSize: 24,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  
  placeholder: {
    width: 40,
  },
  
  scrollContent: {
    paddingBottom: 20,
  },
  
  heroSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  
  heroSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  
  trialBadge: {
    backgroundColor: colors.success,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  trialBadgeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  pricingContainer: {
    paddingHorizontal: 20,
  },
  
  pricingCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.lightGray,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  selectedCard: {
    borderColor: colors.primary,
    transform: [{ scale: 1.02 }],
  },
  
  popularCard: {
    borderColor: colors.success,
  },
  
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: 20,
    backgroundColor: colors.success,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  
  popularBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  
  planIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  
  planIconText: {
    fontSize: 24,
  },
  
  planInfo: {
    flex: 1,
  },
  
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  
  planDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  selectedIndicator: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  selectedIndicatorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  priceSection: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 24,
  },
  
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  
  period: {
    fontSize: 16,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  
  featuresSection: {
    gap: 12,
  },
  
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  featureCheck: {
    fontSize: 16,
    color: colors.success,
    marginRight: 12,
    fontWeight: 'bold',
  },
  
  featureText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  
  comparisonSection: {
    margin: 20,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  
  comparisonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  
  comparisonTable: {
    gap: 12,
  },
  
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  
  comparisonFeature: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  comparisonCheck: {
    width: 40,
    textAlign: 'center',
    fontSize: 16,
    color: colors.success,
    fontWeight: 'bold',
  },
  
  comparisonCross: {
    width: 40,
    textAlign: 'center',
    fontSize: 16,
    color: colors.textLight,
  },
  
  guaranteeSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  
  guaranteeIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  
  guaranteeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  
  guaranteeText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  
  subscribeContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  
  subscribeButton: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 12,
  },
  
  subscribeGradient: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  
  subscribeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 2,
  },
  
  subscribeSubText: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
  },
  
  subscribeDisclaimer: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
});

export default PricingScreen;