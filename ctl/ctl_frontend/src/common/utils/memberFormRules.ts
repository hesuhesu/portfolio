import { RegisterOptions } from 'react-hook-form';
import {
  getLoginIdErrorCode,
  getLoginIdErrorMessage,
  getMemberEmailErrorCode,
  getMemberEmailErrorMessage,
  getMemberNameErrorCode,
  getMemberNameErrorMessage,
  getMemberPhoneErrorCode,
  getMemberPhoneErrorMessage,
  formatMemberPhoneForApi,
  getNewPasswordErrorCode,
  getPasswordValidationMessage,
  isConfirmPasswordMismatch,
} from './checkValidation';

/** 아이디 — react-hook-form rules */
export const memberLoginIdRules: RegisterOptions = {
  validate: (value) => {
    const trimmed = String(value ?? '').trim();
    if (!trimmed) return '아이디를 입력해 주세요.';
    const code = getLoginIdErrorCode(trimmed);
    if (code === 'FORMAT') return getLoginIdErrorMessage('FORMAT');
    return true;
  },
};

/** 사용자명 */
export const memberNameRules: RegisterOptions = {
  validate: (value) => {
    const trimmed = String(value ?? '').trim();
    if (!trimmed) return '이름을 입력해 주세요.';
    const code = getMemberNameErrorCode(trimmed);
    return code ? getMemberNameErrorMessage() : true;
  },
};

/** 이메일 */
export const memberEmailRules: RegisterOptions = {
  validate: (value) => {
    const trimmed = String(value ?? '').trim();
    if (!trimmed) return '이메일을 입력해 주세요.';
    const code = getMemberEmailErrorCode(trimmed);
    return code ? getMemberEmailErrorMessage() : true;
  },
};

/** 연락처 — 선택 필드 (PhoneNumberInput은 숫자만 저장) */
export const memberPhoneRules: RegisterOptions = {
  validate: (value) => {
    const digits = String(value ?? '').trim();
    if (!digits) return true;
    const formatted = formatMemberPhoneForApi(digits);
    const code = getMemberPhoneErrorCode(formatted);
    return code ? getMemberPhoneErrorMessage() : true;
  },
};

/** 새 비밀번호 */
export const memberNewPasswordRules: RegisterOptions = {
  validate: (value) => {
    const code = getNewPasswordErrorCode(String(value ?? ''));
    return code ? getPasswordValidationMessage(code) : true;
  },
};

/** 비밀번호 확인 — newPassword watch 값과 함께 사용 */
export const buildConfirmPasswordRules = (
  newPassword: string,
): RegisterOptions => ({
  validate: (value) => {
    if (!newPassword?.trim()) return true;
    return isConfirmPasswordMismatch(String(value ?? ''), newPassword)
      ? getPasswordValidationMessage('CONFIRM')
      : true;
  },
});

/** 내정보 — 비밀번호 선택 입력 시에만 규칙 적용 */
export const buildOptionalPasswordRules = (): RegisterOptions => ({
  validate: (value) => {
    const password = String(value ?? '').trim();
    if (!password) return true;
    const code = getNewPasswordErrorCode(password);
    return code ? getPasswordValidationMessage(code) : true;
  },
});
