import { getItem } from '@/lib/storage/secure-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

type AccessTokenProvider = () => Promise<string | null>;

let accessTokenProvider: AccessTokenProvider = async () => getItem(STORAGE_KEYS.ACCESS_TOKEN);

export function setAccessTokenProvider(provider: AccessTokenProvider): void {
  accessTokenProvider = provider;
}

export function getAccessToken(): Promise<string | null> {
  return accessTokenProvider();
}
