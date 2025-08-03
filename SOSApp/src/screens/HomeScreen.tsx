import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleGetProtected = () => {
    navigation.navigate('Pricing');
  };

  const handleEmergency = () => {
    navigation.navigate('Emergency', { triggered: true });
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView 
        style={globalStyles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[colors.primaryLight, colors.primary]}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              {/* Icon/Logo placeholder */}
              <View style={styles.logoContainer}>
                <View style={styles.logo}>
                  <Text style={styles.logoText}>🛡️</Text>
                </View>
              </View>

              {/* Hero Headline */}
              <Text style={styles.heroHeadline}>
                You protect them with love.{'\n'}
                We protect them with tech.
              </Text>

              <Text style={styles.heroSubtext}>
                Instant emergency alerts to keep your loved ones safe, 
                wherever they are.
              </Text>

              {/* CTA Button */}
              <TouchableOpacity 
                style={styles.ctaButton}
                onPress={handleGetProtected}
                activeOpacity={0.8}
              >
                <Text style={styles.ctaButtonText}>Get Protected Now</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Your Safety, Simplified</Text>
          
          <View style={styles.featureGrid}>
            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>📍</Text>
              </View>
              <Text style={styles.featureTitle}>Location Sharing</Text>
              <Text style={styles.featureDescription}>
                Instantly share your location with trusted contacts
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🎙️</Text>
              </View>
              <Text style={styles.featureTitle}>Voice Activation</Text>
              <Text style={styles.featureDescription}>
                Trigger alerts with your custom voice command
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>⚡</Text>
              </View>
              <Text style={styles.featureTitle}>Instant Alerts</Text>
              <Text style={styles.featureDescription}>
                Fast emergency notifications to your contacts
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>👨‍👩‍👧‍👦</Text>
              </View>
              <Text style={styles.featureTitle}>Family Protection</Text>
              <Text style={styles.featureDescription}>
                Comprehensive safety for the whole family
              </Text>
            </View>
          </View>
        </View>

        {/* Emergency Button */}
        <View style={styles.emergencySection}>
          <Text style={styles.emergencyTitle}>Emergency?</Text>
          <TouchableOpacity 
            style={styles.emergencyButton}
            onPress={handleEmergency}
            activeOpacity={0.8}
          >
            <Text style={styles.emergencyButtonText}>SOS</Text>
            <Text style={styles.emergencySubText}>Triple tap for help</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  
  heroSection: {
    marginBottom: 32,
  },
  
  heroGradient: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  
  heroContent: {
    alignItems: 'center',
  },
  
  logoContainer: {
    marginBottom: 24,
  },
  
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  
  logoText: {
    fontSize: 32,
  },
  
  heroHeadline: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 40,
  },
  
  heroSubtext: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.9,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  
  ctaButton: {
    backgroundColor: colors.white,
    borderRadius: 30,
    paddingVertical: 18,
    paddingHorizontal: 48,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  
  ctaButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 24,
  },
  
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  featureCard: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  featureIconText: {
    fontSize: 24,
  },
  
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  
  featureDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  
  emergencySection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  
  emergencyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  
  emergencyButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.emergency,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.emergency,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  
  emergencyButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  emergencySubText: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.8,
    marginTop: 4,
  },
});

export default HomeScreen;