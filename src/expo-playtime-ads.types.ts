import type { StyleProp, ViewStyle } from 'react-native';

export type OnLoadEventPayload = {
  url: string;
};

export type ExpoPlaytimeAdsModuleEvents = {
  onInitSuccess: (params: any) => void;
  onAlreadyInitializing: (params: any) => void;
  onInitFailed: (params: { error: string | null }) => void;
};

export type ExpoPlaytimeAdsViewProps = {
  url: string;
  onLoad: (event: { nativeEvent: OnLoadEventPayload }) => void;
  style?: StyleProp<ViewStyle>;
};
