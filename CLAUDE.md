# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Triton Seeker is a React Native mobile application built with Expo and Expo Router (file-based routing). The app uses TypeScript and targets iOS, Android, and web platforms.

## Development Commands

### Starting the Development Server
```bash
npm start          # Start Expo dev server with menu
npm run android    # Start on Android emulator/device
npm run ios        # Start on iOS simulator/device
npm run web        # Start web version
```

### TypeScript
This project uses strict TypeScript (`"strict": true` in tsconfig.json). All new code should be strongly typed.

## Architecture

### Routing Structure (Expo Router v4)
The app uses Expo Router's file-based routing system:

- **Root Layout** (`app/_layout.tsx`): Manages global concerns like font loading (Raleway-Medium) and splash screen. Uses `<Stack>` navigator.
- **Tab Navigation** (`app/(tabs)/_layout.tsx`): Contains the main tab-based navigation. Currently configured with custom tab bar styling (red theme: `#eb0000`).
- **Route Files**: Each file in `app/(tabs)/` becomes a route:
  - `index.tsx` - Home screen (mapped to "Home" tab)
  - `search.tsx` - Search screen with controlled input demonstration
- **404 Handling** (`app/+not-found.tsx`): Fallback screen for undefined routes

The `(tabs)` folder uses parentheses to create a route group - the folder name doesn't appear in the URL.

### Custom Fonts
Fonts are loaded in `app/_layout.tsx` using `expo-font`:
- Primary font: `Raleway-Medium` (loaded from `assets/fonts/Raleway/`)
- Referenced in some components as `Raleway-Variable` (check if this font variant exists or needs to be added)

**Important**: Font loading uses splash screen prevention (`SplashScreen.preventAutoHideAsync()`) - the app won't render until fonts load successfully.

### Path Aliases
The project uses `@/*` as a path alias (configured in `tsconfig.json`) that maps to the project root. Use this for cleaner imports:
```typescript
import { Colors } from '@/constants/Colors';
```

### Theming & Colors
- `constants/Colors.ts`: Defines light and dark color schemes
- `hooks/useColorScheme.ts`: Re-exports React Native's built-in `useColorScheme` hook
- The app supports automatic theme switching based on system settings (`"userInterfaceStyle": "automatic"` in app.json)

### Platform Support
The app is configured for cross-platform development:
- **iOS**: Supports tablets, bundle ID: `com.tritonseeker.app`
- **Android**: Package name: `com.tritonseeker.app`
- **Web**: Uses Metro bundler with static output

## Configuration Files

- **app.json**: Expo configuration including bundle identifiers, plugins (expo-router, expo-font), and platform-specific settings
- **tsconfig.json**: Extends `expo/tsconfig.base` with strict mode enabled
- **babel.config.js**: Default Expo Babel configuration

## Expo Features

- **New Architecture Enabled**: `"newArchEnabled": true` in app.json (uses React Native's new architecture)
- **Typed Routes**: `"experiments": { "typedRoutes": true }` enables type-safe routing with Expo Router

## Key Dependencies

- React Native 0.76.5
- Expo SDK ~52.0.0
- Expo Router ~4.0.0 (file-based routing)
- React 18.3.1
