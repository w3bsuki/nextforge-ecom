# Next Forge Mobile App

This is the React Native mobile app for Next Forge, built as part of a monorepo architecture to share code with the Next.js web application.

## Architecture

The mobile app is built using:

- **React Native**: For native mobile development
- **Expo**: For simplified React Native development
- **TypeScript**: For type safety and better developer experience
- **Shared Packages**: To reuse code between web and mobile

### Shared Code Strategy

We use a monorepo approach to share code between web and mobile:

1. **@repo/shared-data**: Contains data models, mock data, and interfaces that are platform-agnostic
2. **@repo/mobile-ui**: Contains mobile-specific UI components that implement similar styling to the web version

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (v9 or higher)
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Running the App

From the project root directory:

```bash
# Install dependencies
pnpm install

# Start the Expo development server
cd apps/mobile
pnpm start

# Run on specific platform
pnpm android   # For Android
pnpm ios       # For iOS (Mac only)
pnpm web       # For web (Expo web)
```

## Project Structure

```
apps/
  mobile/             # React Native mobile app
  web/                # Next.js web app
packages/
  shared-data/        # Shared data models and interfaces
  mobile-ui/          # Mobile-specific UI components
  design-system/      # Web-specific UI components
```

## Development Approach

### Code Sharing

- **Data Models**: Share interfaces and data structures between platforms
- **Business Logic**: Share non-UI-related code like validators, formatters, etc.
- **API Integration**: Share API hooks and data fetching logic

### Platform-Specific Code

- **UI Components**: Separate implementations for web and mobile
- **Navigation**: Platform-specific navigation systems
- **Styling**: Platform-specific styling solutions

## Future Enhancements

1. **Navigation**: Implement React Navigation for proper screen navigation
2. **Authentication**: Integrate with the same auth provider as the web app
3. **API Integration**: Connect to the same backend APIs used by the web app
4. **State Management**: Share state management logic between platforms
5. **Offline Support**: Add offline capabilities with local storage
