import { NativeModule, registerWebModule } from 'expo';

import { type ExpoPlaytimeAdsModuleEvents } from './expo-playtime-ads.types';

class ExpoPlaytimeAdsModule extends NativeModule<ExpoPlaytimeAdsModuleEvents> {
  init(applicationKey: string, userId: string): void {
    console.log('ExpoPlaytimeAds.init (web mockup)', applicationKey, userId);
  }
  destroy(): void {
    console.log('ExpoPlaytimeAds.destroy (web mockup)');
  }
  launchOfferwall(): void {
    console.log('ExpoPlaytimeAds.launchOfferwall (web mockup)');
  }
}

export default registerWebModule(
  ExpoPlaytimeAdsModule,
  'ExpoPlaytimeAdsModule'
);
