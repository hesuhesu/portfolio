/**
 * 다양한 시간 입력값을 "HH:mm" 형식으로 변환하는 함수
 *
 * 지원 입력 형태
 * - 숫자만 입력: 1521 → 15:21 / 521 → 05:21 / 30 → 00:30
 * - 콜론 포함: 15:21 → 15:21 / 5:21 → 05:21 / 05:2 → 05:02
 *
 * 동작 규칙
 * 1) 콜론이 있으면 "시:분" 으로 해석
 * 2) 콜론이 없으면 뒤 2자리를 분(mm), 앞을 시(hh) 로 해석
 * 3) 시는 최대 23, 분은 최대 59로 보정
 * 4) 결과는 항상 HH:mm 문자열 반환
 * 5) null / undefined / 빈문자열은 null 반환
 */
export function toHHmm(value: any) {
  // 값이 없으면 null 반환
  if (value === null || value === undefined || value === '') return null;

  // 문자열로 변환 후 공백 제거
  let str = String(value).trim();

  // 기본값
  let hh = '00';
  let mm = '00';

  // 1️⃣ 콜론 포함 입력 (예: 5:21)
  if (str.includes(':')) {
    const parts = str.split(':');
    hh = parts[0] ?? '0';
    mm = parts[1] ?? '0';
  }
  // 2️⃣ 숫자만 입력 (예: 521, 1521)
  else {
    const digits = str.replace(/\D/g, '');
    mm = digits.slice(-2) || '0'; // 뒤 2자리 = 분
    hh = digits.slice(0, -2) || '0'; // 앞 = 시
  }

  // 숫자 변환 + 범위 보정
  const hour = Math.min(parseInt(hh, 10) || 0, 23);
  const minute = Math.min(parseInt(mm, 10) || 0, 59);

  // HH:mm 형식 반환
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}
