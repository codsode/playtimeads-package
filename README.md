# expo-playtimeads-ads

Expo module for integrating PlaytimeAds Offerwall in React Native applications.

> **Note:** This module is **Android only**. iOS is not supported.

## Official Documentation

For complete Offerwall documentation, visit: [https://docs.playtimeads.com/](https://docs.playtimeads.com/)

## Installation

```bash
npm install expo-playtimeads-ads
```

or

```bash
yarn add expo-playtimeads-ads
```

## Usage

### 1. Initialize the SDK

Initialize PlaytimeAds with your application key and user ID:

```typescript
import * as PlaytimeAds from 'expo-playtimeads-ads';

// Check if PlaytimeAds is available (Android only)
if (PlaytimeAds.isAvailable()) {
  PlaytimeAds.init('YOUR_APPLICATION_KEY', 'USER_ID');
}
```

### 2. Listen for Events

Add listeners to handle initialization success or failure:

```typescript
import { useEffect } from 'react';
import * as PlaytimeAds from 'expo-playtimeads-ads';

useEffect(() => {
  const successSubscription = PlaytimeAds.addInitSuccessListener(() => {
    console.log('PlaytimeAds initialized successfully');
  });

  const failedSubscription = PlaytimeAds.addInitFailedListener((event) => {
    console.log('PlaytimeAds initialization failed:', event.error);
  });

  const alreadyInitializingSubscription = PlaytimeAds.addAlreadyInitializingListener(() => {
    console.log('PlaytimeAds is already initializing');
  });

  return () => {
    successSubscription.remove();
    failedSubscription.remove();
    alreadyInitializingSubscription.remove();
  };
}, []);
```

### 3. Launch Offerwall

Open the PlaytimeAds offerwall:

```typescript
const openOfferwall = async () => {
  try {
    await PlaytimeAds.launchOfferwall();
  } catch (error) {
    console.error('Failed to launch offerwall:', error);
  }
};
```

### 4. Cleanup

Destroy the SDK when no longer needed:

```typescript
PlaytimeAds.destroy();
```

## API Reference

| Method | Description |
|--------|-------------|
| `isAvailable()` | Returns `true` if running on Android, `false` otherwise |
| `init(applicationKey, userId)` | Initialize the PlaytimeAds SDK |
| `destroy()` | Clean up the SDK resources |
| `launchOfferwall()` | Open the offerwall (returns Promise) |
| `addInitSuccessListener(callback)` | Listen for successful initialization |
| `addInitFailedListener(callback)` | Listen for initialization failures |
| `addAlreadyInitializingListener(callback)` | Listen for already initializing events |

## Platform Support

| Platform | Supported |
|----------|-----------|
| Android  | Yes       |
| iOS      | No        |

## License

MIT

## Author

Vishal Chaubey
