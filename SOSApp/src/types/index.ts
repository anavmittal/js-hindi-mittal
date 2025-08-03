export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  plan: 'Basic' | 'Premium' | 'Family Pack';
  voiceKeyword?: string;
  sosEnabled: boolean;
}

export interface EmergencySettings {
  triggerType: 'tap' | 'voice' | 'both';
  voiceKeyword: string;
  autoCall: boolean;
  sendLocation: boolean;
  customMessage: string;
}

export interface PermissionStatus {
  location: boolean;
  microphone: boolean;
  notification: boolean;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  TrustedContacts: undefined;
  Settings: undefined;
  Pricing: undefined;
  Emergency: { triggered: boolean };
};