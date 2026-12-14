import { SaleVanReceiveDataType } from '../../../../sales/interface';

// VAN 에러 코드 정의
export const VAN_ERROR_CODES: Record<string, string> = {
  '-1': '포트 오픈 실패',
  '-2': '포트 이미 오픈된 상태',
  '-3': '단말기 연결 실패 (ACK 수신 실패)',
  '-4': '결제 요청 만료 또는 취소',
  '-14': '요청 전문 데이터 오류',
  '-99': 'GET 사용 불가 상태',
  '-100': '잘못된 수신 데이터',
};

// VAN 응답이 에러인지 확인
export const isVanError = (data: SaleVanReceiveDataType | null): boolean => {
  if (!data) return false;
  const code = data.statusCode;
  // 음수 코드는 모두 에러
  if (code !== undefined && code.startsWith('-')) {
    return true;
  }
  // 거래 거절도 에러로 처리 (rejectCode가 'B'인 경우)
  if (data.rejectCode === 'B') {
    return true;
  }
  return false;
};

// VAN 응답이 성공인지 확인 (기존 abort 조건과 동일)
export const isVanSuccess = (data: SaleVanReceiveDataType | null): boolean => {
  if (!data) return false;
  const code = data.statusCode;
  return code === '' || code === '1' || code === 'A';
};

// VAN 에러 메시지 가져오기
export const getVanErrorMessage = (
  data: SaleVanReceiveDataType | null,
): string => {
  if (!data || !data.statusCode) return '알 수 없는 오류가 발생했습니다.';

  const code = data.statusCode;
  const errorMessage = VAN_ERROR_CODES[code];

  if (errorMessage) {
    return `[단말기 오류] ${errorMessage} (코드: ${code})`;
  }

  // rejectCode가 'B'인 경우 거절 메시지 사용
  if (data.rejectCode === 'B') {
    // trim 후 공백만이면 빈 값; 동일하면 하나만, 다르면 공백으로 결합
    const msg1 = (data.rejectMessage1 ?? '').trim();
    const msg2 = (data.rejectMessage2 ?? '').trim();
    const rejectMsg =
      msg1 && msg2 ? (msg1 === msg2 ? msg1 : `${msg1} ${msg2}`) : msg1 || msg2;
    return `[결제 거절] ${rejectMsg || '카드사 거절'}`;
  }

  return `단말기 오류가 발생했습니다. (코드: ${code})`;
};
