/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar, TouchableOpacity } from 'react-native';

// Screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import TrustedContactsScreen from './src/screens/TrustedContactsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import PricingScreen from './src/screens/PricingScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';

// Types
import { RootStackParamList } from './src/types';

// Styles
import { colors } from './src/styles/colors';

// Services
import EmergencyService from './src/services/EmergencyService';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// Tab Navigator Component
const MainTabs: React.FC = () => {
  const emergencyService = EmergencyService.getInstance();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.lightGray,
          paddingTop: 8,
          paddingBottom: 8,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <TouchableOpacity
              onPress={() => emergencyService.handleTapGesture()}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: focused ? colors.primary : colors.lightGray,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <TabIcon emoji="🏠" focused={focused} />
            </TouchableOpacity>
          ),
        }}
      />
      
      <Tab.Screen
        name="TrustedContacts"
        component={TrustedContactsScreen}
        options={{
          tabBarLabel: 'Contacts',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👥" focused={focused} />
          ),
        }}
      />

      <Tab.Screen
        name="Emergency"
        component={EmergencyScreen}
        options={{
          tabBarLabel: 'SOS',
          tabBarIcon: ({ focused }) => (
            <TouchableOpacity
              onPress={() => emergencyService.handleTapGesture()}
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: colors.emergency,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: -8,
                shadowColor: colors.emergency,
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 6,
              }}
            >
              <TabIcon emoji="🚨" focused={true} size={24} />
            </TouchableOpacity>
          ),
        }}
        listeners={{
          tabPress: (e) => {
            // Prevent default action
            e.preventDefault();
            // Navigate to emergency screen with triggered state
            // This would be handled by the navigation prop in a real component
          },
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="⚙️" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Tab Icon Component
interface TabIconProps {
  emoji: string;
  focused: boolean;
  size?: number;
}

const TabIcon: React.FC<TabIconProps> = ({ emoji, focused, size = 20 }) => {
  return (
    <span style={{ 
      fontSize: size, 
      opacity: focused ? 1 : 0.6,
      filter: focused ? 'none' : 'grayscale(50%)',
    }}>
      {emoji}
    </span>
  );
};

// Main App Component
const App: React.FC = () => {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    checkFirstLaunch();
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem('hasLaunched');
      if (hasLaunched === null) {
        setIsFirstLaunch(true);
        await AsyncStorage.setItem('hasLaunched', 'true');
      } else {
        setIsFirstLaunch(false);
      }
    } catch (error) {
      console.error('Error checking first launch:', error);
      setIsFirstLaunch(false);
    }
  };

  if (isFirstLaunch === null) {
    // Show loading screen or splash
    return null;
  }

  return (
    <NavigationContainer>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor={colors.background}
        translucent={false}
      />
      <Stack.Navigator
        initialRouteName={isFirstLaunch ? 'Onboarding' : 'MainTabs'}
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      >
        <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen}
          options={{
            gestureEnabled: false,
          }}
        />
        
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs}
          options={{
            gestureEnabled: false,
          }}
        />
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
        />
        
        <Stack.Screen 
          name="TrustedContacts" 
          component={TrustedContactsScreen}
          options={{
            title: 'Trusted Contacts',
          }}
        />
        
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{
            title: 'Settings',
          }}
        />
        
        <Stack.Screen 
          name="Pricing" 
          component={PricingScreen}
          options={{
            title: 'Choose Your Plan',
          }}
        />
        
        <Stack.Screen 
          name="Emergency" 
          component={EmergencyScreen}
          options={{
            gestureEnabled: false,
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
