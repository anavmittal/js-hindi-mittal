# SOS Guard - Emergency Safety App

A modern, trust-building mobile app designed to keep you and your loved ones safe with instant emergency alerts and location sharing.

## 🛡️ Features

### Core Safety Features
- **Triple-Tap SOS**: Quickly trigger emergency alerts by tapping the app icon three times
- **Voice-Activated Alerts**: Custom voice commands for hands-free emergency triggering (Premium)
- **Instant Location Sharing**: Automatically shares your GPS coordinates with trusted contacts
- **Emergency Contacts**: Add up to 5 trusted contacts for immediate notification
- **Automated Calling**: Optional auto-calling of emergency contacts

### App Highlights
- **Clean, Trust-Building UI**: Soft colors and rounded components designed for emotional comfort
- **Multi-Plan Support**: Basic, Premium, and Family Pack options
- **14-Day Free Trial**: Try all features risk-free
- **Onboarding Flow**: Smooth permission setup for location, microphone, and notifications
- **Settings Customization**: Personalize emergency messages and trigger preferences

## 📱 User Plans

### Basic Plan - ₹20/month
- Triple-tap SOS activation
- Location sharing
- Emergency message to contacts
- Basic phone call feature
- Up to 3 trusted contacts

### Premium Plan - ₹40/month (Most Popular)
- Everything in Basic
- Custom voice trigger
- Voice command activation
- Advanced location tracking
- Up to 5 trusted contacts
- Priority emergency response

### Family Pack - ₹50/month
- Everything in Premium
- Multiple device support
- Family member monitoring
- Shared emergency contacts
- Group safety notifications
- Advanced analytics

## 🏗️ Technical Architecture

### Built With
- **React Native 0.76.3** - Cross-platform mobile development
- **TypeScript** - Type-safe development
- **React Navigation 6** - Navigation and routing
- **AsyncStorage** - Local data persistence
- **React Native Permissions** - Permission handling
- **Geolocation** - GPS location services

### Project Structure
```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
│   ├── HomeScreen.tsx
│   ├── OnboardingScreen.tsx
│   ├── TrustedContactsScreen.tsx
│   ├── SettingsScreen.tsx
│   ├── PricingScreen.tsx
│   └── EmergencyScreen.tsx
├── services/           # Business logic and API services
│   └── EmergencyService.ts
├── styles/             # Global styles and themes
│   ├── colors.ts
│   └── globalStyles.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Helper functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SOSApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**
   
   For Android:
   ```bash
   npm run android
   ```
   
   For iOS:
   ```bash
   npm run ios
   ```

### Development Commands
```bash
npm start        # Start Metro bundler
npm run lint     # Run ESLint
npm test         # Run tests
npm run android  # Run on Android
npm run ios      # Run on iOS
```

## 🔧 Configuration

### Permissions Required
- **Location Access**: For sharing GPS coordinates during emergencies
- **Microphone Access**: For voice-activated SOS triggers (Premium feature)
- **Notification Access**: For emergency alerts and confirmations

### Environment Setup
The app works out of the box, but for production deployment, you'll need to configure:

1. **Push Notifications**: Set up Firebase Cloud Messaging
2. **Real Emergency Services**: Integrate with local emergency service APIs
3. **Payment Processing**: Implement subscription billing
4. **Voice Recognition**: Configure voice processing service

## 📋 App Flow

### First Launch
1. **Onboarding**: Welcome screen with app introduction
2. **Permissions**: Request location, microphone, and notification access
3. **Setup Complete**: Navigate to main app

### Main App Flow
1. **Home Screen**: Hero section with emergency button and features
2. **Trusted Contacts**: Manage emergency contacts (3-5 contacts)
3. **Settings**: Configure SOS triggers and emergency preferences
4. **Pricing**: Choose subscription plan with 14-day free trial

### Emergency Flow
1. **Trigger Detection**: Triple-tap or voice command
2. **Confirmation**: 10-second countdown with cancel option
3. **Alert Sending**: Send location and message to all contacts
4. **Auto-Calling**: Optional call to primary contact
5. **Emergency Screen**: Status updates and additional options

## 🎨 Design Philosophy

### Trust-Building UI
- **Soft Color Palette**: Calming blues, gentle greens, and warm neutrals
- **Rounded Components**: Friendly, approachable interface elements
- **Clear Typography**: Easy-to-read fonts and proper spacing
- **Emotional Safety**: Visual design that promotes feelings of security

### User Experience
- **Minimal Friction**: Quick access to emergency features
- **Clear Feedback**: Visual and haptic confirmation of actions
- **Progressive Disclosure**: Information revealed as needed
- **Accessibility**: Support for users with different abilities

## 🔒 Privacy & Security

### Data Protection
- **Local Storage**: Sensitive data stored locally on device
- **Encrypted Communications**: Secure transmission of emergency data
- **Permission-Based**: Access only requested features
- **No Data Mining**: Focus on safety, not data collection

### Emergency Data
- Location coordinates are shared only during active emergencies
- Contact information remains on device
- Emergency logs kept for safety analysis
- Users control all data sharing preferences

## 🛠️ Development

### Key Components

#### EmergencyService
Central service managing all emergency functionality:
- Tap gesture detection
- Voice command processing
- Location retrieval
- Message sending
- Call initiation
- Event logging

#### Screen Components
- **HomeScreen**: Main landing with hero section
- **OnboardingScreen**: First-time user setup
- **TrustedContactsScreen**: Contact management
- **SettingsScreen**: App configuration
- **PricingScreen**: Subscription plans
- **EmergencyScreen**: Active emergency interface

### Styling System
- **Global Colors**: Consistent color palette
- **Typography Scale**: Standardized text sizes
- **Component Styles**: Reusable style definitions
- **Responsive Design**: Adapts to different screen sizes

## 📈 Future Enhancements

### Planned Features
- **Real-time Tracking**: Live location sharing during emergencies
- **Medical Information**: Store and share medical conditions
- **Group Messaging**: Two-way communication with contacts
- **Geofencing**: Location-based automatic alerts
- **Wearable Integration**: Smartwatch support
- **Multilingual Support**: Localization for different regions

### Technical Improvements
- **Offline Mode**: Core functionality without internet
- **Background Processing**: Reduced battery impact
- **Advanced Analytics**: Safety insights and reporting
- **API Integration**: Connect with professional emergency services

## 🤝 Contributing

We welcome contributions to make SOS Guard better for everyone!

### Development Guidelines
1. Follow TypeScript best practices
2. Maintain consistent code formatting
3. Write meaningful commit messages
4. Test on both iOS and Android
5. Ensure accessibility compliance

### Reporting Issues
- Use GitHub Issues for bug reports
- Provide detailed reproduction steps
- Include device and OS information
- Suggest improvements and new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Emergency**: This app is for demonstration - use official emergency services (911, 112, etc.) for real emergencies

---

**Built with ❤️ for safety and peace of mind**

*"You protect them with love. We protect them with tech."*
