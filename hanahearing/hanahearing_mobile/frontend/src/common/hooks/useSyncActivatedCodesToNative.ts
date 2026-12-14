import { useEffect, useRef } from 'react';
import { useGetAccountSummaries } from '@/page/home/hooks/useGetAccountSummaries.ts';
import { postBridgeCode } from '@/common/bridge/nativeBridge.ts';
import { BRIDGE_CODE } from '@/common/bridge/listeningBridgeTypes.ts';
import type { MobileAccountSummary } from '@/api/auth';

/**
 * 활성 계정(모든 온보딩 완료) 코드 목록을 네이티브에 브릿지 전달.
 * 네이티브는 이 코드를 받아 FCM 토큰과 함께 백엔드에 저장한다.
 */
export function useSyncActivatedCodesToNative(): void {
  const { data: accounts = [], isSuccess: isAccountsLoaded } =
    useGetAccountSummaries();

  const lastSentRef = useRef<string>('');

  useEffect(() => {
    if (!isAccountsLoaded) return;

    const activatedCodes = accounts
      .filter(
        (a: MobileAccountSummary) =>
          a.tutorialEmaCompleted && a.tutorialGuideCompleted && a.termsAgreed,
      )
      .map((a: MobileAccountSummary) => a.code)
      .sort();

    if (activatedCodes.length === 0) return;

    const serialized = activatedCodes.join(',');
    if (serialized === lastSentRef.current) return;
    lastSentRef.current = serialized;

    postBridgeCode(BRIDGE_CODE.FCM_SYNC_ACTIVATED_CODES, {
      codes: activatedCodes,
    });

    console.log('[FCM] 활성 계정 브릿지 전송:', activatedCodes.length);
  }, [isAccountsLoaded, accounts]);
}
