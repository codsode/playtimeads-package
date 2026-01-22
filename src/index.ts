import { EventSubscription } from 'expo-modules-core';
import { Platform } from 'react-native';

import ExpoPlaytimeAdsModule from './expo-playtime-ads-module';

const isAndroid = Platform.OS === 'android';
const UNSUPPORTED_PLATFORM_MSG =
  '[PlaytimeAds] This feature is only available on Android. Skipping on iOS.';

/**
 * Check if PlaytimeAds is available on the current platform.
 * Currently only supported on Android.
 */
export const isAvailable = (): boolean => isAndroid;

// No-op subscription for iOS
const createNoOpSubscription = (): EventSubscription => ({
  remove: () => {},
});

export const init = (applicationKey: string, userId: string): void => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return;
  }

  console.log('[PlaytimeAds JS] Calling init with:', {
    applicationKey,
    userId,
  });
  ExpoPlaytimeAdsModule.init(applicationKey, userId);
  console.log('[PlaytimeAds JS] Init call completed');
};

export const destroy = (): void => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return;
  }
  ExpoPlaytimeAdsModule.destroy();
};

export const launchOfferwall = (): Promise<void> => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return Promise.resolve();
  }
  return ExpoPlaytimeAdsModule.launchOfferwall();
};

export const addInitSuccessListener = (
  listener: () => void
): EventSubscription => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return createNoOpSubscription();
  }
  return ExpoPlaytimeAdsModule.addListener('onInitSuccess', listener);
};

export const addInitFailedListener = (
  listener: (event: { error: string | null }) => void
): EventSubscription => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return createNoOpSubscription();
  }
  return ExpoPlaytimeAdsModule.addListener('onInitFailed', listener);
};

export const addAlreadyInitializingListener = (
  listener: () => void
): EventSubscription => {
  if (!isAndroid) {
    console.warn(UNSUPPORTED_PLATFORM_MSG);
    return createNoOpSubscription();
  }
  return ExpoPlaytimeAdsModule.addListener('onAlreadyInitializing', listener);
};

export { default as ExpoPlaytimeAdsView } from './expo-playtime-ads-view';
export * from './expo-playtime-ads.types';
export default ExpoPlaytimeAdsModule;
