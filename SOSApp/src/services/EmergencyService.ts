import { Alert, Linking, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from '@react-native-community/geolocation';
import { Contact, EmergencySettings } from '../types';

export interface EmergencyData {
  location?: {
    latitude: number;
    longitude: number;
    accuracy: number;
    timestamp: number;
  };
  message: string;
  timestamp: number;
  triggeredBy: 'tap' | 'voice';
}

class EmergencyService {
  private static instance: EmergencyService;
  private isEmergencyActive = false;
  private tapCount = 0;
  private tapTimer: NodeJS.Timeout | null = null;

  static getInstance(): EmergencyService {
    if (!EmergencyService.instance) {
      EmergencyService.instance = new EmergencyService();
    }
    return EmergencyService.instance;
  }

  async triggerEmergency(triggerType: 'tap' | 'voice'): Promise<boolean> {
    try {
      if (this.isEmergencyActive) {
        console.log('Emergency already active');
        return false;
      }

      this.isEmergencyActive = true;
      
      // Get emergency settings and contacts
      const [settings, contacts] = await Promise.all([
        this.getEmergencySettings(),
        this.getTrustedContacts(),
      ]);

      if (!contacts || contacts.length === 0) {
        Alert.alert(
          'No Emergency Contacts',
          'Please add trusted contacts before triggering an emergency.',
          [{ text: 'OK', onPress: () => this.isEmergencyActive = false }]
        );
        return false;
      }

      // Show emergency confirmation
      const confirmed = await this.showEmergencyConfirmation(triggerType);
      if (!confirmed) {
        this.isEmergencyActive = false;
        return false;
      }

      // Prepare emergency data
      const emergencyData: EmergencyData = {
        message: settings.customMessage,
        timestamp: Date.now(),
        triggeredBy: triggerType,
      };

      // Get location if enabled
      if (settings.sendLocation) {
        try {
          emergencyData.location = await this.getCurrentLocation();
        } catch (error) {
          console.error('Failed to get location:', error);
        }
      }

      // Execute emergency actions
      await this.executeEmergencyActions(emergencyData, contacts, settings);

      // Log emergency event
      await this.logEmergencyEvent(emergencyData);

      return true;
    } catch (error) {
      console.error('Emergency trigger failed:', error);
      Alert.alert('Emergency Failed', 'Unable to trigger emergency. Please try again.');
      this.isEmergencyActive = false;
      return false;
    }
  }

  handleTapGesture(): void {
    this.tapCount++;
    
    if (this.tapTimer) {
      clearTimeout(this.tapTimer);
    }

    if (this.tapCount >= 3) {
      this.tapCount = 0;
      this.triggerEmergency('tap');
      return;
    }

    // Reset tap count after 2 seconds
    this.tapTimer = setTimeout(() => {
      this.tapCount = 0;
    }, 2000);
  }

  async handleVoiceTrigger(voiceText: string): Promise<void> {
    try {
      const settings = await this.getEmergencySettings();
      
      if (voiceText.toLowerCase().includes(settings.voiceKeyword.toLowerCase())) {
        await this.triggerEmergency('voice');
      }
    } catch (error) {
      console.error('Voice trigger failed:', error);
    }
  }

  private async showEmergencyConfirmation(triggerType: 'tap' | 'voice'): Promise<boolean> {
    return new Promise((resolve) => {
      Alert.alert(
        'Emergency Alert',
        `Emergency triggered by ${triggerType}. Send alerts to your trusted contacts?`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve(false),
          },
          {
            text: 'Send Emergency Alert',
            style: 'destructive',
            onPress: () => resolve(true),
          },
        ],
        { cancelable: false }
      );
    });
  }

  private async getCurrentLocation(): Promise<EmergencyData['location']> {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          });
        },
        (error) => {
          console.error('Location error:', error);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  }

  private async executeEmergencyActions(
    emergencyData: EmergencyData,
    contacts: Contact[],
    settings: EmergencySettings
  ): Promise<void> {
    try {
      // Send messages to all contacts
      await this.sendEmergencyMessages(emergencyData, contacts);

      // Make phone call if enabled and contacts available
      if (settings.autoCall && contacts.length > 0) {
        await this.makeEmergencyCall(contacts[0]);
      }

      // Show success notification
      Alert.alert(
        'Emergency Alert Sent',
        `Emergency notifications sent to ${contacts.length} contact(s).`,
        [{ text: 'OK', onPress: () => this.isEmergencyActive = false }]
      );
    } catch (error) {
      console.error('Emergency actions failed:', error);
      this.isEmergencyActive = false;
      throw error;
    }
  }

  private async sendEmergencyMessages(
    emergencyData: EmergencyData,
    contacts: Contact[]
  ): Promise<void> {
    const messagePromises = contacts.map(contact => 
      this.sendSMSToContact(contact, emergencyData)
    );

    try {
      await Promise.allSettled(messagePromises);
    } catch (error) {
      console.error('Failed to send some messages:', error);
    }
  }

  private async sendSMSToContact(
    contact: Contact,
    emergencyData: EmergencyData
  ): Promise<void> {
    try {
      let message = `🚨 EMERGENCY ALERT 🚨\n\n${emergencyData.message}\n\n`;
      
      if (emergencyData.location) {
        const { latitude, longitude } = emergencyData.location;
        message += `📍 Location: https://maps.google.com/?q=${latitude},${longitude}\n\n`;
        message += `Coordinates: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}\n\n`;
      }
      
      message += `⏰ Time: ${new Date(emergencyData.timestamp).toLocaleString()}\n`;
      message += `🔧 Triggered by: ${emergencyData.triggeredBy === 'tap' ? 'Triple Tap' : 'Voice Command'}\n\n`;
      message += `This is an automated emergency alert from SOS Guard app.`;

      const phoneNumber = contact.phone.replace(/[^+\d]/g, '');
      const smsUrl = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`;
      
      const canOpen = await Linking.canOpenURL(smsUrl);
      if (canOpen) {
        await Linking.openURL(smsUrl);
      } else {
        console.error(`Cannot open SMS for ${contact.name}`);
      }
    } catch (error) {
      console.error(`Failed to send SMS to ${contact.name}:`, error);
    }
  }

  private async makeEmergencyCall(contact: Contact): Promise<void> {
    try {
      const phoneNumber = contact.phone.replace(/[^+\d]/g, '');
      const callUrl = `tel:${phoneNumber}`;
      
      const canOpen = await Linking.canOpenURL(callUrl);
      if (canOpen) {
        Alert.alert(
          'Emergency Call',
          `Call ${contact.name} (${contact.phone})?`,
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Call Now',
              onPress: async () => {
                try {
                  await Linking.openURL(callUrl);
                } catch (error) {
                  console.error('Failed to make call:', error);
                }
              },
            },
          ]
        );
      }
    } catch (error) {
      console.error('Emergency call failed:', error);
    }
  }

  private async getEmergencySettings(): Promise<EmergencySettings> {
    try {
      const settingsJson = await AsyncStorage.getItem('emergencySettings');
      if (settingsJson) {
        return JSON.parse(settingsJson);
      }
    } catch (error) {
      console.error('Failed to load emergency settings:', error);
    }

    // Return default settings
    return {
      triggerType: 'tap',
      voiceKeyword: 'help me',
      autoCall: true,
      sendLocation: true,
      customMessage: 'Emergency! I need immediate help. Please contact me.',
    };
  }

  private async getTrustedContacts(): Promise<Contact[]> {
    try {
      const contactsJson = await AsyncStorage.getItem('trustedContacts');
      if (contactsJson) {
        return JSON.parse(contactsJson);
      }
    } catch (error) {
      console.error('Failed to load trusted contacts:', error);
    }
    return [];
  }

  private async logEmergencyEvent(emergencyData: EmergencyData): Promise<void> {
    try {
      const existingLogs = await AsyncStorage.getItem('emergencyLogs');
      const logs = existingLogs ? JSON.parse(existingLogs) : [];
      
      logs.push({
        ...emergencyData,
        id: Date.now().toString(),
      });

      // Keep only the last 50 logs
      if (logs.length > 50) {
        logs.splice(0, logs.length - 50);
      }

      await AsyncStorage.setItem('emergencyLogs', JSON.stringify(logs));
    } catch (error) {
      console.error('Failed to log emergency event:', error);
    }
  }

  async getEmergencyLogs(): Promise<Array<EmergencyData & { id: string }>> {
    try {
      const logsJson = await AsyncStorage.getItem('emergencyLogs');
      if (logsJson) {
        return JSON.parse(logsJson);
      }
    } catch (error) {
      console.error('Failed to get emergency logs:', error);
    }
    return [];
  }

  cancelEmergency(): void {
    this.isEmergencyActive = false;
    this.tapCount = 0;
    if (this.tapTimer) {
      clearTimeout(this.tapTimer);
      this.tapTimer = null;
    }
  }

  isEmergencyInProgress(): boolean {
    return this.isEmergencyActive;
  }
}

export default EmergencyService;