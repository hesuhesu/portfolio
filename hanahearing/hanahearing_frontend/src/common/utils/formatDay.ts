import dayjs from 'dayjs';

export const formattedYMD = (string: string) => {
  return dayjs(string).format('YYYY-MM-DD');
};

/**
 * API `LocalDate`용: 빈 값·파싱 불가·JS 문자열 "Invalid Date" → null, 성공 시 `YYYY-MM-DD`.
 * Jackson 등에서 `[년, 월, 일]` 배열로 오는 경우도 처리한다.
 */
export const toLocalDateStringOrNull = (raw: unknown): string | null => {
  if (raw == null) {
    return null;
  }
  if (Array.isArray(raw) && raw.length >= 3) {
    const y = Number(raw[0]);
    const m = Number(raw[1]);
    const d = Number(raw[2]);
    if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
      return null;
    }
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }
  if (raw instanceof Date) {
    const d = dayjs(raw);
    return d.isValid() ? d.format('YYYY-MM-DD') : null;
  }
  const s = typeof raw === 'string' ? raw.trim() : String(raw).trim();
  if (!s || /^invalid date$/i.test(s)) {
    return null;
  }
  const d = dayjs(s);
  return d.isValid() ? d.format('YYYY-MM-DD') : null;
};
export const formattedYMDHMS = (string: string) => {
  return dayjs(string).format('YYYY-MM-DD HH:mm:ss');
};
