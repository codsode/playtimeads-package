import * as React from 'react';

import { ExpoPlaytimeAdsViewProps } from './expo-playtime-ads.types';

export default function ExpoPlaytimeAdsView(props: ExpoPlaytimeAdsViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
