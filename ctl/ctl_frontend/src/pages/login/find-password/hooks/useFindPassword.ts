import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import {
  MEMBER_LOGIN_ID_MAX_CHARS,
  MEMBER_PASSWORD_MAX_CHARS,
  clampByMaxChars,
} from '../../../../common/utils/checkValidation';
import {
  buildConfirmPasswordRules,
  memberEmailRules,
  memberLoginIdRules,
  memberNewPasswordRules,
} from '../../../../common/utils/memberFormRules';
import { usePostAuthPasswordResetConfirm } from '../../../../hooks/인증인가/usePostAuthPasswordResetConfirm';
import { usePostAuthPasswordResetSendCode } from '../../../../hooks/인증인가/usePostAuthPasswordResetSendCode';
import { usePostAuthPasswordResetVerifyCode } from '../../../../hooks/인증인가/usePostAuthPasswordResetVerifyCode';

/** 인증번호 유효 시간(초) — 5분 */
export const VERIFY_CODE_DURATION_SEC = 5 * 60;

/** Step1 폼 — API loginId는 id 필드에서 매핑 */
export type FindPasswordStep1Form = {
  id: string;
  email: string;
  code: string;
};

/** Step2 폼 */
export type FindPasswordStep2Form = {
  newPassword: string;
  confirmPassword: string;
};

/** @ 앞 로컬파트 첫 글자만 노출, 나머지는 * 마스킹 (예: david@... → d***@...) */
export const maskEmail = (rawEmail: string): string => {
  const trimmed = rawEmail?.trim() ?? '';
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 0) return trimmed;

  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  if (!domain) return trimmed;

  const maskedLocal =
    local.length <= 1
      ? `${local}***`
      : `${local.charAt(0)}${'*'.repeat(Math.max(local.length - 1, 3))}`;

  return `${maskedLocal}@${domain}`;
};

/** 남은 초 → MM:SS */
export const formatRemainingTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

/** 비밀번호 재설정 — step·타이머·폼·API hook 조립 */
export const useFindPassword = () => {
  const { alertModal, handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [step, setStep] = useState(1);
  const [codeSent, setCodeSent] = useState(false);
  const [showCodeError, setShowCodeError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const formStep1 = useForm<FindPasswordStep1Form>({
    defaultValues: { id: '', email: '', code: '' },
  });
  const formStep2 = useForm<FindPasswordStep2Form>({
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const userId = formStep1.watch('id');
  const email = formStep1.watch('email');
  const code = formStep1.watch('code');
  const newPassword = formStep2.watch('newPassword');

  const canResend = codeSent && remainingSeconds === 0;
  const maskedEmail = maskEmail(email ?? '');

  // 발송·재전송 공통: 타이머 5분 리셋
  const startVerifyTimer = useCallback(() => {
    setCodeSent(true);
    setShowCodeError(false);
    setRemainingSeconds(VERIFY_CODE_DURATION_SEC);
    formStep1.setValue('code', '');
  }, [formStep1]);

  const { mutate: sendCode, isPending: isSendCodePending } =
    usePostAuthPasswordResetSendCode({ onCodeSent: startVerifyTimer });

  const { mutate: verifyCode, isPending: isVerifyCodePending } =
    usePostAuthPasswordResetVerifyCode({
      onVerified: () => {
        setShowCodeError(false);
        handleModal({
          title: '본인 확인 완료',
          isOpen: true,
          type: 'alert',
          contents: '인증이 완료되었습니다.\n새 비밀번호를 설정해주세요.',
          closeAction: () => setStep(2),
        });
      },
      onVerifyFailed: () => setShowCodeError(true),
    });

  const { mutate: confirmPasswordReset, isPending: isConfirmPending } =
    usePostAuthPasswordResetConfirm();

  const isSubmitting =
    isSendCodePending || isVerifyCodePending || isConfirmPending;

  // 발송 후 1초마다 카운트다운
  useEffect(() => {
    if (!codeSent || remainingSeconds <= 0) return;

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [codeSent, remainingSeconds]);

  const handleGoToLogin = () => {
    goToNavigation('login', {}, true);
  };

  const requestSendCode = (loginId: string, emailValue: string) => {
    sendCode({
      loginId: loginId.trim(),
      email: emailValue.trim(),
    });
  };

  const handleResendCode = () => {
    if (!canResend) {
      alertModal(
        `인증번호는 ${formatRemainingTime(remainingSeconds)} 후에 재발송할 수 있습니다.`,
      );
      return;
    }
    requestSendCode(userId ?? '', email ?? '');
  };

  /** Step1 — 인증번호 발송 또는 인증 확인 */
  const handleStep1Submit = formStep1.handleSubmit((data) => {
    if (codeSent) {
      if (!data.code?.trim()) {
        formStep1.setError('code', {
          type: 'manual',
          message: '인증번호를 입력해주세요.',
        });
        return;
      }

      verifyCode({
        loginId: data.id.trim(),
        code: data.code.trim(),
      });
      return;
    }

    requestSendCode(data.id, data.email);
  });

  /** Step2 — 새 비밀번호 변경 */
  const handleChangePassword = formStep2.handleSubmit((data) => {
    confirmPasswordReset({
      loginId: userId.trim(),
      code: code.trim(),
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
    });
  });

  const clearCodeError = () => setShowCodeError(false);

  const clampLoginId = (value: string) =>
    clampByMaxChars(value, MEMBER_LOGIN_ID_MAX_CHARS);

  const clampPassword = (value: string) =>
    clampByMaxChars(value, MEMBER_PASSWORD_MAX_CHARS);

  return {
    step,
    codeSent,
    showCodeError,
    showPassword,
    showPassword2,
    remainingSeconds,
    formStep1,
    formStep2,
    step1Errors: formStep1.formState.errors,
    step2Errors: formStep2.formState.errors,
    maskedEmail,
    isSubmitting,
    canResend,
    newPassword,
    setShowPassword,
    setShowPassword2,
    handleGoToLogin,
    handleResendCode,
    handleChangePassword,
    handleStep1Submit,
    clearCodeError,
    formatRemainingTime,
    memberLoginIdRules,
    memberEmailRules,
    memberNewPasswordRules,
    buildConfirmPasswordRules,
    clampLoginId,
    clampPassword,
  };
};
