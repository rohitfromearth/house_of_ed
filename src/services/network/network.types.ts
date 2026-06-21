import type { NetworkStateType } from 'expo-network';

export type NetworkStatus = {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  type: NetworkStateType | undefined;
};
