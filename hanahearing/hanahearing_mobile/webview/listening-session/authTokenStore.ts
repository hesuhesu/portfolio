import * as Keychain from 'react-native-keychain';
import type { AuthSyncPayload } from '../bridge/listeningBridgeTypes';

const KEYCHAIN_SERVICE = 'hanahearing_mobile_auth';

export type StoredAuth = {
  accessToken: string;
  refreshToken: string;
  apiBaseUrl: string;
};

/** Keychain에 JWT·API base URL 저장 */
export async function saveAuthTokens(payload: AuthSyncPayload): Promise<void> {
  if (!payload.accessToken || !payload.refreshToken) {
    await Keychain.resetGenericPassword({ service: KEYCHAIN_SERVICE });
    return;
  }

  const stored: StoredAuth = {
    accessToken: payload.accessToken,
    refreshToken: payload.refreshToken,
    apiBaseUrl: payload.apiBaseUrl ?? '',
  };

  await Keychain.setGenericPassword('auth', JSON.stringify(stored), {
    service: KEYCHAIN_SERVICE,
  });
}

export async function readAuthTokens(): Promise<StoredAuth | null> {
  const credentials = await Keychain.getGenericPassword({
    service: KEYCHAIN_SERVICE,
  });
  if (!credentials) return null;

  try {
    const parsed = JSON.parse(credentials.password) as StoredAuth;
    if (!parsed.accessToken || !parsed.refreshToken) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function clearAuthTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: KEYCHAIN_SERVICE });
}
