/**
 * @file 가맹점 franchise_stt_key 기반 CARP LLM 탭 가용성
 * @description 백엔드 ConsultationCapClassificationService.USE_FRANCHISE_STT_KEY_FROM_DB 와 동기화.
 * true 이면 DB에 값이 있는 provider 탭만 선택 가능. 미등록 탭 클릭 시 안내 모달.
 * 키 0개 진입 자동 모달은 autoWarnOnEmptyKeys(기본 true). 상담 탭은 false.
 */
import { useEffect, useMemo, useRef } from 'react';
import { useGetFranchiseFranchiseIdSttKey } from '../../../page/franchise/main/hooks/useGetFranchiseFranchiseIdSttKey';
import { useModal } from '../../hooks/useModal';
import type { ConsultationLlmProvider } from './ConsultationLlmProviderToggle';

/**
 * 백엔드 ConsultationCapClassificationService.USE_FRANCHISE_STT_KEY_FROM_DB 와 맞출 것.
 * false: yml 키·전 탭·원문분석 제한 없음 / true: franchise_stt_key 검사·모달
 */
export const USE_FRANCHISE_STT_KEY_FROM_DB = true;

export const LLM_KEY_MISSING_MESSAGE =
  '등록된 LLM 키가 없습니다. 본사에 문의해주세요.';

const PROVIDER_LABEL: Record<ConsultationLlmProvider, string> = {
  gemini: 'Gemini',
  openai: 'GPT',
  claude: 'Claude',
};

/** provider별 미등록 안내 문구 */
export function llmKeyMissingMessage(
  provider?: ConsultationLlmProvider,
): string {
  if (!provider) {
    return LLM_KEY_MISSING_MESSAGE;
  }
  return `${PROVIDER_LABEL[provider]} 키가 등록되어 있지 않습니다. 본사에 문의해주세요.`;
}

export type FranchiseLlmKeyAvailability = Record<
  ConsultationLlmProvider,
  boolean
>;

const PROVIDER_ORDER: ConsultationLlmProvider[] = [
  'gemini',
  'openai',
  'claude',
];

const NONE_AVAILABLE: FranchiseLlmKeyAvailability = {
  gemini: false,
  openai: false,
  claude: false,
};

function isNonEmptyKey(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

/** 가맹점 STT 키 조회 → LLM 탭 가용성·미등록 모달 */
export function useFranchiseLlmKeyGate(options: {
  franchiseId: number | null | undefined;
  llmProvider: ConsultationLlmProvider;
  setLlmProvider: (provider: ConsultationLlmProvider) => void;
  /** 키 0개일 때 마운트/조회 완료 시 자동 안내 모달. 상담 탭은 false */
  autoWarnOnEmptyKeys?: boolean;
}) {
  const {
    franchiseId,
    llmProvider,
    setLlmProvider,
    autoWarnOnEmptyKeys = true,
  } = options;
  const { handleModal } = useModal();
  const emptyModalShownRef = useRef(false);

  const hasFranchiseId = franchiseId != null && Number(franchiseId) > 0;
  // DB 키 모드: franchiseId 확보 후에만 STT 키 조회·탭 허용
  const gateEnabled = USE_FRANCHISE_STT_KEY_FROM_DB && hasFranchiseId;

  const { data: sttKey, isFetched } = useGetFranchiseFranchiseIdSttKey(
    gateEnabled ? Number(franchiseId) : null,
  );

  // DB 조회 전·franchiseId 미선택 시 전부 비활성 (null일 때 전 탭 통과하던 버그 방지)
  const availability = useMemo<FranchiseLlmKeyAvailability>(() => {
    if (!USE_FRANCHISE_STT_KEY_FROM_DB) {
      return { gemini: true, openai: true, claude: true };
    }
    if (!gateEnabled || !isFetched) {
      return NONE_AVAILABLE;
    }
    return {
      gemini: isNonEmptyKey(sttKey?.geminiKey),
      openai: isNonEmptyKey(sttKey?.chatgptKey),
      claude: isNonEmptyKey(sttKey?.claudeKey),
    };
  }, [gateEnabled, isFetched, sttKey]);

  const hasAnyKey = useMemo(
    () => PROVIDER_ORDER.some((id) => availability[id]),
    [availability],
  );

  // yml 모드: 즉시 ready / DB 모드: franchiseId + STT 키 조회 완료
  const ready = !USE_FRANCHISE_STT_KEY_FROM_DB || (gateEnabled && isFetched);

  // 가맹점 전환 시 키 미등록 안내 모달을 다시 띄울 수 있게
  useEffect(() => {
    emptyModalShownRef.current = false;
  }, [franchiseId]);

  // 키 0개: 최초 1회 안내 모달 (autoWarnOnEmptyKeys·franchiseId 있을 때만)
  useEffect(() => {
    if (!autoWarnOnEmptyKeys || !gateEnabled || !ready || hasAnyKey) {
      return;
    }
    if (emptyModalShownRef.current) {
      return;
    }
    emptyModalShownRef.current = true;
    handleModal({
      isOpen: true,
      title: '알림',
      contents: LLM_KEY_MISSING_MESSAGE,
      type: 'error',
    });
  }, [autoWarnOnEmptyKeys, gateEnabled, ready, hasAnyKey, handleModal]);

  // 선택 중이던 provider 키가 없으면 있는 첫 탭으로 이동
  useEffect(() => {
    if (!gateEnabled || !ready || !hasAnyKey) {
      return;
    }
    if (availability[llmProvider]) {
      return;
    }
    const next = PROVIDER_ORDER.find((id) => availability[id]);
    if (next) {
      setLlmProvider(next);
    }
  }, [
    gateEnabled,
    ready,
    hasAnyKey,
    availability,
    llmProvider,
    setLlmProvider,
  ]);

  const isProviderAvailable = (provider: ConsultationLlmProvider) => {
    if (!USE_FRANCHISE_STT_KEY_FROM_DB) {
      return true;
    }
    if (!ready) {
      return false;
    }
    return availability[provider];
  };

  /** 미등록 탭 클릭 — 해당 provider 키 없음 안내 */
  const onUnavailableSelect = (provider?: ConsultationLlmProvider) => {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: llmKeyMissingMessage(provider),
      type: 'error',
    });
  };

  /** 원문분석/재분류 가능 여부 (게이트 OFF면 항상 true) */
  const canUseLlmClassify =
    !USE_FRANCHISE_STT_KEY_FROM_DB || (ready && hasAnyKey);

  const guardLlmClassifyOrWarn = () => {
    // 헤더 가맹점 복원 전(franchiseIdAtom null) 요청이 백엔드에 가면 Gemini 키 없음으로 실패
    if (USE_FRANCHISE_STT_KEY_FROM_DB && !hasFranchiseId) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '가맹점을 선택해 주세요.',
        type: 'error',
      });
      return false;
    }
    if (canUseLlmClassify) {
      // 현재 선택 provider 키도 있어야 진행
      if (
        USE_FRANCHISE_STT_KEY_FROM_DB &&
        gateEnabled &&
        !availability[llmProvider]
      ) {
        onUnavailableSelect(llmProvider);
        return false;
      }
      return true;
    }
    onUnavailableSelect();
    return false;
  };

  return {
    gateEnabled,
    ready,
    availability,
    hasAnyKey,
    canUseLlmClassify,
    isProviderAvailable,
    onUnavailableSelect,
    guardLlmClassifyOrWarn,
  };
}
