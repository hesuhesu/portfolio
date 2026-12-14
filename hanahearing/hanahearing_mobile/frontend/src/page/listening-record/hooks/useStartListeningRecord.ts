import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';
import { LISTENING_RECORD_PATHS } from '../listeningRecordPaths';
import { usePostSurveyStart } from './usePostSurveyStart';

function getApiErrorMessage(err: unknown, fallback: string): string {
  const message = (
    err as { response?: { data?: { message?: string } } }
  )?.response?.data?.message;
  return message?.trim() || fallback;
}

type StartListeningRecordOptions = {
  /** true면 start API 없이 설문 화면만 이동 (홈 CTA용) */
  skipStartApi?: boolean;
};

/** 청취 기록 시작 — 회차 생성 후 설문 화면으로 이동 */
export function useStartListeningRecord() {
  const navigate = useNavigate();
  const { mutateAsync: startSurvey, isPending } = usePostSurveyStart();
  const [error, setError] = useState<string | null>(null);

  const startListeningRecord = async (
    returnTo = toAppPath(LISTENING_RECORD_PATHS.hub),
    options?: StartListeningRecordOptions,
  ) => {
    setError(null);

    if (options?.skipStartApi) {
      navigate(toAppPath(LISTENING_RECORD_PATHS.survey), {
        state: { returnTo },
      });
      return;
    }

    try {
      const { dailySequence } = await startSurvey({});
      navigate(toAppPath(LISTENING_RECORD_PATHS.survey), {
        state: { dailySequence, returnTo },
      });
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, '청취 기록을 시작하지 못했습니다.'));
    }
  };

  return {
    startListeningRecord,
    isStarting: isPending,
    startError: error,
    clearStartError: () => setError(null),
  };
}
