import { useEffect, useState } from 'react';

import { authService } from '@/services/auth/auth.service';
import { useAuthStore } from '@/store/auth/auth.store';

export function useAuthBootstrap() {
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    void authService.restoreSession().finally(() => {
      setIsBootstrapping(false);
    });
  }, []);

  return {
    isBootstrapping,
    isAuthenticated,
  };
}
