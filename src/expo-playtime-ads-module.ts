import { NativeModule, requireNativeModule } from 'expo';

import { ExpoPlaytimeAdsModuleEvents } from './expo-playtime-ads.types';

declare class ExpoPlaytimeAdsModule extends NativeModule<ExpoPlaytimeAdsModuleEvents> {
  init(applicationKey: string, userId: string): void;
  destroy(): void;
  launchOfferwall(): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoPlaytimeAdsModule>('ExpoPlaytimeAds');
