import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toAppPath } from '@/common/utils/routePath';
import { useLoginOnboarding } from './useLoginOnboarding';

/** 로그인 온보딩 3단계 클릭 액션 */
export function useLoginOnboardingActions(onBeforeNavigate?: () => void) {
  const navigate = useNavigate();
  const { state, isComplete } = useLoginOnboarding();
  const [stepError, setStepError] = useState('');

  const goOtpLogin = () => {
    if (state.otp) return;
    onBeforeNavigate?.();
    navigate(toAppPath('login/otp'));
  };

  /** 청취 상태 기록 연습 — ListeningRecordPractice */
  const completeListeningRecord = () => {
    if (!state.otp || state.listeningRecord) return;
    setStepError('');
    onBeforeNavigate?.();
    navigate(toAppPath('login/listening-record'));
  };

  /** 첫 착용 적용 가이드 — 연습 미완료 시 연습 페이지로 */
  const completeFittingGuide = () => {
    if (!state.otp || state.fittingGuide) return;
    setStepError('');
    onBeforeNavigate?.();

    if (!state.listeningRecord) {
      navigate(toAppPath('login/listening-record'));
      return;
    }

    navigate(toAppPath('login/fitting-guide'));
  };

  const stepClass = (done: boolean) =>
    `starting_btn g-20px${done ? ' done' : ''}`;

  return {
    state,
    isComplete,
    goOtpLogin,
    completeListeningRecord,
    completeFittingGuide,
    stepClass,
    stepError,
  };
}
