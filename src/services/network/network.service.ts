import * as Network from 'expo-network';

import type { NetworkStatus } from '@/services/network/network.types';

function toNetworkStatus(state: Network.NetworkState): NetworkStatus {
  return {
    isConnected: state.isConnected ?? false,
    isInternetReachable: state.isInternetReachable ?? null,
    type: state.type,
  };
}

export const networkService = {
  async getStatus(): Promise<NetworkStatus> {
    const state = await Network.getNetworkStateAsync();
    return toNetworkStatus(state);
  },

  subscribe(listener: (status: NetworkStatus) => void): () => void {
    const subscription = Network.addNetworkStateListener((state) => {
      listener(toNetworkStatus(state));
    });

    return () => subscription.remove();
  },
};
