import i18n from 'i18next';

/**
 * 에러 코드에 해당하는 메시지를 반환합니다.
 * 번역이 존재하지 않으면 기본 메시지를 반환합니다.
 *
 * @param code 에러 코드 (숫자 또는 문자열)
 * @returns 에러 메시지 문자열
 */
export function getErrorMessage(code: string | number | undefined): string {
  const errorCode = String(code ?? '9999');

  const message =
    i18n.t(`${errorCode}`) ||
    i18n.t('error:9999') ||
    '알 수 없는 오류가 발생했습니다.';

  return message;
}
