import { useEffect, useState } from 'react';

import { networkService } from '@/services/network/network.service';
import type { NetworkStatus } from '@/services/network/network.types';

export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    isConnected: true,
    isInternetReachable: null,
    type: undefined,
  });

  useEffect(() => {
    void networkService.getStatus().then(setStatus);

    return networkService.subscribe(setStatus);
  }, []);

  return status;
}
