import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import { EmergencySettings } from '../types';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [settings, setSettings] = useState<EmergencySettings>({
    triggerType: 'tap',
    voiceKeyword: 'help me',
    autoCall: true,
    sendLocation: true,
    customMessage: 'Emergency! I need immediate help. Please contact me.',
  });
  
  const [userPlan, setUserPlan] = useState<'Basic' | 'Premium' | 'Family Pack'>('Basic');
  const [isVoiceModalVisible, setIsVoiceModalVisible] = useState(false);
  const [isMessageModalVisible, setIsMessageModalVisible] = useState(false);
  const [tempVoiceKeyword, setTempVoiceKeyword] = useState('');
  const [tempMessage, setTempMessage] = useState('');

  useEffect(() => {
    loadSettings();
    loadUserPlan();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('emergencySettings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const loadUserPlan = async () => {
    try {
      const savedPlan = await AsyncStorage.getItem('userPlan');
      if (savedPlan) {
        setUserPlan(savedPlan as 'Basic' | 'Premium' | 'Family Pack');
      }
    } catch (error) {
      console.error('Error loading user plan:', error);
    }
  };

  const saveSettings = async (newSettings: EmergencySettings) => {
    try {
      await AsyncStorage.setItem('emergencySettings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleTriggerTypeChange = (type: 'tap' | 'voice' | 'both') => {
    if (type === 'voice' || type === 'both') {
      if (userPlan === 'Basic') {
        Alert.alert(
          'Premium Feature',
          'Voice activation is available in Premium and Family Pack plans. Would you like to upgrade?',
          [
            { text: 'Maybe Later', style: 'cancel' },
            { text: 'Upgrade Now', onPress: () => navigation.navigate('Pricing') },
          ]
        );
        return;
      }
    }
    
    const updatedSettings = { ...settings, triggerType: type };
    saveSettings(updatedSettings);
  };

  const handleVoiceKeywordSave = () => {
    if (!tempVoiceKeyword.trim()) {
      Alert.alert('Invalid Keyword', 'Please enter a valid voice keyword.');
      return;
    }
    
    if (tempVoiceKeyword.trim().length < 2) {
      Alert.alert('Keyword Too Short', 'Voice keyword must be at least 2 characters long.');
      return;
    }

    const updatedSettings = { ...settings, voiceKeyword: tempVoiceKeyword.trim() };
    saveSettings(updatedSettings);
    setIsVoiceModalVisible(false);
  };

  const handleMessageSave = () => {
    if (!tempMessage.trim()) {
      Alert.alert('Invalid Message', 'Please enter a valid emergency message.');
      return;
    }

    const updatedSettings = { ...settings, customMessage: tempMessage.trim() };
    saveSettings(updatedSettings);
    setIsMessageModalVisible(false);
  };

  const openVoiceKeywordModal = () => {
    if (userPlan === 'Basic') {
      Alert.alert(
        'Premium Feature',
        'Voice keywords are available in Premium and Family Pack plans.',
        [
          { text: 'OK', style: 'cancel' },
          { text: 'Upgrade Now', onPress: () => navigation.navigate('Pricing') },
        ]
      );
      return;
    }
    
    setTempVoiceKeyword(settings.voiceKeyword);
    setIsVoiceModalVisible(true);
  };

  const openMessageModal = () => {
    setTempMessage(settings.customMessage);
    setIsMessageModalVisible(true);
  };

  const isPremiumFeature = (feature: string) => {
    return userPlan === 'Basic' && (feature === 'voice' || feature === 'voiceKeyword');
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
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Plan Info */}
          <View style={styles.planCard}>
            <View style={styles.planHeader}>
              <Text style={styles.planTitle}>Current Plan</Text>
              <View style={[styles.planBadge, { backgroundColor: getPlanColor(userPlan) }]}>
                <Text style={styles.planBadgeText}>{userPlan}</Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.upgradeButton}
              onPress={() => navigation.navigate('Pricing')}
            >
              <Text style={styles.upgradeButtonText}>
                {userPlan === 'Basic' ? 'Upgrade Plan' : 'Manage Subscription'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* SOS Activation Settings */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>SOS Activation</Text>
            
            <View style={styles.settingCard}>
              <Text style={styles.settingTitle}>Trigger Method</Text>
              <Text style={styles.settingDescription}>
                Choose how you want to activate emergency alerts
              </Text>
              
              <View style={styles.triggerOptions}>
                <TouchableOpacity
                  style={[
                    styles.triggerOption,
                    settings.triggerType === 'tap' && styles.triggerOptionSelected,
                  ]}
                  onPress={() => handleTriggerTypeChange('tap')}
                >
                  <Text style={styles.triggerOptionIcon}>👆</Text>
                  <Text style={styles.triggerOptionText}>Triple Tap</Text>
                  {settings.triggerType === 'tap' && (
                    <Text style={styles.triggerOptionCheck}>✓</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.triggerOption,
                    settings.triggerType === 'voice' && styles.triggerOptionSelected,
                    isPremiumFeature('voice') && styles.triggerOptionDisabled,
                  ]}
                  onPress={() => handleTriggerTypeChange('voice')}
                  disabled={isPremiumFeature('voice')}
                >
                  <Text style={styles.triggerOptionIcon}>🎙️</Text>
                  <Text style={[
                    styles.triggerOptionText,
                    isPremiumFeature('voice') && styles.triggerOptionTextDisabled,
                  ]}>
                    Voice Command
                  </Text>
                  {isPremiumFeature('voice') && (
                    <Text style={styles.premiumLabel}>Premium</Text>
                  )}
                  {settings.triggerType === 'voice' && !isPremiumFeature('voice') && (
                    <Text style={styles.triggerOptionCheck}>✓</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.triggerOption,
                    settings.triggerType === 'both' && styles.triggerOptionSelected,
                    isPremiumFeature('voice') && styles.triggerOptionDisabled,
                  ]}
                  onPress={() => handleTriggerTypeChange('both')}
                  disabled={isPremiumFeature('voice')}
                >
                  <Text style={styles.triggerOptionIcon}>⚡</Text>
                  <Text style={[
                    styles.triggerOptionText,
                    isPremiumFeature('voice') && styles.triggerOptionTextDisabled,
                  ]}>
                    Both Methods
                  </Text>
                  {isPremiumFeature('voice') && (
                    <Text style={styles.premiumLabel}>Premium</Text>
                  )}
                  {settings.triggerType === 'both' && !isPremiumFeature('voice') && (
                    <Text style={styles.triggerOptionCheck}>✓</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Voice Keyword Setting */}
            {(settings.triggerType === 'voice' || settings.triggerType === 'both') && 
             userPlan !== 'Basic' && (
              <TouchableOpacity 
                style={styles.settingCard}
                onPress={openVoiceKeywordModal}
              >
                <View style={styles.settingRow}>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingTitle}>Voice Keyword</Text>
                    <Text style={styles.settingDescription}>
                      Current: "{settings.voiceKeyword}"
                    </Text>
                  </View>
                  <Text style={styles.settingArrow}>›</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>

          {/* Emergency Response Settings */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Emergency Response</Text>
            
            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Auto Call Emergency Contacts</Text>
                  <Text style={styles.settingDescription}>
                    Automatically call your first emergency contact
                  </Text>
                </View>
                <Switch
                  value={settings.autoCall}
                  onValueChange={(value) => {
                    const updatedSettings = { ...settings, autoCall: value };
                    saveSettings(updatedSettings);
                  }}
                  trackColor={{
                    false: colors.lightGray,
                    true: colors.primary + '40',
                  }}
                  thumbColor={settings.autoCall ? colors.primary : colors.gray}
                />
              </View>
            </View>

            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Send Location</Text>
                  <Text style={styles.settingDescription}>
                    Share your GPS location with emergency contacts
                  </Text>
                </View>
                <Switch
                  value={settings.sendLocation}
                  onValueChange={(value) => {
                    const updatedSettings = { ...settings, sendLocation: value };
                    saveSettings(updatedSettings);
                  }}
                  trackColor={{
                    false: colors.lightGray,
                    true: colors.primary + '40',
                  }}
                  thumbColor={settings.sendLocation ? colors.primary : colors.gray}
                />
              </View>
            </View>

            <TouchableOpacity 
              style={styles.settingCard}
              onPress={openMessageModal}
            >
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Emergency Message</Text>
                  <Text style={styles.settingDescription} numberOfLines={2}>
                    {settings.customMessage}
                  </Text>
                </View>
                <Text style={styles.settingArrow}>›</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Additional Settings */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Other</Text>
            
            <TouchableOpacity 
              style={styles.settingCard}
              onPress={() => navigation.navigate('TrustedContacts')}
            >
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Trusted Contacts</Text>
                  <Text style={styles.settingDescription}>
                    Manage your emergency contacts
                  </Text>
                </View>
                <Text style={styles.settingArrow}>›</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Voice Keyword Modal */}
        <Modal
          visible={isVoiceModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setIsVoiceModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Voice Keyword</Text>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setIsVoiceModalVisible(false)}
                >
                  <Text style={styles.modalCloseText}>×</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>
                  Choose a unique phrase to trigger emergency alerts. Keep it simple and easy to remember.
                </Text>
                
                <Text style={styles.fieldLabel}>Voice Keyword</Text>
                <TextInput
                  style={styles.textInput}
                  value={tempVoiceKeyword}
                  onChangeText={setTempVoiceKeyword}
                  placeholder="e.g., help me, emergency, SOS"
                  placeholderTextColor={colors.textLight}
                  maxLength={50}
                />

                <View style={styles.modalActions}>
                  <TouchableOpacity 
                    style={styles.cancelButton}
                    onPress={() => setIsVoiceModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.saveButton}
                    onPress={handleVoiceKeywordSave}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>

        {/* Emergency Message Modal */}
        <Modal
          visible={isMessageModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setIsMessageModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Emergency Message</Text>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setIsMessageModalVisible(false)}
                >
                  <Text style={styles.modalCloseText}>×</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>
                  This message will be sent to your emergency contacts along with your location.
                </Text>
                
                <Text style={styles.fieldLabel}>Emergency Message</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={tempMessage}
                  onChangeText={setTempMessage}
                  placeholder="Enter your emergency message..."
                  placeholderTextColor={colors.textLight}
                  multiline={true}
                  numberOfLines={4}
                  maxLength={200}
                />
                
                <Text style={styles.characterCount}>
                  {tempMessage.length}/200 characters
                </Text>

                <View style={styles.modalActions}>
                  <TouchableOpacity 
                    style={styles.cancelButton}
                    onPress={() => setIsMessageModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.saveButton}
                    onPress={handleMessageSave}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

const getPlanColor = (plan: string) => {
  switch (plan) {
    case 'Basic': return colors.basicPlan;
    case 'Premium': return colors.premiumPlan;
    case 'Family Pack': return colors.familyPlan;
    default: return colors.primary;
  }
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
  
  planCard: {
    backgroundColor: colors.white,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  planTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  
  planBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  
  planBadgeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
  
  upgradeButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
  
  settingsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  
  settingCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  settingInfo: {
    flex: 1,
  },
  
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  
  settingDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  
  settingArrow: {
    fontSize: 20,
    color: colors.textLight,
    marginLeft: 16,
  },
  
  triggerOptions: {
    marginTop: 16,
    gap: 12,
  },
  
  triggerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.background,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  
  triggerOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  
  triggerOptionDisabled: {
    opacity: 0.5,
  },
  
  triggerOptionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  
  triggerOptionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  
  triggerOptionTextDisabled: {
    color: colors.textLight,
  },
  
  triggerOptionCheck: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  premiumLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.warning,
    backgroundColor: colors.warning + '20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  modalCloseText: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  
  modalBody: {
    padding: 20,
  },
  
  modalDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 20,
  },
  
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  
  textInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  
  characterCount: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'right',
    marginBottom: 16,
  },
  
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  
  cancelButton: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  
  saveButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
});

export default SettingsScreen;