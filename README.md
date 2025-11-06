# Assignment Fountane

A React Native mobile application built with Expo, featuring authentication via Google Sign-In and OTP (One-Time Password) verification.

## Tech Stack

- **Framework**: React Native with Expo (~54.0.22)
- **Language**: TypeScript
- **Navigation**: Expo Router (~6.0.14)
- **Authentication**: 
  - `@react-native-google-signin/google-signin` for Google Sign-In
  - Custom OTP implementation (mock)
- **State Management**: React Context API
- **Storage**: Expo SecureStore
- **UI Components**: Custom components with theme support

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- For iOS development: Xcode (macOS only)
- For Android development: Android Studio

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the root directory (if not already present) with the following variables:
   ```env
   IOS_CLIENT_ID=your-ios-client-id
   IOS_URL_SCHEME=your-ios-url-scheme
   ```

## Project Structure

```
assignment/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication routes
│   │   ├── login.tsx      # Login screen
│   │   └── otp-input.tsx  # OTP verification screen
│   ├── (home)/            # Authenticated routes
│   │   └── index.tsx      # Home screen
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point (redirects based on auth)
├── component/             # Reusable UI components
│   ├── AppButton.tsx
│   ├── AppInput.tsx
│   └── OtpInput.tsx
├── config/                # App configuration
│   └── config.ts
├── constants/             # App constants
│   └── storageKeys.ts
├── context/               # React Context providers
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── hooks/                 # Custom React hooks
│   ├── useHome.ts
│   ├── useLogin.ts
│   └── useOtp.ts
├── theme/                 # Theme definitions
│   └── color.ts
├── utils/                 # Utility functions
│   ├── mock.ts            # OTP mock implementation
│   ├── oauth.ts           # Google OAuth utilities
│   ├── storage.ts         # Storage utilities
│   └── validation.ts      # Input validation
├── android/               # Android native code
├── assets/                # Images and static assets
├── app.config.ts          # Expo configuration
├── app.json               # Expo app manifest
└── package.json           # Dependencies
```

## Running the Application

### Development Mode

1. **Start the Expo development server**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Run on specific platform**
   ```bash
   # Android
   npm run android
   
   # iOS (macOS only)
   npm run ios
   
   # Web
   npm run web
   ```

### Building for Production

#### Android
```bash
# Build APK
cd android
./gradlew assembleRelease

# Or use Expo
eas build --platform android
```

#### iOS
```bash
# Use Expo EAS Build
eas build --platform ios
```

## Configuration

### Google Sign-In Setup

1. **Create Google OAuth Credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google Sign-In API
   - Create OAuth 2.0 credentials

2. **Configure for iOS**
   - Add `IOS_CLIENT_ID` to your `.env` file
   - Add `IOS_URL_SCHEME` to your `.env` file
   - Update `app.config.ts` if needed

3. **Configure for Android**
   - Add the Android client ID to your Google Sign-In configuration
   - Update `android/app/build.gradle` if needed

## Key Dependencies

- `expo`: Expo SDK
- `expo-router`: File-based routing
- `@react-native-google-signin/google-signin`: Google authentication
- `expo-secure-store`: Secure storage
- `react-native-safe-area-context`: Safe area handling
- `react-native-gesture-handler`: Gesture support
- `react-native-reanimated`: Animations

## Development Notes

- The app uses Expo Router for navigation with file-based routing
- Authentication state is managed through React Context
- Secure storage is used for sensitive data
- Theme context provides consistent styling across the app
- TypeScript is used throughout for type safety

## OTP Testing

### Mock OTP Console Logging

When testing OTP functionality, the correct OTP will be logged to the console in the following format:

```
[MOCK] OTP for emai/mobile : XXXXXX
```

Use this OTP value to complete the verification process during development and testing.

### Android Hash Key for Auto-detect Incoming Messages

For Android OTP auto-detection, the app will log the hash key to the console:

```
[OTP] Hash received: ["qW77YtDmT7l"]
```

**Important**: Use the hash that is logged in your console. This hash is required for configuring OTP auto-detection in Android. The hash value may vary, so always check the console output for the current hash value.

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   # Clear cache and restart
   npm start -- --clear
   ```

2. **Android build errors**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

3. **iOS build errors**
   ```bash
   cd ios
   pod install
   cd ..
   npm run ios
   ```

4. **Google Sign-In not working**
   - Verify client IDs are correctly configured
   - Check that OAuth credentials are properly set up
   - Ensure SHA-1 fingerprint is added to Firebase/Google Cloud Console (Android)

## License

This project is private and proprietary.

## Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using Expo and React Native**

