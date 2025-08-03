import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import { PermissionStatus } from '../types';

interface OnboardingScreenProps {
  navigation: any;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [permissions, setPermissions] = useState<PermissionStatus>({
    location: false,
    microphone: false,
    notification: false,
  });

  const onboardingSteps = [
    {
      title: 'Welcome to SOS Guard',
      subtitle: 'Your personal safety companion',
      description: 'We need a few permissions to keep you safe and protected. Let\'s get started!',
      icon: '🛡️',
      buttonText: 'Let\'s Begin',
      action: () => setCurrentStep(1),
    },
    {
      title: 'Location Access',
      subtitle: 'Share your location in emergencies',
      description: 'We need location access to send your exact coordinates to trusted contacts during emergencies.',
      icon: '📍',
      buttonText: 'Enable Location',
      action: requestLocationPermission,
    },
    {
      title: 'Microphone Access',
      subtitle: 'Voice-activated emergency alerts',
      description: 'Allow microphone access to trigger SOS alerts with your custom voice command.',
      icon: '🎙️',
      buttonText: 'Enable Microphone',
      action: requestMicrophonePermission,
    },
    {
      title: 'Notification Access',
      subtitle: 'Stay informed about your safety',
      description: 'We\'ll send you important safety notifications and emergency confirmations.',
      icon: '🔔',
      buttonText: 'Enable Notifications',
      action: requestNotificationPermission,
    },
    {
      title: 'You\'re All Set!',
      subtitle: 'Your safety net is ready',
      description: 'All permissions are configured. You can now use SOS Guard to stay protected.',
      icon: '✅',
      buttonText: 'Get Started',
      action: completeOnboarding,
    },
  ];

  async function requestLocationPermission() {
    try {
      const permission = Platform.OS === 'ios' 
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE 
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      
      const result = await request(permission);
      
      if (result === RESULTS.GRANTED) {
        setPermissions(prev => ({ ...prev, location: true }));
        setCurrentStep(2);
      } else {
        Alert.alert(
          'Location Permission Required',
          'Location access is essential for emergency services. Please enable it in settings.',
          [
            { text: 'Skip for now', onPress: () => setCurrentStep(2) },
            { text: 'Try Again', onPress: requestLocationPermission },
          ]
        );
      }
    } catch (error) {
      console.error('Location permission error:', error);
      setCurrentStep(2);
    }
  }

  async function requestMicrophonePermission() {
    try {
      const permission = Platform.OS === 'ios' 
        ? PERMISSIONS.IOS.MICROPHONE 
        : PERMISSIONS.ANDROID.RECORD_AUDIO;
      
      const result = await request(permission);
      
      if (result === RESULTS.GRANTED) {
        setPermissions(prev => ({ ...prev, microphone: true }));
        setCurrentStep(3);
      } else {
        Alert.alert(
          'Microphone Permission',
          'Microphone access enables voice-triggered alerts. You can enable this later in settings.',
          [
            { text: 'Skip for now', onPress: () => setCurrentStep(3) },
            { text: 'Try Again', onPress: requestMicrophonePermission },
          ]
        );
      }
    } catch (error) {
      console.error('Microphone permission error:', error);
      setCurrentStep(3);
    }
  }

  async function requestNotificationPermission() {
    try {
      // For notifications, we'll simulate the permission request
      // In a real app, you'd use a proper notification library
      setPermissions(prev => ({ ...prev, notification: true }));
      setCurrentStep(4);
    } catch (error) {
      console.error('Notification permission error:', error);
      setCurrentStep(4);
    }
  }

  function completeOnboarding() {
    // Store onboarding completion status
    navigation.replace('Home');
  }

  const currentStepData = onboardingSteps[currentStep];

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={globalStyles.container}>
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {currentStep + 1} of {onboardingSteps.length}
          </Text>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Content */}
          <View style={styles.contentContainer}>
            <View style={styles.iconContainer}>
              <Text style={styles.stepIcon}>{currentStepData.icon}</Text>
            </View>

            <Text style={styles.stepTitle}>{currentStepData.title}</Text>
            <Text style={styles.stepSubtitle}>{currentStepData.subtitle}</Text>
            <Text style={styles.stepDescription}>{currentStepData.description}</Text>

            {/* Permission Status Indicators */}
            {currentStep > 0 && currentStep < 4 && (
              <View style={styles.permissionStatus}>
                <PermissionIndicator 
                  label="Location" 
                  granted={permissions.location}
                  active={currentStep === 1}
                />
                <PermissionIndicator 
                  label="Microphone" 
                  granted={permissions.microphone}
                  active={currentStep === 2}
                />
                <PermissionIndicator 
                  label="Notifications" 
                  granted={permissions.notification}
                  active={currentStep === 3}
                />
              </View>
            )}
          </View>
        </ScrollView>

        {/* Action Button */}
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={currentStepData.action}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>{currentStepData.buttonText}</Text>
          </TouchableOpacity>

          {currentStep > 0 && currentStep < 4 && (
            <TouchableOpacity 
              style={styles.skipButton}
              onPress={() => setCurrentStep(currentStep + 1)}
            >
              <Text style={styles.skipButtonText}>Skip for now</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

interface PermissionIndicatorProps {
  label: string;
  granted: boolean;
  active: boolean;
}

const PermissionIndicator: React.FC<PermissionIndicatorProps> = ({ 
  label, 
  granted, 
  active 
}) => (
  <View style={[
    styles.permissionItem,
    active && styles.permissionItemActive,
    granted && styles.permissionItemGranted,
  ]}>
    <View style={[
      styles.permissionDot,
      granted && styles.permissionDotGranted,
    ]} />
    <Text style={[
      styles.permissionLabel,
      granted && styles.permissionLabelGranted,
    ]}>
      {label}
    </Text>
    {granted && <Text style={styles.checkMark}>✓</Text>}
  </View>
);

const styles = StyleSheet.create({
  progressContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  
  progressBar: {
    height: 4,
    backgroundColor: colors.lightGray,
    borderRadius: 2,
    marginBottom: 8,
  },
  
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  
  progressText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  stepIcon: {
    fontSize: 48,
  },
  
  stepTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  
  stepSubtitle: {
    fontSize: 18,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },
  
  stepDescription: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  
  permissionStatus: {
    marginTop: 32,
    width: '100%',
  },
  
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  
  permissionItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + '10',
  },
  
  permissionItemGranted: {
    borderColor: colors.success,
    backgroundColor: colors.success + '10',
  },
  
  permissionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.lightGray,
    marginRight: 12,
  },
  
  permissionDotGranted: {
    backgroundColor: colors.success,
  },
  
  permissionLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.textSecondary,
  },
  
  permissionLabelGranted: {
    color: colors.success,
    fontWeight: '600',
  },
  
  checkMark: {
    fontSize: 16,
    color: colors.success,
    fontWeight: 'bold',
  },
  
  actionContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  
  actionButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  
  actionButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  skipButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  
  skipButtonText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

export default OnboardingScreen;