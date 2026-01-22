import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoPlaytimeAdsViewProps } from './expo-playtime-ads.types';

const NativeView: React.ComponentType<ExpoPlaytimeAdsViewProps> =
  requireNativeView('ExpoPlaytimeAds');

export default function ExpoPlaytimeAdsView(props: ExpoPlaytimeAdsViewProps) {
  return <NativeView {...props} />;
}
