import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Alert,
} from 'react-native';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import EmergencyService from '../services/EmergencyService';

interface EmergencyScreenProps {
  navigation: any;
  route: any;
}

const EmergencyScreen: React.FC<EmergencyScreenProps> = ({ navigation, route }) => {
  const [countdown, setCountdown] = useState(10);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [emergencyService] = useState(() => EmergencyService.getInstance());
  const [pulseAnim] = useState(new Animated.Value(1));
  const [fadeAnim] = useState(new Animated.Value(0));

  const { triggered = false } = route.params || {};

  useEffect(() => {
    // Start animations
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    startPulseAnimation();

    if (triggered) {
      startCountdown();
    }

    return () => {
      emergencyService.cancelEmergency();
    };
  }, []);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startCountdown = () => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          triggerEmergency();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const triggerEmergency = async () => {
    setIsEmergencyActive(true);
    try {
      await emergencyService.triggerEmergency('tap');
    } catch (error) {
      console.error('Emergency trigger failed:', error);
    }
  };

  const cancelEmergency = () => {
    Alert.alert(
      'Cancel Emergency',
      'Are you sure you want to cancel the emergency alert?',
      [
        {
          text: 'Continue Emergency',
          style: 'destructive',
        },
        {
          text: 'Cancel Alert',
          onPress: () => {
            emergencyService.cancelEmergency();
            navigation.goBack();
          },
        },
      ]
    );
  };

  const goHome = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={[globalStyles.safeArea, styles.container]}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Emergency Status */}
        <View style={styles.statusContainer}>
          <Animated.View 
            style={[
              styles.emergencyIcon,
              { transform: [{ scale: pulseAnim }] }
            ]}
          >
            <Text style={styles.emergencyIconText}>🚨</Text>
          </Animated.View>

          {countdown > 0 ? (
            <>
              <Text style={styles.emergencyTitle}>Emergency Alert</Text>
              <Text style={styles.countdownText}>{countdown}</Text>
              <Text style={styles.statusText}>
                Emergency will be triggered in {countdown} seconds
              </Text>
            </>
          ) : isEmergencyActive ? (
            <>
              <Text style={styles.emergencyTitle}>Emergency Active</Text>
              <Text style={styles.statusText}>
                Emergency alerts have been sent to your trusted contacts
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.emergencyTitle}>Emergency Triggered</Text>
              <Text style={styles.statusText}>
                Your emergency contacts have been notified
              </Text>
            </>
          )}
        </View>

        {/* Emergency Info */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>What's Happening?</Text>
            <View style={styles.infoList}>
              <View style={styles.infoItem}>
                <Text style={styles.infoCheck}>✓</Text>
                <Text style={styles.infoText}>Location shared with contacts</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoCheck}>✓</Text>
                <Text style={styles.infoText}>Emergency message sent</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoCheck}>✓</Text>
                <Text style={styles.infoText}>Trusted contacts notified</Text>
              </View>
            </View>
          </View>

          <View style={styles.helpCard}>
            <Text style={styles.helpTitle}>Need Immediate Help?</Text>
            <Text style={styles.helpText}>
              If you're in immediate danger, call emergency services directly:
            </Text>
            <TouchableOpacity 
              style={styles.emergencyCallButton}
              onPress={() => {
                // In a real app, this would call emergency services
                Alert.alert('Emergency Call', 'Calling emergency services...');
              }}
            >
              <Text style={styles.emergencyCallText}>📞 Call Emergency Services</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          {countdown > 0 ? (
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={cancelEmergency}
            >
              <Text style={styles.cancelButtonText}>Cancel Emergency</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity 
                style={styles.addInfoButton}
                onPress={() => {
                  Alert.alert(
                    'Additional Information',
                    'Send additional details to your contacts?',
                    [
                      { text: 'Cancel' },
                      { text: 'Send Update', onPress: () => {
                        // In a real app, this would send an update message
                        Alert.alert('Update Sent', 'Additional information sent to contacts.');
                      }},
                    ]
                  );
                }}
              >
                <Text style={styles.addInfoButtonText}>Send Update</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.homeButton}
                onPress={goHome}
              >
                <Text style={styles.homeButtonText}>Back to Safety</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>Safety Tips</Text>
          <Text style={styles.tipsText}>
            • Stay calm and move to a safe location if possible{'\n'}
            • Keep your phone charged and accessible{'\n'}
            • Your contacts have been notified of your situation{'\n'}
            • Help is on the way
          </Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.emergency,
  },
  
  content: {
    flex: 1,
    padding: 20,
  },
  
  statusContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  
  emergencyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  
  emergencyIconText: {
    fontSize: 48,
  },
  
  emergencyTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  
  countdownText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  
  statusText: {
    fontSize: 18,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
  },
  
  infoContainer: {
    flex: 1,
    gap: 16,
  },
  
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  
  infoList: {
    gap: 12,
  },
  
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  infoCheck: {
    fontSize: 16,
    color: colors.success,
    marginRight: 12,
    fontWeight: 'bold',
  },
  
  infoText: {
    fontSize: 16,
    color: colors.textSecondary,
    flex: 1,
  },
  
  helpCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  
  helpTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  
  helpText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  
  emergencyCallButton: {
    backgroundColor: colors.emergencyDark,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  
  emergencyCallText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  buttonContainer: {
    gap: 12,
    marginVertical: 20,
  },
  
  cancelButton: {
    backgroundColor: colors.white,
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
  
  cancelButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.emergency,
  },
  
  addInfoButton: {
    backgroundColor: colors.white,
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
  
  addInfoButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.emergency,
  },
  
  homeButton: {
    backgroundColor: colors.success,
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
  
  homeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  tipsContainer: {
    backgroundColor: colors.white + '20',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 12,
  },
  
  tipsText: {
    fontSize: 14,
    color: colors.white,
    lineHeight: 22,
    opacity: 0.9,
  },
});

export default EmergencyScreen;