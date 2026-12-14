/**
 * FCM 토큰 + 활성 계정 코드 스토어.
 * 앱 초기화(FCM 토큰)와 웹 로그인(활성 계정 코드)의 타이밍 경합을 해결:
 * 둘 다 준비되면 백엔드에 토큰 저장 API를 호출한다.
 */

import Config from 'react-native-config';

let currentFcmToken: string | null = null;
let currentActivatedCodes: string[] = [];
let syncInProgress: Promise<void> | null = null;

export function setFcmToken(token: string | null): void {
  currentFcmToken = token;
  void trySync();
}

export function setActivatedCodes(codes: string[]): void {
  currentActivatedCodes = codes;
  void trySync();
}

async function trySync(): Promise<void> {
  if (!currentFcmToken || currentActivatedCodes.length === 0) return;
  if (syncInProgress) return;

  syncInProgress = doSync();
  try {
    await syncInProgress;
  } finally {
    syncInProgress = null;
  }
}

async function doSync(): Promise<void> {
  const token = currentFcmToken;
  const codes = [...currentActivatedCodes];
  if (!token || codes.length === 0) return;

  try {
    const baseUrl = (Config.API_BASE_URL ?? '').replace(/\/$/, '');
    if (!baseUrl) {
      console.warn('[FCM] API_BASE_URL not configured');
      return;
    }

    const response = await fetch(`${baseUrl}/api/account/fcm-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fcmToken: token, codes }),
    });

    if (!response.ok) {
      console.warn('[FCM] 토큰 저장 실패:', response.status);
      return;
    }

    console.log('[FCM] 토큰 저장 성공, codes:', codes.length);
  } catch (e) {
    console.error('[FCM] 토큰 저장 오류:', e);
  }
}

/** 토큰 갱신 시 재동기화 (기존 activated codes 재사용) */
export function syncOnTokenRefresh(newToken: string): void {
  currentFcmToken = newToken;
  void trySync();
}
