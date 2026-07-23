# Anytime pay

A React Native mobile application.

## Tech Stack

- **React Native** (0.81.5) with **Expo** (SDK 54)
- **TypeScript** for type safety
- **React Navigation** (Native Stack) for navigation
- **Zustand** for state management
- **Axios** for API requests
- **Expo Linear Gradient** for gradient backgrounds
- **React Native SVG** for vector graphics

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) app on your mobile device (for testing)

For native development:
- **iOS**: Xcode (macOS only)
- **Android**: Android Studio with Android SDK

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd veep-hris-app-mobile
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Running the App

### Development Server

Start the Expo development server:

```bash
npm start
```

This will open the Expo DevTools in your browser.

### Platform-Specific Commands

- **iOS Simulator** (macOS only):

  ```bash
  npm run ios
  ```

- **Android Emulator**:

  ```bash
  npm run android
  ```

- **Web Browser**:

  ```bash
  npm run web
  ```

### Running on Physical Device

1. Install the **Expo Go** app on your iOS or Android device
2. Run `npm start` to start the development server
3. Scan the QR code displayed in the terminal or browser with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Project Structure

```
src/
├── assets/
│   ├── icons/          # SVG icon components
│   └── images/         # Image assets
├── components/         # Reusable UI components
├── layouts/            # Layout components
├── navigation/         # Navigation configuration
├── screens/            # Screen components
├── store/              # Zustand state management
└── types/              # TypeScript type definitions
```

## Available Scripts

| Script        | Description                          |
| ------------- | ------------------------------------ |
| `npm start`   | Start Expo development server        |
| `npm run ios` | Start on iOS simulator               |
| `npm run android` | Start on Android emulator        |
| `npm run web` | Start in web browser                 |

## License

Private - All rights reserved.

